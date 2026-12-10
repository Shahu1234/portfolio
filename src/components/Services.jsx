import { services, tools } from '../data/content.js'

export default function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="services__head" data-reveal>
        <p className="eyebrow">(02) What I design</p>
        <h2 id="services-title" className="section-title">
          Four things, done with care<span className="accent">.</span>
        </h2>
        <p className="services__tools">
          <span className="mono-label">Tools</span>
          {tools.join(' · ')}
        </p>
      </div>

      <ol className="services__list">
        {services.map((s, i) => (
          <li key={s.title} className="service" data-reveal>
            <span className="service__num">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="service__title">{s.title}</h3>
            <p className="service__text">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
