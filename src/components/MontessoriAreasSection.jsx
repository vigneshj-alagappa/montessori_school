import { useState } from 'react'
import { awakeningGenius, learningApproach, montessoriAreas, montessoriIntro } from '../data'
import { SectionHeading } from './SectionHeading'

/* The five areas of Montessori learning, our approach to learning, and the "Awakening Genius" promise */
export function MontessoriAreasSection() {
  // Area shown in full below the cards
  const [active, setActive] = useState(0)
  const area = montessoriAreas[active]

  return (
    <>
      <section className="shell section" id="montessori-areas">
        <SectionHeading title="Five areas of the Montessori classroom" sub="Children have the freedom to choose from a wide range of activities." />
        <div className="prose areas-intro">
          {montessoriIntro.text.map((p) => <p key={p}>{p}</p>)}
        </div>
        {/* Pointing at (or tapping) a card shows that area in full below the cards */}
        <ul className="areas">
          {montessoriAreas.map(({ card, summary, tint }, i) => (
            <li key={card}>
              <button
                type="button"
                className={`pillar tint-${tint}${i === active ? ' active' : ''}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-expanded={i === active}
                aria-controls="area-detail"
              >
                <h3>{card}</h3>
                <p>{summary}</p>
              </button>
            </li>
          ))}
        </ul>
        <div id="area-detail" className={`area-card area-detail tint-${area.tint}`} key={area.title} aria-live="polite">
          <div className="area-head">
            <span className="area-num">{active + 1}</span>
            <div>
              <h3>{area.title}</h3>
              <p className="area-sub">{area.sub}</p>
            </div>
          </div>
          <div className="area-body">
            {area.text.map((p) => <p key={p}>{p}</p>)}
            <p className="area-outcomes-label">Learning outcomes</p>
            <ul className="area-outcomes">
              {area.outcomes.map((o) => <li key={o}>{o}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="shell section approach">
        <div>
          <SectionHeading title={learningApproach.title} sub={learningApproach.sub} />
          <p>{learningApproach.text}</p>
          <p><strong>{learningApproach.lead}</strong></p>
        </div>
        <ul className="approach-list">
          {learningApproach.points.map(([title, text]) => (
            <li key={title}><strong>{title}</strong><span>{text}</span></li>
          ))}
        </ul>
      </section>

      <section className="shell section">
        <div className="genius">
          <h2>{awakeningGenius.title}</h2>
          <p className="genius-lines">{awakeningGenius.lines.map((l) => <span key={l}>{l}</span>)}</p>
          <p>{awakeningGenius.text}</p>
          <p className="genius-closing">{awakeningGenius.closing}</p>
        </div>
      </section>
    </>
  )
}
