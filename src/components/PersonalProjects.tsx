import { PERSONAL_PROJECTS } from '../data/cv';
import { delay } from '../utils/animation';

export function PersonalProjects() {
  return (
    <section id="personal-projects" className="at-section">
      <div className="at-section-hd">
        <span className="at-section-num">04 — Side Projects</span>
        <h2 className="at-section-title">Built for fun.</h2>
      </div>

      <div className="at-side-projects">
        {PERSONAL_PROJECTS.map((p, i) => (
          <a
            key={p.n}
            className="at-side-project"
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
            style={{ '--rd': delay(i) }}
          >
            <div className="at-side-project-num">{p.n}</div>
            <div className="at-side-project-head">
              <h3>{p.title}</h3>
              <span className="at-side-project-lang">{p.lang}</span>
            </div>
            <p>{p.blurb}</p>
            <div className="at-project-tags">
              {p.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
            <span className="at-project-arrow">View on GitHub →</span>
          </a>
        ))}
      </div>
    </section>
  );
}
