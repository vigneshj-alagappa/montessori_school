import { useState } from 'react'
import { withBase } from '../paths'
import { gallerySections, galleryVideos, SOCIAL } from '../data'
import { Icon } from './Icon'
import { Lightbox } from './Lightbox'
import { PageHero } from './PageHero'
import { SectionHeading } from './SectionHeading'

const sectionId = (title) => title.toLowerCase().replace(/[^a-z]+/g, '-')

const TABS = [['photos', 'Photos', 'image'], ['videos', 'Videos', 'play']]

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
          <div className="gal">
            {photos.map(([caption, src], index) => (
              <figure key={src}>
                <button type="button" className="gal-open" onClick={() => setView({ photos, index })} aria-label={`View larger: ${caption}`}>
                  <img src={withBase(src)} alt={caption} loading="lazy" />
                </button>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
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
