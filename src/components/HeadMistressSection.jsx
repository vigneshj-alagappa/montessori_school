import { headmistressLeader } from '../data'
import { LeaderCard } from './LeaderCard'
import { SectionHeading } from './SectionHeading'

export function HeadMistressSection() {
  return (
    <section className="shell section" id="headmistress">
      <SectionHeading center title="Headmistress’s desk" sub="Awakening Genius · Inspiring young minds, nurturing bright futures. A heartfelt welcome from our Headmistress." />
      <LeaderCard person={headmistressLeader} tint="mint" greeting="Dear Students and Esteemed Parents," />
    </section>
  )
}
