import Nav from './components/Nav.jsx'
import Gate from './components/Gate.jsx'
import Hero from './components/Hero.jsx'
import Invitation from './components/Invitation.jsx'
import Couple from './components/Couple.jsx'
import Events from './components/Events.jsx'
import Venue from './components/Venue.jsx'
import Gallery from './components/Gallery.jsx'
import Rsvp from './components/Rsvp.jsx'
import Footer from './components/Footer.jsx'
import useReveal from './components/useReveal.js'

export default function App() {
  useReveal()
  return (
    <>
      <Gate />
      <Nav />
      <main>
        <Hero />
        <Invitation />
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
