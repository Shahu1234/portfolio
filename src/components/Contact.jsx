import { useState } from 'react'
import { profile } from '../data/content.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!values.name.trim()) er.name = 'Please add your name.'
    if (!EMAIL_RE.test(values.email.trim())) er.email = 'Enter an email like name@example.com.'
    if (!values.message.trim()) er.message = 'Tell me a little about the project.'
    setErrors(er)
    if (Object.keys(er).length) {
      document.getElementById(`f-${Object.keys(er)[0]}`)?.focus()
      return
    }
    // No backend: open the visitor's email app with everything filled in.
    const subject = encodeURIComponent(`Project enquiry from ${values.name.trim()}`)
    const body = encodeURIComponent(
      `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <p className="eyebrow" data-reveal>(05) Contact</p>
      <h2 id="contact-title" className="contact__title" data-reveal>
        Got a brand, poster or idea that needs a designer<span className="accent">?</span>
      </h2>

      <div className="contact__grid">
        <div className="contact__details" data-reveal>
          <a className="contact__email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <dl className="contact__list">
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={profile.phoneHref}>{profile.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Résumé</dt>
              <dd>
                <a href={profile.cv} download>
                  Download CV (PDF)
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form className="form" onSubmit={submit} noValidate data-reveal>
          <div className={`field ${errors.name ? 'has-error' : ''}`}>
            <label htmlFor="f-name">Your name</label>
            <input
              id="f-name"
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={update}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'e-name' : undefined}
            />
            {errors.name && <p className="field__error" id="e-name">{errors.name}</p>}
          </div>
          <div className={`field ${errors.email ? 'has-error' : ''}`}>
            <label htmlFor="f-email">Email</label>
            <input
              id="f-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={update}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'e-email' : undefined}
            />
            {errors.email && <p className="field__error" id="e-email">{errors.email}</p>}
          </div>
          <div className={`field ${errors.message ? 'has-error' : ''}`}>
            <label htmlFor="f-message">What are we making?</label>
            <textarea
              id="f-message"
              name="message"
              rows="5"
              value={values.message}
              onChange={update}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'e-message' : undefined}
            />
            {errors.message && <p className="field__error" id="e-message">{errors.message}</p>}
          </div>
          <button type="submit" className="btn btn--magenta">
            Send message <span aria-hidden="true">→</span>
          </button>
          <p className="form__status" role="status">
            {sent && 'Your email app should open with the message ready to send.'}
          </p>
        </form>
      </div>
    </section>
  )
}
