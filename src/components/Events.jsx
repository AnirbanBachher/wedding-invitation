import { wedding } from '../weddingConfig.js'

const eventMeta = {
  'Aashirbaad':       { icon: '🌼', bengali: 'আশীর্বাদ' },
  'Wedding Ceremony': { icon: '🌸', bengali: 'বিবাহ অনুষ্ঠান' },
  'Reception':        { icon: '🌺', bengali: 'বিবাহ উৎসব' },
  'Mehndi & Sangeet': { icon: '🪘', bengali: 'মেহেন্দি ও সঙ্গীত' },
}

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

export default function Events() {
  return (
    <section id="events" className="section events reveal">
      <LotusOrnament />
      <h2 className="section__title">Celebrations</h2>
      <div className="events__grid">
        {wedding.events.map((e) => {
          const meta = eventMeta[e.title] || { icon: '🌸', bengali: '' }
          return (
            <article className="event-card" key={e.title}>
              <span className="event-card__icon">{meta.icon}</span>
              <h3 className="event-card__title">
                {e.title}
                {meta.bengali && (
                  <span className="event-card__title-bn">{meta.bengali}</span>
                )}
              </h3>
              <p className="event-card__date">{e.date}</p>
              <p className="event-card__time">{e.time}</p>
              <p className="event-card__note">{e.note}</p>
            </article>
          )
        })}
      </div>
      <p className="events__dresscode">
        <strong>Dress code:</strong> {wedding.dressCode}
      </p>
    </section>
  )
}
