import { useCallback, useRef } from "react";

export function useSpotlightTilt(maxTilt = 6) {
  const elementRef = useRef(null);

  const onPointerMove = useCallback(
    (event) => {
      const el = elementRef.current;
      if (!el) return;
      if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) {
        return;
      }
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const px = Math.max(0, Math.min(1, x / rect.width));
      const py = Math.max(0, Math.min(1, y / rect.height));
      const ry = (px - 0.5) * maxTilt * 2;
      const rx = (0.5 - py) * maxTilt * 2;
      el.style.setProperty("--spot-x", `${px * 100}%`);
      el.style.setProperty("--spot-y", `${py * 100}%`);
      el.style.setProperty("--tilt-x", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--tilt-y", `${ry.toFixed(2)}deg`);
    },
    [maxTilt]
  );

  const onPointerLeave = useCallback(() => {
    const el = elementRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  }, []);

  return { ref: elementRef, onPointerMove, onPointerLeave };
}
