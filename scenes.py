"""
Three romantic 'drawn from scratch to complete image' animation scenes:
  1. NeonHeartRoseScene        - Glowing Neon Heart & Rose Sketch
  2. ParametricStringArtScene  - Parametric String-Art & Spirograph Heart
  3. StarlightCoupleHeartScene - Starlight Particle & Couple Silhouette Heart
"""

from __future__ import annotations

import math
import random
from typing import List, Tuple

from PIL import Image, ImageDraw

from engine import (
    ColorRGB,
    GlowCanvas,
    Point,
    Stroke,
    ease_in_out_cubic,
    ease_out_quad,
    lerp_color,
    scale_color,
)


def heart_point(t: float, cx: float, cy: float, scale: float) -> Point:
    """Classic smooth parametric heart curve."""
    x = 16.0 * (math.sin(t) ** 3)
    y = -(13.0 * math.cos(t) - 5.0 * math.cos(2.0 * t) - 2.0 * math.cos(3.0 * t) - math.cos(4.0 * t))
    return (cx + x * scale, cy + y * scale)


def sample_heart(
    cx: float,
    cy: float,
    scale: float,
    steps: int = 240,
    t_start: float = 0.0,
    t_end: float = math.tau,
) -> List[Point]:
    return [
        heart_point(t_start + (t_end - t_start) * i / steps, cx, cy, scale)
        for i in range(steps + 1)
    ]


def sample_circle(cx: float, cy: float, r: float, steps: int = 120, start_ang: float = 0.0, end_ang: float = math.tau) -> List[Point]:
    return [
        (
            cx + math.cos(start_ang + (end_ang - start_ang) * i / steps) * r,
            cy + math.sin(start_ang + (end_ang - start_ang) * i / steps) * r,
        )
        for i in range(steps + 1)
    ]


def cubic_bezier(p0: Point, p1: Point, p2: Point, p3: Point, steps: int = 60) -> List[Point]:
    pts = []
    for i in range(steps + 1):
        u = i / steps
        inv = 1.0 - u
        x = (inv**3) * p0[0] + 3 * (inv**2) * u * p1[0] + 3 * inv * (u**2) * p2[0] + (u**3) * p3[0]
        y = (inv**3) * p0[1] + 3 * (inv**2) * u * p1[1] + 3 * inv * (u**2) * p2[1] + (u**3) * p3[1]
        pts.append((x, y))
    return pts


class BaseScene:
    name: str = "Scene"
    bg_color: ColorRGB = (6, 4, 10)

    def __init__(self, width: int, height: int):
        self.width = width
        self.height = height
        self.canvas = GlowCanvas(width, height, bg_color=self.bg_color)
        self.strokes: List[Stroke] = []
        self._build()

    def _build(self) -> None:
        raise NotImplementedError

    def reset(self) -> None:
        self.canvas.reset_sparks()

    def render(self, progress: float, time_sec: float, subtitle: str = "") -> Image.Image:
        self.canvas.update_sparks(0.033)
        return self.canvas.render_strokes(
            self.strokes,
            progress=progress,
            pulse_phase=time_sec * 2.6,
            subtitle=subtitle,
        )


# ---------------------------------------------------------------------------
# SCENE 1: Glowing Neon Heart & Rose Sketch
# ---------------------------------------------------------------------------
class NeonHeartRoseScene(BaseScene):
    name = "1. Glowing Neon Heart & Rose"
    bg_color = (5, 3, 9)

    def _build(self) -> None:
        w, h = self.width, self.height
        cx, cy = w * 0.50, h * 0.47
        s = min(w, h) * 0.0195  # base heart scale

        # 1) Faint geometric construction guides (0.00 -> 0.16)
        guide_col = (110, 45, 90)
        self.strokes.append(
            Stroke(
                points=sample_circle(cx, cy, s * 17.5, steps=120),
                color=guide_col,
                width=1.0,
                t_start=0.00,
                t_end=0.11,
                glow_strength=0.45,
                core_bright=0.2,
                spark=True,
                is_guide=True,
            )
        )
        self.strokes.append(
            Stroke(
                points=sample_circle(cx - s * 7.2, cy - s * 5.0, s * 7.6, steps=90),
                color=guide_col,
                width=1.0,
                t_start=0.03,
                t_end=0.13,
                glow_strength=0.4,
                core_bright=0.2,
                spark=False,
                is_guide=True,
            )
        )
        self.strokes.append(
            Stroke(
                points=sample_circle(cx + s * 7.2, cy - s * 5.0, s * 7.6, steps=90),
                color=guide_col,
                width=1.0,
                t_start=0.05,
                t_end=0.15,
                glow_strength=0.4,
                core_bright=0.2,
                spark=False,
                is_guide=True,
            )
        )
        # Axis crosshairs
        self.strokes.append(
            Stroke(
                points=[(cx, cy - s * 18.5), (cx, cy + s * 19.5)],
                color=guide_col,
                width=1.0,
                t_start=0.01,
                t_end=0.09,
                glow_strength=0.35,
                core_bright=0.15,
                spark=False,
                is_guide=True,
            )
        )

        # 2) Main glowing neon heart outlines (0.12 -> 0.48)
        # Split into left and right halves drawing symmetrically from top cleft down to tip
        right_half = sample_heart(cx, cy, s * 1.0, steps=140, t_start=0.0, t_end=math.pi)
        left_half = sample_heart(cx, cy, s * 1.0, steps=140, t_start=math.tau, t_end=math.pi)
        self.strokes.append(
            Stroke(
                points=right_half,
                color=(255, 38, 108),
                width=3.2,
                t_start=0.12,
                t_end=0.40,
                glow_strength=1.25,
                core_bright=0.82,
                spark=True,
            )
        )
        self.strokes.append(
            Stroke(
                points=left_half,
                color=(255, 45, 130),
                width=3.2,
                t_start=0.14,
                t_end=0.42,
                glow_strength=1.25,
                core_bright=0.82,
                spark=True,
            )
        )

        # Delicate outer & inner parallel echo contours
        self.strokes.append(
            Stroke(
                points=sample_heart(cx, cy, s * 1.09, steps=200),
                color=(220, 35, 140),
                width=1.5,
                t_start=0.26,
                t_end=0.50,
                glow_strength=0.85,
                core_bright=0.55,
                spark=True,
            )
        )
        self.strokes.append(
            Stroke(
                points=sample_heart(cx, cy + s * 0.4, s * 0.88, steps=180),
                color=(255, 110, 170),
                width=1.4,
                t_start=0.30,
                t_end=0.53,
                glow_strength=0.75,
                core_bright=0.65,
                spark=False,
            )
        )

        # 3) Blooming Rose nestled on the lower-left curve of the heart (0.45 -> 0.80)
        rx = cx - s * 8.6
        ry = cy + s * 6.0
        rose_r = s * 5.2

        # Layered spiraling rose petals from center outward
        petal_layers = [
            (0.28, 3, 0.0, (255, 130, 185), 0.45, 0.56),
            (0.55, 5, 0.4, (255, 65, 135), 0.50, 0.63),
            (0.84, 5, 1.05, (255, 30, 95), 0.56, 0.70),
            (1.10, 6, 0.25, (230, 25, 115), 0.62, 0.76),
        ]
        for rad_mult, lobes, phase, col, ts, te in petal_layers:
            pts = []
            steps = 140
            for i in range(steps + 1):
                u = i / steps
                ang = u * math.tau + phase
                # Soft organic scalloped petal curve
                wave = 0.78 + 0.22 * math.sin(lobes * ang) + 0.08 * math.cos(2 * lobes * ang)
                r = rose_r * rad_mult * wave * (0.85 + 0.15 * u)
                pts.append((rx + math.cos(ang) * r, ry + math.sin(ang) * r))
            self.strokes.append(
                Stroke(
                    points=pts,
                    color=col,
                    width=2.1,
                    t_start=ts,
                    t_end=te,
                    glow_strength=1.1,
                    core_bright=0.75,
                    spark=True,
                )
            )

        # Inner rosebud spiral
        bud_pts = []
        for i in range(90):
            u = i / 89.0
            ang = u * math.tau * 2.1
            r = rose_r * 0.26 * u
            bud_pts.append((rx + math.cos(ang) * r, ry + math.sin(ang) * r))
        self.strokes.append(
            Stroke(
                points=bud_pts,
                color=(255, 185, 215),
                width=1.8,
                t_start=0.44,
                t_end=0.54,
                glow_strength=1.0,
                core_bright=0.85,
                spark=True,
            )
        )

        # Curved rose stem sweeping down toward the heart tip
        stem_pts = cubic_bezier(
            (rx + rose_r * 0.5, ry + rose_r * 0.75),
            (rx + rose_r * 1.4, ry + rose_r * 1.6),
            (cx - s * 1.5, cy + s * 16.5),
            (cx + s * 1.8, cy + s * 19.2),
            steps=70,
        )
        self.strokes.append(
            Stroke(
                points=stem_pts,
                color=(255, 95, 165),
                width=2.0,
                t_start=0.64,
                t_end=0.78,
                glow_strength=0.95,
                core_bright=0.65,
                spark=True,
            )
        )

        # Two delicate neon leaves off the rose
        leaf1_top = cubic_bezier(
            (rx - rose_r * 0.9, ry + rose_r * 0.35),
            (rx - rose_r * 2.1, ry - rose_r * 0.25),
            (rx - rose_r * 2.6, ry + rose_r * 0.55),
            (rx - rose_r * 2.8, ry + rose_r * 1.15),
            steps=45,
        )
        leaf1_bot = cubic_bezier(
            (rx - rose_r * 2.8, ry + rose_r * 1.15),
            (rx - rose_r * 1.8, ry + rose_r * 1.45),
            (rx - rose_r * 1.2, ry + rose_r * 0.95),
            (rx - rose_r * 0.9, ry + rose_r * 0.35),
            steps=45,
        )
        self.strokes.append(
            Stroke(
                points=leaf1_top + leaf1_bot[1:],
                color=(245, 80, 155),
                width=1.7,
                t_start=0.70,
                t_end=0.82,
                glow_strength=0.85,
                core_bright=0.6,
                spark=True,
            )
        )

        # 4) Cursive light-ribbon flourishes sweeping around the upper right & lower right (0.74 -> 0.97)
        flourish1 = cubic_bezier(
            (cx + s * 5.0, cy - s * 13.5),
            (cx + s * 16.5, cy - s * 16.0),
            (cx + s * 22.5, cy - s * 4.0),
            (cx + s * 14.5, cy + s * 4.5),
            steps=80,
        )
        flourish2 = cubic_bezier(
            (cx + s * 14.5, cy + s * 4.5),
            (cx + s * 11.0, cy + s * 8.0),
            (cx + s * 18.0, cy + s * 12.5),
            (cx + s * 9.0, cy + s * 15.8),
            steps=70,
        )
        self.strokes.append(
            Stroke(
                points=flourish1 + flourish2[1:],
                color=(255, 145, 210),
                width=1.8,
                t_start=0.74,
                t_end=0.96,
                glow_strength=1.05,
                core_bright=0.78,
                spark=True,
            )
        )

        # Secondary delicate counter-flourish on upper left
        flourish3 = cubic_bezier(
            (cx - s * 5.5, cy - s * 13.8),
            (cx - s * 17.5, cy - s * 15.5),
            (cx - s * 21.5, cy - s * 3.5),
            (cx - s * 14.0, cy + s * 2.2),
            steps=75,
        )
        self.strokes.append(
            Stroke(
                points=flourish3,
                color=(255, 110, 195),
                width=1.6,
                t_start=0.78,
                t_end=0.97,
                glow_strength=0.95,
                core_bright=0.72,
                spark=True,
            )
        )

        # Ambient floating sparkles
        rng = random.Random(101)
        self._ambient_dots = [
            (
                cx + rng.uniform(-s * 24, s * 24),
                cy + rng.uniform(-s * 17, s * 19),
                rng.uniform(0.0, math.tau),
                rng.uniform(1.0, 2.4),
            )
            for _ in range(42)
        ]

    def render(self, progress: float, time_sec: float, subtitle: str = "") -> Image.Image:
        self.canvas.update_sparks(0.033)
        extra_glow = Image.new("RGB", (self.width, self.height), (0, 0, 0))
        extra_core = Image.new("RGB", (self.width, self.height), (0, 0, 0))
        gd = ImageDraw.Draw(extra_glow)
        cd = ImageDraw.Draw(extra_core)

        vis = min(1.0, max(0.0, (progress - 0.15) / 0.5))
        if vis > 0.0:
            for x, y, ph, r in self._ambient_dots:
                twinkle = (0.45 + 0.55 * math.sin(time_sec * 2.4 + ph)) * vis
                yy = y - ((time_sec * 8.0 + ph * 12.0) % 30.0)
                col = scale_color((255, 130, 195), twinkle * 0.85)
                gd.ellipse((x - r * 2.2, yy - r * 2.2, x + r * 2.2, yy + r * 2.2), fill=col)
                cd.ellipse((x - r * 0.7, yy - r * 0.7, x + r * 0.7, yy + r * 0.7), fill=scale_color((255, 240, 250), twinkle))

        return self.canvas.render_strokes(
            self.strokes,
            progress=progress,
            pulse_phase=time_sec * 2.8,
            extra_glow_layer=extra_glow,
            extra_core_layer=extra_core,
            subtitle=subtitle,
        )


# ---------------------------------------------------------------------------
# SCENE 2: Parametric String-Art & Spirograph Heart
# ---------------------------------------------------------------------------
class ParametricStringArtScene(BaseScene):
    name = "2. Parametric String-Art & Spirograph Heart"
    bg_color = (5, 4, 12)

    def _build(self) -> None:
        w, h = self.width, self.height
        cx, cy = w * 0.50, h * 0.48
        s = min(w, h) * 0.0205

        # 1) Faint polar orbital rings & axes (0.00 -> 0.14)
        grid_col = (120, 65, 55)
        for idx, mult in enumerate((9.0, 14.5, 19.0)):
            self.strokes.append(
                Stroke(
                    points=sample_circle(cx, cy, s * mult, steps=120),
                    color=grid_col,
                    width=1.0,
                    t_start=0.00 + idx * 0.025,
                    t_end=0.10 + idx * 0.025,
                    glow_strength=0.35,
                    core_bright=0.15,
                    spark=(idx == 2),
                    is_guide=True,
                )
            )

        # 2) Outer anchor heart outline (0.08 -> 0.24)
        self.strokes.append(
            Stroke(
                points=sample_heart(cx, cy, s * 1.0, steps=220),
                color=(255, 48, 82),
                width=2.2,
                t_start=0.08,
                t_end=0.24,
                glow_strength=1.0,
                core_bright=0.65,
                spark=True,
            )
        )

        # 3) Symmetrical String-Art Chords weaving into a radiant 3D-illusion heart (0.18 -> 0.78)
        n_pins = 120
        pins = [heart_point(math.tau * i / n_pins, cx, cy, s * 1.0) for i in range(n_pins)]

        # Harmonic multiplier chords: connects pin i to pin (i * 2) % N (classic cardioid envelope!)
        for i in range(n_pins):
            j = (i * 2) % n_pins
            frac = i / n_pins
            t0 = 0.18 + frac * 0.42
            t1 = t0 + 0.055
            # Gradient from ruby red -> coral -> warm gold -> ruby
            wave = 0.5 + 0.5 * math.sin(frac * math.tau)
            col = lerp_color((245, 35, 78), (255, 195, 75), wave * 0.78)
            self.strokes.append(
                Stroke(
                    points=[pins[i], pins[j]],
                    color=col,
                    width=1.0,
                    t_start=t0,
                    t_end=t1,
                    glow_strength=0.45,
                    core_bright=0.40,
                    spark=(i % 7 == 0),
                )
            )

        # Second cross-weave harmonic (pin i -> (i * 3 + 12) % N) in warm gold/coral
        n_pins2 = 72
        pins2 = [heart_point(math.tau * i / n_pins2, cx, cy, s * 0.86) for i in range(n_pins2)]
        for i in range(n_pins2):
            j = (i * 3 + 12) % n_pins2
            frac = i / n_pins2
            t0 = 0.46 + frac * 0.30
            t1 = t0 + 0.055
            col = lerp_color((255, 95, 70), (255, 215, 110), 0.5 + 0.5 * math.cos(frac * math.tau))
            self.strokes.append(
                Stroke(
                    points=[pins2[i], pins2[j]],
                    color=col,
                    width=1.0,
                    t_start=t0,
                    t_end=t1,
                    glow_strength=0.42,
                    core_bright=0.45,
                    spark=(i % 6 == 0),
                )
            )

        # 4) Nested glowing spirograph heart layers collapsing toward a golden core (0.70 -> 0.96)
        layers = [
            (0.72, (255, 70, 95), 0.70, 0.84, 1.5),
            (0.54, (255, 130, 80), 0.75, 0.89, 1.6),
            (0.36, (255, 195, 95), 0.80, 0.93, 1.8),
            (0.20, (255, 235, 175), 0.85, 0.97, 2.0),
        ]
        for scale_m, col, ts, te, lw in layers:
            pts = []
            steps = 180
            for i in range(steps + 1):
                ang = math.tau * i / steps
                # Subtle spirograph ripple on the inner hearts
                ripple = 1.0 + 0.035 * math.sin(12.0 * ang)
                px, py = heart_point(ang, cx, cy, s * scale_m * ripple)
                pts.append((px, py))
            self.strokes.append(
                Stroke(
                    points=pts,
                    color=col,
                    width=lw,
                    t_start=ts,
                    t_end=te,
                    glow_strength=0.95,
                    core_bright=0.75,
                    spark=True,
                )
            )


# ---------------------------------------------------------------------------
# SCENE 3: Starlight Particle & Couple Silhouette Heart
# ---------------------------------------------------------------------------
class StarlightCoupleHeartScene(BaseScene):
    name = "3. Starlight Particle & Couple Silhouette Heart"
    bg_color = (6, 6, 18)

    def _build(self) -> None:
        w, h = self.width, self.height
        cx, cy = w * 0.50, h * 0.48
        s = min(w, h) * 0.0205

        rng = random.Random(303)

        # Background twinkling starfield
        self._bg_stars = [
            (
                rng.uniform(12, w - 12),
                rng.uniform(12, h - 12),
                rng.uniform(0.0, math.tau),
                rng.uniform(0.8, 2.0),
                lerp_color((175, 195, 255), (255, 225, 185), rng.random()),
            )
            for _ in range(130)
        ]

        # Converging stardust particles that form the luminous heart (0.06 -> 0.62)
        self._heart_particles = []
        n_parts = 240
        for i in range(n_parts):
            ang = math.tau * i / n_parts + rng.uniform(-0.02, 0.02)
            jitter = rng.uniform(0.92, 1.09)
            tx, ty = heart_point(ang, cx, cy, s * jitter)
            # Start scattered in a wide dreamy swirl
            start_ang = ang + rng.uniform(-1.8, 1.8)
            start_rad = rng.uniform(min(w, h) * 0.32, min(w, h) * 0.62)
            sx = cx + math.cos(start_ang) * start_rad
            sy = cy + math.sin(start_ang) * start_rad
            col = lerp_color(
                (255, 95, 185),
                (255, 215, 130) if i % 4 == 0 else (185, 115, 255),
                rng.random(),
            )
            self._heart_particles.append(
                (sx, sy, tx, ty, col, rng.uniform(1.3, 2.8), rng.uniform(0.04, 0.22))
            )

        # Rising heart embers for finale
        self._embers = [
            (
                cx + rng.uniform(-s * 14, s * 14),
                cy + rng.uniform(-s * 4, s * 16),
                rng.uniform(14.0, 32.0),
                rng.uniform(0.0, math.tau),
                rng.uniform(1.2, 2.5),
            )
            for _ in range(36)
        ]

        # 1) Glowing Crescent Moon in upper right (0.02 -> 0.20)
        mx, my, mr = cx + s * 17.5, cy - s * 13.5, s * 3.3
        # Clean crescent: outer arc from -65 deg to +115 deg, inner arc meeting exact same tips
        outer_arc = sample_circle(mx, my, mr, steps=60, start_ang=-1.15, end_ang=2.05)
        p_start = outer_arc[0]
        p_end = outer_arc[-1]
        # Smooth inward crescent curve connecting p_end back to p_start
        mid_x = (p_start[0] + p_end[0]) * 0.5 - mr * 0.15
        mid_y = (p_start[1] + p_end[1]) * 0.5 - mr * 0.15
        inner_arc = cubic_bezier(
            p_end,
            (mid_x + mr * 0.15, p_end[1] - mr * 0.35),
            (p_start[0] - mr * 0.35, mid_y + mr * 0.15),
            p_start,
            steps=50,
        )
        self.strokes.append(
            Stroke(
                points=outer_arc + inner_arc[1:],
                color=(255, 225, 140),
                width=2.0,
                t_start=0.02,
                t_end=0.20,
                glow_strength=1.1,
                core_bright=0.85,
                spark=True,
            )
        )

        # 2) Constellation Heart Outline (0.24 -> 0.65)
        right_h = sample_heart(cx, cy, s * 1.0, steps=140, t_start=0.0, t_end=math.pi)
        left_h = sample_heart(cx, cy, s * 1.0, steps=140, t_start=math.tau, t_end=math.pi)
        self.strokes.append(
            Stroke(
                points=right_h,
                color=(255, 105, 195),
                width=2.4,
                t_start=0.24,
                t_end=0.60,
                glow_strength=1.1,
                core_bright=0.78,
                spark=True,
            )
        )
        self.strokes.append(
            Stroke(
                points=left_h,
                color=(195, 115, 255),
                width=2.4,
                t_start=0.26,
                t_end=0.62,
                glow_strength=1.1,
                core_bright=0.78,
                spark=True,
            )
        )

        # Subtle constellation web chords near the upper lobes
        const_pts = [heart_point(math.tau * i / 28, cx, cy, s * 1.04) for i in range(28)]
        for i in range(0, 28, 2):
            j = (i + 3) % 28
            self.strokes.append(
                Stroke(
                    points=[const_pts[i], const_pts[j]],
                    color=(155, 125, 245),
                    width=1.0,
                    t_start=0.35 + (i / 28.0) * 0.28,
                    t_end=0.45 + (i / 28.0) * 0.28,
                    glow_strength=0.45,
                    core_bright=0.35,
                    spark=False,
                    is_guide=True,
                )
            )

        # 3) Minimalist Romantic Couple Silhouette Holding Hands Inside the Heart (0.54 -> 0.90)
        # Drawn in luminous warm gold & soft rose-white continuous sketch lines
        base_y = cy + s * 10.2
        c_col_a = (255, 220, 175)
        c_col_b = (255, 165, 215)

        # Ground arc under the couple
        ground_arc = cubic_bezier(
            (cx - s * 7.8, base_y + s * 0.5),
            (cx - s * 3.0, base_y - s * 0.8),
            (cx + s * 3.0, base_y - s * 0.8),
            (cx + s * 7.8, base_y + s * 0.5),
            steps=50,
        )
        self.strokes.append(
            Stroke(
                points=ground_arc,
                color=(215, 155, 245),
                width=1.6,
                t_start=0.52,
                t_end=0.64,
                glow_strength=0.85,
                core_bright=0.65,
                spark=True,
            )
        )

        # Left figure (slightly taller, leaning gently right)
        lx = cx - s * 2.55
        # Head
        self.strokes.append(
            Stroke(
                points=sample_circle(lx + s * 0.15, base_y - s * 9.8, s * 1.35, steps=50),
                color=c_col_a,
                width=2.0,
                t_start=0.58,
                t_end=0.68,
                glow_strength=1.0,
                core_bright=0.85,
                spark=True,
            )
        )
        # Shoulders, coat/body & legs
        left_body = cubic_bezier(
            (lx - s * 1.4, base_y - s * 0.2),
            (lx - s * 1.6, base_y - s * 4.8),
            (lx - s * 1.8, base_y - s * 7.8),
            (lx + s * 0.1, base_y - s * 8.4),
            steps=50,
        ) + cubic_bezier(
            (lx + s * 0.1, base_y - s * 8.4),
            (lx + s * 1.7, base_y - s * 7.8),
            (lx + s * 1.5, base_y - s * 4.5),
            (lx + s * 1.1, base_y - s * 0.2),
            steps=50,
        )[1:]
        self.strokes.append(
            Stroke(
                points=left_body,
                color=c_col_a,
                width=2.0,
                t_start=0.62,
                t_end=0.78,
                glow_strength=1.0,
                core_bright=0.80,
                spark=True,
            )
        )

        # Right figure (flowing dress silhouette, leaning gently left)
        rx = cx + s * 2.55
        # Head
        self.strokes.append(
            Stroke(
                points=sample_circle(rx - s * 0.2, base_y - s * 9.1, s * 1.25, steps=50),
                color=c_col_b,
                width=2.0,
                t_start=0.60,
                t_end=0.70,
                glow_strength=1.0,
                core_bright=0.85,
                spark=True,
            )
        )
        # Flowing hair curve
        hair = cubic_bezier(
            (rx + s * 0.4, base_y - s * 10.1),
            (rx + s * 1.9, base_y - s * 9.2),
            (rx + s * 2.1, base_y - s * 7.2),
            (rx + s * 1.4, base_y - s * 6.0),
            steps=40,
        )
        self.strokes.append(
            Stroke(
                points=hair,
                color=c_col_b,
                width=1.7,
                t_start=0.68,
                t_end=0.76,
                glow_strength=0.9,
                core_bright=0.75,
                spark=False,
            )
        )
        # Dress silhouette
        right_dress = cubic_bezier(
            (rx - s * 2.1, base_y - s * 0.2),
            (rx - s * 1.3, base_y - s * 3.8),
            (rx - s * 1.3, base_y - s * 6.8),
            (rx - s * 0.2, base_y - s * 7.7),
            steps=50,
        ) + cubic_bezier(
            (rx - s * 0.2, base_y - s * 7.7),
            (rx + s * 1.2, base_y - s * 6.8),
            (rx + s * 1.6, base_y - s * 3.6),
            (rx + s * 2.6, base_y - s * 0.2),
            steps=50,
        )[1:]
        self.strokes.append(
            Stroke(
                points=right_dress,
                color=c_col_b,
                width=2.0,
                t_start=0.65,
                t_end=0.82,
                glow_strength=1.0,
                core_bright=0.80,
                spark=True,
            )
        )

        # Joined hands forming a gentle glowing arc between them
        joined_hands = cubic_bezier(
            (lx + s * 1.2, base_y - s * 7.0),
            (cx - s * 0.4, base_y - s * 5.2),
            (cx + s * 0.4, base_y - s * 5.2),
            (rx - s * 1.1, base_y - s * 6.6),
            steps=45,
        )
        self.strokes.append(
            Stroke(
                points=joined_hands,
                color=(255, 240, 195),
                width=2.2,
                t_start=0.78,
                t_end=0.89,
                glow_strength=1.2,
                core_bright=0.9,
                spark=True,
            )
        )

        # Tiny glowing mini-heart floating right above their joined hands
        self.strokes.append(
            Stroke(
                points=sample_heart(cx, base_y - s * 13.0, s * 0.14, steps=80),
                color=(255, 110, 185),
                width=1.8,
                t_start=0.84,
                t_end=0.96,
                glow_strength=1.25,
                core_bright=0.88,
                spark=True,
            )
        )

    def render(self, progress: float, time_sec: float, subtitle: str = "") -> Image.Image:
        self.canvas.update_sparks(0.033)
        extra_glow = Image.new("RGB", (self.width, self.height), (0, 0, 0))
        extra_core = Image.new("RGB", (self.width, self.height), (0, 0, 0))
        gd = ImageDraw.Draw(extra_glow)
        cd = ImageDraw.Draw(extra_core)

        # 1) Twinkling night sky stars
        sky_alpha = min(1.0, progress / 0.15)
        for sx, sy, ph, r, col in self._bg_stars:
            tw = (0.4 + 0.6 * math.sin(time_sec * 2.2 + ph)) * sky_alpha
            sc = scale_color(col, tw * 0.85)
            cd.ellipse((sx - r, sy - r, sx + r, sy + r), fill=sc)

        # 2) Converging stardust particles forming the luminous heart
        for sx, sy, tx, ty, col, r, delay in self._heart_particles:
            raw = (progress - delay) / 0.45
            if raw <= 0.0:
                continue
            u = ease_in_out_cubic(min(1.0, raw))
            # Slight swirl offset mid-flight
            swirl = math.sin(u * math.pi) * 28.0
            px = sx + (tx - sx) * u + math.cos(u * 4.0 + delay * 15.0) * swirl
            py = sy + (ty - sy) * u + math.sin(u * 4.0 + delay * 15.0) * swirl
            # Gentle shimmer once settled
            shimmer = 0.72 + 0.28 * math.sin(time_sec * 3.0 + delay * 40.0)
            gcol = scale_color(col, shimmer * 0.95)
            ccol = scale_color(lerp_color(col, (255, 255, 255), 0.7), shimmer)
            gd.ellipse((px - r * 2.2, py - r * 2.2, px + r * 2.2, py + r * 2.2), fill=gcol)
            cd.ellipse((px - r * 0.8, py - r * 0.8, px + r * 0.8, py + r * 0.8), fill=ccol)

        # 3) Floating heart embers drifting upward once the couple appears
        ember_vis = min(1.0, max(0.0, (progress - 0.65) / 0.25))
        if ember_vis > 0.0:
            for ex, ey, spd, ph, r in self._embers:
                drift = (time_sec * spd + ph * 20.0) % 140.0
                fade = math.sin((drift / 140.0) * math.pi) * ember_vis
                px = ex + math.sin(time_sec * 1.5 + ph) * 10.0
                py = ey - drift
                col = scale_color((255, 130, 195), fade * 0.95)
                gd.ellipse((px - r * 2.4, py - r * 2.4, px + r * 2.4, py + r * 2.4), fill=col)
                cd.ellipse((px - r * 0.8, py - r * 0.8, px + r * 0.8, py + r * 0.8), fill=scale_color((255, 240, 250), fade))

        return self.canvas.render_strokes(
            self.strokes,
            progress=progress,
            pulse_phase=time_sec * 2.4,
            extra_glow_layer=extra_glow,
            extra_core_layer=extra_core,
            subtitle=subtitle,
        )


SCENES = {
    1: NeonHeartRoseScene,
    2: ParametricStringArtScene,
    3: StarlightCoupleHeartScene,
}
