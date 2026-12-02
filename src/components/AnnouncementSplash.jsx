import { useEffect, useRef, useState } from 'react'
import { announcement } from '../data'
import { stripBase, withBase } from '../paths'
import { Icon } from './Icon'

const SEEN_KEY = 'announcement-seen'

// True if this announcement was already shown during this visit
const alreadySeen = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === announcement.id
  } catch {
    return false
  }
}

/* Full-screen pop-up with our latest achievement. Shown when the website opens on the home page,
   once per visit when it opens on another page, and every time a link to Home (menu or logo) is clicked. */
export function AnnouncementSplash() {
  const dialog = useRef(null)
  const [show, setShow] = useState(() => Boolean(announcement) && (stripBase(window.location.pathname) === '/' || !alreadySeen()))

  // Clicking Home (or the logo) shows it again
  useEffect(() => {
    if (!announcement) return
    const onClick = (e) => {
      const link = e.target.closest('a[href]')
      if (link && !link.target && link.origin === window.location.origin && stripBase(link.pathname) === '/') setShow(true)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    if (!show) return
    try {
      sessionStorage.setItem(SEEN_KEY, announcement.id)
    } catch {
      // Private browsing: it may show again on the next page load, which is fine
    }
    const d = dialog.current
    if (d && !d.open) d.showModal()
  }, [show])

  if (!show) return null
  const close = () => setShow(false)
  const a = announcement

  return (
    <dialog
      ref={dialog}
      className="splash"
      aria-labelledby="splash-title"
      onClose={close}
      // A click anywhere closes it, except on the achievements link (which closes it and opens the Gallery)
      onClick={(e) => { if (!e.target.closest('a')) close() }}
    >
      <div className="splash-card">
        <button type="button" className="splash-close" onClick={close} aria-label="Close">✕</button>
        <div className="splash-photo">
          <img src={withBase(a.photo)} alt={a.photoAlt} />
          <span className="splash-badge"><Icon name="award" size={22} /> Champions 2026</span>
        </div>
        {/* All text sits on the photo, at the bottom */}
        <div className="splash-body">
          <div className="splash-head">
            <p className="splash-kicker">{a.kicker}</p>
            <h2 id="splash-title">{a.title}</h2>
            <ul className="splash-stats">
              {a.stats.map(([big, small]) => <li key={small}><strong>{big}</strong><span>{small}</span></li>)}
            </ul>
          </div>
          <div className="splash-text">
            {a.text.map((p) => <p key={p}>{p}</p>)}
            <p className="splash-closing">{a.closing}</p>
            <div className="splash-actions">
              <a className="btn" href={withBase(a.link[0])} onClick={close}>{a.link[1]} <Icon name="arrow" size={20} /></a>
              </div>
          </div>
        </div>
        <p className="splash-hint">Tap anywhere to continue</p>
      </div>
    </dialog>
  )
}
