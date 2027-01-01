import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Intro from "./components/Intro.jsx";
import Navbar from "./components/Navbar.jsx";
import MenuOverlay from "./components/MenuOverlay.jsx";
import Hero from "./components/Hero.jsx";
import Showcase from "./components/Showcase.jsx";
import About from "./components/About.jsx";
import WideCards from "./components/WideCards.jsx";
import Experience from "./components/Experience.jsx";
import FieldNotes from "./components/FieldNotes.jsx";
import ContactFooter from "./components/ContactFooter.jsx";
import CursorGlow from "./components/CursorGlow.jsx";
import DialogHost from "./components/DialogHost.jsx";

gsap.registerPlugin(ScrollTrigger);

function prefersReduced() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(prefersReduced);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event) => setReduced(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export default function App() {
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState(() => (prefersReduced() ? "done" : "loading"));
  const [introPlayed, setIntroPlayed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialog, setDialog] = useState(null);
  const menuButtonRef = useRef(null);

  const onReveal = useCallback(() => {
    setIntroPlayed(true);
    setPhase("intro");
  }, []);

  const onIntroDone = useCallback(() => {
    setPhase("done");
  }, []);

  const openShift = useCallback(() => setDialog({ type: "shift" }), []);
  const openCase = useCallback((id) => setDialog({ type: "case", id }), []);
  const openNote = useCallback((id) => setDialog({ type: "note", id }), []);
  const closeDialog = useCallback(() => setDialog(null), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((open) => !open), []);

  // Lock the page while the loader, menu or a dialog is open.
  useLayoutEffect(() => {
    const locked = phase !== "done" || menuOpen || Boolean(dialog);
    document.documentElement.classList.toggle("is-locked", locked);
    return () => document.documentElement.classList.remove("is-locked");
  }, [phase, menuOpen, dialog]);

  // Always start the cinematic intro from the top.
  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    if (!reduced) window.scrollTo(0, 0);
  }, [reduced]);

  // After the intro, honour a hash link and make sure triggers measure the final layout.
  useEffect(() => {
    if (phase !== "done") return;
    const id = window.location.hash;
    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      if (id && id !== "#top") {
        const target = document.querySelector(id);
        if (target) target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [phase, reduced]);

  // Scroll reveals for every section below the hero.
  useEffect(() => {
    if (reduced || phase !== "done") return;
    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray("[data-reveal]");
      elements.forEach((el) => {
        const delay = parseFloat(el.dataset.revealDelay || "0");
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            delay,
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          },
        );
      });
    });
    return () => ctx.revert();
  }, [phase, reduced]);

  return (
    <>
      {!reduced && phase !== "done" && <Intro onReveal={onReveal} onDone={onIntroDone} />}

      <a className="skip-link" href="#work">
        Skip to the work
      </a>

      <CursorGlow reduced={reduced} />

      <Navbar
        menuOpen={menuOpen}
        onToggleMenu={toggleMenu}
        onCloseMenu={closeMenu}
        triggerRef={menuButtonRef}
      />

      <MenuOverlay open={menuOpen} onClose={closeMenu} triggerRef={menuButtonRef} />

      <main id="main">
        <Hero reduced={reduced} introPlayed={introPlayed} phase={phase} />
        <Showcase reduced={reduced} phase={phase} onPlayShift={openShift} onOpenCase={openCase} />
        <About />
        <WideCards onOpenCase={openCase} />
        <Experience />
        <FieldNotes onOpenNote={openNote} />
        <ContactFooter />
      </main>

      <DialogHost dialog={dialog} onClose={closeDialog} onOpenCase={openCase} />
    </>
  );
}
