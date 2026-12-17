import { useEffect, useRef, useState } from 'react'
import { withBase } from '../paths'
import { gallerySections, galleryVideos, SOCIAL } from '../data'
import { photoRatios } from '../photoRatios'
import { Icon } from './Icon'
import { Lightbox } from './Lightbox'
import { PageHero } from './PageHero'
import { SectionHeading } from './SectionHeading'

const sectionId = (title) => title.toLowerCase().replace(/[^a-z]+/g, '-')

const TABS = [['photos', 'Photos', 'image'], ['videos', 'Videos', 'play']]

const GAP = 16 // space between photos, in px (matches .gal in styles.css)

/* Splits photos (given as width ÷ height ratios) into rows that each fill the full width.
   Photos keep their shape: every photo in a row gets the same height. A short last row
   joins the row above it, so no row is left half empty. Returns lists of photo positions. */
function makeRows(ratios, width, target) {
  const rows = []
  let row = []
  let sum = 0
  ratios.forEach((r, i) => {
    row.push(i)
    sum += r
    if (sum * target + GAP * (row.length - 1) >= width) {
      rows.push(row)
      row = []
      sum = 0
    }
  })
  if (row.length) {
    if (rows.length && sum * target + GAP * (row.length - 1) < width * 0.6) rows[rows.length - 1].push(...row)
    else rows.push(row)
  }
  return rows
}

/* One gallery section's photos, in full-width rows */
function PhotoRows({ photos, onOpen }) {
  const box = useRef(null)
  const [width, setWidth] = useState(() => Math.min(window.innerWidth - 32, 1200))
  // Ratios of photos not listed in photoRatios.js, measured once they load
  const [measured, setMeasured] = useState({})

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(box.current)
    return () => observer.disconnect()
  }, [])

  const ratioOf = (src) => photoRatios[src] ?? measured[src] ?? 4 / 3
  const ratios = photos.map(([, src]) => ratioOf(src))
  const target = width < 640 ? 150 : 240
  const tallest = target * 1.7

  return (
    <div className="gal" ref={box}>
      {makeRows(ratios, width, target).map((row) => {
        const sum = row.reduce((total, i) => total + ratios[i], 0)
        // A row of only a few photos would grow very tall, so it is capped and centred instead
        const maxWidth = sum * tallest + GAP * (row.length - 1)
        return (
          <div className="gal-row" key={photos[row[0]][1]} style={maxWidth < width ? { maxWidth } : undefined}>
            {row.map((index) => {
              const [caption, src] = photos[index]
              return (
                <figure key={src} style={{ flexGrow: ratios[index] }}>
                  <button type="button" className="gal-open" onClick={() => onOpen(index)} aria-label={`View larger: ${caption}`}>
                    <img
                      src={withBase(src)}
                      alt={caption}
                      loading="lazy"
                      style={{ aspectRatio: ratios[index] }}
                      onLoad={photoRatios[src] ? undefined : (e) => {
                        const { naturalWidth: w, naturalHeight: h } = e.currentTarget
                        if (w && h) setMeasured((m) => ({ ...m, [src]: w / h }))
                      }}
                    />
                  </button>
                  <figcaption>{caption}</figcaption>
                </figure>
              )
            })}
          </div>
        )
      })}
    </div>
  )
}

export function GalleryPage() {
  const jumpTo = (title) => document.getElementById(sectionId(title))?.scrollIntoView()
  // Photo shown full size: { photos, index } of its section, or null
  const [view, setView] = useState(null)
  const [tab, setTab] = useState(() => (typeof location !== 'undefined' && location.hash === '#videos' ? 'videos' : 'photos'))

  const choose = (key) => {
    setTab(key)
    history.replaceState(null, '', key === 'videos' ? '#videos' : location.pathname + location.search)
  }

  return (
    <>
      <PageHero title="Gallery" tagline="Moments from our classrooms and campus" />
      <div className="shell">
        <div className="gal-tabs" role="tablist" aria-label="Gallery">
          {TABS.map(([key, label, icon]) => (
            <button key={key} type="button" role="tab" aria-selected={tab === key} className={tab === key ? 'active' : ''} onClick={() => choose(key)}>
              <Icon name={icon} size={24} />{label}
            </button>
          ))}
        </div>
        {tab === 'photos' && (
          <ul className="gal-nav">
            {gallerySections.map(({ title }) => (
              <li key={title}><button type="button" onClick={() => jumpTo(title)}>{title}</button></li>
            ))}
          </ul>
        )}
      </div>

      {tab === 'photos' && gallerySections.map(({ title, sub, photos }) => (
        <section className="shell section gal-section" id={sectionId(title)} key={title}>
          <SectionHeading title={title} sub={sub} />
          <PhotoRows photos={photos} onOpen={(index) => setView({ photos, index })} />
        </section>
      ))}

      {tab === 'videos' && (
        <section className="shell section gal-section">
          <SectionHeading title="Videos" sub="Reels from our Instagram page" />
          <div className="video-grid">
            {galleryVideos.map(([code, caption]) => (
              <figure key={code} className="video-card">
                {/* Instagram's player, cropped so only the video shows (its header and likes bar are hidden) */}
                <div className="video-frame">
                  <iframe
                    src={`https://www.instagram.com/reel/${code}/embed`}
                    title={caption}
                    loading="lazy"
                    scrolling="no"
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                </div>
                <figcaption>
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
          {SOCIAL.instagram && (
            <p className="video-more">
              <a className="btn-outline" href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer">More videos on Instagram</a>
            </p>
          )}
        </section>
      )}

      <Lightbox
        photos={view?.photos}
        index={view ? view.index : null}
        onChange={(index) => setView((v) => ({ ...v, index }))}
        onClose={() => setView(null)}
      />
    </>
  )
}
