# Romantic "Drawn From Scratch" Python Animation

A Python neon-glow animation suite that draws romantic heart artwork **progressively from scratch** — starting from a dark canvas, sketching construction guides, tracing luminous glowing strokes with a live spark tip, and finishing with a pulsing aura.

Requires only standard `tkinter`, `numpy`, and `Pillow` (already installed in your Python environment).

## Scenes Included
1. **Glowing Neon Heart & Rose Sketch** — Construction guides, symmetric crimson/magenta neon heart, blooming spiral rose, leaves, and cursive light flourishes.
2. **Parametric String-Art & Spirograph Heart** — Polar rings, mathematical harmonic string-art chords weaving into a 3D-illusion ruby & warm-gold heart, and nested glowing spirograph layers.
3. **Starlight Particle & Couple Silhouette Heart** — Twinkling midnight sky, crescent moon, converging stardust heart constellation, luminous couple silhouette holding hands, and rising heart embers.

## Quick Start

```powershell
# Launch the interactive desktop viewer (switch scenes with 1 / 2 / 3)
python love_animation.py

# Start directly on Scene 2 with a custom romantic message
python love_animation.py --scene 2 --text "Forever Yours"

# Export a high-res PNG or animated GIF directly from the command line
python love_animation.py --scene 1 --export-png outputs/scene1.png --export-gif outputs/scene1.gif
```

## Interactive Controls
- `1` / `2` / `3` — Switch between the 3 romantic scenes
- `R` — Replay the current scene from scratch
- `Space` — Pause / Resume
- `S` — Save a 1280×720 PNG snapshot
- `G` — Export an animated GIF of the current scene
- `Esc` — Quit
