import { useEffect, useRef, useState } from "react";
import { profile } from "../data/content.js";
import { ArrowUpRight, Copy, Download, Mail, MapPin, Phone } from "./icons.jsx";

const EMPTY_FORM = { name: "", email: "", company: "", message: "" };

export default function ContactFooter() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [formStatus, setFormStatus] = useState("");
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(0);

  useEffect(
    () => () => {
      window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const updateField = (key) => (event) => {
    setForm((previous) => ({ ...previous, [key]: event.target.value }));
  };

  const copyEmail = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const helper = document.createElement("textarea");
        helper.value = profile.email;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        ok = document.execCommand("copy");
        document.body.removeChild(helper);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = `Hello Abdulkafid — ${form.company.trim() || form.name.trim()}`;
    const lines = [
      "Hi Abdulkafid,",
      "",
      form.message.trim(),
      "",
      "—",
      form.name.trim(),
      form.email.trim(),
      form.company.trim(),
    ].filter((line, index, array) => line !== "" || (index > 0 && array[index - 1] !== ""));
    const body = lines.join("\n");
    setFormStatus("Opening your email app with the message filled in…");
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="contact__glow contact__glow--pink" aria-hidden="true" />
        <div className="contact__glow contact__glow--cyan" aria-hidden="true" />
        <div className="contact__grid-bg" aria-hidden="true" />

        <div className="container contact__inner">
          <header className="contact__head">
            <p className="eyebrow" data-reveal>
              <span className="eyebrow__dot" />
              The Next Call
            </p>
            <h2 id="contact-title" className="contact__title" data-reveal data-reveal-delay="0.05">
              LET&apos;S <span>PICK UP.</span>
            </h2>
            <p className="contact__intro" data-reveal data-reveal-delay="0.1">
              I&apos;m looking for helpdesk, inbound support and customer care roles where patience
              and follow-through matter. If that&apos;s your team, reach out.
            </p>
          </header>

          <div className="contact__grid">
            <div className="contact__card contact__direct" data-reveal>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__dot" />
                Direct Line
              </p>

              <ul className="contact__rows">
                <li className="contact-row">
                  <span className="contact-row__icon" aria-hidden="true">
                    <Mail size={20} />
                  </span>
                  <div className="contact-row__body">
                    <span className="contact-row__label">Email</span>
                    <a className="contact-row__value" href={`mailto:${profile.email}`}>
                      {profile.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    className={`copy-btn${copied ? " is-copied" : ""}`}
                    onClick={copyEmail}
                    aria-label="Copy email address"
                  >
                    <Copy size={15} />
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </li>

                <li className="contact-row">
                  <span className="contact-row__icon" aria-hidden="true">
                    <Phone size={20} />
                  </span>
                  <div className="contact-row__body">
                    <span className="contact-row__label">Phone</span>
                    <a className="contact-row__value" href={profile.phoneHref}>
                      {profile.phoneIntl}
                    </a>
                    <span className="contact-row__sub">Local: {profile.phoneLocal}</span>
                  </div>
                </li>

                <li className="contact-row">
                  <span className="contact-row__icon" aria-hidden="true">
                    <MapPin size={20} />
                  </span>
                  <div className="contact-row__body">
                    <span className="contact-row__label">Location</span>
                    <span className="contact-row__value contact-row__value--plain">
                      {profile.location} · {profile.timezone}
                    </span>
                  </div>
                </li>
              </ul>

              <p className="sr-only" role="status" aria-live="polite">
                {copied ? "Email copied" : ""}
              </p>

              <div className="contact__actions">
                <a className="pill pill--pink" href={`mailto:${profile.email}`}>
                  Email me <ArrowUpRight size={15} />
                </a>
                <a className="pill pill--outline" href={profile.cvHref} download="Abdulkafid_Okeji_CV.docx">
                  <Download size={15} /> Download CV
                </a>
              </div>

              <p className="contact__status">
                <span className="status-dot" aria-hidden="true" /> Open to work · Remote or Abuja
              </p>
            </div>

            <div className="contact__card contact__form-card" data-reveal data-reveal-delay="0.08">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__dot" />
                Or Leave a Message
              </p>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form__row">
                  <label className="field">
                    <span className="field__label">
                      Name <i aria-hidden="true">*</i>
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={updateField("name")}
                    />
                  </label>
                  <label className="field">
                    <span className="field__label">
                      Email <i aria-hidden="true">*</i>
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={updateField("email")}
                    />
                  </label>
                </div>

                <label className="field">
                  <span className="field__label">
                    Company / role <em>optional</em>
                  </span>
                  <input
                    type="text"
                    name="company"
                    autoComplete="organization"
                    placeholder="Where you're hiring for"
                    value={form.company}
                    onChange={updateField("company")}
                  />
                </label>

                <label className="field">
                  <span className="field__label">
                    Message <i aria-hidden="true">*</i>
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell me about the role, team or support desk..."
                    value={form.message}
                    onChange={updateField("message")}
                  />
                </label>

                <div className="contact-form__foot">
                  <button type="submit" className="pill pill--pink contact-form__submit">
                    Open email draft <ArrowUpRight size={15} />
                  </button>
                  <p className="contact-form__helper">
                    This opens your email app with the message ready to send. Nothing is stored on
                    this site.
                  </p>
                </div>
                <p className="contact-form__status" role="status" aria-live="polite">
                  {formStatus}
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__top">
            <div className="footer__brand-wrap">
              <p className="footer__eyebrow">The First Line</p>
              <p className="footer__wordmark" aria-hidden="true">
                AKO<span>.</span>
              </p>
            </div>
            <a className="pill pill--pink footer__cta" href="#contact">
              Open to work · Let&apos;s talk <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="footer__mid">
            <nav className="footer__nav" aria-label="Footer">
              <a href="#about">The Specialist</a>
              <a href="#work">The Work</a>
              <a href="#experience">Experience</a>
              <a href="#notes">Field Notes</a>
              <a href="#top">Back to top ↑</a>
            </nav>
            <p className="footer__signoff">
              Made in Abuja. Built with React, GSAP and a lot of follow-up.
            </p>
          </div>

          <div className="footer__bottom">
            <p>
              © 2027 Abdulkafid Ibrahim Okeji. Original design and illustrations. No game-publisher
              assets or trademarks used.
            </p>
            <div className="footer__links">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.phoneHref}>{profile.phoneIntl}</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
