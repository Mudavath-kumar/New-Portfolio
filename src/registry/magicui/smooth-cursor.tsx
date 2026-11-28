import { useEffect, useRef } from "react";

export function SmoothCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const halo = haloRef.current;
    if (!cursor || !halo || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    let running = false;
    const current = { x: -80, y: -80, hx: -80, hy: -80, angle: -28, scale: 1, hScale: 1 };
    const target = { x: -80, y: -80, angle: -28, scale: 1, hScale: 1 };

    const animate = () => {
      current.x += (target.x - current.x) * 0.34;
      current.y += (target.y - current.y) * 0.34;
      current.hx += (target.x - current.hx) * 0.16;
      current.hy += (target.y - current.hy) * 0.16;
      current.scale += (target.scale - current.scale) * 0.22;
      current.hScale += (target.hScale - current.hScale) * 0.18;

      const angleDelta = ((target.angle - current.angle + 540) % 360) - 180;
      current.angle += angleDelta * 0.22;

      cursor.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0) rotate(${current.angle.toFixed(1)}deg) scale(${current.scale.toFixed(3)})`;
      halo.style.transform = `translate3d(${current.hx.toFixed(2)}px, ${current.hy.toFixed(2)}px, 0) scale(${current.hScale.toFixed(3)})`;

      const settled =
        Math.abs(target.x - current.x) < 0.05 &&
        Math.abs(target.y - current.y) < 0.05 &&
        Math.abs(target.x - current.hx) < 0.05 &&
        Math.abs(target.y - current.hy) < 0.05 &&
        Math.abs(target.scale - current.scale) < 0.005 &&
        Math.abs(target.hScale - current.hScale) < 0.005;

      if (settled) {
        running = false;
        frame = 0;
      } else {
        frame = requestAnimationFrame(animate);
      }
    };

    const wake = () => {
      if (!running) {
        running = true;
        frame = requestAnimationFrame(animate);
      }
    };

    const onMove = (event: PointerEvent) => {
      const dx = event.clientX - target.x;
      const dy = event.clientY - target.y;
      target.x = event.clientX;
      target.y = event.clientY;
      if (Math.abs(dx) + Math.abs(dy) > 2.5) {
        target.angle = (Math.atan2(dy, dx) * 180) / Math.PI + 45;
      }
      const hit = (event.target as HTMLElement | null)?.closest(
        "a, button, [role='button'], .ht-band-card, .ht-piece, .exp-row, .education-row, .cap-card"
      );
      target.scale = hit ? 1.18 : 1;
      target.hScale = hit ? 1.65 : 1;
      cursor.dataset["visible"] = "true";
      halo.dataset["visible"] = "true";
      cursor.dataset["interactive"] = hit ? "true" : "false";
      halo.dataset["interactive"] = hit ? "true" : "false";
      wake();
    };

    const onLeave = () => {
      delete cursor.dataset["visible"];
      delete halo.dataset["visible"];
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={haloRef} className="smooth-cursor-halo" aria-hidden="true" />
      <div ref={cursorRef} className="smooth-cursor" aria-hidden="true">
        <svg viewBox="0 0 32 32" focusable="false">
          <path d="M6 3.5 27.5 16 17 18.7 12.8 29z" />
        </svg>
      </div>
    </>
  );
}
