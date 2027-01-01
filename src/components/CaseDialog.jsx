import Modal from "./Modal.jsx";
import { cases } from "../data/content.js";
import { ArrowRight } from "./icons.jsx";

export default function CaseDialog({ caseId, onClose, onOpenCase }) {
  const index = Math.max(
    0,
    cases.findIndex((item) => item.id === caseId),
  );
  const item = cases[index];
  const next = cases[(index + 1) % cases.length];

  return (
    <Modal onClose={onClose} labelledBy="case-dialog-title" size="lg" resetKey={item.id}>
      <article className="case-dialog">
        <div className="case-dialog__media">
          <img src={item.art} alt={item.alt} width="800" height="600" decoding="async" />
          <div className="case-dialog__media-tags">
            <span>{item.file}</span>
            <span>{item.dates}</span>
          </div>
        </div>

        <div className="case-dialog__body">
          <p className="eyebrow">
            <span className="eyebrow__dot" />
            {item.tag}
          </p>
          <h2 id="case-dialog-title" className="case-dialog__title">
            {item.title}
          </h2>
          <p className="case-dialog__role">
            {item.role} <span aria-hidden="true">·</span> {item.orgLong}{" "}
            <span aria-hidden="true">·</span> {item.dates}
          </p>
          <p className="case-dialog__summary">{item.summary}</p>

          <h3 className="case-dialog__sub">What I handled</h3>
          <ul className="case-dialog__bullets">
            {item.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>

          <div className="case-dialog__skills" aria-label="Skills used">
            {item.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>

          <div className="case-dialog__foot">
            <button type="button" className="pill pill--pink" onClick={onClose}>
              Close case file
            </button>
            <button type="button" className="pill pill--outline" onClick={() => onOpenCase(next.id)}>
              Next: {next.title} <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </article>
    </Modal>
  );
}
