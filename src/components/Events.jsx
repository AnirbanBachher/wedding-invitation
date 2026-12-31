import { wedding } from '../weddingConfig.js'

const eventMeta = {
  'Aashirbaad': {
    icon: '🌼',
    bengali: 'আশীর্বাদ',
    bengaliSub: 'পারিবারিক আশীর্বাদ',
    color: '#c0001a',
    colorDark: '#8b0014',
    colorLight: 'rgba(192,0,26,0.08)',
    patternColor: 'rgba(192,0,26,0.06)',
    day: '08',
    month: 'OCT',
    year: '2026',
    monthBn: 'অক্টোবর',
    ritual: 'পারিবারিক আচার',
  },
  'Wedding Ceremony': {
    icon: '🌸',
    bengali: 'বিবাহ অনুষ্ঠান',
    bengaliSub: 'শুভ বিবাহ',
    color: '#8b0014',
    colorDark: '#5a0009',
    colorLight: 'rgba(139,0,20,0.08)',
    patternColor: 'rgba(139,0,20,0.06)',
    day: '09',
    month: 'MAR',
    year: '2027',
    monthBn: 'মার্চ',
    ritual: 'শুভ দৃষ্টি · সিঁদুর দান · সপ্তপদী',
  },
  'Reception': {
    icon: '🌺',
    bengali: 'বিবাহ উৎসব',
    bengaliSub: 'সংবর্ধনা অনুষ্ঠান',
    color: '#d4941a',
    colorDark: '#a06810',
    colorLight: 'rgba(212,148,26,0.08)',
    patternColor: 'rgba(212,148,26,0.06)',
    day: '11',
    month: 'MAR',
    year: '2027',
    monthBn: 'মার্চ',
    ritual: 'সঙ্গীত · ভোজন · উদযাপন',
  },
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

function CardPattern({ color }) {
  return (
    <svg className="event-card__pattern" viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <circle cx="160" cy="40" r="60" stroke={color} strokeWidth="1" opacity="0.4"/>
      <circle cx="160" cy="40" r="40" stroke={color} strokeWidth="1" opacity="0.3"/>
      <circle cx="160" cy="40" r="20" stroke={color} strokeWidth="1" opacity="0.25"/>
      <circle cx="20" cy="170" r="45" stroke={color} strokeWidth="1" opacity="0.25"/>
      <path d="M100 0 L100 200" stroke={color} strokeWidth="0.5" opacity="0.1" strokeDasharray="4 8"/>
    </svg>
  )
}

export default function Events() {
  return (
    <section id="events" className="section events reveal">
      <LotusOrnament />
      <h2 className="section__title">Our Celebrations</h2>
      <p className="section__sub">Join us for every cherished moment</p>
      <div className="events__grid">
        {wedding.events.map((e, i) => {
          const meta = eventMeta[e.title] || { icon: '🌸', bengali: '', color: '#c0001a', colorDark: '#8b0014', colorLight: 'rgba(192,0,26,0.08)', day: '01', month: 'JAN', year: '2027' }
          return (
            <article
              className="event-card"
              key={e.title}
              style={{
                '--card-color': meta.color,
                '--card-dark': meta.colorDark,
                '--card-light': meta.colorLight,
                '--card-pattern': meta.patternColor,
                animationDelay: `${i * 0.15}s`,
              }}
            >
              {/* Decorative background pattern */}
              <CardPattern color={meta.color} />

              {/* Top accent stripe */}
              <div className="event-card__stripe" />

              {/* Header: big date + Bengali label */}
              <div className="event-card__header">
                <div className="event-card__date-block">
                  <span className="event-card__day">{meta.day}</span>
                  <div className="event-card__month-wrap">
                    <span className="event-card__month">{meta.month}</span>
                    <span className="event-card__year">{meta.year}</span>
                  </div>
                </div>
                <div className="event-card__label-block">
                  <span className="event-card__icon-emoji">{meta.icon}</span>
                  <span className="event-card__bengali">{meta.bengali}</span>
                  <span className="event-card__bengali-sub">{meta.bengaliSub}</span>
                </div>
              </div>

              {/* Ornamental divider */}
              <div className="event-card__ornament">
                <svg viewBox="0 0 200 12" fill="none">
                  <line x1="0" y1="6" x2="80" y2="6" stroke="currentColor" strokeWidth="1" opacity="0.3"/>
                  <circle cx="88" cy="6" r="3" fill="currentColor" opacity="0.5"/>
                  <circle cx="100" cy="6" r="5" fill="currentColor" opacity="0.7"/>
                  <circle cx="112" cy="6" r="3" fill="currentColor" opacity="0.5"/>
                  <line x1="120" y1="6" x2="200" y2="6" stroke="currentColor" strokeWidth="1" opacity="0.3"/>
                </svg>
              </div>

              {/* Event title */}
              <h3 className="event-card__title">{e.title}</h3>

              {/* Rituals tag */}
              {meta.ritual && (
                <p className="event-card__ritual">{meta.ritual}</p>
              )}

              {/* Meta rows: time */}
              <div className="event-card__meta">
                <div className="event-card__meta-row">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8" cy="8" r="6"/><path d="M8 5v3.5l2.5 1.5"/></svg>
                  <span>{e.time}</span>
                </div>
                <div className="event-card__meta-row">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 2C5.24 2 3 4.24 3 7c0 4 5 9 5 9s5-5 5-9c0-2.76-2.24-5-5-5z"/><circle cx="8" cy="7" r="1.5"/></svg>
                  <span>Surya Mandir, Jamshedpur</span>
                </div>
              </div>

              {/* Note */}
              <p className="event-card__note">{e.note}</p>

              {/* Calendar CTA */}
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
