import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { heroTiles } from "../data/content.js";

function preload(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      if (typeof img.decode === "function") {
        img.decode().then(resolve).catch(resolve);
      } else {
        resolve();
      }
    };
    img.onerror = resolve;
    img.src = src;
  });
}

/**
 * Loader overlay. Holds the screen until fonts and hero art are ready (min 1.1s,
 * max 2.8s), then fades away while the hero intro plays behind it.
 */
export default function Intro({ onReveal, onDone }) {
  const rootRef = useRef(null);
  const barRef = useRef(null);
  const callbacks = useRef({ onReveal, onDone });
  callbacks.current = { onReveal, onDone };

  useLayoutEffect(() => {
    let cancelled = false;
    const root = rootRef.current;
    const bar = barRef.current;

    const timeline = gsap.timeline({ paused: true });
    timeline
      .fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1.15, ease: "power2.inOut" }, 0)
      .to(
        root,
        {
          y: -24,
          opacity: 0,
          duration: 0.45,
          ease: "power2.inOut",
          onStart: () => {
            if (!cancelled) callbacks.current.onReveal();
          },
          onComplete: () => {
            if (!cancelled) callbacks.current.onDone();
          },
        },
        1.15,
      );

    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const fonts = document.fonts?.ready ?? Promise.resolve();
    const art = Promise.all(heroTiles.map((tile) => preload(tile.src)));
    const ready = Promise.all([fonts, art, wait(1100)]);
    const limit = wait(2800);

    Promise.race([ready, limit]).then(() => {
      if (cancelled) return;
      if (document.fonts?.ready) document.fonts.ready.catch(() => {});
      timeline.play(0);
    });

    return () => {
      cancelled = true;
      timeline.kill();
    };
  }, []);

  return (
    <div className="intro" ref={rootRef} role="status" aria-live="polite" aria-label="Loading portfolio">
      <div className="intro__glow intro__glow--pink" aria-hidden="true" />
      <div className="intro__glow intro__glow--cyan" aria-hidden="true" />
      <div className="intro__grid" aria-hidden="true" />

      <div className="intro__inner">
        <div className="intro__mark" aria-hidden="true">
          AKO<span>.</span>
        </div>
        <p className="intro__label">
          Picking up the line
          <span className="intro__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </p>
        <div className="intro__bar" aria-hidden="true">
          <span ref={barRef} />
        </div>
        <p className="intro__sub">Abdulkafid Okeji · Support Specialist</p>
      </div>
    </div>
  );
}
