# edit.json

Paths are relative to the file itself. Times are seconds. Only `sources` and `clips` are required.

```json
{
  "sources": {
    "a": {"path": "../input.mp4", "analysis": "a"},
    "b": "../city.jpg"
  },
  "output": {"width": 1080, "height": 1920, "fps": 30},
  "grade": "cinematic",
  "clips": [
    {"src": "a", "start": 41.2, "end": 43.0, "zoom": [1.0, 1.12], "focus": [0.45, 0.35], "note": "hook: the question"},
    {"src": "a", "start": 3.1, "end": 6.4, "fx": ["flash"], "sfx": "impact", "note": "back to the start"},
    {"src": "a", "start": 6.4, "end": 9.0, "picture": {"src": "b"}, "note": "voice goes on over the city"}
  ],
  "captions": {"words": 3},
  "texts": [{"text": "3 жыл бұрын", "start": 1.8, "end": 3.2, "pos": "top", "anim": "fade"}],
  "sfx": [{"type": "riser", "at": 1.8, "volume": 0.5}],
  "music": {"path": "../song.mp3", "start": 12.4, "volume": 0.5}
}
```

`analysis` is the folder from `analyze.py`; captions need it.

## Clip

| key | meaning |
|---|---|
| `src`, `start`, `end` | piece of the source; `end` is required (for an image: its length, from 0) |
| `speed` | 2 = twice as fast, 0.5 = slow motion. Voice changes tempo, not pitch; mute it when strongly slowed. Build a speed ramp from adjoining clips (1 → 2.5 → 0.4) |
| `smooth` | true: invents in-between frames for slow motion. Slow, and can smear hands or fast motion, so check it |
| `freeze` | seconds to hold the last frame, silent |
| `fit` | `crop` (fill the frame, default) or `blur` (whole picture over a blurred copy: group shots, screens, text). A top-level `fit` sets the default |
| `focus` | [x, y] of the subject in the source, 0-1 from top left. Sets both the crop and the zoom centre |
| `focus_to` | the crop glides there over the clip, to follow someone moving |
| `zoom` | number, or [from, to]. Slow push: [1, 1.08]. Punch-in: [1, 1.25] with `"ease": "punch"` |
| `ease` | `linear`, `in`, `out`, `punch` (arrives in about 0.15 s) |
| `zoom_at` | [x, y] on screen, if the zoom centre should differ from the focus |
| `fx` | at the clip's start: `flash`, `shake`, `whip` (motion blur), `glitch`, `fade_in`; `dip_in` (quick rise from black); at its end: `fade_out`, `dip_out` (quick drop to black). `dip_out` then `dip_in` around a beat makes a strong hit |
| `grade` | `none`, `vivid` (bright, saturated fan-edit look; good on dark film), `punchy`, `cinematic`, `warm`, `cold`, `dark`, `bw`; overrides the top-level one |
| `gamma` | brightens (above 1) or darkens one clip |
| `volume` | 0 mutes this clip and its captions. Film dialogue varies a lot: bring lines to a similar level, and keep one value within a scene so the background doesn't jump |
| `picture` | {"src", "start", "speed"}: show this instead, keeping the clip's own sound. For cutaways and hiding jump cuts. `focus`, `zoom` and `fx` then apply to this picture |
| `sfx` | a sound timed to the clip's start |
| `captions` | false: none for this clip |

## Captions

`words` per group (3), `max_chars` (18 vertical, 36 wide), `style` (`pop` lights the spoken word, `plain`, `glow`: words fade in one by one with a halo and stay; use about 9 `words`, 44 `max_chars`, and give key words a `"color": "#FFE600"` in transcript.json), `tilt` (degrees, glow only), `upper`, `font` (Inter), `size` (fraction of the short side), `color`, `highlight`, `y` (0-1, default 0.70 vertical, 0.86 wide). Phone apps cover roughly the bottom fifth and right edge of vertical video, so keep text out of there.

Timing is worked out from the source words through cuts and speed changes. To change wording, edit `transcript.json`.

## Texts, sounds, music

- `texts`, in edit time: `pos` `top`/`center`/`bottom` or 0-1; `anim` `pop`, `slam`, `fade`, `glow`, `neon` (letters switch on one by one with a colour split, then drift apart; size about .08), `none`; `size`, `color`.
- `sfx`, in edit time: `type` `whoosh`, `impact`, `riser` (1.5 s, *ends* at `at`), `pop`, `click`; or `path` to a file. Top-level `sfx_volume` (0.7).
- `music`: `start` in the song, `at` in the edit, `volume`, `loop`, `fade_out` (1 s), `duck` (true: drops under the voice), `duck_to` (0.3), `levels` ([[time, gain], ...] for holding music low under dialogue and lifting it at the drop).
- Whole mix is set to `loudness` (-14 LUFS, usual for social platforms).

## Transitions and beat pulses

Clip keys `out` (how it leaves) and `in` (how it arrives); give both sides of a cut the same name: `whip_left`, `whip_right`, `whip_up`, `whip_down`, `zoom_in`, `zoom_out`, `spin`, `spin_back`, `flash`. They need `pip install opencv-python-headless`. Vary them, put each on a beat, and don't use them inside dialogue.

`"pulse": {"times": [8.83, 9.34], "amount": 0.05}` gives the picture a small push at those edit times. A text with `"anim": "glow", "hit": true` lands with the same kind of push.

## Dialogue from a film that has its own score

The film's music fights the song. `"isolate_voice": true` (whole edit or one clip) keeps film sound only around spoken words, so check the word times first. It can't remove score underneath a word: compare levels in and between words and choose lines with a gap of 14 dB or more. Under dialogue hold the song near 0.1 with `levels`, then lift it on the drop, and set `volume: 0` on every clip after it.

## Best quality

Point `sources` at the original file, or a near-lossless crop of it (`-crf 4`); every re-encode costs detail. `"output": {"fps": 60, "crf": 11}` makes transitions smoother and the file larger. `"clean": true` calms compression noise before the grade sharpens it. Rendering above the source's own resolution adds no detail.

## Matching a reference edit

When the user gives a finished edit as the model, measure it instead of guessing: cross-correlate its audio with the song to get the song's start and speed, read its brightness curve for dips and flashes, and note caption style and structure. Then build from the user's own footage with the same timing.

## Cutting on the beat

A song beat `b` from its `analysis.json` lands in the edit at `b - music.start + music.at`. Choose clip lengths so cuts land there. Compute this with a few lines of Python instead of by hand.
