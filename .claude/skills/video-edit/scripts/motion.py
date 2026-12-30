"""Transitions and beat pulses, drawn frame by frame with real motion blur.

A transition is two halves: the outgoing shot accelerates away, the incoming one arrives with the same
motion and settles. The cut itself sits at top speed, where the eye can't see it.
"""
import subprocess

import cv2
import numpy as np

OUT, IN = 5, 8          # frames at 30 fps: leave fast, settle a little slower
#        name        move x,y  zoom (out, in)  turn (degrees)
TRANSITIONS = {
    "whip_left":  ((-1.1, 0), (1, 1), 0),
    "whip_right": ((1.1, 0), (1, 1), 0),
    "whip_up":    ((0, -1.1), (1, 1), 0),
    "whip_down":  ((0, 1.1), (1, 1), 0),
    "zoom_in":    ((0, 0), (3.2, 0.42), 0),
    "zoom_out":   ((0, 0), (0.42, 3.2), 0),
    "spin":       ((0, 0), (1.9, 1.9), 100),
    "spin_back":  ((0, 0), (1.9, 1.9), -100),
    "flash":      ((0, 0), (1.12, 1.18), 0),
}


def state(x, n, fps, tin, tout, pulses, amount):
    """Camera at (fractional) frame x -> dx, dy, zoom, angle, light."""
    dx = dy = ang = light = 0.0
    z = 1.0
    k = fps / 30
    for name, u, side in ((tin, 1 - x / (IN * k), 1), (tout, 1 - (n - x) / (OUT * k), 0)):
        if not name or u <= 0:
            continue
        (mx, my), zs, turn = TRANSITIONS[name]
        e = min(u, 1) ** 3
        s = -1 if side else 1           # arrive from the opposite side, so the movement carries through
        dx, dy, ang = dx + s * mx * e, dy + s * my * e, ang + s * turn * e
        z *= zs[side] ** e
        if name == "flash":
            light += e
    for p in pulses:
        d = x / fps - p
        if 0 <= d < 0.6:
            z *= 1 + amount * np.exp(-d / 0.11)
    return dx, dy, z, ang, light


def animate(src, dst, W, H, fps, tin, tout, pulses, amount, preset):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(src), "-f", "rawvideo", "-pix_fmt", "bgr24", "-"],
                         capture_output=True, check=True).stdout
    F = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3)
    enc = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}",
                            "-r", str(fps), "-i", "-", "-c:v", "libx264", "-preset", preset, "-crf", "14",
                            "-pix_fmt", "yuv420p", str(dst)], stdin=subprocess.PIPE)
    n = len(F)
    for i, f in enumerate(F):
        a, b = (state(i + q, n, fps, tin, tout, pulses, amount) for q in (0, 0.8))
        travel = max(abs(a[0] - b[0]) * W, abs(a[1] - b[1]) * H, abs(np.log(a[2] / b[2])) * W / 2, abs(a[3] - b[3]) * W / 90)
        subs = int(np.clip(travel / 5, 1, 48))
        acc = np.zeros((H, W, 3), np.float32)
        for j in range(subs):
            dx, dy, z, ang, _ = state(i + 0.8 * j / subs, n, fps, tin, tout, pulses, amount)
            if (dx, dy, z, ang) == (0, 0, 1, 0):
                acc += f
                continue
            M = cv2.getRotationMatrix2D((W / 2, H / 2), ang, z)
            M[0, 2] += dx * W
            M[1, 2] += dy * H
            acc += cv2.warpAffine(f, M, (W, H), flags=cv2.INTER_CUBIC if subs == 1 else cv2.INTER_LINEAR,
                                  borderMode=cv2.BORDER_REFLECT_101)
        acc /= subs
        if a[4] > 0:                    # overexpose: highlights bloom first, faces last
            acc = acc * (1 + 2.2 * a[4]) + 150 * a[4] ** 2
        enc.stdin.write(np.clip(acc, 0, 255).astype(np.uint8).tobytes())
    enc.stdin.close()
    if enc.wait():
        raise SystemExit("motion pass failed")
