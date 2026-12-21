"""
Romantic 'Drawn From Scratch' Python Animation Suite
====================================================
Interactive neon-glow Python animation app featuring 3 romantic heart scenes:
  1. Glowing Neon Heart & Rose Sketch
  2. Parametric String-Art & Spirograph Heart
  3. Starlight Particle & Couple Silhouette Heart

Usage:
  python love_animation.py                        # Launch interactive window
  python love_animation.py --scene 2              # Start on Scene 2
  python love_animation.py --text "Forever Yours" # Add glowing subtitle at end
  python love_animation.py --scene 1 --export-gif out.gif --export-png out.png
"""

from __future__ import annotations

import argparse
import os
import time
from typing import Optional

from PIL import Image

from scenes import SCENES, BaseScene


def export_png(scene_id: int, out_path: str, width: int = 1280, height: int = 720, subtitle: str = "") -> None:
    scene: BaseScene = SCENES[scene_id](width, height)
    # Step a few frames near completion so sparks/shimmer are natural
    frame = scene.render(progress=1.0, time_sec=1.2, subtitle=subtitle)
    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    frame.save(out_path)
    print(f"Saved PNG: {out_path}")


def export_gif(
    scene_id: int,
    out_path: str,
    width: int = 640,
    height: int = 360,
    fps: int = 20,
    draw_seconds: float = 6.5,
    hold_seconds: float = 1.8,
    subtitle: str = "",
) -> None:
    scene: BaseScene = SCENES[scene_id](width, height)
    draw_frames = max(10, int(draw_seconds * fps))
    hold_frames = max(5, int(hold_seconds * fps))
    total_frames = draw_frames + hold_frames

    frames = []
    for i in range(total_frames):
        progress = min(1.0, i / float(draw_frames - 1))
        t_sec = i / float(fps)
        img = scene.render(progress=progress, time_sec=t_sec, subtitle=subtitle)
        frames.append(img.convert("P", palette=Image.Palette.ADAPTIVE, colors=256))

    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    duration_ms = int(round(1000.0 / fps))
    frames[0].save(
        out_path,
        save_all=True,
        append_images=frames[1:],
        duration=duration_ms,
        loop=0,
        optimize=True,
    )
    print(f"Saved animated GIF ({total_frames} frames): {out_path}")


class LoveAnimationApp:
    """Sleek dark-themed Tkinter viewer for real-time from-scratch neon animations."""

    def __init__(
        self,
        initial_scene: int = 1,
        width: int = 960,
        height: int = 540,
        draw_seconds: float = 8.5,
        subtitle: str = "",
    ):
        import tkinter as tk
        from PIL import ImageTk

        self.tk = tk
        self.ImageTk = ImageTk
        self.width = width
        self.height = height
        self.draw_seconds = draw_seconds
        self.subtitle = subtitle

        self.root = tk.Tk()
        self.root.title("Romantic Glow Animation — Drawn From Scratch")
        self.root.configure(bg="#09060f")
        self.root.resizable(False, False)

        self.canvas_label = tk.Label(self.root, bg="#09060f", bd=0, highlightthickness=0)
        self.canvas_label.pack(padx=0, pady=0)

        # Bottom dark HUD bar
        hud = tk.Frame(self.root, bg="#120c1c", height=48)
        hud.pack(fill=tk.X)

        btn_style = dict(
            bg="#1e1430",
            fg="#f7d7ea",
            activebackground="#3b1d4a",
            activeforeground="#ffffff",
            relief=tk.FLAT,
            padx=10,
            pady=6,
            font=("Segoe UI", 9, "bold"),
            cursor="hand2",
        )

        self.scene_buttons = {}
        for sid, label in [
            (1, "1. Neon Heart & Rose"),
            (2, "2. String-Art Heart"),
            (3, "3. Starlight Couple"),
        ]:
            b = tk.Button(hud, text=label, command=lambda s=sid: self.switch_scene(s), **btn_style)
            b.pack(side=tk.LEFT, padx=5, pady=7)
            self.scene_buttons[sid] = b

        self.status_var = tk.StringVar(value="Drawing from scratch...")
        status_lbl = tk.Label(
            hud,
            textvariable=self.status_var,
            bg="#120c1c",
            fg="#c89bb8",
            font=("Segoe UI", 9),
        )
        status_lbl.pack(side=tk.LEFT, padx=14)

        tk.Button(hud, text="Save GIF (G)", command=self.save_current_gif, **btn_style).pack(side=tk.RIGHT, padx=5, pady=7)
        tk.Button(hud, text="Save PNG (S)", command=self.save_current_png, **btn_style).pack(side=tk.RIGHT, padx=4, pady=7)
        tk.Button(hud, text="Replay (R)", command=self.replay, **btn_style).pack(side=tk.RIGHT, padx=4, pady=7)
        self.pause_btn = tk.Button(hud, text="Pause (Space)", command=self.toggle_pause, **btn_style)
        self.pause_btn.pack(side=tk.RIGHT, padx=4, pady=7)

        # Keyboard shortcuts
        self.root.bind("1", lambda _e: self.switch_scene(1))
        self.root.bind("2", lambda _e: self.switch_scene(2))
        self.root.bind("3", lambda _e: self.switch_scene(3))
        self.root.bind("r", lambda _e: self.replay())
        self.root.bind("R", lambda _e: self.replay())
        self.root.bind("<space>", lambda _e: self.toggle_pause())
        self.root.bind("s", lambda _e: self.save_current_png())
        self.root.bind("S", lambda _e: self.save_current_png())
        self.root.bind("g", lambda _e: self.save_current_gif())
        self.root.bind("G", lambda _e: self.save_current_gif())
        self.root.bind("<Escape>", lambda _e: self.root.destroy())

        self.scene_id = initial_scene
        self.scene: BaseScene = SCENES[initial_scene](self.width, self.height)
        self.paused = False
        self.elapsed = 0.0
        self.last_tick = time.perf_counter()
        self._photo: Optional[object] = None

        self._highlight_active_button()
        self._loop()

    def _highlight_active_button(self) -> None:
        for sid, btn in self.scene_buttons.items():
            if sid == self.scene_id:
                btn.configure(bg="#c21f66", fg="#ffffff")
            else:
                btn.configure(bg="#1e1430", fg="#f7d7ea")

    def switch_scene(self, scene_id: int) -> None:
        self.scene_id = scene_id
        self.scene = SCENES[scene_id](self.width, self.height)
        self.elapsed = 0.0
        self.paused = False
        self.pause_btn.configure(text="Pause (Space)")
        self._highlight_active_button()
        self.status_var.set("Drawing from scratch...")

    def replay(self) -> None:
        self.scene.reset()
        self.elapsed = 0.0
        self.paused = False
        self.pause_btn.configure(text="Pause (Space)")
        self.status_var.set("Drawing from scratch...")

    def toggle_pause(self) -> None:
        self.paused = not self.paused
        self.pause_btn.configure(text="Resume (Space)" if self.paused else "Pause (Space)")

    def save_current_png(self) -> None:
        out_name = f"scene_{self.scene_id}_snapshot.png"
        export_png(self.scene_id, out_name, width=1280, height=720, subtitle=self.subtitle)
        self.status_var.set(f"Saved {out_name}")

    def save_current_gif(self) -> None:
        out_name = f"scene_{self.scene_id}_animation.gif"
        self.status_var.set("Exporting GIF...")
        self.root.update_idletasks()
        export_gif(self.scene_id, out_name, width=640, height=360, subtitle=self.subtitle)
        self.status_var.set(f"Saved {out_name}")

    def _loop(self) -> None:
        now = time.perf_counter()
        dt = min(0.08, now - self.last_tick)
        self.last_tick = now

        if not self.paused:
            self.elapsed += dt

        progress = min(1.0, self.elapsed / self.draw_seconds)
        if progress < 1.0:
            self.status_var.set(f"Drawing... {int(progress * 100)}%")
        else:
            self.status_var.set("Complete — Glowing")

        img = self.scene.render(progress=progress, time_sec=self.elapsed, subtitle=self.subtitle)
        self._photo = self.ImageTk.PhotoImage(img)
        self.canvas_label.configure(image=self._photo)

        self.root.after(28, self._loop)

    def run(self) -> None:
        self.root.mainloop()


def main() -> None:
    parser = argparse.ArgumentParser(description="Romantic 'Drawn From Scratch' Neon Glow Python Animation")
    parser.add_argument("--scene", type=int, choices=[1, 2, 3], default=1, help="Scene to run (1, 2, or 3)")
    parser.add_argument("--text", type=str, default="", help="Optional romantic message revealed near the end")
    parser.add_argument("--duration", type=float, default=8.5, help="Draw-from-scratch duration in seconds")
    parser.add_argument("--width", type=int, default=960, help="Window or export width")
    parser.add_argument("--height", type=int, default=540, help="Window or export height")
    parser.add_argument("--export-png", type=str, default="", help="Export final frame to PNG and exit")
    parser.add_argument("--export-gif", type=str, default="", help="Export full from-scratch animation to GIF and exit")
    args = parser.parse_args()

    if args.export_png or args.export_gif:
        if args.export_png:
            export_png(args.scene, args.export_png, width=args.width, height=args.height, subtitle=args.text)
        if args.export_gif:
            export_gif(
                args.scene,
                args.export_gif,
                width=min(args.width, 720),
                height=min(args.height, 405),
                draw_seconds=args.duration,
                subtitle=args.text,
            )
        return

    app = LoveAnimationApp(
        initial_scene=args.scene,
        width=args.width,
        height=args.height,
        draw_seconds=args.duration,
        subtitle=args.text,
    )
    app.run()


if __name__ == "__main__":
    main()
