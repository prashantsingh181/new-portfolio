"use client";

import { useEffect, useRef } from "react";

const LINK_DIST = 132; // max distance to draw a node-to-node link
const CURSOR_DIST = 210; // cursor influence / link radius
const LINK_DIST_SQ = LINK_DIST * LINK_DIST;
const CURSOR_DIST_SQ = CURSOR_DIST * CURSOR_DIST;
const NODE_RGB = "225,238,255";
const LINE_RGB = "120,165,225";
const CURSOR_RGB = "125,211,252";

type Node = { x: number; y: number; vx: number; vy: number };

/**
 * Constellation network spanning the full page height: scrolling moves through
 * different regions of one big field, and the cursor acts as a node.
 *
 * Performance notes:
 * - Nodes live in document coordinates, but the canvas is only viewport-sized
 *   and fixed. Each frame draws just the nodes near the viewport, so cost
 *   stays flat no matter how long the page is.
 * - Distances are compared squared (no sqrt in the hot pair loop).
 * - Animation starts once the browser is idle, runs at 30fps on touch devices
 *   (no cursor to react to), and stops while the tab is hidden.
 * - prefers-reduced-motion draws a single static frame.
 */
export default function ConstellationBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const frameInterval = coarse ? 1000 / 30 : 0;

    let dpr = 1;
    let vw = 0; // viewport size (canvas size)
    let vh = 0;
    let docH = 0; // field height (document)
    let nodes: Node[] = [];
    let mx = -9999; // cursor in document coordinates
    let my = -9999;
    let lastCX = -1;
    let lastCY = -1;
    let raf = 0;
    let running = false;
    let lastFrame = 0;
    const visible: Node[] = [];

    const sizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      vw = window.innerWidth;
      vh = window.innerHeight;
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      docH = Math.max(document.documentElement.scrollHeight, vh);
      // Same density as before; fewer nodes on small screens.
      const cap = coarse ? 120 : 220;
      const count = Math.min(Math.round((vw * docH) / 18000), cap);
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * vw,
        y: Math.random() * docH,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
    };

    const draw = () => {
      const top = window.scrollY;
      ctx.clearRect(0, 0, vw, vh);

      // Collect nodes within the viewport (plus link margin).
      visible.length = 0;
      const minY = top - LINK_DIST;
      const maxY = top + vh + LINK_DIST;
      for (const n of nodes) {
        if (!reduce) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > vw) n.vx *= -1;
          if (n.y < 0 || n.y > docH) n.vy *= -1;
        }
        if (n.y >= minY && n.y <= maxY) {
          if (!reduce && mx > -9999) {
            const dx = mx - n.x;
            const dy = my - n.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < CURSOR_DIST_SQ) {
              const f = (1 - Math.sqrt(d2) / CURSOR_DIST) * 0.02;
              n.x += dx * f;
              n.y += dy * f;
            }
          }
          visible.push(n);
        }
      }

      // node-to-node links (visible nodes only)
      ctx.lineWidth = 1;
      for (let i = 0; i < visible.length; i++) {
        const a = visible[i];
        for (let j = i + 1; j < visible.length; j++) {
          const b = visible[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST_SQ) {
            ctx.strokeStyle = `rgba(${LINE_RGB},${(1 - Math.sqrt(d2) / LINK_DIST) * 0.32})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y - top);
            ctx.lineTo(b.x, b.y - top);
            ctx.stroke();
          }
        }
      }

      // cursor links + cursor node
      if (mx > -9999) {
        for (const n of visible) {
          const dx = mx - n.x;
          const dy = my - n.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < CURSOR_DIST_SQ) {
            ctx.strokeStyle = `rgba(${CURSOR_RGB},${(1 - Math.sqrt(d2) / CURSOR_DIST) * 0.6})`;
            ctx.beginPath();
            ctx.moveTo(mx, my - top);
            ctx.lineTo(n.x, n.y - top);
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(mx, my - top, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${CURSOR_RGB},0.95)`;
        ctx.fill();
      }

      // nodes (one path, one fill)
      ctx.beginPath();
      for (const n of visible) {
        ctx.moveTo(n.x + 1.6, n.y - top);
        ctx.arc(n.x, n.y - top, 1.6, 0, Math.PI * 2);
      }
      ctx.fillStyle = `rgba(${NODE_RGB},0.7)`;
      ctx.fill();
    };

    const loop = (t: number) => {
      if (!running) return;
      if (!frameInterval || t - lastFrame >= frameInterval) {
        lastFrame = t;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduce || running || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    // With reduced motion: redraw only when something changes.
    let pending = 0;
    const redraw = () => {
      if (running || pending) return;
      pending = requestAnimationFrame(() => {
        pending = 0;
        draw();
      });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      lastCX = e.clientX;
      lastCY = e.clientY;
      mx = e.pageX;
      my = e.pageY;
      if (reduce) redraw();
    };
    const onScroll = () => {
      if (lastCX >= 0) {
        mx = lastCX + window.scrollX;
        my = lastCY + window.scrollY;
      }
      redraw(); // keeps the static field in sync with scrolling
    };
    const onLeave = () => {
      mx = -9999;
      my = -9999;
      lastCX = -1;
      redraw();
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    let resizeRaf = 0;
    const onResize = () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        const prevW = vw;
        sizeCanvas();
        // Only reseed when the width changes (mobile URL bars change height).
        if (vw !== prevW) seed();
        else docH = Math.max(document.documentElement.scrollHeight, vh);
        redraw();
      });
    };
    const ro = new ResizeObserver(onResize);

    sizeCanvas();
    seed();
    draw();

    // Start animating once the page has settled, so it never competes with load.
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idle = hasIdle
      ? window.requestIdleCallback(start, { timeout: 2500 })
      : setTimeout(start, 1500);

    ro.observe(document.body);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      if (hasIdle) window.cancelIdleCallback(idle as number);
      else clearTimeout(idle);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      if (pending) cancelAnimationFrame(pending);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none">
      {/* page-top glow (scrolls with the page) */}
      <div className="absolute inset-x-0 top-0 -z-10 h-svh bg-[radial-gradient(60%_40%_at_50%_0%,rgba(56,189,248,0.08),transparent_70%)]" />
      <canvas ref={canvasRef} className="fixed left-0 top-0 -z-20" />
    </div>
  );
}
