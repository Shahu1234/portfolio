import {
  awards,
  competitionVenues,
  leadership,
  projects,
  techSkills,
} from '../data/content.js'
import { RegMark } from './Marks.jsx'

export default function Robotics() {
  return (
    <section className="robotics" id="robotics" aria-labelledby="robotics-title">
      <div className="robotics__inner">
        <div className="robotics__head" data-reveal>
          <p className="eyebrow eyebrow--cyan">(04) Off the canvas</p>
          <h2 id="robotics-title" className="section-title">
            I also build robots<span className="accent-cyan">.</span>
          </h2>
          <p className="robotics__lede">
            Embedded systems, autonomous robotics and IoT — the engineering side of my work, and
            where my eye for precision comes from.
          </p>
          <ul className="chips" aria-label="Technical skills">
            {techSkills.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <ol className="awards" aria-label="Achievements and awards">
          {awards.map((a) => (
            <li className="award" key={a.title} data-reveal>
              <span className="award__year">{a.year}</span>
              <strong className="award__title">{a.title}</strong>
              <span className="award__event">{a.event}</span>
              <span className="award__note">{a.note}</span>
            </li>
          ))}
        </ol>

        <ol className="projects" aria-label="Key projects">
          {projects.map((p, i) => (
            <li className="project" key={p.title} data-reveal>
              <div className="project__top">
                <span className="project__id">PRJ-{String(i + 1).padStart(2, '0')}</span>
                <RegMark size={18} />
              </div>
              <h3 className="project__title">{p.title}</h3>
              <p className="project__text">{p.text}</p>
              <p className="project__stack">{p.stack.join(' / ')}</p>
            </li>
          ))}
        </ol>

        <div className="robotics__foot" data-reveal>
          <div className="venues">
            <p className="mono-label">LFR competitions completed at</p>
            <ul>
              {competitionVenues.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>
          <ul className="leadership">
            {leadership.map((l) => (
              <li key={l.title}>
                <strong>{l.title}</strong>
                <span>{l.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
