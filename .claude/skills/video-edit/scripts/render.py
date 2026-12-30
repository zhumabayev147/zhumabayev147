#!/usr/bin/env python3
"""Render an edit plan (edit.json) to a finished video. Format: references/edit-format.md

  render.py edit.json -o out.mp4 [--preview] [--check]
--check validates only; --preview is half size and fast.
"""
import argparse, json, re, subprocess, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
from vlib import is_image, probe, read_audio, run

SR = 48000
GRADES = {
    "none": "",
    "punchy": "eq=contrast=1.12:saturation=1.22:brightness=0.01,unsharp=5:5:0.5",
    "cinematic": "curves=all='0/0.02 0.25/0.21 0.75/0.79 1/0.97',colorbalance=rs=-0.05:bs=0.07:rh=0.06:bh=-0.05,eq=saturation=1.05",
    "warm": "colorbalance=rm=0.06:bm=-0.05:rh=0.04:bh=-0.04,eq=saturation=1.08:contrast=1.04",
    "cold": "colorbalance=rm=-0.05:bm=0.07,eq=saturation=0.9:contrast=1.06",
    "dark": "curves=all='0/0 0.4/0.3 1/0.93',eq=saturation=0.8,vignette=PI/4.5",
    "vivid": "eq=gamma=1.3:contrast=1.14:saturation=1.45,unsharp=5:5:0.7",
    "bw": "hue=s=0,eq=contrast=1.2",
}
FX = {"flash", "shake", "whip", "glitch", "fade_in", "fade_out", "dip_in", "dip_out"}
TRANSITIONS = {"whip_left", "whip_right", "whip_up", "whip_down", "zoom_in", "zoom_out", "spin", "spin_back", "flash"}
SFX = {"whoosh", "impact", "riser", "pop", "click"}
CLIP_KEYS = {"src", "start", "end", "speed", "zoom", "ease", "focus", "focus_to", "fit", "fx", "grade", "volume",
             "freeze", "smooth", "picture", "sfx", "captions", "gamma", "note", "in", "out", "zoom_at"}


# ---------- plan ----------
def load(path):
    path = Path(path).resolve()
    e = json.loads(path.read_text())
    errs, warns = [], []
    src = {}
    for k, s in e.get("sources", {}).items():
        s = {"path": s} if isinstance(s, str) else dict(s)
        s["path"] = str((path.parent / s["path"]).resolve())
        s["info"] = probe(s["path"])
        s["image"] = is_image(s["path"])
        s["words"] = []
        if s.get("analysis"):
            f = (path.parent / s["analysis"] / "transcript.json").resolve()
            if f.exists():
                s["words"] = json.loads(f.read_text())["words"]
            else:
                warns.append(f"source {k}: no transcript.json, so no captions from it")
        src[k] = s
    if not src or not e.get("clips"):
        raise SystemExit("edit.json needs 'sources' and 'clips'")
    o = e.setdefault("output", {})
    first = next(iter(src.values()))["info"]
    o.setdefault("width", first["width"]), o.setdefault("height", first["height"]), o.setdefault("fps", 30)
    t = 0.0
    for i, c in enumerate(e["clips"]):
        c.setdefault("src", next(iter(src)))
        tag = f"clip {i}"
        if bad := set(c) - CLIP_KEYS:
            errs.append(f"{tag}: unknown keys {sorted(bad)}")
        if c["src"] not in src:
            errs.append(f"{tag}: unknown source {c['src']}")
            continue
        s = src[c["src"]]
        c["fx"] = [c["fx"]] if isinstance(c.get("fx"), str) else c.get("fx", [])
        if bad := set(c["fx"]) - FX:
            errs.append(f"{tag}: unknown fx {sorted(bad)}; have {sorted(FX)}")
        for k in ("in", "out"):
            if c.get(k) and c[k] not in TRANSITIONS:
                errs.append(f"{tag}: unknown transition {c[k]}; have {sorted(TRANSITIONS)}")
        if c.get("sfx") and c["sfx"] not in SFX:
            errs.append(f"{tag}: unknown sfx {c['sfx']}; have {sorted(SFX)}")
        if c.get("grade", "none") not in GRADES:
            errs.append(f"{tag}: unknown grade {c['grade']}; have {sorted(GRADES)}")
        c["speed"] = float(c.get("speed", 1))
        a, b = c.get("start", 0), c.get("end")
        if b is None or b <= a or c["speed"] <= 0:
            errs.append(f"{tag}: needs start < end and speed > 0")
            continue
        if not s["image"] and b > s["info"]["duration"] + 0.05:
            errs.append(f"{tag}: end {b} is past the end of {c['src']} ({s['info']['duration']:.2f}s)")
        p = c.get("picture")
        if p:
            q = src.get(p.get("src"))
            if not q:
                errs.append(f"{tag}: picture needs a known 'src'")
            elif not q["image"] and p.get("start", 0) + (b - a) / c["speed"] > q["info"]["duration"] + 0.05:
                errs.append(f"{tag}: picture runs past the end of {p['src']}")
        c["start"] = a
        c["frames"] = max(1, round((b - a) / c["speed"] * o["fps"]))
        c["hold"] = round(c.get("freeze", 0) * o["fps"])
        c["at"], c["len"] = t, (c["frames"] + c["hold"]) / o["fps"]
        t += c["len"]
        if c.get("volume", 1) > 0:
            prev, nxt = (e["clips"][i - 1] if i else {}), (e["clips"][i + 1] if i + 1 < len(e["clips"]) else {})
            for edge, x in (("start", a), ("end", b)):
                # two adjoining clips that continue the same take do not cut the word
                if edge == "start" and prev.get("src") == c["src"] and abs(prev.get("end", -9) - a) < 0.02:
                    continue
                if edge == "end" and nxt.get("src", c["src"]) == c["src"] and abs(nxt.get("start", -9) - b) < 0.02:
                    continue
                for w in s["words"]:
                    if w["start"] + 0.05 < x < w["end"] - 0.05:
                        fix = w["start"] - 0.05 if edge == "start" else w["end"] + 0.08
                        warns.append(f"{tag}: {edge} {x} cuts through the word '{w['w']}' "
                                     f"({w['start']}-{w['end']}); try {fix:.2f}")
    if e.get("grade", "none") not in GRADES:
        errs.append(f"unknown grade {e['grade']}; have {sorted(GRADES)}")
    for x in e.get("sfx", []):
        if x.get("type") not in SFX and not x.get("path"):
            errs.append(f"sfx {x}: type must be one of {sorted(SFX)}, or give a path")
    for k in ("start", "end", "text"):
        errs += [f"text {i}: missing {k}" for i, x in enumerate(e.get("texts", [])) if k not in x]
    e["duration"], e["src"], e["dir"] = t, src, path.parent
    if len([c for c in e["clips"] if "flash" in c.get("fx", [])]) > max(3, t / 2):
        warns.append("many flashes: tiring to watch, and unsafe for photosensitive viewers above 3 per second")
    return e, errs, warns


# ---------- picture ----------
def hdr_fix(info):
    if not info.get("hdr"):
        return []
    return ["zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,"
            "zscale=t=bt709:m=bt709:r=tv,format=yuv420p"]


def video_filter(e, c, info, W, H):
    fps, n = e["output"]["fps"], c["frames"] + c["hold"]
    f = hdr_fix(info)
    speed = c["speed"]
    f.append(f"setpts=(PTS-STARTPTS)/{speed}")
    if c.get("smooth") and speed < 1:
        f.append(f"minterpolate=fps={fps}:mi_mode=mci:mc_mode=aobmc:vsbmc=1")
    f.append(f"fps={fps}")
    fx, fy = c.get("focus", [0.5, 0.5])
    gx, gy = c.get("focus_to", [fx, fy])
    prog = f"min(n/{max(n - 1, 1)},1)"
    X, Y = f"({fx}+({gx}-{fx})*{prog})", f"({fy}+({gy}-{fy})*{prog})"
    fit = c.get("fit", e.get("fit", "crop"))
    chain = ",".join(f)
    if fit == "blur":
        chain += (f",split[a][b];[a]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},"
                  f"gblur=sigma={W / 36:.0f},eq=brightness=-0.12[bg];"
                  f"[b]scale={W}:{H}:force_original_aspect_ratio=decrease:force_divisible_by=2:flags=lanczos[fg];"
                  f"[bg][fg]overlay=(W-w)/2:(H-h)/2,setsar=1")
    else:   # crop so the focus point sits mid-frame wherever the picture is wide or tall enough
        chain += (f",scale={W}:{H}:force_original_aspect_ratio=increase:force_divisible_by=2:flags=lanczos,"
                  f"crop={W}:{H}:x='clip(iw*{X}-ow/2,0,iw-ow)':y='clip(ih*{Y}-oh/2,0,ih-oh)',setsar=1")
    post = [f"tpad=stop=-1:stop_mode=clone,trim=end_frame={n}"]
    z = c.get("zoom", 1)
    z0, z1 = z if isinstance(z, list) else (z, z)
    shake = "shake" in c["fx"]
    if z0 != 1 or z1 != 1 or shake:
        q = f"min(on/{max(n - 1, 1)},1)"
        ease = {"linear": q, "out": f"(1-pow(1-{q},3))", "in": f"pow({q},3)",
                "punch": f"(1-exp(-on/{fps * 0.05:.2f}))"}[c.get("ease", "linear")]
        Z = f"(({z0}+({z1}-{z0})*{ease})*{1.06 if shake else 1})"
        dx = dy = "0"
        if shake:   # decaying kick of about 0.4 s
            k = f"exp(-on/{fps * 0.13:.2f})"
            dx, dy = f"W*0.022*sin(on*2.7)*{k}", f"H*0.016*cos(on*3.3)*{k}"
        # in crop mode the focus is already centred unless the crop hit an edge
        px, py = c.get("zoom_at") or ((0.5, 0.5) if fit == "blur" else screen_focus(info, W, H, fx, fy))
        l = f"clip((W-W/{Z})*{px}+{dx},0,W-W/{Z})"
        t = f"clip((H-H/{Z})*{py}+{dy},0,H-H/{Z})"
        r, b = f"{l}+W/{Z}", f"{t}+H/{Z}"
        post.append(f"perspective=x0='{l}':y0='{t}':x1='{r}':y1='{t}':x2='{l}':y2='{b}':x3='{r}':y3='{b}'"
                    ":interpolation=cubic:sense=source:eval=frame")
    if e.get("clean"):      # calm compression noise before the grade sharpens it
        post.append("hqdn3d=1.2:1.2:4:4")
    if c.get("gamma"):
        post.append(f"eq=gamma={c['gamma']}")
    if g := GRADES[c.get("grade", e.get("grade", "none"))]:
        post.append(g)
    if "whip" in c["fx"]:
        post.append(f"gblur=sigma={W / 20:.0f}:sigmaV=0.5:enable='lt(n,2)',gblur=sigma={W / 50:.0f}:sigmaV=0.5:enable='between(n,2,4)'")
    if "glitch" in c["fx"]:
        s = max(4, W // 90)
        post.append(f"format=gbrp,rgbashift=rh=-{s}:bh={s}:gv=2:enable='lt(n,5)'")
    post.append("format=yuv420p")
    if "flash" in c["fx"]:
        post.append("fade=t=in:s=0:n=4:c=white")
    if "dip_in" in c["fx"]:
        post.append("fade=t=in:st=0:d=0.45")
    if "dip_out" in c["fx"]:
        post.append(f"fade=t=out:st={max(n / fps - 0.3, 0):.3f}:d=0.28")
    if "fade_in" in c["fx"]:
        post.append("fade=t=in:st=0:d=0.5")
    if "fade_out" in c["fx"]:
        post.append(f"fade=t=out:st={max(n / fps - 0.7, 0):.3f}:d=0.7")
    return chain + "," + ",".join(post)


def screen_focus(info, W, H, fx, fy):
    """Where the source's focus point lands on screen after the crop (0-1)."""
    s = max(W / info["width"], H / info["height"])
    iw, ih = info["width"] * s, info["height"] * s
    x = (iw * fx - min(max(iw * fx - W / 2, 0), iw - W)) / W
    y = (ih * fy - min(max(ih * fy - H / 2, 0), ih - H)) / H
    return round(x, 4), round(y, 4)


def render_clip(e, i, W, H, tmp, preset):
    c = e["clips"][i]
    p = c.get("picture")
    s = e["src"][p["src"] if p else c["src"]]
    c2 = dict(c, speed=p.get("speed", 1)) if p else c
    start = p.get("start", 0) if p else c["start"]
    need = c["frames"] / e["output"]["fps"] * c2["speed"]
    inp = (["-loop", "1", "-framerate", e["output"]["fps"], "-t", need + 1] if s["image"]
           else ["-ss", f"{start:.3f}", "-t", f"{need + 0.1:.3f}"])
    # cap real frames at the clip's own length, so a freeze holds the intended frame
    chain = video_filter(e, c2, s["info"], W, H)
    chain = chain.replace(f"fps={e['output']['fps']},", f"fps={e['output']['fps']},trim=end_frame={c['frames']},", 1) \
        if not (c.get("smooth") and c2["speed"] < 1) else chain
    out = tmp / f"{i:04d}.mkv"
    run(["ffmpeg", "-y", "-v", "error", *inp, "-i", s["path"], "-an", "-filter_complex", f"[0:v]{chain}[v]",
         "-map", "[v]", "-frames:v", c["frames"] + c["hold"], "-r", e["output"]["fps"],
         "-c:v", "libx264", "-preset", preset, "-crf", "14" if preset == "ultrafast" else "5", out])
    pulse = e.get("pulse") or {}
    beats = [b - c["at"] for b in pulse.get("times", []) if c["at"] - 1e-3 <= b < c["at"] + c["len"] - 0.05]
    if c.get("in") or c.get("out") or beats:
        try:
            from motion import animate
        except ImportError:
            raise SystemExit("transitions and pulses need: pip install opencv-python-headless")
        moved = tmp / f"{i:04d}m.mkv"
        animate(out, moved, W, H, e["output"]["fps"], c.get("in"), c.get("out"), beats, pulse.get("amount", 0.05), preset)
        return moved
    return out


# ---------- text ----------
def ass_color(h):
    h = h.lstrip("#")
    return f"&H00{h[4:6]}{h[2:4]}{h[0:2]}".upper()


def ass_time(t):
    cs = max(0, round(t * 100))
    return f"{cs // 360000}:{cs // 6000 % 60:02d}:{cs // 100 % 60:02d}.{cs % 100:02d}"


def esc(s):
    return s.replace("\\", "/").replace("{", "(").replace("}", ")").replace("\n", r"\N")


def output_words(e):
    """Move each spoken word from source time to its place in the edit."""
    out = []
    for i, c in enumerate(e["clips"]):
        if c.get("captions") is False or c.get("volume", 1) == 0:
            continue
        for w in e["src"][c["src"]]["words"]:
            if c["start"] <= (w["start"] + w["end"]) / 2 < c["end"] and w["w"]:
                t = lambda x: c["at"] + (min(max(x, c["start"]), c["end"]) - c["start"]) / c["speed"]
                out.append({"w": w["w"], "start": t(w["start"]), "end": t(w["end"]),
                            # words must not linger over a dip to black
                            "until": c["at"] + c["len"] - 0.15 if "dip_out" in c["fx"] else 1e9, "color": w.get("color")})
    return out


def write_ass(e, W, H, path):
    cap = e.get("captions") or {}
    font, color, hi = cap.get("font", "Inter"), cap.get("color", "#FFFFFF"), cap.get("highlight", "#FFD60A")
    unit = min(W, H)
    size = unit * cap.get("size", 0.085 if H > W else 0.065)
    out, cy = size * 0.09, H * cap.get("y", 0.70 if H > W else 0.86)
    head = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding
Style: S,{font},{size:.0f},{ass_color(color)},&H0,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,{out:.1f},{out / 2:.1f},5,{W * .08:.0f},{W * .08:.0f},0,1

[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
"""
    ev = []

    def add(layer, a, b, text):
        if b - a > 0.01:
            ev.append(f"Dialogue: {layer},{ass_time(a)},{ass_time(b)},S,,0,0,0,,{text}")

    def glow(layer, a, b, body, sz, y, tail=""):
        """Bright letters over a soft halo of their own colour. body(True) is the halo pass."""
        base = rf"\pos({W / 2:.0f},{H * y:.0f})\fs{sz:.0f}\shad0{tail}"
        add(layer, a, b, "{" + base + rf"\bord{sz * .16:.1f}\blur{sz * .2:.1f}" + "}" + body(True))
        add(layer + 1, a, b, "{" + base + rf"\bord{sz * .03:.1f}\blur1" + "}" + body(False))

    def neon(x, sz, y):
        """A neon sign switching on: letters catch one by one, colours split for a moment, then it hums and drifts wider."""
        a, b, c = x["start"], x["end"], ass_color(x.get("color", "#FF1020"))
        hot = "&H" + "".join(f"{round(v + (255 - v) * .42):02X}" for v in bytes.fromhex(c[4:10]))   # core stays lighter than its halo
        L, cx, cy_ = round((b - a) * 1000), W / 2, H * y
        drift = rf"\q2\fs{sz:.0f}\shad0\fsp{sz * .02:.1f}\t(0,{L},\fsp{sz * .13:.1f})"
        land = r"\fscx128\fscy128\t(0,150,0.5,\fscx100\fscy100)"
        n = len(x["text"])
        order = sorted(range(n), key=lambda i: (i * 7 + 3) % n)     # scattered, but the same every render

        def letters(alpha):
            out = []
            for i, ch in enumerate(x["text"]):
                k = 18 * order.index(i)
                on = rf"\alpha&HFF&\t({k},{k + 25},\alpha{alpha})\t({k + 50},{k + 65},\alpha&HD0&)\t({k + 80},{k + 105},\alpha{alpha})"
                out.append("{" + on + "}" + esc(ch))
            return "".join(out)

        hum = "".join(rf"\t({t},{t + 30},\blur{sz * .10:.1f})\t({t + 45},{t + 110},\blur{sz * .34:.1f})" for t in (430, 560, 1010) if t + 110 < L)
        p = rf"\pos({cx:.0f},{cy_:.0f})\fad(0,170)"
        add(3, a, b, "{" + p + drift + land + rf"\1c{c}\3c{c}\bord{sz * .20:.1f}\blur{sz * .34:.1f}{hum}" + "}" + letters("&H78&"))
        add(4, a, b, "{" + p + drift + land + rf"\1c{c}\3c{c}\bord{sz * .05:.1f}\blur{sz * .08:.1f}" + "}" + letters("&H20&"))
        for t0, t1, off in ((0, .05, .16), (.05, .10, -.10), (.10, .16, .06), (b - a - .13, b - a - .07, .08), (b - a - .07, b - a, -.14)):
            for col, s in (("&H00FFE000", 1), ("&H002010FF", -1)):       # cyan one way, red the other
                add(5, a + t0, a + t1, "{" + rf"\pos({cx + s * off * sz:.0f},{cy_ + off * sz * .15:.0f})\q2\fs{sz:.0f}\shad0\bord0\blur1"
                    rf"\fsp{sz * (.02 if t0 < .5 else .12):.1f}\alpha&H50&\1c{col}" + "}" + esc(x["text"]))
        # crisp face, slightly hotter than the glow, so it reads as a light source
        add(6, a, b, "{" + p + drift + land + r"\bord0\blur0.6\1c&HD8D8FF&\t(120,420,\1c" + hot + "&" + ")}" + letters("&H00&"))
        # one outline ripples outwards on the hit
        add(2, a, a + .42, "{" + rf"\pos({cx:.0f},{cy_:.0f})\q2\fs{sz:.0f}\shad0\1a&HFF&\3c{c}\3a&H50&\bord{sz * .02:.1f}\blur1.5"
            r"\t(0,420,0.6,\fscx165\fscy165\3a&HFF&)" + "}" + esc(x["text"]))

    if cap:
        words = output_words(e)
        per, maxc, up = cap.get("words", 3), cap.get("max_chars", 18 if H > W else 36), cap.get("upper", False)
        groups, g = [], []
        for w in words:
            if g and (len(g) >= per or w["start"] - g[-1]["end"] > 0.5 or g[-1]["w"][-1] in ".!?…"
                      or len(" ".join(x["w"] for x in g)) + len(w["w"]) + 1 > maxc):
                groups.append(g)
                g = []
            g.append(w)
        groups += [g] if g else []
        pos = rf"\pos({W / 2:.0f},{cy:.0f})"
        for gi, g in enumerate(groups):
            limit = groups[gi + 1][0]["start"] if gi + 1 < len(groups) else e["duration"]
            end = min(g[-1]["end"] + (0.45 if cap.get("style") == "glow" else 0.25), limit, g[-1]["until"])
            if cap.get("style") == "glow":      # words fade in one by one and stay
                t0 = g[0]["start"]

                def body(halo):
                    out = []
                    for x in g:
                        k, c = round((x["start"] - t0) * 1000), ass_color(x["color"] or color)
                        edge = c if halo else "&H00202020"
                        a = "&H70&" if halo else "&H00&"
                        t = esc(x["w"]).upper() if up else esc(x["w"])
                        out.append(rf"{{\1c{c}&\3c{edge}&\alpha&HFF&\t({k},{k + 160},\alpha{a})}}{t}")
                    return r"\h ".join(out)     # halos eat into a single space
                glow(1, t0, end, body, size, cy / H, r"\fad(0,180)" + rf"\frz{cap.get('tilt', 0)}")
                continue
            for k, w in enumerate(g):
                a = w["start"]
                b = g[k + 1]["start"] if k + 1 < len(g) else end
                txt = " ".join(
                    (rf"{{\1c{ass_color(hi)}&}}{esc(x['w'])}{{\1c{ass_color(color)}&}}"
                     if j == k and cap.get("style", "pop") == "pop" else esc(x["w"])) for j, x in enumerate(g))
                txt = re.sub(r"(\{[^}]*\})|([^{]+)", lambda m: m[1] or m[2].upper(), txt) if up else txt
                pop = r"\fscx82\fscy82\t(0,90,\fscx100\fscy100)" if k == 0 else ""
                add(1, a, b, "{" + pos + pop + "}" + txt)
    for x in e.get("texts", []):
        y = {"top": 0.16, "center": 0.5, "bottom": 0.82}.get(x.get("pos", "center"), x.get("pos", 0.5))
        sz = unit * x.get("size", 0.12)
        if x.get("anim") == "neon":
            neon(x, sz, y)
            continue
        if x.get("anim") == "glow":
            c = ass_color(x.get("color", "#FFFFFF"))
            glow(3, x["start"], x["end"], lambda halo: rf"{{\1c{c}&\3c{c if halo else '&H00202020'}&"
                 rf"\1a{'&H70&' if halo else '&H00&'}\3a{'&H70&' if halo else '&H00&'}}}" + esc(x["text"]), sz, y,
                 (r"\q2\fscx135\fscy135\t(0,130,\fscx100\fscy100)\fad(40,120)" if x.get("hit") else r"\fad(300,250)")
                 + rf"\frz{x.get('tilt', 0)}")
            continue
        anim = {"pop": r"\fscx70\fscy70\t(0,110,\fscx105\fscy105)\t(110,190,\fscx100\fscy100)",
                "fade": r"\fad(250,250)", "none": "",
                "slam": r"\fscx190\fscy190\alpha&H90&\t(0,110,\fscx100\fscy100\alpha&H00&)"}[x.get("anim", "pop")]
        add(2, x["start"], x["end"], rf"{{\pos({W / 2:.0f},{H * y:.0f})\fs{sz:.0f}\bord{sz * .07:.1f}"
            rf"\1c{ass_color(x.get('color', '#FFFFFF'))}&{anim}}}" + esc(x["text"]))
    path.write_text(head + "\n".join(ev) + "\n", encoding="utf-8")
    if ev:
        m = subprocess.run(["fc-match", "-f", "%{family}", font], capture_output=True, text=True).stdout
        if font.lower() not in m.lower():
            print(f"WARNING: font '{font}' is not installed; '{m}' is used instead. Check the letters in a still.")
    return len(ev)


# ---------- sound ----------
def make_sfx(kind):
    rng = np.random.default_rng(7)

    def noise(n, lo, hi):   # lo/hi may sweep over time: overlap-add of band-limited blocks
        y, B = np.zeros(n + 4096), 2048
        win, fr = np.hanning(B), np.fft.rfftfreq(B, 1 / SR)
        for i in range(0, n, B // 2):
            p = i / n
            S = np.fft.rfft(rng.standard_normal(B))
            y[i:i + B] += np.fft.irfft(S * ((fr > lo(p)) & (fr < hi(p)))) * win
        return y[:n]

    def norm(y, g):
        return (y / np.abs(y).max() * g).astype(np.float32)

    if kind == "whoosh":            # loudest at 0.18 s, which is placed on the cut
        t = np.arange(int(.45 * SR)) / SR
        return norm(noise(len(t), lambda p: 200 + 900 * p, lambda p: 1200 + 6000 * np.sin(np.pi * min(p * 1.2, 1)))
                    * np.exp(-((t - .18) / .085) ** 2), .5), .18
    if kind == "impact":
        t = np.arange(int(1.1 * SR)) / SR
        f = 38 + 85 * np.exp(-t * 16)
        y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.5)
        return norm(y + .35 * noise(len(t), lambda p: 60, lambda p: 2500) * np.exp(-t * 28), .8), 0.0
    if kind == "riser":             # ends on its time
        t = np.arange(int(1.5 * SR)) / SR / 1.5
        y = noise(len(t), lambda p: 300 + 2500 * p, lambda p: 1500 + 9000 * p)
        y += .5 * np.sin(2 * np.pi * np.cumsum(180 + 700 * t ** 2) / SR)
        return norm(y * t ** 2.2, .4), 1.5
    t = np.arange(int(.09 * SR)) / SR
    if kind == "pop":
        return norm(np.sin(2 * np.pi * np.cumsum(900 - 5500 * t) / SR) * np.exp(-t * 45), .4), 0.0
    return norm(noise(len(t), lambda p: 1500, lambda p: 9000) * np.exp(-t * 160), .35), 0.0


def tempo(speed):
    out = []
    while speed < 0.5:
        out.append("atempo=0.5")
        speed /= 0.5
    return ",".join(out + [f"atempo={speed:.5f}"])


def build_audio(e, path):
    N = round(e["duration"] * SR)
    voice, fxs = np.zeros((N, 2), np.float32), np.zeros((N, 2), np.float32)

    def put(buf, y, at):
        i = round(at * SR)
        if i < 0:
            y, i = y[-i:], 0
        y = y[:max(N - i, 0)]
        buf[i:i + len(y)] += y if y.ndim == 2 else y[:, None]

    def sfx(kind, at, vol):
        y, lead = make_sfx(kind)
        put(fxs, y * vol, at - lead)

    for c in e["clips"]:
        s, vol = e["src"][c["src"]], c.get("volume", 1)
        if s["info"]["has_audio"] and not s["image"] and vol > 0:
            dur = c["end"] - c["start"]
            raw = run(["ffmpeg", "-v", "error", "-ss", f"{c['start']:.3f}", "-t", f"{dur:.3f}", "-i", s["path"], "-vn",
                       *(["-af", tempo(c["speed"])] if c["speed"] != 1 else []),
                       "-ac", 2, "-ar", SR, "-f", "f32le", "-"]).stdout
            y = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()[:round(c["frames"] / e["output"]["fps"] * SR)]
            k = min(240, len(y) // 2)       # 5 ms fades: no clicks at the cuts
            if k:
                r = np.linspace(0, 1, k)[:, None]
                y[:k] *= r
                y[-k:] *= r[::-1]
            if e.get("isolate_voice") or c.get("isolate_voice"):    # film sound only while someone speaks
                tt, g = c["start"] + np.arange(len(y)) / SR * c["speed"], np.full(len(y), 0.0, np.float32)
                for w in s["words"]:
                    a, b = w["start"] - 0.08, w["end"] + 0.16
                    g = np.maximum(g, np.interp(tt, [a - 0.08, a, b, b + 0.25], [0, 1, 1, 0]).astype(np.float32))
                y *= g[:, None]
            put(voice, y * vol, c["at"])
        if c.get("sfx"):
            sfx(c["sfx"], c["at"], e.get("sfx_volume", 0.7))
    for x in e.get("sfx", []):
        if x.get("path"):
            put(fxs, read_audio(e["dir"] / x["path"], SR, 2) * x.get("volume", .7), x["at"])
        else:
            sfx(x["type"], x["at"], x.get("volume", e.get("sfx_volume", 0.7)))
    mix = voice + fxs
    m = e.get("music")
    if m:
        y = read_audio(e["dir"] / m["path"], SR, 2)[round(m.get("start", 0) * SR):]
        lead = round(m.get("at", 0) * SR)
        if m.get("loop") and len(y):
            y = np.tile(y, (-(-(N - lead) // len(y)), 1))
        bed = np.zeros((N, 2), np.float32)
        y = y[:max(N - lead, 0)]
        bed[lead:lead + len(y)] = y
        if lead + len(y) < N - SR // 2:
            print(f"WARNING: music ends at {(lead + len(y)) / SR:.1f}s but the edit is {e['duration']:.1f}s; set loop or shorten")
        gain = np.full(N, m.get("volume", 0.5), np.float32)
        if m.get("duck", True) and N > SR // 10:
            h = SR // 50
            n = -(-N // h)
            v = np.pad(voice.mean(1), (0, n * h - N)).reshape(n, h)
            rms = np.sqrt((v ** 2).mean(1))
            on = rms > max(0.12 * np.percentile(rms, 95), 0.004)
            env, g = np.empty(n), 0.0
            for i in range(n):              # fast down, slow back up
                g += ((1.0 if on[i:i + 4].any() else 0.0) - g) * (0.35 if on[i:i + 4].any() else 0.04)
                env[i] = g
            floor = m.get("duck_to", 0.3)
            gain *= np.interp(np.arange(N), np.arange(n) * h, 1 - (1 - floor) * env).astype(np.float32)
        if m.get("levels"):     # [[time, gain], ...] in edit time, joined by straight lines
            lt, lg = zip(*m["levels"])
            gain *= np.interp(np.arange(N) / SR, lt, lg).astype(np.float32)
        k = min(round(m.get("fade_out", 1.0) * SR), N)
        if k:
            gain[-k:] *= np.linspace(1, 0, k)
        mix += bed * gain[:, None]
    raw = path.with_suffix(".f32")
    mix.tofile(raw)
    src = ["-f", "f32le", "-ar", SR, "-ac", 2, "-i", raw]
    # one constant gain to -14 LUFS (platform level) keeps quiet/loud contrast; the limiter only catches peaks
    log = run(["ffmpeg", "-hide_banner", *src, "-af", "loudnorm=print_format=json", "-f", "null", "-"]).stderr.decode()
    I = float(re.search(r'"input_i" : "([-\w.]+)"', log)[1])
    gain = float(np.clip(e.get("loudness", -14) - I, -20, 24)) if np.isfinite(I) and I > -69 else 0
    run(["ffmpeg", "-y", "-v", "error", *src, "-af",
         f"volume={gain:.2f}dB,alimiter=limit=0.84:attack=2:release=60:level=0:latency=1", "-ar", SR, "-c:a", "pcm_s16le", path])


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("plan")
    p.add_argument("-o", "--out", default="out.mp4")
    p.add_argument("--preview", action="store_true")
    p.add_argument("--check", action="store_true")
    a = p.parse_args()
    e, errs, warns = load(a.plan)
    print("\n".join(f"WARNING: {w}" for w in warns))
    if errs:
        raise SystemExit("\n".join(f"ERROR: {x}" for x in errs))
    print(" #   out time       source              length")
    for i, c in enumerate(e["clips"]):
        print(f"{i:2d}  {c['at']:6.2f}-{c['at'] + c['len']:6.2f}  {c['src']} {c['start']:.2f}-{c['end']:.2f}  "
              f"{c['len']:.2f}s  {c.get('note', '')}")
    print(f"total {e['duration']:.2f}s")
    if a.check:
        return
    k = 0.5 if a.preview else 1
    W, H = (int(e["output"][d] * k) // 2 * 2 for d in ("width", "height"))
    with tempfile.TemporaryDirectory(dir=Path(a.out).resolve().parent) as tmp:
        tmp = Path(tmp)
        with ThreadPoolExecutor(2) as ex:
            parts = list(ex.map(lambda i: render_clip(e, i, W, H, tmp, "ultrafast" if a.preview else "veryfast"),
                                range(len(e["clips"]))))
        (tmp / "list.txt").write_text("".join(f"file '{q.name}'\n" for q in parts))
        build_audio(e, tmp / "mix.wav")
        n = write_ass(e, W, H, tmp / "text.ass")
        run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", 0, "-i", "list.txt", "-i", "mix.wav",
             *(["-vf", "ass=text.ass"] if n else []), "-map", "0:v", "-map", "1:a",
             "-c:v", "libx264", "-preset", "ultrafast" if a.preview else "slow", "-crf", 26 if a.preview else e["output"].get("crf", 18),
             "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "320k", "-movflags", "+faststart",
             Path(a.out).resolve()], cwd=tmp)
    i = probe(a.out)
    print(f"{a.out}: {i['width']}x{i['height']}, {i['duration']:.2f}s (planned {e['duration']:.2f}s), {n} text events")


main()
