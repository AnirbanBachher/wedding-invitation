import { wedding } from '../weddingConfig.js'

export default function Venue() {
  const { venue } = wedding
  return (
    <section id="venue" className="section venue reveal">
      <h2 className="section__title">The Venue</h2>
      <div className="venue__card">
        <h3 className="venue__name">{venue.name}</h3>
        <p className="venue__address">{venue.address}</p>
        <p className="venue__blurb">{venue.blurb}</p>
        <a
          className="btn"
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
