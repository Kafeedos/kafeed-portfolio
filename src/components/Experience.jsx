import { useState } from "react";
import { competencies, education, roles, stats } from "../data/content.js";
import { Headset, Minus, Plus, Sparkle } from "./icons.jsx";

export default function Experience() {
  const [openRoles, setOpenRoles] = useState(
    () => new Set(roles.filter((role) => role.defaultOpen).map((role) => role.id)),
  );

  const toggleRole = (id) => {
    setOpenRoles((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section id="experience" className="xp" aria-labelledby="xp-title">
      <div className="container">
        <div className="xp__head">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__dot" />
            Track Record
          </p>
          <h2 id="xp-title" className="section-title section-title--xl" data-reveal data-reveal-delay="0.05">
            EVERY CALL LEFT A MARK.
          </h2>
          <p className="section-sub" data-reveal data-reveal-delay="0.1">
            Four-plus years across corporate IT, healthcare, marketing and retail — seven roles, one
            habit: own the issue until it&apos;s closed.
          </p>
        </div>

        <div className="xp__stats">
          {stats.map((stat, index) => (
            <div
              className={`stat stat--${stat.tone}`}
              key={stat.label}
              data-reveal
              data-reveal-delay={String(index * 0.08)}
            >
              <span className="stat__value">{stat.value}</span>
              <span className="stat__label">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="xp__grid">
          <div className="xp__roles">
            <h3 className="sr-only">Professional experience</h3>
            {roles.map((role, index) => {
              const isOpen = openRoles.has(role.id);
              const buttonId = `role-btn-${role.id}`;
              const panelId = `role-panel-${role.id}`;
              return (
                <article
                  key={role.id}
                  className={`role${isOpen ? " is-open" : ""}`}
                  data-reveal
                  data-reveal-delay={String(Math.min(index * 0.05, 0.2))}
                >
                  <h4 className="role__heading">
                    <button
                      type="button"
                      id={buttonId}
                      className="role__toggle"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleRole(role.id)}
                    >
                      <span className="role__index" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="role__main">
                        <span className="role__company">{role.company}</span>
                        <span className="role__line">
                          <span className="role__title">{role.role}</span>
                          <span className="role__meta">{role.meta}</span>
                        </span>
                      </span>
                      <span className="role__side">
                        <span className="role__dates">{role.dates}</span>
                        <span className="role__icon" aria-hidden="true">
                          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                        </span>
                      </span>
                    </button>
                  </h4>

                  <div
                    className="role__panel"
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    inert={!isOpen ? true : undefined}
                  >
                    <div className="role__panel-inner">
                      <ul className="role__bullets">
                        {role.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="xp__aside">
            <div className="edu" data-reveal>
              <p className="eyebrow">
                <span className="eyebrow__dot" />
                Education
              </p>
              <ul className="edu__list">
                {education.map((item) => (
                  <li className="edu__item" key={item.degree}>
                    <span className="edu__year">{item.year}</span>
                    <div>
                      <h3 className="edu__degree">{item.degree}</h3>
                      <p className="edu__school">{item.school}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="xp__note" data-reveal data-reveal-delay="0.08">
              <span className="xp__note-icon" aria-hidden="true">
                <Headset size={22} />
              </span>
              <p className="xp__note-quote">&ldquo;Pick up. Own it. Close the loop.&rdquo;</p>
              <p className="xp__note-label">Working principle</p>
            </div>
          </aside>
        </div>
      </div>

      <div className="marquee" role="region" aria-label="Core competencies">
        <div className="marquee__track">
          {[0, 1].map((group) => (
            <div className="marquee__group" key={group} aria-hidden={group === 1 ? "true" : undefined}>
              {competencies.map((item) => (
                <span className="marquee__item" key={`${group}-${item}`}>
                  <Sparkle size={14} />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
