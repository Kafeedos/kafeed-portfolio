import { useEffect, useRef } from "react";

export default function CursorGlow({ reduced }) {
  const glowRef = useRef(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return undefined;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !finePointer) {
      el.style.display = "none";
      return undefined;
    }

    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    const draw = () => {
      frame = 0;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    };

    const onMove = (event) => {
      x = event.clientX;
      y = event.clientY;
      el.style.opacity = "1";
      if (!frame) frame = window.requestAnimationFrame(draw);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return <div className="cursor-glow" ref={glowRef} aria-hidden="true" />;
}
