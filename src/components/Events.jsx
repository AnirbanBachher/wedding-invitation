import { wedding } from '../weddingConfig.js'

const eventMeta = {
  'Aashirbaad':       { icon: '🌼', bengali: 'আশীর্বাদ',       color: '#c0001a', bg: '#fff5f0' },
  'Wedding Ceremony': { icon: '🌸', bengali: 'বিবাহ অনুষ্ঠান', color: '#8b0014', bg: '#fff0f3' },
  'Reception':        { icon: '🌺', bengali: 'বিবাহ উৎসব',     color: '#d4941a', bg: '#fffbf0' },
}

function makeCalendarUrl(event) {
  const pad = n => String(n).padStart(2, '0')
  const d = new Date(event.isoDate + 'T10:00:00')
  const fmt = dt => `${dt.getFullYear()}${pad(dt.getMonth()+1)}${pad(dt.getDate())}T${pad(dt.getHours())}${pad(dt.getMinutes())}00`
  const end = new Date(d.getTime() + 4 * 60 * 60 * 1000)
  const title = encodeURIComponent(`${event.title} — Anirban & Manisha`)
  const details = encodeURIComponent(event.note)
  const loc = encodeURIComponent('Surya Mandir, Jamshedpur, Jharkhand')
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${fmt(d)}/${fmt(end)}&details=${details}&location=${loc}`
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
      <p className="section__sub">Join us for every cherished moment</p>
      <div className="events__grid">
        {wedding.events.map((e) => {
          const meta = eventMeta[e.title] || { icon: '🌸', bengali: '', color: '#c0001a', bg: '#fff5f0' }
          return (
            <article className="event-card" key={e.title} style={{'--card-color': meta.color, '--card-bg': meta.bg}}>
              <div className="event-card__header">
                <span className="event-card__icon">{meta.icon}</span>
                {meta.bengali && <span className="event-card__bengali">{meta.bengali}</span>}
              </div>
              <h3 className="event-card__title">{e.title}</h3>
              <div className="event-card__divider"/>
              <div className="event-card__meta">
                <div className="event-card__meta-row">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="12" height="11" rx="2"/><path d="M5 1v3M11 1v3M2 7h12"/></svg>
                  <span>{e.date}</span>
                </div>
                <div className="event-card__meta-row">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8" cy="8" r="6"/><path d="M8 5v3.5l2.5 1.5"/></svg>
                  <span>{e.time}</span>
                </div>
              </div>
              <p className="event-card__note">{e.note}</p>
              <a
                href={makeCalendarUrl(e)}
                target="_blank"
                rel="noopener noreferrer"
                className="event-card__cal"
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="12" height="11" rx="2"/><path d="M5 1v3M11 1v3M2 7h12"/></svg>
                Add to Calendar
              </a>
            </article>
          )
        })}
      </div>
      <p className="events__dresscode">
        <strong>Dress Code:</strong> {wedding.dressCode}
      </p>
    </section>
  )
}
