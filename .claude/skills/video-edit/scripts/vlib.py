"""Shared helpers: ffmpeg wrappers, probing, contact sheets."""
import json, subprocess
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

IMAGE_EXT = {".png", ".jpg", ".jpeg", ".webp", ".bmp"}


def run(cmd, **kw):
    p = subprocess.run([str(c) for c in cmd], capture_output=True, **kw)
    if p.returncode:
        raise SystemExit(f"FAILED: {' '.join(map(str, cmd))[:1500]}\n{p.stderr.decode(errors='replace')[-2500:]}")
    return p


def is_image(path):
    return Path(path).suffix.lower() in IMAGE_EXT


def probe(path):
    if not Path(path).exists():
        raise SystemExit(f"File not found: {path}")
    d = json.loads(run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", path]).stdout)
    v = next((s for s in d["streams"] if s["codec_type"] == "video"
              and not s.get("disposition", {}).get("attached_pic")), None)
    a = next((s for s in d["streams"] if s["codec_type"] == "audio"), None)
    info = {"path": str(path), "duration": float(d["format"].get("duration") or 0),
            "has_video": bool(v), "has_audio": bool(a)}
    if v:
        n, m = map(int, v["avg_frame_rate"].split("/"))
        w, h = v["width"], v["height"]
        rot = next((int(s["rotation"]) for s in v.get("side_data_list", []) if "rotation" in s), 0)
        if rot % 180:
            w, h = h, w                      # phones store portrait video as rotated landscape
        info.update(width=w, height=h, fps=round(n / m, 3) if m else 30.0,
                    hdr=v.get("color_transfer") in ("arib-std-b67", "smpte2084"))
    return info


def read_audio(path, sr, channels=1, extra=()):
    raw = run(["ffmpeg", "-v", "error", *extra, "-i", path, "-vn", "-ac", channels, "-ar", sr,
               "-f", "f32le", "-"]).stdout
    x = np.frombuffer(raw, np.float32)
    return x if channels == 1 else x.reshape(-1, channels)


def fmt(t):
    return f"{int(t // 60)}:{t % 60:05.2f}"


def _grab(path, t, w):
    p = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{max(t, 0):.3f}", "-i", str(path), "-frames:v", "1",
                        "-vf", f"scale={w}:-2", "-f", "image2pipe", "-c:v", "png", "-"], capture_output=True)
    return Image.open(BytesIO(p.stdout)).convert("RGB") if p.stdout else None


def contact_sheets(path, times, out_prefix, marks=()):
    """Tile frames at `times` into labelled sheets. Times in `marks` (cuts) get a red label."""
    info = probe(path)
    portrait = info["height"] > info["width"]
    cols, rows, w = (6, 2, 256) if portrait else (4, 4, 384)
    marks = {round(m, 3) for m in marks}
    with ThreadPoolExecutor(4) as ex:
        frames = list(ex.map(lambda t: _grab(path, t, w), times))
    got = [(t, f) for t, f in zip(times, frames) if f]
    font, files = ImageFont.load_default(size=20), []
    for i in range(0, len(got), cols * rows):
        chunk = got[i:i + cols * rows]
        h = chunk[0][1].height
        sheet = Image.new("RGB", (cols * (w + 4), -(-len(chunk) // cols) * (h + 4)), "black")
        d = ImageDraw.Draw(sheet)
        for j, (t, f) in enumerate(chunk):
            x, y = (j % cols) * (w + 4), (j // cols) * (h + 4)
            sheet.paste(f, (x, y))
            cut = round(t, 3) in marks
            label = ("CUT " if cut else "") + fmt(t)
            d.rectangle([x, y, x + d.textlength(label, font=font) + 10, y + 26], fill="#c00" if cut else "black")
            d.text((x + 5, y + 1), label, font=font, fill="white")
        out = Path(f"{out_prefix}_{len(files) + 1:02d}.jpg")
        out.parent.mkdir(parents=True, exist_ok=True)
        sheet.save(out, quality=88)
        files.append(str(out))
    return files
