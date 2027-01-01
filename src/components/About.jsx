import { MapPin, Sparkle } from "./icons.jsx";

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="about__bg" aria-hidden="true">
        <img src="/assets/art/about-bg.svg" alt="" width="1600" height="900" loading="lazy" decoding="async" />
      </div>
      <div className="about__shade" aria-hidden="true" />

      <div className="about__inner container">
        <div className="about__copy">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__dot" />
            The Specialist
          </p>
          <h2 id="about-title" className="about__title" data-reveal data-reveal-delay="0.05">
            Abuja, Nigeria.
          </h2>
          <p className="about__lead" data-reveal data-reveal-delay="0.1">
            I&apos;m Abdulkafid — a customer support and call handling specialist who has spent 4+ years
            keeping people calm, informed and back to work. I&apos;ve run IT hotline duties at NNPC
            Limited and the University of Abuja Teaching Hospital, logging and closing 100+ incidents
            from first contact to resolution.
          </p>
          <p className="about__body" data-reveal data-reveal-delay="0.15">
            My work sits where technology meets people: listening properly, asking the next useful
            question, explaining it without jargon, and writing the note that saves the next person
            time. I&apos;ve supported 40+ staff across departments, deployed 30+ systems in a
            high-pressure hospital, and led teams across multiple retail branches.
          </p>

          <ul className="about__facts" data-reveal data-reveal-delay="0.2">
            <li>
              <Sparkle size={14} /> First-Class B.Sc. Information Technology (2021)
            </li>
            <li>
              <MapPin size={15} /> Based in Abuja, Nigeria
            </li>
          </ul>
        </div>

        <figure className="about__visual" data-reveal>
          <div className="about__frame">
            <img
              src="/assets/art/about-card.svg"
              alt="Illustration of a support specialist in a headset at a helpdesk desk with a ticket dashboard, lamp, plant and an Abuja sunset in the window."
              width="1200"
              height="675"
              loading="lazy"
              decoding="async"
            />
            <span className="about__badge">
              <span className="status-dot" aria-hidden="true" />
              HEADSET ON · ABUJA, NIGERIA · WAT (UTC+1)
            </span>
            <figcaption className="about__chips">
              <span>4+ years</span>
              <span>100+ incidents closed</span>
              <span>40+ staff supported</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
