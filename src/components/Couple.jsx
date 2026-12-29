import { wedding } from '../weddingConfig.js'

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
      <p className="couple__parents">{person.parents}</p>
    </div>
  )
}

export default function Couple() {
  return (
    <section id="story" className="section couple reveal">
      <h2 className="section__title">The Happy Couple</h2>
      <div className="couple__grid">
        <Portrait person={wedding.bride} />
        <div className="couple__heart" aria-hidden="true">
          ♥
        </div>
        <Portrait person={wedding.groom} />
      </div>
      <p className="couple__tagline">{wedding.tagline}</p>
    </section>
  )
}
