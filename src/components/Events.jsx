import { wedding } from '../weddingConfig.js'

export default function Events() {
  return (
    <section id="events" className="section events reveal">
      <h2 className="section__title">Celebrations</h2>
      <div className="events__grid">
        {wedding.events.map((e) => (
          <article className="event-card" key={e.title}>
            <h3 className="event-card__title">{e.title}</h3>
            <p className="event-card__date">{e.date}</p>
            <p className="event-card__time">{e.time}</p>
            <p className="event-card__note">{e.note}</p>
          </article>
        ))}
      </div>
      <p className="events__dresscode">
        <strong>Dress code:</strong> {wedding.dressCode}
      </p>
    </section>
  )
}
