// Print-production ornaments: crop marks, registration target, CMYK bar.
// They're the visual language of the site — a designer's proof sheet.

export function RegMark({ size = 28, className = '' }) {
  return (
    <svg
      className={`reg-mark ${className}`}
      width={size}
      height={size}
      viewBox="0 0 28 28"
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="8" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="14" cy="14" r="3.5" fill="currentColor" />
      <path d="M14 0v28M0 14h28" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

export function CropFrame({ children, className = '', label }) {
  return (
    <div className={`crop-frame ${className}`}>
      <span className="crop crop--tl" aria-hidden="true" />
      <span className="crop crop--tr" aria-hidden="true" />
      <span className="crop crop--bl" aria-hidden="true" />
      <span className="crop crop--br" aria-hidden="true" />
      {children}
      {label && <span className="crop-frame__label">{label}</span>}
    </div>
  )
}

export function CmykBar({ className = '' }) {
  const chips = [
    ['C', 'var(--cyan)'],
    ['M', 'var(--magenta)'],
    ['Y', 'var(--yellow)'],
    ['K', 'var(--ink)'],
  ]
  return (
    <div className={`cmyk ${className}`} aria-hidden="true">
      {chips.map(([l, c]) => (
        <span key={l} className="cmyk__chip" style={{ '--chip': c }}>
          <span className="cmyk__swatch" />
          <span className="cmyk__label">{l}</span>
        </span>
      ))}
    </div>
  )
}
