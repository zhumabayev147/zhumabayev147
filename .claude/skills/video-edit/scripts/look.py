#!/usr/bin/env python3
"""Look closely at part of a video.
  look.py clip.mp4 --from 12 --to 15 --fps 8 -o work/look      dense contact sheet of a range
  look.py final.mp4 --at 3.2,7.85 -o work/check                full-size stills at exact times
"""
import argparse
from vlib import _grab, contact_sheets, probe

p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
p.add_argument("video")
p.add_argument("--from", dest="a", type=float, default=0)
p.add_argument("--to", dest="b", type=float)
p.add_argument("--fps", type=float, default=2)
p.add_argument("--at", help="comma-separated seconds")
p.add_argument("-o", "--out", default="look", help="output path prefix")
a = p.parse_args()
info = probe(a.video)
if a.at:
    import pathlib
    pathlib.Path(a.out).parent.mkdir(parents=True, exist_ok=True)
    for t in map(float, a.at.split(",")):
        im = _grab(a.video, t, min(info["width"], 1080))
        if im is None:
            print(f"no frame at {t}s (video is {info['duration']:.2f}s)")
            continue
        im.save(f"{a.out}_{t:.2f}.jpg", quality=90)
        print(f"{a.out}_{t:.2f}.jpg")
else:
    end = min(a.b or info["duration"], info["duration"] - 0.02)
    n = int((end - a.a) * a.fps) + 1
    if n > 200:
        raise SystemExit(f"{n} frames is too many to look at; narrow the range or lower --fps")
    print("\n".join(contact_sheets(a.video, [a.a + i / a.fps for i in range(n)], a.out)))
