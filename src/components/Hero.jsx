import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { heroTiles } from "../data/content.js";
import { ArrowDown, ArrowUpRight, Sparkle } from "./icons.jsx";

const svgNs = { transformPerspective: 900, transformOrigin: "50% 50%" };

export default function Hero({ reduced, introPlayed, phase }) {
  const rootRef = useRef(null);

  // Intro start state: tiles sit far behind the screen, wordmark is oversized and tilted.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return undefined;

    const ctx = gsap.context(() => {
      const tiles = gsap.utils.toArray(root.querySelectorAll(".hero-tile"));
      const ui = [
        ...root.querySelectorAll(".hero__info, .hero__fine, .hero__cue"),
        ...document.querySelectorAll(".site-nav__brand, .site-nav__menu"),
      ];

      gsap.set(tiles, { z: -700, y: 80, scale: 1.5, opacity: 0, ...svgNs });
      gsap.set(root.querySelector(".hero__wordmark"), { scale: 1.9, opacity: 0, rotation: -7 });
      gsap.set(ui, { y: 14, opacity: 0 });
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  // Play the intro once the loader starts fading.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reduced || !introPlayed) return undefined;

    const ctx = gsap.context(() => {
      const tiles = Array.from(root.querySelectorAll(".hero-tile")).sort(
        (a, b) => Math.abs(Number(a.dataset.index) - 5.5) - Math.abs(Number(b.dataset.index) - 5.5),
      );
      const ui = [
        ...root.querySelectorAll(".hero__info, .hero__fine, .hero__cue"),
        ...document.querySelectorAll(".site-nav__brand, .site-nav__menu"),
      ];

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(
        tiles,
        { z: 0, y: 0, scale: 1, opacity: 1, duration: 0.9, stagger: { each: 0.045, from: "start" } },
        0,
      )
        .to(".hero__wordmark", { scale: 1, opacity: 1, rotation: -3, duration: 0.8, ease: "back.out(1.6)" }, 0.42)
        .to(ui, { y: 0, opacity: 1, duration: 0.55, ease: "power2.out", stagger: 0.05 }, 0.55);
    }, root);

    return () => ctx.revert();
  }, [introPlayed, reduced]);

  // Scroll-scrubbed hero exit once the loader/intro has finished.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reduced || phase !== "done") return undefined;

    const navCta = document.querySelector(".site-nav__cta");
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=110%",
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        ".hero__poster",
        { scale: 1, y: 0, opacity: 1, filter: "blur(0px)" },
        { scale: 0.86, y: -30, opacity: 0, filter: "blur(6px)", duration: 1 },
        0,
      )
        .fromTo(
          [".hero__info", ".hero__fine", ".hero__cue"],
          { y: 0, opacity: 1 },
          { y: -18, opacity: 0, duration: 0.6 },
          0,
        )
        .fromTo(".hero__fade", { opacity: 0 }, { opacity: 1, duration: 0.85 }, 0.1);

      if (navCta) {
        tl.fromTo(
          navCta,
          { autoAlpha: 0, y: -10, scale: 0.92 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.22 },
          0,
        );
      }
    }, root);

    return () => ctx.revert();
  }, [phase, reduced]);

  return (
    <section id="top" className="hero" ref={rootRef} aria-labelledby="hero-title">
      <div className="hero__ambient" aria-hidden="true">
        <span className="hero__orb hero__orb--pink" />
        <span className="hero__orb hero__orb--violet" />
        <span className="hero__orb hero__orb--cyan" />
        <span className="hero__grid" />
      </div>

      <div className="hero__inner">
        <div
          className="hero__poster"
          role="img"
          aria-label="A comic-poster mosaic in pink, violet and cyan: a support specialist in a headset answers calls, fixes tickets and works late under the Abuja skyline."
        >
          <div className="hero__tiles" aria-hidden="true">
            {heroTiles.map((tile, index) => (
              <div className="hero-tile" data-index={index} key={tile.src}>
                <img
                  src={tile.src}
                  alt=""
                  width="400"
                  height="300"
                  draggable="false"
                  loading="eager"
                  decoding="async"
                />
              </div>
            ))}
          </div>
          <div className="hero__poster-shade" aria-hidden="true" />
          <div className="hero__wordmark" aria-hidden="true">
            <span className="hero__word hero__word--the">the</span>
            <span className="hero__word hero__word--first">first</span>
            <span className="hero__word hero__word--line">line</span>
            <Sparkle className="hero__spark hero__spark--a" size={30} />
            <Sparkle className="hero__spark hero__spark--b" size={20} />
          </div>
        </div>

        <h1 id="hero-title" className="sr-only">
          Abdulkafid Ibrahim Okeji — The First Line. Customer support and call handling specialist.
        </h1>

        <div className="hero__info">
          <div className="hero__role">
            <span className="hero__role-main">Customer Support &amp; Call Handling Specialist</span>
            <span className="hero__role-sub">Helpdesk · Inbound Support · Abuja</span>
          </div>

          <a className="pill pill--pink hero__cta" href="#contact">
            Hire Me <ArrowUpRight size={15} />
          </a>

          <ul className="hero__tags" aria-label="Core skills">
            <li>Inbound Calls</li>
            <li>Ticketing &amp; Escalation</li>
            <li>Windows 10/11 · M365</li>
          </ul>
        </div>

        <p className="hero__fine">
          4+ years across corporate, healthcare and retail support · 100+ incidents closed
        </p>

        <a className="hero__cue" href="#work" aria-label="Scroll to the work">
          <span>Scroll</span>
          <ArrowDown size={15} />
        </a>
      </div>

      <div className="hero__fade" aria-hidden="true" />
    </section>
  );
}
