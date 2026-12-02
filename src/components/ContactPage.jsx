import { useEffect, useState } from 'react'
import { INFO, MAP, MAP_LINK } from '../data'
import { withBase } from '../paths'
import { ContactDetails } from './ContactDetails'
import { EnquiryForm } from './EnquiryForm'
import { Icon } from './Icon'
import { PageHero } from './PageHero'
import { SectionHeading } from './SectionHeading'

/* Contact details, the enquiry form, and the map (the old Locate Us page) */
export function ContactPage({ showMap = false }) {
  // Google Maps loads only after the visitor asks for it
  const [mapOn, setMapOn] = useState(false)

  // Old /locate links open this page at the map
  useEffect(() => {
    if (showMap) document.getElementById('locate')?.scrollIntoView()
  }, [showMap])

  return (
    <>
      <PageHero title="Contact us" tagline="We would love to hear from you" />
      <section className="shell section contact-grid">
        <ContactDetails />
        <EnquiryForm />
      </section>
      <section className="shell section locate-section" id="locate">
        <SectionHeading title="Locate us" sub="Come and see the school" />
        <p className="locate-address"><a className="contact-link" href={MAP_LINK} target="_blank" rel="noopener noreferrer"><Icon name="pin" /> <span>{INFO.address}</span></a></p>
        <div className="map">
          {mapOn ? (
            <iframe title="School location" src={MAP} />
          ) : (
            <div className="map-cover">
              <img src={withBase('/web/school-building.jpg')} alt="Front view of the Alagappa Montessori School building" />
              <div className="map-cover-box">
                <Icon name="pin" size={34} />
                <p><strong>Alagappa Montessori School</strong><br />{INFO.address}</p>
                <div className="map-cover-actions">
                  <a className="btn" href={MAP_LINK} target="_blank" rel="noopener noreferrer">Open in Google Maps <Icon name="arrow" size={20} /></a>
                  <button type="button" className="btn-outline" onClick={() => setMapOn(true)}>Show map here</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
