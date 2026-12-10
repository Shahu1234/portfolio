import { profile, disciplines } from '../data/content.js'
import { CropFrame, CmykBar, RegMark } from './Marks.jsx'

function SplitWord({ word, delay = 0 }) {
  return (
    <span className="split" aria-hidden="true">
      {[...word].map((ch, i) => (
        <span key={i} className="split__ch" style={{ '--d': `${delay + i * 35}ms` }}>
          {ch}
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__grid">
        <div className="hero__copy">
          <p className="eyebrow hero__greeting">
            <RegMark size={16} /> {profile.greeting}
          </p>

          <h1 id="hero-title" className="hero__name">
            <span className="sr-only">
              {profile.firstName} {profile.lastName}
            </span>
            <span className="hero__line">
              <SplitWord word={profile.firstName} />
            </span>
            <span className="hero__line hero__line--indent">
              <SplitWord word={profile.lastName} delay={320} />
              <span className="hero__period" aria-hidden="true">.</span>
            </span>
          </h1>

          <ul className="hero__roles" aria-label="Roles">
            {profile.roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          <p className="hero__intro">{profile.intro}</p>

          <div className="hero__actions">
            <a className="btn btn--ink" href="#work">
              See selected work <span aria-hidden="true">↓</span>
            </a>
            <a className="btn btn--line" href={`mailto:${profile.email}?subject=Design%20project%20enquiry`}>
              Start a project
            </a>
          </div>
        </div>

        <figure className="hero__figure">
          <CropFrame label="Fig. 01 — The designer">
            <img
              src="portrait.webp"
              width="534"
              height="614"
              alt="Portrait of Shahajadi Akter in a white and blue sari against a grey backdrop."
              fetchpriority="high"
            />
          </CropFrame>
          <CmykBar className="hero__cmyk" />
        </figure>
      </div>

      <div className="marquee" aria-label="Disciplines">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <ul key={k} className="marquee__list" aria-hidden={k === 1}>
              {disciplines.map((d) => (
                <li key={d}>
                  {d}
                  <span className="marquee__star" aria-hidden="true">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
