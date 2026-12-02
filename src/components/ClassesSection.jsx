import { withBase } from '../paths'
import { classes, programTints } from '../data'
import { PAGE_META } from '../seo'
import { SectionHeading } from './SectionHeading'

export function ClassesSection() {
  return (
    <section className="shell section">
      <SectionHeading title="Our classes" sub="Hands-on classrooms for every stage" />
      <div className="programs">
        {classes.map(([c, a, photo, focus], n) => (
          <article className={`program tint-${programTints[n % programTints.length]}`} key={c}>
            {/* Opens the enquiry form with this class already chosen */}
            <a className="program-link" href={`${withBase(PAGE_META.contact.path)}?class=${encodeURIComponent(c)}`} aria-label={`Enquire about ${c} admission`}>
              <img src={withBase(photo)} alt={`${c} students in class`} loading="lazy" style={focus ? { objectPosition: focus } : undefined} />
            </a>
            <div><h3>{c}</h3><p>Age {a}</p></div>
          </article>
        ))}
      </div>
    </section>
  )
}
