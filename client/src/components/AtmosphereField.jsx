import { useEffect, useRef } from "react";

export default function AtmosphereField({ spectrum = "cyan" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const host = canvas.closest(".site-shell") || document.documentElement;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let t = 0;

    const pointer = { x: -9999, y: -9999 };
    const nodes = Array.from({ length: 26 }, (_, i) => ({
      x: ((i * 173 + 53) % 100) / 100,
      y: ((i * 97 + 29) % 100) / 100,
      r: 1 + (i % 3) * 0.55,
      vx: ((i % 5) - 2) * 0.00009,
      vy: (((i * 3) % 5) - 2) * 0.00007,
      phase: i * 0.7
    }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      host.style.setProperty("--cursor-x", `${e.clientX}px`);
      host.style.setProperty("--cursor-y", `${e.clientY}px`);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const style = getComputedStyle(host);
      const accent = style.getPropertyValue("--accent").trim() || "#38f2ff";
      const accent2 = style.getPropertyValue("--accent-2").trim() || "#8b5cf6";

      // Subtle spatial constellation links near the cursor or across the field
      const pts = nodes.map((n) => {
        if (!reducedMotion) {
          n.x = (n.x + n.vx + 1) % 1;
          n.y = (n.y + n.vy + 1) % 1;
        }
        return {
          x: n.x * width,
          y: n.y * height,
          r: n.r,
          a: reducedMotion ? 0.25 : 0.16 + 0.14 * Math.sin(t * 0.02 + n.phase)
        };
      });

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160) {
            const alpha = (1 - dist / 160) * 0.11;
            ctx.strokeStyle = `${accent}${Math.round(alpha * 255).toString(16).padStart(2, "0")}`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        // Slight cursor attraction glow
        const dCursor = Math.hypot(p.x - pointer.x, p.y - pointer.y);
        const boost = dCursor < 220 ? (1 - dCursor / 220) * 0.45 : 0;
        ctx.fillStyle = i % 2 === 0 ? accent : accent2;
        ctx.globalAlpha = Math.min(0.85, p.a + boost);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + boost * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!reducedMotion) {
        t += 1;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [spectrum]);

  return (
    <div className="atmosphere-layer" aria-hidden="true">
      <div className="atmosphere-aurora aurora-a" />
      <div className="atmosphere-aurora aurora-b" />
      <div className="atmosphere-grid" />
      <div className="atmosphere-cursor-glow" />
      <canvas ref={canvasRef} className="atmosphere-canvas" />
      <div className="atmosphere-vignette" />
    </div>
  );
}
