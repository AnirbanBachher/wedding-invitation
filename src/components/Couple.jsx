import { wedding } from '../weddingConfig.js'

function LotusOrnament() {
  return (
    <svg className="ornament" viewBox="0 0 80 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M40 44C40 44 20 32 20 20C20 12 28 8 34 12C36 13 38 15 40 18C42 15 44 13 46 12C52 8 60 12 60 20C60 32 40 44 40 44Z" fill="currentColor" opacity="0.9"/>
      <path d="M40 38C40 38 26 28 26 18C26 13 31 10 36 13C37.5 14 39 16 40 18C41 16 42.5 14 44 13C49 10 54 13 54 18C54 28 40 38 40 38Z" fill="currentColor" opacity="0.5"/>
      <path d="M40 32C40 32 32 24 32 17C32 13.5 35.5 11.5 38 13.5C39 14.5 39.5 16 40 18C40.5 16 41 14.5 42 13.5C44.5 11.5 48 13.5 48 17C48 24 40 32 40 32Z" fill="currentColor" opacity="0.25"/>
      <line x1="4" y1="42" x2="32" y2="42" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
      <line x1="48" y1="42" x2="76" y2="42" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
      <circle cx="4" cy="42" r="2.5" fill="currentColor" opacity="0.5"/>
      <circle cx="76" cy="42" r="2.5" fill="currentColor" opacity="0.5"/>
      <circle cx="40" cy="42" r="1.5" fill="currentColor" opacity="0.4"/>
    </svg>
  )
}

function Portrait({ person }) {
  return (
    <div className="couple__card">
      <div className="couple__photo">
        {person.photo ? (
          <img src={person.photo} alt={person.name} />
        ) : (
          <span className="couple__monogram">{person.name[0]}</span>
        )}
      </div>
      <h3 className="couple__name">{person.name}</h3>
      <div className="couple__parents">
        <span className="couple__parents-label">Beloved child of</span>
        <span className="couple__parents-names">{person.parents}</span>
      </div>
    </div>
  )
}

export default function Couple() {
  return (
    <section id="story" className="section couple reveal">
      <LotusOrnament />
      <h2 className="section__title">The Happy Couple</h2>
      <div className="couple__grid">
        <Portrait person={wedding.bride} />
        <div className="couple__heart" aria-hidden="true">♥</div>
        <Portrait person={wedding.groom} />
      </div>
      <p className="couple__tagline">
        Two hearts, one journey
        <span className="couple__tagline-bn">দুটি হৃদয়, একটি যাত্রা</span>
      </p>
    </section>
  )
}
