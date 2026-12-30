#!/usr/bin/env python3
"""Watch and listen to a video (or a music file): writes what happens, when.

  analyze.py input.mp4 -o work/a [--lang kk] [--model large-v3-turbo] [--no-speech]

Outputs: timeline.md (read this first), sheet_*.jpg (frames with timestamps),
         transcript.json (word timings), analysis.json (cuts, silences, peaks, beats)
"""
import argparse, json, os, subprocess, sys
from pathlib import Path

import numpy as np
from vlib import contact_sheets, fmt, probe, read_audio

SR = 22050


def visual(path, info):
    """Per-frame change -> (cut times, motion value per frame, fps)."""
    fps, w, h = min(info["fps"] or 30, 30), 64, 36
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", str(path), "-an", "-vf", f"fps={fps},scale={w}:{h}",
                          "-pix_fmt", "rgb24", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
    diffs, hists, prev, ph = [], [], None, None
    while len(buf := p.stdout.read(w * h * 3)) == w * h * 3:
        f = np.frombuffer(buf, np.uint8).astype(np.int16)
        hist = np.concatenate([np.bincount(f[c::3] >> 4, minlength=16) for c in range(3)]) / (w * h * 3)
        diffs.append(0 if prev is None else float(np.abs(f - prev).mean()))
        hists.append(0 if ph is None else float(np.abs(hist - ph).sum() / 2))
        prev, ph = f, hist
    d, hs, cuts = np.array(diffs), np.array(hists), []
    for i in range(1, len(d)):
        around = np.concatenate([d[max(0, i - 8):i], d[i + 1:i + 9]])
        base = np.median(around) if len(around) else 0
        # a cut is a one-frame spike relative to its neighbours, not just fast movement
        if d[i] > 10 and d[i] > 3.5 * base + 4 and (hs[i] > 0.12 or d[i] > 30):
            t = i / fps
            if not cuts or t - cuts[-1] > 0.2:
                cuts.append(round(t, 3))
    motion = d.copy()
    for t in cuts:
        motion[int(round(t * fps))] = 0
    return cuts, motion, fps


def beats(x):
    """Tempo + beat times: spectral flux, autocorrelation, then dynamic programming (Ellis 2007)."""
    hop, n = 256, 1024
    if len(x) < SR * 4:
        return None, [], 0.0
    x = x[:SR * 600]
    win, prev, flux = np.hanning(n), None, []
    for i in range(0, len(x) - n, hop):
        m = np.log1p(50 * np.abs(np.fft.rfft(x[i:i + n] * win)))
        flux.append(0 if prev is None else np.maximum(m - prev, 0).sum())
        prev = m
    o = np.array(flux)
    o = np.maximum(o - np.convolve(o, np.ones(87) / 87, "same"), 0)
    if o.std() == 0:
        return None, [], 0.0
    o /= o.std()
    rate = SR / hop
    lags = np.arange(int(rate * 60 / 190), int(rate * 60 / 60))
    size = 1 << (2 * len(o) - 1).bit_length()
    ac = np.fft.irfft(np.abs(np.fft.rfft(o, size)) ** 2)[:len(o)]
    score = ac[lags] * np.exp(-0.5 * (np.log2(60 * rate / lags / 120) / 0.9) ** 2)
    lag, conf = lags[score.argmax()], float(ac[lags[score.argmax()]] / ac[0])
    cum, back = o.copy(), np.full(len(o), -1)
    span = np.arange(-2 * lag, -lag // 2)
    pen = -100 * np.log(-span / lag) ** 2
    for i in range(2 * lag, len(o)):
        c = cum[i + span] + pen
        k = c.argmax()
        cum[i], back[i] = o[i] + c[k], i + span[k]
    i, out = len(o) - lag + int(cum[-lag:].argmax()), []
    while i >= 0:
        out.append(round((i * hop + n / 2) / SR, 3))
        i = back[i]
    out = out[::-1]
    bpm = 60 / float(np.median(np.diff(out))) if len(out) > 2 else None
    return bpm, out, conf


def loudness(x, step=0.1):
    n = int(SR * step)
    m = len(x) // n
    return 20 * np.log10(np.sqrt((x[:m * n].reshape(m, n) ** 2).mean(1)) + 1e-6)


def silences(db, step=0.1, floor=None, min_len=0.4):
    loud = np.percentile(db, 90)
    floor = max(loud - 28, -55) if floor is None else floor
    out, start = [], None
    for i, q in enumerate(np.append(db < floor, False)):
        if q and start is None:
            start = i
        elif not q and start is not None:
            if (i - start) * step >= min_len:
                out.append([round(start * step, 2), round(i * step, 2)])
            start = None
    return out


def transcribe(path, model, lang):
    try:
        return transcribe_faster(path, model, lang)
    except Exception as e:      # package missing, or model host blocked: OpenAI's own package and host
        first = f"{type(e).__name__}: {str(e)[:200]}"
    try:
        return transcribe_openai(path, model, lang)
    except Exception as e:
        raise RuntimeError(f"faster-whisper: {first} | openai-whisper: {type(e).__name__}: {str(e)[:200]}")


def word(w, start, end, p):
    return {"w": w.strip(), "start": round(float(start), 3), "end": round(float(end), 3), "p": round(float(p), 2)}


def transcribe_faster(path, model, lang):
    os.environ.setdefault("HF_HUB_DISABLE_XET", "1")   # a blocked xet host otherwise retries for minutes
    from faster_whisper import WhisperModel
    m = WhisperModel(model, device="auto", compute_type="int8")
    segs, info = m.transcribe(str(path), language=lang, word_timestamps=True, vad_filter=True,
                              condition_on_previous_text=False)   # stops repeated-text loops on long audio
    segs = list(segs)
    return {"language": info.language, "language_probability": round(info.language_probability, 2),
            "model": f"faster-whisper {model}",
            "segments": [{"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip()} for s in segs],
            "words": [word(w.word, w.start, w.end, w.probability) for s in segs for w in s.words]}


def transcribe_openai(path, model, lang):
    import whisper
    m = whisper.load_model(model)
    r = m.transcribe(str(path), language=lang, word_timestamps=True, condition_on_previous_text=False,
                     fp16=m.device.type == "cuda")
    segs = [s for s in r["segments"] if s["no_speech_prob"] < 0.6 or s["avg_logprob"] > -0.8]
    return {"language": r["language"], "language_probability": None, "model": f"openai-whisper {model}",
            "segments": [{"start": round(float(s["start"]), 2), "end": round(float(s["end"]), 2),
                          "text": s["text"].strip()} for s in segs],
            "words": [word(w["word"], w["start"], w["end"], w["probability"]) for s in segs for w in s["words"]]}


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("input")
    p.add_argument("-o", "--out", required=True)
    p.add_argument("--lang", help="kk, ru, en ... (auto-detect if omitted)")
    p.add_argument("--model", default="large-v3-turbo", help="Whisper model name")
    p.add_argument("--no-speech", action="store_true")
    p.add_argument("--frames", type=int, default=96, help="max overview frames")
    a = p.parse_args()
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("sheet_*.jpg"):
        old.unlink()
    info = probe(a.input)
    D, res, notes = info["duration"], {"info": info}, []

    cuts, motion, fps = visual(a.input, info) if info["has_video"] else ([], np.zeros(0), 30)
    db, tr = np.zeros(0), None
    if info["has_audio"]:
        x = read_audio(a.input, SR)
        db = loudness(x)
        if not len(db) or db.max() < -60:
            notes.append("The audio track is silent.")
            info["has_audio"], db = False, np.zeros(0)
    if info["has_audio"]:
        res["silences"] = silences(db)
        sm = np.convolve(db, np.ones(5) / 5, "same")
        peaks = []
        for i in np.argsort(-sm):
            if all(abs(i * .1 - q) > 1.5 for q in peaks):
                peaks.append(round(i * .1, 1))
            if len(peaks) == 8:
                break
        res["loud_peaks"] = sorted(peaks)
        bpm, bt, conf = beats(x)
        res.update(bpm=bpm and round(bpm, 1), beat_confidence=round(conf, 2), beats=bt)
        old = out / "transcript.json"
        if a.no_speech:
            tr = json.loads(old.read_text()) if old.exists() else None
        else:
            try:
                tr = transcribe(a.input, a.model, a.lang)
                old.write_text(json.dumps(tr, ensure_ascii=False, indent=1))
            except Exception as e:      # the visual half is still useful without speech
                notes.append(f"SPEECH NOT TRANSCRIBED: {type(e).__name__}: {str(e)[:300]}")
    elif not notes:
        notes.append("No audio track.")
    res["cuts"] = cuts
    (out / "analysis.json").write_text(json.dumps(res, indent=1))

    sheets = []
    if info["has_video"]:
        step = max(0.5, D / a.frames)
        times = {round(t, 3) for t in np.arange(0, max(D - 0.05, 0.01), step)}
        extra = [round(c + 0.04, 3) for c in cuts][:a.frames // 2]
        sheets = contact_sheets(a.input, sorted(times | set(extra)), out / "sheet", marks=extra)

    # --- timeline.md: picture, sound and words on one clock ---
    L = [f"# {Path(a.input).name}", ""]
    L.append(f"{D:.2f}s" + (f", {info['width']}x{info['height']} @ {info['fps']}fps" + (" HDR" if info["hdr"] else "")
                           if info["has_video"] else ", audio only"))
    L += [f"**{n}**" for n in notes]
    if cuts:
        L.append(f"Cuts ({len(cuts)}): " + ", ".join(f"{c:.2f}" for c in cuts))
    if len(db):
        L.append("Silences: " + (", ".join(f"{s:.1f}-{e:.1f}" for s, e in res["silences"]) or "none"))
        L.append("Loudest moments: " + ", ".join(f"{t:.1f}" for t in res["loud_peaks"]))
        if res["bpm"]:
            sure = "" if res["beat_confidence"] > 0.25 else " (weak: probably no steady beat, ignore)"
            L.append(f"Tempo: {res['bpm']} BPM, confidence {res['beat_confidence']}{sure}; beat times in analysis.json")
    if tr:
        L += ["", f"## Speech ({tr['language']}, {tr['model']})", ""]
        L += [f"- [{s['start']:.2f}-{s['end']:.2f}] {s['text']}" for s in tr["segments"]] or ["(no speech found)"]
        low = [f"{w['w']}@{w['start']:.1f}" for w in tr["words"] if w["p"] < 0.4]
        if low:
            L += ["", "Unsure words (check before captioning): " + ", ".join(low[:60])]
    step = max(1.0, D / 240)
    L += ["", "## Clock", "", "loud and move are 0-9 relative to this file's own range.", "",
          "| t | loud | move | cut | words starting here |", "|---|---|---|---|---|"]
    lo, hi = (np.percentile(db, 5), db.max()) if len(db) else (0, 1)
    mhi = np.percentile(motion, 98) if len(motion) else 1
    for k in range(int(np.ceil(D / step))):
        t0, t1 = k * step, (k + 1) * step
        seg, mo = db[int(t0 * 10):int(t1 * 10)], motion[int(t0 * fps):int(t1 * fps)]
        ld = int(np.clip((seg.max() - lo) / max(hi - lo, 6) * 9, 0, 9)) if len(seg) else "-"
        mv = int(np.clip(mo.mean() / max(mhi, 1) * 9, 0, 9)) if len(mo) else "-"
        c = " ".join(f"{q:.2f}" for q in cuts if t0 <= q < t1)
        w = " ".join(q["w"] for q in tr["words"] if t0 <= q["start"] < t1) if tr else ""
        L.append(f"| {fmt(t0)} | {ld} | {mv} | {c} | {w} |")
    (out / "timeline.md").write_text("\n".join(L) + "\n")
    print("\n".join([f"{out}/timeline.md", *sheets, *notes]))
    sys.exit(0)


main()
