import { useState } from 'react'
import Nav from './components/Nav.jsx'
import Gate from './components/Gate.jsx'
import Hero from './components/Hero.jsx'
import Invitation from './components/Invitation.jsx'
import VideoSection from './components/VideoSection.jsx'
import Couple from './components/Couple.jsx'
import Events from './components/Events.jsx'
import Venue from './components/Venue.jsx'
import Gallery from './components/Gallery.jsx'
import Rsvp from './components/Rsvp.jsx'
import Footer from './components/Footer.jsx'
import PetalCanvas from './components/PetalCanvas.jsx'
import SparkleCanvas from './components/SparkleCanvas.jsx'
import useReveal from './components/useReveal.js'

export default function App() {
  useReveal()
  const [heroEntered, setHeroEntered] = useState(
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('preview')
  )
  return (
    <>
      <PetalCanvas />
      <SparkleCanvas />
      <Gate onGone={() => setHeroEntered(true)} />
      <Nav />
      <main>
        <Hero entered={heroEntered} />
        <Invitation />
        <VideoSection />
        <Couple />
        <Events />
        <Venue />
        <Gallery />
        <Rsvp />
      </main>
      <Footer />
    </>
  )
}
