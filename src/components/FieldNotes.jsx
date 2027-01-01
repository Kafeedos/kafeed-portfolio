import { noteCovers, notes } from "../data/content.js";
import { ArrowUpRight } from "./icons.jsx";

export default function FieldNotes({ onOpenNote }) {
  return (
    <section id="notes" className="notes" aria-labelledby="notes-title">
      <div className="container">
        <div className="notes__head">
          <div>
            <p className="eyebrow" data-reveal>
              <span className="eyebrow__dot" />
              Field Notes
            </p>
            <h2 id="notes-title" className="section-title section-title--xl" data-reveal data-reveal-delay="0.05">
              LESSONS FROM THE LINE.
            </h2>
          </div>
          <div className="notes__head-side" data-reveal data-reveal-delay="0.1">
            <p className="section-sub">
              Short notes on support, escalation and documentation — written from the hotline, not
              from a textbook.
            </p>
            <span className="notes__disclosure">Written for this portfolio.</span>
          </div>
        </div>

        <div className="notes__grid">
          {notes.map((note, index) => (
            <article
              className="note-card"
              key={note.id}
              data-reveal
              data-reveal-delay={String(index * 0.08)}
            >
              <div className="note-card__cover">
                <img
                  src={noteCovers[note.cover]}
                  alt=""
                  width="800"
                  height="500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="note-card__body">
                <div className="note-card__meta">
                  <span className="note-card__tag">{note.tag}</span>
                  <span>{note.read}</span>
                </div>
                <h3 className="note-card__title">{note.title}</h3>
                <p className="note-card__excerpt">{note.excerpt}</p>
                <div className="note-card__foot" aria-hidden="true">
                  <span>Read note</span>
                  <span className="note-card__arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="note-card__hit"
                aria-label={`Read note: ${note.title}`}
                onClick={() => onOpenNote(note.id)}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
