import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { cases } from "../data/content.js";
import { ArrowUpRight, Play } from "./icons.jsx";

export default function Showcase({ reduced, phase, onPlayShift, onOpenCase }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const cardRef = useRef(null);
  const headingRef = useRef(null);
  const captionRef = useRef(null);
  const playRef = useRef(null);

  useLayoutEffect(() => {
    if (reduced || phase !== "done") return undefined;

    const track = trackRef.current;
    const stage = stageRef.current;
    const card = cardRef.current;
    const heading = headingRef.current;
    const caption = captionRef.current;
    const play = playRef.current;
    if (!track || !stage || !card || !heading || !caption || !play) return undefined;

    const mm = gsap.matchMedia();

    mm.add({ compact: "(max-width: 719px)", desktop: "(min-width: 720px)" }, (context) => {
      const compact = Boolean(context.conditions.compact);
      const insetTop = compact ? 160 : 168;
      const insetBottom = compact ? 16 : 64;
      const sideFraction = compact ? 0.03 : 0.06;
      const radius = compact ? 22 : 28;

      const clipped = () => {
        const side = Math.round(stage.clientWidth * sideFraction);
        return `inset(${insetTop}px ${side}px ${insetBottom}px ${side}px round ${radius}px)`;
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        card,
        { clipPath: "inset(0px 0px 0px 0px round 0px)" },
        { clipPath: clipped, duration: 1 },
        0,
      )
        .fromTo(
          heading,
          { y: 0, scale: 1 },
          {
            y: () => -(heading.offsetTop - 72),
            scale: 0.72,
            transformOrigin: "50% 0%",
            duration: 0.9,
          },
          0,
        )
        .fromTo(play, { autoAlpha: 1, scale: 1 }, { autoAlpha: 0, scale: 0.7, duration: 0.35 }, 0)
        .fromTo(caption, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.45 }, 0.55);
    });

    return () => mm.revert();
  }, [phase, reduced]);

  return (
    <section id="work" className="showcase" aria-labelledby="showcase-title">
      <div className="showcase__track" ref={trackRef}>
        <div className="showcase__stage" ref={stageRef}>
          <div className="showcase__card" ref={cardRef}>
            <img
              className="showcase__art"
              src="/assets/art/showcase.svg"
              alt="Neon illustration of a support specialist on headset in front of a pink-and-violet Abuja skyline at sunset, with a yellow sports car and palm trees."
              width="1600"
              height="900"
              loading="lazy"
              decoding="async"
            />
            <div className="showcase__shade" aria-hidden="true" />

            <div className="showcase__caption" ref={captionRef}>
              <div className="showcase__caption-copy">
                <p className="eyebrow eyebrow--light">
                  <span className="eyebrow__dot" />
                  Feature · Interactive
                </p>
                <h3 className="showcase__caption-title">A DAY ON THE LINE</h3>
                <p className="showcase__caption-line">One call, four moves — from ring to resolution.</p>
              </div>
              <button type="button" className="pill pill--cream showcase__caption-play" onClick={onPlayShift}>
                <Play size={14} /> Play
              </button>
            </div>
          </div>

          <div className="showcase__heading" ref={headingRef}>
            <p className="eyebrow eyebrow--light showcase__eyebrow">
              <span className="eyebrow__dot" />
              WATCH
            </p>
            <h2 id="showcase-title" className="showcase__title">
              MEET THE SPECIALIST
            </h2>
          </div>

          <div className="showcase__play-wrap">
            <button
              type="button"
              className="showcase__play"
              ref={playRef}
              onClick={onPlayShift}
              aria-label="Play the interactive call walkthrough"
            >
              <span className="showcase__play-circle" aria-hidden="true">
                <span className="showcase__play-ring" />
                <Play size={26} />
              </span>
              <span className="showcase__play-label">Play the call</span>
            </button>
          </div>
        </div>
      </div>

      <div className="cases container">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow" data-reveal>
              <span className="eyebrow__dot" />
              Case Files
            </p>
            <h2 className="section-title" data-reveal data-reveal-delay="0.05">
              THE WORK, ON THE RECORD.
            </h2>
          </div>
          <p className="section-sub" data-reveal data-reveal-delay="0.1">
            Three files from the CV — a hotline, a rollout and an escalation.
          </p>
        </div>

        <div className="cases__grid">
          {cases.map((item, index) => (
            <article
              className="case-card"
              key={item.id}
              data-reveal
              data-reveal-delay={String(index * 0.08)}
            >
              <div className="case-card__media">
                <img
                  src={item.art}
                  alt={item.alt}
                  width="800"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
                <span className="case-card__file">{item.file}</span>
              </div>
              <div className="case-card__body">
                <p className="case-card__tag">{item.tag}</p>
                <h3 className="case-card__title">{item.title}</h3>
                <p className="case-card__meta">
                  {item.org} <span aria-hidden="true">·</span> {item.dates}
                </p>
                <p className="case-card__blurb">{item.blurb}</p>
                <button
                  type="button"
                  className="case-card__cta"
                  onClick={() => onOpenCase(item.id)}
                >
                  Open case file <ArrowUpRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
