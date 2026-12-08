"use client";

import { useEffect, useRef } from "react";

const SPACING = 34; // px between dots
const RADIUS = 140; // cursor influence radius
const MAX_PUSH = 16; // how far dots shove away from the cursor
const DOT_MIN = 1.1;
const DOT_MAX = 2.9;

// base color (slate) -> active color (sky) as a dot nears the cursor
const BASE_RGB = [150, 170, 210];
const ACTIVE_RGB = [125, 211, 252];

type Dot = { bx: number; by: number; x: number; y: number };

/**
 * Interactive dot grid drawn on a canvas. Dots near the cursor brighten, grow,
 * and are pushed away, easing back once the cursor moves on. The animation loop
 * pauses when the cursor is idle/off-screen and the grid has settled.
 */
export default function DotGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let dots: Dot[] = [];
    let mx = -9999;
    let my = -9999;
    let raf = 0;
    let running = false;

    const build = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(w / SPACING) + 1;
      const rows = Math.ceil(h / SPACING) + 1;
      const offX = (w - (cols - 1) * SPACING) / 2;
      const offY = (h - (rows - 1) * SPACING) / 2;
      dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = offX + c * SPACING;
          const by = offY + r * SPACING;
          dots.push({ bx, by, x: bx, y: by });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      let moving = false;

      for (const d of dots) {
        const dx = d.bx - mx;
        const dy = d.by - my;
        const dist = Math.hypot(dx, dy);
        const f = dist < RADIUS ? 1 - dist / RADIUS : 0;
        const ef = f * f; // ease

        const nd = dist || 1;
        const tx = d.bx + (dx / nd) * ef * MAX_PUSH;
        const ty = d.by + (dy / nd) * ef * MAX_PUSH;
        d.x += (tx - d.x) * 0.2;
        d.y += (ty - d.y) * 0.2;
        if (Math.abs(tx - d.x) > 0.1 || Math.abs(ty - d.y) > 0.1) moving = true;

        const rad = DOT_MIN + (DOT_MAX - DOT_MIN) * ef;
        const alpha = 0.16 + 0.74 * ef;
        const R = Math.round(BASE_RGB[0] + (ACTIVE_RGB[0] - BASE_RGB[0]) * ef);
        const G = Math.round(BASE_RGB[1] + (ACTIVE_RGB[1] - BASE_RGB[1]) * ef);
        const B = Math.round(BASE_RGB[2] + (ACTIVE_RGB[2] - BASE_RGB[2]) * ef);

        ctx.beginPath();
        ctx.arc(d.x, d.y, rad, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${R},${G},${B},${alpha})`;
        ctx.fill();
      }

      // Keep animating while the cursor is on screen or dots are still settling.
      if (mx > -9999 || moving) {
        raf = requestAnimationFrame(draw);
      } else {
        running = false;
      }
    };

    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(draw);
      }
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      kick();
    };
    const onLeave = () => {
      mx = -9999;
      my = -9999;
      kick();
    };
    const onResize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      build();
      kick();
    };

    build();
    draw(); // initial static frame

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 bg-bg">
      {/* faint depth glow at the top */}
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(56,189,248,0.08),transparent_70%)]" />
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
