import { useEffect, useState } from 'react'
import { withBase } from '../paths'
import { facilities, facilitiesPhoto } from '../data'
import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'

const INTERVAL = 2500 // ms between photos while a tile is pointed at

export function FacilitiesSection() {
  // Facility being pointed at (or tapped), or null for the general photo
  const [active, setActive] = useState(null)
  // Which of that facility's photos is showing
  const [step, setStep] = useState(0)
  // True while the mouse is on a tile (or a tile has focus or was tapped); the photos only change then
  const [playing, setPlaying] = useState(false)

  const current = active === null ? null : facilities[active]
  const photos = current ? current[3] : [facilitiesPhoto]
  const shown = step % photos.length

  const start = (n) => {
    if (n !== active) setStep(0)
    setActive(n)
    setPlaying(true)
  }

  useEffect(() => {
    if (!playing || photos.length < 2) return
    const timer = setInterval(() => setStep((s) => s + 1), INTERVAL)
    return () => clearInterval(timer)
  }, [playing, photos])

  return (
    <section className="shell section facilities">
      <SectionHeading title="Our facilities" sub="A child-friendly campus to learn, play and grow." />
      <ul className="facility-tiles">
        {facilities.map(([icon, label, tint], n) => (
          <li key={label}>
            <button
              type="button"
              className={`tint-${tint}${active === n ? ' active' : ''}`}
              onMouseEnter={() => start(n)}
              onMouseLeave={() => setPlaying(false)}
              onFocus={() => start(n)}
              onBlur={() => setPlaying(false)}
              onClick={() => start(n)}
              aria-pressed={active === n}
            >
              <Icon name={icon} size={32} />{label}
            </button>
          </li>
        ))}
      </ul>
      <figure className="facility-photo">
        {/* The facility's photos are stacked; the one showing fades in */}
        {photos.map((src, i) => (
          <img
            key={src}
            src={withBase(src)}
            alt={i === shown ? (current ? current[1] : 'Students working with Montessori materials on the classroom floor') : ''}
            className={i === shown ? 'show' : ''}
          />
        ))}
        {current && (
          <figcaption>
            {current[1]}
            {photos.length > 1 && <span className="facility-count">{shown + 1} / {photos.length}</span>}
          </figcaption>
        )}
      </figure>
    </section>
  )
}
