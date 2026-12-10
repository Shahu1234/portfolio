import { useCallback, useEffect, useRef, useState } from 'react'
import { works } from '../data/content.js'

function Lightbox({ index, onClose, onStep }) {
  const ref = useRef(null)
  const work = works[index]

  useEffect(() => {
    const prev = document.activeElement
    ref.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
      if (e.key === 'Tab') {
        const f = ref.current.querySelectorAll('button')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus?.()
    }
  }, [onClose, onStep])

  return (
    <div className="lightbox" onClick={onClose}>
      <div
        className="lightbox__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lb-title"
        tabIndex={-1}
        ref={ref}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`lightbox__media ${work.contain ? 'is-contain' : ''}`}>
          <img src={work.image} alt={work.alt} width={work.width} height={work.height} />
        </div>
        <div className="lightbox__info">
          <p className="eyebrow">
            {String(index + 1).padStart(2, '0')} / {String(works.length).padStart(2, '0')} · {work.discipline}
          </p>
          <h3 id="lb-title" className="lightbox__title">{work.title}</h3>
          <p className="lightbox__text">{work.summary}</p>
          <ul className="tags">
            {work.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="lightbox__nav">
            <button className="btn btn--line btn--sm" onClick={() => onStep(-1)}>
              <span aria-hidden="true">←</span> Previous
            </button>
            <button className="btn btn--line btn--sm" onClick={() => onStep(1)}>
              Next <span aria-hidden="true">→</span>
            </button>
            <button className="lightbox__close" onClick={onClose}>
              Close <span aria-hidden="true">✕</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Work() {
  const [active, setActive] = useState(null)
  const close = useCallback(() => setActive(null), [])
  const step = useCallback(
    (d) => setActive((i) => (i + d + works.length) % works.length),
    [],
  )

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="section-head" data-reveal>
        <p className="eyebrow">(01) Selected work</p>
        <h2 id="work-title" className="section-title">
          Identity, print &amp; image-making<span className="accent">.</span>
        </h2>
      </div>

      <ol className="work__grid">
        {works.map((w, i) => (
          <li key={w.id} className={`work-card work-card--${i + 1}`} data-reveal>
            <button
              className="work-card__btn"
              onClick={() => setActive(i)}
              aria-label={`Open ${w.title} — ${w.discipline}`}
            >
              <span className={`work-card__media ${w.contain ? 'is-contain' : ''}`}>
                <img
                  src={w.image}
                  alt=""
                  width={w.width}
                  height={w.height}
                  loading="lazy"
                  decoding="async"
                />
                <span className="work-card__view" aria-hidden="true">View ↗</span>
              </span>
              <span className="work-card__meta">
                <span className="work-card__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="work-card__title">{w.title}</span>
                <span className="work-card__disc">{w.discipline}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      {active !== null && <Lightbox index={active} onClose={close} onStep={step} />}
    </section>
  )
}
