#!/usr/bin/env python3
"""Second pair of eyes and ears: Gemini watches the video WITH its sound and reports tone, mood and strong moments.

  feel.py input.mp4 -o work/a [--lang kk] [--brief "30s motivational reel"]
  feel.py input.mp4 -o work/a --from 40 --to 55 --fps 8        closer look at a range
  feel.py song.mp3 -o work/m                                   mood and structure of a track

Writes feel.md / feel.json (feel_40-55.* for a range). Sends a small copy of the file to Google and deletes
it afterwards. Key: GEMINI_API_KEY, or none where a network proxy adds the key to requests.
"""
import argparse, json, os, re, tempfile, time
from pathlib import Path

from vlib import fmt, probe, run

PROMPT = """You are the ears and eyes of a video editor. Watch and LISTEN to this file closely.
Report only what is really there. Do not guess names or identities. If you are unsure, say so in `unsure`.
{lang}{brief}
Split the whole file into consecutive moments, a new one whenever feeling, topic, action or sound changes
(typically 1-8 seconds each). For every moment give:
- start, end: timestamps as MM:SS.s
- seen: what happens, faces and gestures
- speech: exact words in the original language and script, "" if none
- voice: tone of the voice as heard (warm, trembling, ironic, tired, rising...), "" if none
- sound: music, laughter, breath, noise, silence
- feeling: what a viewer feels
- strength: 1-5, how strong the moment is; use 5 rarely
Then: overall mood; music (its mood, energy changes with timestamps, "" if none); hooks: up to 3 honest openings
with timestamps and why; peak: the emotional peak with timestamp and why; unsure: list of doubts."""

S = {"type": "STRING"}
MOMENT = {k: S for k in ("start", "end", "seen", "speech", "voice", "sound", "feeling")} | {"strength": {"type": "INTEGER"}}
TOP = {"overall": S, "music": S, "hooks": {"type": "ARRAY", "items": S}, "peak": S,
       "unsure": {"type": "ARRAY", "items": S},
       "moments": {"type": "ARRAY", "items": {"type": "OBJECT", "properties": MOMENT, "required": list(MOMENT)}}}
SCHEMA = {"type": "OBJECT", "properties": TOP, "required": list(TOP)}


def seconds(s):
    n = [float(x) for x in re.findall(r"\d+(?:\.\d+)?", str(s))]
    return sum(v * 60 ** i for i, v in enumerate(reversed(n[:3])))


def retry(f, tries=4):
    from google.genai import errors
    for i in range(tries):
        try:
            return f()
        except errors.APIError as e:
            if e.code not in (429, 500, 503, 504) or i == tries - 1:
                hint = {400: "the key may be wrong or the request unsupported",
                        401: "no valid API key reached Google", 403: "no valid API key reached Google, or access is off",
                        404: "unknown model: try --list-models", 429: "quota used up: wait, or check limits in Google AI Studio"}
                raise SystemExit(f"GEMINI FAILED {e.code}: {str(e.message)[:300]}\n({hint.get(e.code, 'try again later')})")
            time.sleep(5 * 2 ** i)


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("input", nargs="?")
    p.add_argument("-o", "--out", default="work/a")
    p.add_argument("--lang", help="spoken language, e.g. Kazakh or kk")
    p.add_argument("--brief", help="what the edit is for, so hooks fit it")
    p.add_argument("--from", dest="a", type=float)
    p.add_argument("--to", dest="b", type=float)
    p.add_argument("--fps", type=float, help="frames per second Gemini samples (default 1, max 24)")
    p.add_argument("--model", default=os.environ.get("GEMINI_MODEL", "gemini-flash-latest"))
    p.add_argument("--list-models", action="store_true")
    a = p.parse_args()
    from google import genai
    from google.genai import types
    # the placeholder is replaced on the way out where a proxy holds the real key
    key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY") or "AIza" + "0" * 35
    client = genai.Client(api_key=key)
    if a.list_models:
        for m in retry(lambda: list(client.models.list())):
            if "generateContent" in (m.supported_actions or []):
                print(m.name.removeprefix("models/"))
        return
    if not a.input:
        p.error("input is required")
    retry(lambda: client.models.get(model=a.model))      # fail on key problems before uploading anything

    info, out = probe(a.input), Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    t0, t1 = a.a or 0, min(a.b or info["duration"], info["duration"])
    part = a.a is not None or a.b is not None
    with tempfile.TemporaryDirectory() as tmp:
        cut = ["-ss", t0, "-t", t1 - t0]
        if info["has_video"]:
            f, mime = Path(tmp) / "clip.mp4", "video/mp4"
            run(["ffmpeg", "-y", "-v", "error", *cut, "-i", a.input, "-vf",
                 "scale='if(gt(iw,ih),-2,480)':'if(gt(iw,ih),480,-2)'", "-c:v", "libx264", "-preset", "veryfast",
                 "-crf", 27, "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-map_metadata", -1, f])
        else:
            f, mime = Path(tmp) / "clip.mp3", "audio/mpeg"
            run(["ffmpeg", "-y", "-v", "error", *cut, "-i", a.input, "-vn", "-b:a", "128k", "-map_metadata", -1, f])
        up = retry(lambda: client.files.upload(file=str(f), config={"mime_type": mime}))
        try:
            for _ in range(120):
                if up.state != types.FileState.PROCESSING:
                    break
                time.sleep(3)
                up = retry(lambda: client.files.get(name=up.name))
            if up.state != types.FileState.ACTIVE:
                raise SystemExit(f"GEMINI FAILED: file state {up.state}")
            media = types.Part(file_data=types.FileData(file_uri=up.uri, mime_type=mime))
            if a.fps and info["has_video"]:
                media.video_metadata = types.VideoMetadata(fps=a.fps)
            prompt = PROMPT.format(lang=f"The speech is in: {a.lang}.\n" if a.lang else "",
                                   brief=f"The edit being made: {a.brief}\n" if a.brief else "")
            r = retry(lambda: client.models.generate_content(
                model=a.model, contents=[media, prompt],
                config={"response_mime_type": "application/json", "response_schema": SCHEMA}))
        finally:
            try:
                client.files.delete(name=up.name)
            except Exception as e:
                print(f"WARNING: could not delete the uploaded copy ({type(e).__name__}); Google removes it by itself later")
    try:
        d = json.loads(r.text)
    except (TypeError, ValueError):
        why = r.candidates[0].finish_reason if r.candidates else r.prompt_feedback
        raise SystemExit(f"GEMINI FAILED: no usable answer ({why}). For long videos, go range by range with --from/--to.")

    late = 0
    for m in d["moments"]:
        m["start"], m["end"] = seconds(m["start"]), seconds(m["end"])
        late += m["end"] > t1 - t0 + 1.5
        m["start"], m["end"] = round(m["start"] + t0, 2), round(m["end"] + t0, 2)
    d["model"], d["offset"] = a.model, t0
    name = f"feel_{t0:g}-{t1:g}" if part else "feel"
    (out / f"{name}.json").write_text(json.dumps(d, ensure_ascii=False, indent=1))
    L = [f"# How it feels ({a.model})", "", "Another model's impression. Times are approximate: take cut points from timeline.md and look.py.", ""]
    if late:
        L += [f"**{late} moments lie past the end of the video: its times are unreliable here.**", ""]
    if t0:
        L += [f"Table times are in the full video. Times inside the sentences below count from {t0:g}s.", ""]
    L += [f"- Overall: {d['overall']}", f"- Music: {d['music'] or 'none'}", f"- Peak: {d['peak']}",
          *[f"- Hook: {h}" for h in d["hooks"]], *[f"- Unsure: {u}" for u in d["unsure"]], "",
          "| time | * | seen | speech | voice | sound | feeling |", "|---|---|---|---|---|---|---|"]
    cell = lambda s: str(s).replace("|", "/").replace("\n", " ")
    L += [f"| {fmt(m['start'])}-{fmt(m['end'])} | {m['strength']} | " +
          " | ".join(cell(m[k]) for k in ("seen", "speech", "voice", "sound", "feeling")) + " |" for m in d["moments"]]
    (out / f"{name}.md").write_text("\n".join(L) + "\n")
    print(f"{out}/{name}.md")


main()
