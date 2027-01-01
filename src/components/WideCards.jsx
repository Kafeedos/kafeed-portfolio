import { wideCards } from "../data/content.js";
import { ArrowUpRight } from "./icons.jsx";

export default function WideCards({ onOpenCase }) {
  return (
    <section className="wide" aria-label="Highlights">
      <div className="wide__list container">
        {wideCards.map((card) => (
          <article
            key={card.id}
            className={`wide-card wide-card--${card.side}`}
            style={{ "--accent": card.accent }}
            data-reveal
          >
            <img
              className="wide-card__art"
              src={card.art}
              alt={card.alt}
              width="1200"
              height="800"
              loading="lazy"
              decoding="async"
            />
            <div className="wide-card__shade" aria-hidden="true" />

            <div className="wide-card__content">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__dot" />
                {card.eyebrow}
              </p>
              <h2 className="wide-card__title">{card.title}</h2>
              <p className="wide-card__body">{card.body}</p>

              {card.cta.caseId ? (
                <button
                  type="button"
                  className="pill wide-card__cta"
                  onClick={() => onOpenCase(card.cta.caseId)}
                >
                  {card.cta.label} <ArrowUpRight size={16} />
                </button>
              ) : (
                <a className="pill wide-card__cta" href={card.cta.href}>
                  {card.cta.label} <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
