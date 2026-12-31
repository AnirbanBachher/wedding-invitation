import { useEffect, useRef, useState } from 'react'
import { wedding } from '../weddingConfig.js'

function AlponaDivider() {
  return (
    <svg viewBox="0 0 320 20" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{width:'100%', maxWidth:280, height:20, margin:'0.4rem auto', display:'block'}}>
      <line x1="0" y1="10" x2="108" y2="10" stroke="var(--gold)" strokeWidth="1" opacity="0.6"/>
      <circle cx="160" cy="10" r="7" stroke="var(--gold)" strokeWidth="1" fill="none"/>
      <circle cx="160" cy="10" r="2.5" fill="var(--gold)" opacity="0.7"/>
      <path d="M153 10 L149 6 M153 10 L149 14 M167 10 L171 6 M167 10 L171 14"
        stroke="var(--gold)" strokeWidth="1" opacity="0.5"/>
      <circle cx="140" cy="10" r="2" stroke="var(--gold)" strokeWidth="1" fill="none"/>
      <circle cx="180" cy="10" r="2" stroke="var(--gold)" strokeWidth="1" fill="none"/>
      <line x1="212" y1="10" x2="320" y2="10" stroke="var(--gold)" strokeWidth="1" opacity="0.6"/>
    </svg>
  )
}

function getRemaining(target) {
  const diff = Math.max(0, target - Date.now())
  const s = Math.floor(diff / 1000)
  return { days: Math.floor(s/86400), hours: Math.floor((s%86400)/3600), minutes: Math.floor((s%3600)/60), seconds: s%60, done: diff===0 }
}

export default function Hero({ entered }) {
  const target = new Date(wedding.date).getTime()
  const [t, setT] = useState(() => getRemaining(target))
  const [panelVisible, setPanelVisible] = useState(false)
  const panelRef = useRef(null)

  useEffect(() => {
    const id = setInterval(() => setT(getRemaining(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  // Reveal panel when it scrolls into view
  useEffect(() => {
    const el = panelRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setPanelVisible(true); io.disconnect() } },
      { threshold: 0.1 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const units = [
    { label: 'Days',    value: t.days },
    { label: 'Hours',   value: t.hours },
    { label: 'Mins',    value: t.minutes },
    { label: 'Secs',    value: t.seconds },
  ]

  return (
    <section id="home" className="hero">

      {/* ── Layer 1: full-viewport sticky image ── */}
      <div className="hero__scene-wrap">
        <div className="hero__bg">
          {/* mobile-first: portrait illustration; desktop: scene.jpg via CSS */}
          <img src="/main-img.jpg" alt="Bengali wedding illustration" className="hero__bg-img hero__bg-img--mobile"/>
          <img src="/scene.jpg" alt="Bengali wedding scene" className="hero__bg-img hero__bg-img--desktop"/>
          <div className="hero__bg-overlay"/>
        </div>

        {/* Scroll hint */}
        <a href="#hero-panel" className="hero__scroll" aria-label="Scroll down"><span/></a>
      </div>

      {/* ── Layer 2: invitation panel scrolls into view ── */}
      <div id="hero-panel" className="hero__panel-section">
        <div
          ref={panelRef}
          className={`hero__panel${entered && panelVisible ? ' hero__panel--entered' : ''}`}
        >
          <div className="hero__panel-frame">

            <span className="hero__om">ওঁ</span>
            <p className="hero__eyebrow">We&apos;re getting married</p>

            <h1 className="hero__names">
              <span className="hero__name-bride">{wedding.bride.name}</span>
              <span className="hero__amp">&amp;</span>
              <span className="hero__name-groom">{wedding.groom.name}</span>
            </h1>

            <div className="hero__alpona-line"><AlponaDivider/></div>

            <p className="hero__date">{wedding.dateLabel}</p>
            <p className="hero__venue">{wedding.venue.name} · {wedding.venue.address}</p>

            {t.done ? (
              <p className="hero__married">শুভ বিবাহ সম্পন্ন!</p>
            ) : (
              <div className="countdown">
                {units.map((u, i) => (
                  <div className="countdown__unit" key={u.label}
                    style={entered && panelVisible ? {animation:`popIn 0.4s cubic-bezier(.22,1,.36,1) both`, animationDelay:`${0.6 + i*0.1}s`} : {}}>
                    <span className="countdown__num">{String(u.value).padStart(2,'0')}</span>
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
        </div>
      </div>

    </section>
  )
}
