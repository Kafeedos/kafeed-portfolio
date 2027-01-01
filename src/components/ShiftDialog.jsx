import { useState } from "react";
import Modal from "./Modal.jsx";
import { shiftSteps } from "../data/content.js";
import { ArrowRight, Check, Phone, Play } from "./icons.jsx";

export default function ShiftDialog({ onClose }) {
  const [started, setStarted] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const step = shiftSteps[stepIndex];
  const isLast = stepIndex === shiftSteps.length - 1;
  const priorityClass =
    step.ticket.priority === "High"
      ? "is-high"
      : step.ticket.priority === "Resolved"
        ? "is-resolved"
        : "is-normal";

  return (
    <Modal onClose={onClose} labelledBy="shift-dialog-title" size="lg" resetKey={started ? stepIndex : "intro"}>
      <div className="shift-dialog">
        <header className="shift-dialog__head">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow__dot" />
            Interactive · 4 steps · About a minute
          </p>
          <h2 id="shift-dialog-title" className="shift-dialog__title">
            A DAY ON THE LINE
          </h2>
        </header>

        {!started ? (
          <div className="shift-intro">
            <div className="shift-intro__art" aria-hidden="true">
              <span className="shift-intro__ring shift-intro__ring--1" />
              <span className="shift-intro__ring shift-intro__ring--2" />
              <span className="shift-intro__ring shift-intro__ring--3" />
              <span className="shift-intro__icon">
                <Phone size={38} />
              </span>
              <span className="shift-intro__chip shift-intro__chip--time">00:00</span>
              <span className="shift-intro__chip shift-intro__chip--ticket">Ticket open</span>
            </div>

            <p className="shift-intro__copy">
              One call, four moves. This is a simplified walkthrough of how I work an inbound support
              call, built from the hotline and helpdesk work on my CV. It isn&apos;t a recording of a
              real call.
            </p>

            <div className="shift-dialog__foot shift-dialog__foot--center">
              <button
                type="button"
                className="pill pill--pink pill--lg"
                onClick={() => {
                  setStarted(true);
                  setStepIndex(0);
                }}
              >
                <Play size={16} /> Take the call
              </button>
              <button type="button" className="pill pill--ghost" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        ) : (
          <div className="shift-step">
            <ol className="shift-progress" aria-label="Call progress">
              {shiftSteps.map((item, index) => {
                const state = index < stepIndex ? "is-done" : index === stepIndex ? "is-current" : "";
                return (
                  <li key={item.time} className={`shift-progress__item ${state}`.trim()}>
                    <span className="shift-progress__marker" aria-hidden="true">
                      {index < stepIndex ? <Check size={12} /> : index + 1}
                    </span>
                    <span className="shift-progress__time">{item.time}</span>
                    <span className="sr-only">
                      {index < stepIndex ? "completed" : index === stepIndex ? "current step" : "upcoming"}
                    </span>
                  </li>
                );
              })}
            </ol>

            <div className="shift-step__grid" key={stepIndex}>
              <div className="shift-step__main">
                <p className="shift-step__kicker">
                  {step.time} · {step.title}
                </p>

                {step.caller ? (
                  <div className="shift-caller">
                    <span className="shift-caller__label">Caller</span>
                    <p>&ldquo;{step.caller}&rdquo;</p>
                  </div>
                ) : null}

                <div className="shift-action">
                  <span className="shift-action__label">What I do</span>
                  <p>{step.action}</p>
                </div>

                {isLast ? (
                  <div className="shift-end">
                    <span className="shift-end__badge" aria-hidden="true">
                      <Check size={18} />
                    </span>
                    <div>
                      <p className="shift-end__state">Ticket closed. Caller back to work.</p>
                      <p className="shift-end__note">
                        That&apos;s the standard I aim for on every call: pick up, own it, close the
                        loop.
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>

              <aside className="shift-ticket" aria-label="Ticket view">
                <div className="shift-ticket__head">
                  <span className="shift-ticket__label">Live ticket</span>
                  <span className={`shift-ticket__priority ${priorityClass}`}>{step.ticket.priority}</span>
                </div>
                <p className="shift-ticket__stage">{step.ticket.stage}</p>
                <dl className="shift-ticket__rows">
                  <div>
                    <dt>Status</dt>
                    <dd>{step.ticket.status}</dd>
                  </div>
                  <div>
                    <dt>Priority</dt>
                    <dd>{step.ticket.priority}</dd>
                  </div>
                  <div>
                    <dt>Step</dt>
                    <dd>
                      {stepIndex + 1} of {shiftSteps.length}
                    </dd>
                  </div>
                </dl>
                <div className="shift-ticket__note">
                  <span>Note</span>
                  <p>{step.ticket.note}</p>
                </div>
              </aside>
            </div>

            <div className="shift-dialog__foot">
              <button
                type="button"
                className="pill pill--pink"
                onClick={() => {
                  if (isLast) setStepIndex(0);
                  else setStepIndex((index) => index + 1);
                }}
              >
                {isLast ? "Start over" : "Next step"} {!isLast ? <ArrowRight size={15} /> : null}
              </button>
              {stepIndex > 0 && !isLast ? (
                <button type="button" className="pill pill--outline" onClick={() => setStepIndex(0)}>
                  Start over
                </button>
              ) : null}
              <button type="button" className="pill pill--ghost" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
