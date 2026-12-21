"""
Core neon glow & progressive stroke-by-stroke rendering engine.
Uses only numpy + Pillow (PIL) for true additive bloom, glowing spark tips,
and smooth from-scratch animations with zero heavy dependencies.
"""

from __future__ import annotations

import math
import random
from dataclasses import dataclass, field
from typing import List, Tuple, Optional

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ColorRGB = Tuple[int, int, int]
Point = Tuple[float, float]


@dataclass
class Stroke:
    """A single polyline stroke drawn progressively over a normalized time window."""
    points: List[Point]
    color: ColorRGB
    width: float = 2.0
    t_start: float = 0.0
    t_end: float = 1.0
    glow_strength: float = 1.0
    core_bright: float = 0.75  # 0..1 blend toward white at the core
    spark: bool = True
    is_guide: bool = False  # Faint construction guide that dims slightly later


@dataclass
class SparkParticle:
    x: float
    y: float
    vx: float
    vy: float
    life: float
    max_life: float
    color: ColorRGB
    size: float


def ease_in_out_cubic(t: float) -> float:
    t = max(0.0, min(1.0, t))
    if t < 0.5:
        return 4.0 * t * t * t
    return 1.0 - pow(-2.0 * t + 2.0, 3) / 2.0


def ease_out_quad(t: float) -> float:
    t = max(0.0, min(1.0, t))
    return 1.0 - (1.0 - t) * (1.0 - t)


def lerp_color(c1: ColorRGB, c2: ColorRGB, t: float) -> ColorRGB:
    t = max(0.0, min(1.0, t))
    return (
        int(c1[0] + (c2[0] - c1[0]) * t),
        int(c1[1] + (c2[1] - c1[1]) * t),
        int(c1[2] + (c2[2] - c1[2]) * t),
    )


def scale_color(c: ColorRGB, factor: float) -> ColorRGB:
    return (
        max(0, min(255, int(c[0] * factor))),
        max(0, min(255, int(c[1] * factor))),
        max(0, min(255, int(c[2] * factor))),
    )


def partial_polyline(points: List[Point], frac: float) -> Tuple[List[Point], Optional[Point]]:
    """Return the sub-polyline up to fraction `frac` (0..1) of total arc length and its tip."""
    if len(points) < 2 or frac <= 0.0:
        return [], None
    if frac >= 1.0:
        return points, points[-1]

    seg_lens = []
    total = 0.0
    for i in range(len(points) - 1):
        dx = points[i + 1][0] - points[i][0]
        dy = points[i + 1][1] - points[i][1]
        d = math.hypot(dx, dy)
        seg_lens.append(d)
        total += d

    if total <= 1e-6:
        return [points[0]], points[0]

    target = total * frac
    acc = 0.0
    out = [points[0]]
    for i, d in enumerate(seg_lens):
        if acc + d >= target:
            rem = target - acc
            ratio = rem / d if d > 1e-6 else 0.0
            nx = points[i][0] + (points[i + 1][0] - points[i][0]) * ratio
            ny = points[i][1] + (points[i + 1][1] - points[i][1]) * ratio
            tip = (nx, ny)
            out.append(tip)
            return out, tip
        out.append(points[i + 1])
        acc += d
    return out, out[-1]


class GlowCanvas:
    """
    Fast multi-layer additive neon bloom renderer.
    Draws crisp cores and wide glow layers, then composites them additively
    onto a background using numpy for genuine luminous light mixing.
    """

    def __init__(self, width: int, height: int, bg_color: ColorRGB = (6, 4, 10)):
        self.width = width
        self.height = height
        self.bg_color = bg_color
        self.bg_array = self._make_radial_bg(bg_color)
        self.sparks: List[SparkParticle] = []
        self.rng = random.Random(42)

    def _make_radial_bg(self, bg_color: ColorRGB) -> np.ndarray:
        """Subtle vignette background so neon colors pop."""
        yy, xx = np.mgrid[0:self.height, 0:self.width].astype(np.float32)
        cx, cy = self.width * 0.5, self.height * 0.5
        dist = np.sqrt(((xx - cx) / (self.width * 0.65)) ** 2 + ((yy - cy) / (self.height * 0.65)) ** 2)
        glow = np.clip(1.0 - dist, 0.0, 1.0) ** 2.2
        arr = np.zeros((self.height, self.width, 3), dtype=np.float32)
        arr[:, :, 0] = bg_color[0] + glow * 16.0
        arr[:, :, 1] = bg_color[1] + glow * 6.0
        arr[:, :, 2] = bg_color[2] + glow * 20.0
        return arr

    def reset_sparks(self) -> None:
        self.sparks.clear()

    def emit_sparks(self, tip: Point, color: ColorRGB, count: int = 2) -> None:
        for _ in range(count):
            angle = self.rng.uniform(0, math.tau)
            speed = self.rng.uniform(0.6, 2.8)
            self.sparks.append(
                SparkParticle(
                    x=tip[0],
                    y=tip[1],
                    vx=math.cos(angle) * speed,
                    vy=math.sin(angle) * speed - 0.35,
                    life=1.0,
                    max_life=self.rng.uniform(0.35, 0.85),
                    color=lerp_color(color, (255, 240, 220), 0.55),
                    size=self.rng.uniform(1.0, 2.5),
                )
            )

    def update_sparks(self, dt: float = 0.033) -> None:
        alive = []
        for sp in self.sparks:
            sp.x += sp.vx
            sp.y += sp.vy
            sp.vx *= 0.94
            sp.vy *= 0.94
            sp.life -= dt / sp.max_life
            if sp.life > 0.0:
                alive.append(sp)
        # Cap total sparks for consistent high FPS
        self.sparks = alive[-160:]

    def render_strokes(
        self,
        strokes: List[Stroke],
        progress: float,
        pulse_phase: float = 0.0,
        extra_glow_layer: Optional[Image.Image] = None,
        extra_core_layer: Optional[Image.Image] = None,
        subtitle: str = "",
    ) -> Image.Image:
        """
        Render all strokes up to `progress` (0..1+) with true additive neon bloom.
        """
        core_img = Image.new("RGB", (self.width, self.height), (0, 0, 0))
        glow_img = Image.new("RGB", (self.width, self.height), (0, 0, 0))
        core_draw = ImageDraw.Draw(core_img)
        glow_draw = ImageDraw.Draw(glow_img)

        active_tips: List[Tuple[Point, ColorRGB]] = []
        pulse = 1.0 + 0.08 * math.sin(pulse_phase) if progress >= 0.98 else 1.0

        for st in strokes:
            if progress <= st.t_start:
                continue

            span = max(1e-5, st.t_end - st.t_start)
            raw_frac = (progress - st.t_start) / span
            frac = ease_in_out_cubic(raw_frac) if raw_frac < 1.0 else 1.0
            pts, tip = partial_polyline(st.points, frac)
            if len(pts) < 2:
                continue

            # Guides gently fade down once the main drawing takes over
            dim = 1.0
            if st.is_guide and progress > 0.55:
                dim = max(0.30, 1.0 - (progress - 0.55) * 1.1)

            g_col = scale_color(st.color, st.glow_strength * dim * pulse)
            c_col = scale_color(
                lerp_color(st.color, (255, 255, 255), st.core_bright),
                dim * pulse,
            )

            gw = max(1, int(round(st.width * 2.2)))
            cw = max(1, int(round(st.width)))

            glow_draw.line(pts, fill=g_col, width=gw, joint="curve")
            core_draw.line(pts, fill=c_col, width=cw, joint="curve")

            if st.spark and 0.02 < raw_frac < 0.995 and tip is not None:
                active_tips.append((tip, st.color))

        # Draw active pen tips (star flare) & emit micro-sparks
        for tip, col in active_tips[:6]:
            tx, ty = tip
            r_outer = 9.0
            r_inner = 3.5
            flare_col = lerp_color(col, (255, 255, 255), 0.75)
            glow_draw.ellipse(
                (tx - r_outer, ty - r_outer, tx + r_outer, ty + r_outer),
                fill=flare_col,
            )
            core_draw.ellipse(
                (tx - r_inner, ty - r_inner, tx + r_inner, ty + r_inner),
                fill=(255, 255, 255),
            )
            # Subtle 4-point star glint
            core_draw.line((tx - 12, ty, tx + 12, ty), fill=flare_col, width=1)
            core_draw.line((tx, ty - 12, tx, ty + 12), fill=flare_col, width=1)
            self.emit_sparks(tip, col, count=1)

        # Draw trailing sparks
        for sp in self.sparks:
            alpha = max(0.0, min(1.0, sp.life))
            col = scale_color(sp.color, alpha)
            r = sp.size * alpha
            glow_draw.ellipse((sp.x - r * 1.8, sp.y - r * 1.8, sp.x + r * 1.8, sp.y + r * 1.8), fill=col)
            core_draw.ellipse((sp.x - r, sp.y - r, sp.x + r, sp.y + r), fill=(255, 250, 245))

        # Multi-pass Gaussian blur for rich neon bloom (fast downsampled wide bloom + medium bloom)
        small_w = max(1, self.width // 3)
        small_h = max(1, self.height // 3)
        wide_bloom = (
            glow_img.resize((small_w, small_h), Image.Resampling.BILINEAR)
            .filter(ImageFilter.GaussianBlur(radius=6.0))
            .resize((self.width, self.height), Image.Resampling.BILINEAR)
        )
        tight_bloom = glow_img.filter(ImageFilter.GaussianBlur(radius=3.0))

        # Additive composite in float32
        comp = (
            self.bg_array
            + np.asarray(wide_bloom, dtype=np.float32) * 0.95
            + np.asarray(tight_bloom, dtype=np.float32) * 0.70
            + np.asarray(core_img, dtype=np.float32) * 0.95
        )

        if extra_glow_layer is not None:
            eg_small = (
                extra_glow_layer.resize((small_w, small_h), Image.Resampling.BILINEAR)
                .filter(ImageFilter.GaussianBlur(radius=5.0))
                .resize((self.width, self.height), Image.Resampling.BILINEAR)
            )
            comp += np.asarray(eg_small, dtype=np.float32) * 0.9
            comp += np.asarray(extra_glow_layer.filter(ImageFilter.GaussianBlur(radius=2.0)), dtype=np.float32) * 0.55

        if extra_core_layer is not None:
            comp += np.asarray(extra_core_layer, dtype=np.float32) * 0.95

        # Soft highlight roll-off so neon stays vibrant instead of harsh clipping
        comp = np.clip(comp, 0.0, 255.0).astype(np.uint8)
        frame = Image.fromarray(comp, mode="RGB")

        if subtitle and progress > 0.72:
            self._draw_subtitle(frame, subtitle, min(1.0, (progress - 0.72) / 0.22))

        return frame

    def _draw_subtitle(self, frame: Image.Image, text: str, alpha: float) -> None:
        if alpha <= 0.01:
            return
        overlay = Image.new("RGB", (self.width, self.height), (0, 0, 0))
        draw = ImageDraw.Draw(overlay)
        font = None
        for font_name in ("segoeuii.ttf", "georgiai.ttf", "ariali.ttf", "arial.ttf"):
            try:
                font = ImageFont.truetype(font_name, max(20, self.height // 20))
                break
            except Exception:
                continue
        if font is None:
            font = ImageFont.load_default()

        bbox = draw.textbbox((0, 0), text, font=font)
        tw = bbox[2] - bbox[0]
        tx = (self.width - tw) * 0.5
        ty = self.height - max(48, self.height // 10)
        glow_col = scale_color((255, 95, 165), alpha * 0.85)
        core_col = scale_color((255, 235, 245), alpha)

        draw.text((tx, ty), text, font=font, fill=glow_col)
        blurred = overlay.filter(ImageFilter.GaussianBlur(radius=4.0))
        core_ov = Image.new("RGB", (self.width, self.height), (0, 0, 0))
        ImageDraw.Draw(core_ov).text((tx, ty), text, font=font, fill=core_col)

        arr = (
            np.asarray(frame, dtype=np.float32)
            + np.asarray(blurred, dtype=np.float32) * 0.85
            + np.asarray(core_ov, dtype=np.float32)
        )
        frame.paste(Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)))
