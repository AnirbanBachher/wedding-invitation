import { wedding } from '../weddingConfig.js'

function LotusOrnament() {
  return (
    <svg className="ornament" viewBox="0 0 80 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M40 44C40 44 20 32 20 20C20 12 28 8 34 12C36 13 38 15 40 18C42 15 44 13 46 12C52 8 60 12 60 20C60 32 40 44 40 44Z" fill="currentColor" opacity="0.9"/>
      <path d="M40 38C40 38 26 28 26 18C26 13 31 10 36 13C37.5 14 39 16 40 18C41 16 42.5 14 44 13C49 10 54 13 54 18C54 28 40 38 40 38Z" fill="currentColor" opacity="0.5"/>
      <line x1="4" y1="42" x2="32" y2="42" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
      <line x1="48" y1="42" x2="76" y2="42" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
      <circle cx="4" cy="42" r="2.5" fill="currentColor" opacity="0.5"/>
      <circle cx="76" cy="42" r="2.5" fill="currentColor" opacity="0.5"/>
    </svg>
  )
}

export default function Venue() {
  const { venue } = wedding
  return (
    <section id="venue" className="section venue reveal">
      <LotusOrnament />
      <h2 className="section__title">The Venue</h2>
      <div className="venue__card">
        <h3 className="venue__name">
          {venue.name}
          <span className="venue__name-bn">বিবাহস্থল</span>
        </h3>
        <p className="venue__address">{venue.address}</p>
        <p className="venue__blurb">{venue.blurb}</p>
        <a
          className="btn btn--red"
          href={venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get Directions
        </a>
      </div>
    </section>
  )
}
