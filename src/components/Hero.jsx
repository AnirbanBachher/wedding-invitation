import { useEffect, useState } from 'react'
import { wedding } from '../weddingConfig.js'

function getRemaining(target) {
  const diff = Math.max(0, target - Date.now())
  const s = Math.floor(diff / 1000)
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    done: diff === 0,
  }
}

export default function Hero() {
  const target = new Date(wedding.date).getTime()
  const [t, setT] = useState(() => getRemaining(target))

  useEffect(() => {
    const id = setInterval(() => setT(getRemaining(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  const units = [
    { label: 'Days', value: t.days },
    { label: 'Hours', value: t.hours },
    { label: 'Minutes', value: t.minutes },
    { label: 'Seconds', value: t.seconds },
  ]

  return (
    <section id="home" className="hero">
      <div className="hero__inner">
        <span className="hero__om">ওঁ</span>
        <span className="hero__shubho">শুভ বিবাহ</span>
        <p className="hero__eyebrow">We&apos;re getting married</p>
        <h1 className="hero__names">
          {wedding.bride.name}
          <span className="hero__amp">&amp;</span>
          {wedding.groom.name}
        </h1>
        <div className="hero__divider" />
        <p className="hero__date">{wedding.dateLabel}</p>
        <p className="hero__venue">
          {wedding.venue.name} · {wedding.venue.address}
        </p>

        {t.done ? (
          <p className="hero__married">শুভ বিবাহ সম্পন্ন! 🌺</p>
        ) : (
          <div className="countdown">
            {units.map((u) => (
              <div className="countdown__unit" key={u.label}>
                <span className="countdown__num">
                  {String(u.value).padStart(2, '0')}
                </span>
                <span className="countdown__label">{u.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className="hero__cta">
          <a href="#events" className="btn">View Events</a>
          <a href="#rsvp" className="btn btn--ghost">RSVP</a>
        </div>
      </div>
      <a href="#story" className="hero__scroll" aria-label="Scroll down">
        <span />
      </a>
    </section>
  )
}
