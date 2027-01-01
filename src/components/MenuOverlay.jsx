import { useEffect, useRef } from "react";
import { navLinks, profile } from "../data/content.js";
import { ArrowUpRight, Download } from "./icons.jsx";

export default function MenuOverlay({ open, onClose, triggerRef }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const panel = panelRef.current;
    const trigger = triggerRef.current;
    const timer = window.setTimeout(() => {
      panel?.querySelector("a")?.focus();
    }, 80);

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = [trigger, ...(panel?.querySelectorAll("a[href], button:not([disabled])") ?? [])].filter(
        (node) => node && node.offsetParent !== null,
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      if (trigger) trigger.focus();
    };
  }, [open, onClose, triggerRef]);

  if (!open) return null;

  return (
    <div className="menu" id="site-menu" ref={panelRef} role="dialog" aria-modal="true" aria-label="Site menu">
      <div className="menu__backdrop" aria-hidden="true" />
      <div className="menu__inner">
        <nav className="menu__nav" aria-label="Primary">
          <p className="menu__eyebrow">Jump to</p>
          <ol className="menu__list">
            {navLinks.map((link, index) => (
              <li key={link.href} style={{ "--i": index }}>
                <a className="menu__link" href={link.href} onClick={onClose}>
                  <span className="menu__num">0{index + 1}</span>
                  <span className="menu__label">{link.label}</span>
                  <ArrowUpRight size={26} />
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <aside className="menu__aside">
          <p className="menu__eyebrow">The next call</p>
          <a className="pill pill--pink menu__cta" href="#contact" onClick={onClose}>
            Hire Me <ArrowUpRight size={16} />
          </a>
          <a className="menu__cv" href={profile.cvHref} download="Abdulkafid_Okeji_CV.docx">
            <Download size={16} /> Download CV
          </a>

          <div className="menu__contact">
            <span className="menu__contact-label">Direct</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.phoneHref}>{profile.phoneIntl}</a>
            <span>{profile.location}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
