import { AboutUsPage } from './components/AboutUsPage'
import { AnnouncementSplash } from './components/AnnouncementSplash'
import { ContactPage } from './components/ContactPage'
import { Footer } from './components/Footer'
import { GalleryPage } from './components/GalleryPage'
import { HomePage } from './components/HomePage'
import { ManagementPage } from './components/ManagementPage'
import { Navbar } from './components/Navbar'
import { usePage } from './hooks/usePage'
import { useScrollReveal } from './hooks/useScrollReveal'

const pagesByKey = {
  home: HomePage,
  management: ManagementPage,
  about: AboutUsPage,
  gallery: GalleryPage,
  contact: ContactPage,
  // Locate Us is now part of Contact Us; old /locate links open it at the map
  locate: () => <ContactPage showMap />
}

export default function App() {
  const page = usePage()
  useScrollReveal(page)
  const Page = pagesByKey[page]

  return (
    <>
      <Navbar page={page === 'locate' ? 'contact' : page} />
      <main>
        <Page />
      </main>
      <Footer />
      <AnnouncementSplash />
    </>
  )
}
