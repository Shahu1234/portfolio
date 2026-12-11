import { education, experience, languages } from '../data/content.js'
import { CropFrame } from './Marks.jsx'

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="about__grid">
        <div className="about__photo" data-reveal>
          <CropFrame label="Fig. 02 — Off duty">
            <img
              src="About-me.jpg"
              width="900"
              height="1200"
              loading="lazy"
              alt="Shahajadi in a black belted long-sleeved dress and hijab, she is smiling gently with her hands clasped in front of her against a blue robotics and tech event banner."        />
          </CropFrame>
        </div>

        <div className="about__body">
          <p className="eyebrow" data-reveal>(03) About</p>
          <h2 id="about-title" className="section-title" data-reveal>
            Logic and line, <em>in the same hand</em>
            <span className="accent">.</span>
          </h2>
          <div className="about__text" data-reveal>
            <p>
              I’m a Computer Science &amp; Engineering undergraduate at SMUCT and a graphic designer.
              Alongside programming, algorithms and problem-solving, I spend my time making logos,
              identities and visual content that people remember.
            </p>
            <p>
              The two sides feed each other. Engineering taught me structure, systems and patience
              with detail; design taught me that the result also has to feel right. I want to make
              work that is both functional and beautifully made.
            </p>
          </div>

          <dl className="facts" data-reveal>
            {education.map((e) => (
              <div className="facts__row" key={e.title}>
                <dt>{e.meta}</dt>
                <dd>
                  <strong>{e.title}</strong>
                  <span>{e.place}</span>
                </dd>
              </div>
            ))}
            <div className="facts__row">
              <dt>Languages</dt>
              <dd>
                <strong>{languages.map((l) => `${l.name} (${l.level})`).join(' · ')}</strong>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="experience" data-reveal>
        <h3 className="experience__title">
          <span className="eyebrow">Experience</span>
        </h3>
        <ol className="experience__list">
          {experience.map((x) => (
            <li key={x.role} className="exp">
              <span className="exp__period">{x.period}</span>
              <div className="exp__main">
                <h4 className="exp__role">{x.role}</h4>
                <p className="exp__org">{x.org}</p>
              </div>
              <p className="exp__text">{x.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
