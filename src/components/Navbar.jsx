import { useEffect, useState } from "react";
import { ArrowUpRight } from "./icons.jsx";

export default function Navbar({ menuOpen, onToggleMenu, onCloseMenu, triggerRef }) {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-nav${solid ? " is-solid" : ""}${menuOpen ? " is-menu-open" : ""}`}>
      <div className="site-nav__inner">
        <a
          className="site-nav__brand"
          href="#top"
          aria-label="The First Line — Abdulkafid Okeji, back to top"
          onClick={() => {
            if (menuOpen) onCloseMenu();
          }}
        >
          AKO<span>.</span>
        </a>

        <div className="site-nav__right">
          <a className="pill pill--pink pill--sm site-nav__cta" href="#contact">
            Hire Me <ArrowUpRight size={14} />
          </a>
          <button
            ref={triggerRef}
            type="button"
            className={`site-nav__menu${menuOpen ? " is-open" : ""}`}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={onToggleMenu}
          >
            <span className="site-nav__menu-label">{menuOpen ? "Close" : "Menu"}</span>
            <span className="site-nav__burger" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
