import { useEffect, useState } from 'react'
import { wedding } from '../weddingConfig.js'

/* ── Decorative SVGs ── */

function CornerLotus() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Lotus petals */}
      <path d="M10 70 Q10 40 30 20 Q20 45 10 70Z" fill="currentColor" opacity="0.8"/>
      <path d="M10 70 Q30 55 50 45 Q28 58 10 70Z" fill="currentColor" opacity="0.6"/>
      <path d="M10 70 Q38 60 55 30 Q35 55 10 70Z" fill="currentColor" opacity="0.5"/>
      <path d="M10 70 Q45 60 60 15 Q40 52 10 70Z" fill="currentColor" opacity="0.35"/>
      {/* Stem line */}
      <path d="M10 70 Q30 50 70 10" stroke="currentColor" strokeWidth="1.5" opacity="0.4" fill="none"/>
      {/* Small circles along stem */}
      <circle cx="22" cy="58" r="2" fill="currentColor" opacity="0.5"/>
      <circle cx="38" cy="42" r="2" fill="currentColor" opacity="0.4"/>
      <circle cx="54" cy="26" r="2" fill="currentColor" opacity="0.3"/>
    </svg>
  )
}

function LotusOrnament() {
  return (
    <svg className="ornament" viewBox="0 0 100 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Centre lotus */}
      <path d="M50 52C50 52 36 42 36 30C36 22 42 18 46 21C47.5 22 49 25 50 28C51 25 52.5 22 54 21C58 18 64 22 64 30C64 42 50 52 50 52Z" fill="currentColor" opacity="0.9"/>
      <path d="M50 46C50 46 40 38 40 28C40 23 44 20 47 22.5C48 23.5 49 26 50 28C51 26 52 23.5 53 22.5C56 20 60 23 60 28C60 38 50 46 50 46Z" fill="currentColor" opacity="0.5"/>
      <circle cx="50" cy="50" r="2" fill="currentColor" opacity="0.6"/>
      {/* Left side */}
      <path d="M28 42C28 42 18 36 18 27C18 22 22 19 25 21C26.2 22 27.2 24.5 28 27C28.8 24.5 29.8 22 31 21C34 19 38 22 38 27C38 36 28 42 28 42Z" fill="currentColor" opacity="0.6"/>
      {/* Right side */}
      <path d="M72 42C72 42 62 36 62 27C62 22 66 19 69 21C70.2 22 71.2 24.5 72 27C72.8 24.5 73.8 22 75 21C78 19 82 22 82 27C82 36 72 42 72 42Z" fill="currentColor" opacity="0.6"/>
      {/* Horizontal line */}
      <line x1="4" y1="52" x2="38" y2="52" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
      <line x1="62" y1="52" x2="96" y2="52" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
      <circle cx="4" cy="52" r="2.5" fill="currentColor" opacity="0.5"/>
      <circle cx="96" cy="52" r="2.5" fill="currentColor" opacity="0.5"/>
    </svg>
  )
}

function Bunting() {
  const flags = ['#c0001a','#d4941a','#c0001a','#d4941a','#c0001a','#d4941a','#c0001a','#d4941a','#c0001a','#d4941a','#c0001a','#d4941a','#c0001a']
  const W = 680; const n = flags.length
  const spacing = W / (n - 1)
  return (
    <svg viewBox={`0 0 ${W} 70`} fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{width:'100%',height:'70px',display:'block'}}>
      {/* String */}
      {flags.map((_, i) => i < flags.length - 1 && (
        <path key={`s${i}`}
          d={`M${i*spacing} 8 Q${i*spacing + spacing/2} 28 ${(i+1)*spacing} 8`}
          stroke="var(--gold-soft)" strokeWidth="1.2" fill="none" opacity="0.7"
        />
      ))}
      {/* Flags */}
      {flags.map((color, i) => (
        <g key={i} style={{animation:`floatFlag ${1.8 + i*0.15}s ease-in-out infinite`}}>
          <polygon
            points={`${i*spacing-9},8 ${i*spacing+9},8 ${i*spacing},32`}
            fill={color}
            stroke="var(--gold-soft)"
            strokeWidth="1"
            opacity="0.9"
          />
          {/* Flag decoration */}
          <circle cx={i*spacing} cy="14" r="2.5" fill="var(--gold-pale)" opacity="0.8"/>
        </g>
      ))}
    </svg>
  )
}

function MangoLeafToran() {
  /* Hanging mango leaf garland across top */
  const leaves = Array.from({length: 11}, (_, i) => i)
  return (
    <svg viewBox="0 0 680 50" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{width:'100%',height:'50px',display:'block'}}>
      {/* String */}
      <path d="M0 8 Q170 32 340 18 Q510 4 680 18" stroke="#8B6914" strokeWidth="1.5" fill="none"/>
      {leaves.map((i) => {
        const x = (i / 10) * 680
        const y = i === 0 || i === 10 ? 8 : i === 5 ? 24 : 8 + Math.sin((i/10)*Math.PI)*16
        return (
          <g key={i} transform={`translate(${x}, ${y})`}>
            <ellipse cx="0" cy="12" rx="6" ry="12" fill="#2d6a2d" opacity="0.75" transform="rotate(-10)"/>
            <line x1="0" y1="2" x2="0" y2="20" stroke="#1a4a1a" strokeWidth="0.8" opacity="0.6"/>
          </g>
        )
      })}
    </svg>
  )
}

function Lantern({ side }) {
  return (
    <svg viewBox="0 0 36 80" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{
        width: 36, height: 80,
        animation: 'swingLantern 3s ease-in-out infinite',
        transformOrigin: 'top center',
        animationDelay: side === 'right' ? '0.4s' : '0s',
      }}>
      {/* Hanging string */}
      <line x1="18" y1="0" x2="18" y2="10" stroke="var(--gold-soft)" strokeWidth="1.5"/>
      {/* Cap top */}
      <ellipse cx="18" cy="12" rx="11" ry="4" fill="var(--gold)" opacity="0.9"/>
      {/* Body */}
      <path d="M7 12 Q5 30 7 46 Q12 52 18 52 Q24 52 29 46 Q31 30 29 12 Z" fill="var(--red)" stroke="var(--gold)" strokeWidth="1.2"/>
      {/* Gold ribs */}
      {[18,24,30,36,42].map(y => (
        <line key={y} x1="7" y1={y} x2="29" y2={y} stroke="var(--gold-soft)" strokeWidth="0.8" opacity="0.6"/>
      ))}
      {/* Centre diamond ornament */}
      <polygon points="18,22 22,30 18,38 14,30" fill="var(--gold-pale)" opacity="0.8"/>
      {/* Cap bottom */}
      <ellipse cx="18" cy="46" rx="11" ry="4" fill="var(--gold)" opacity="0.9"/>
      {/* Tassel */}
      <line x1="18" y1="50" x2="18" y2="62" stroke="var(--gold-soft)" strokeWidth="1.5"/>
      <ellipse cx="18" cy="64" rx="4" ry="6" fill="var(--gold-pale)" opacity="0.7"/>
    </svg>
  )
}

function HowrahBridge() {
  return (
    <svg viewBox="0 0 680 100" fill="none" xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      style={{width:'100%', height: 90, display:'block', position:'absolute', bottom:60, left:0, right:0, opacity:0.12, pointerEvents:'none'}}>
      {/* Main cantilever span */}
      <path d="M0 100 L0 60 L80 20 L200 60 L340 10 L480 60 L600 20 L680 60 L680 100 Z" fill="var(--red-deep)"/>
      {/* Suspension cables */}
      {[100,160,220,280,340,400,460,520,580].map(x => (
        <line key={x} x1={x} y1="10" x2={x < 340 ? 80 : 600} y2="20" stroke="var(--red-deep)" strokeWidth="0.8"/>
      ))}
      {/* Towers */}
      <rect x="75" y="20" width="10" height="80" fill="var(--red-deep)"/>
      <rect x="595" y="20" width="10" height="80" fill="var(--red-deep)"/>
    </svg>
  )
}

function MarigoldGarland() {
  const flowers = Array.from({length: 18}, (_, i) => i)
  return (
    <svg viewBox="0 0 680 50" fill="none" xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      style={{width:'100%', height:50, display:'block'}}>
      {/* String */}
      <path d="M0 15 Q170 35 340 20 Q510 5 680 20" stroke="#8B6914" strokeWidth="1.2" fill="none" opacity="0.5"/>
      {flowers.map(i => {
        const x = (i / 17) * 660 + 10
        const y = 15 + Math.sin((i/17)*Math.PI)*14
        const r = 9 + (i%3)*2
        return (
          <g key={i}>
            {/* Petals */}
            {[0,45,90,135,180,225,270,315].map(a => (
              <ellipse key={a}
                cx={x + Math.cos(a*Math.PI/180)*r*0.6}
                cy={y + Math.sin(a*Math.PI/180)*r*0.6}
                rx={r*0.35} ry={r*0.6}
                fill={i%2===0 ? '#f5820a' : '#d4941a'}
                opacity="0.85"
                transform={`rotate(${a}, ${x + Math.cos(a*Math.PI/180)*r*0.6}, ${y + Math.sin(a*Math.PI/180)*r*0.6})`}
              />
            ))}
            {/* Centre */}
            <circle cx={x} cy={y} r={r*0.3} fill="#f5c518" opacity="0.9"/>
          </g>
        )
      })}
    </svg>
  )
}

function AlponaDivider() {
  return (
    <svg viewBox="0 0 320 24" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{width:'100%', maxWidth:320, height:24, margin:'0.6rem auto'}}>
      <line x1="0" y1="12" x2="110" y2="12" stroke="var(--gold)" strokeWidth="1" opacity="0.5"/>
      {/* Centre alpona motif */}
      <circle cx="160" cy="12" r="8" stroke="var(--gold)" strokeWidth="1" fill="none"/>
      <circle cx="160" cy="12" r="3" fill="var(--gold)" opacity="0.6"/>
      <path d="M152 12 L148 8 M152 12 L148 16 M168 12 L172 8 M168 12 L172 16" stroke="var(--gold)" strokeWidth="1" opacity="0.5"/>
      <circle cx="140" cy="12" r="2.5" stroke="var(--gold)" strokeWidth="1" fill="none"/>
      <circle cx="180" cy="12" r="2.5" stroke="var(--gold)" strokeWidth="1" fill="none"/>
      <line x1="210" y1="12" x2="320" y2="12" stroke="var(--gold)" strokeWidth="1" opacity="0.5"/>
    </svg>
  )
}

/* ── Main Hero component ── */
function getRemaining(target) {
  const diff = Math.max(0, target - Date.now())
  const s = Math.floor(diff / 1000)
  return { days: Math.floor(s/86400), hours: Math.floor((s%86400)/3600), minutes: Math.floor((s%3600)/60), seconds: s%60, done: diff===0 }
}

export default function Hero({ entered }) {
  const target = new Date(wedding.date).getTime()
  const [t, setT] = useState(() => getRemaining(target))
  useEffect(() => { const id = setInterval(() => setT(getRemaining(target)), 1000); return () => clearInterval(id) }, [target])
  const units = [
    { label: 'Days',    value: t.days },
    { label: 'Hours',   value: t.hours },
    { label: 'Mins',    value: t.minutes },
    { label: 'Secs',    value: t.seconds },
  ]

  return (
    <section id="home" className="hero">

      {/* Illustrated card */}
      <div className={`hero__card${entered ? ' hero__card--entered' : ''}`}>

        {/* Corner lotuses */}
        <div className="hero__corner hero__corner--tl" style={{color:'var(--gold)'}}><CornerLotus/></div>
        <div className="hero__corner hero__corner--tr" style={{color:'var(--gold)'}}><CornerLotus/></div>
        <div className="hero__corner hero__corner--bl" style={{color:'var(--gold)'}}><CornerLotus/></div>
        <div className="hero__corner hero__corner--br" style={{color:'var(--gold)'}}><CornerLotus/></div>

        {/* Mango leaf toran at very top */}
        <div className="hero__toran" style={{width:'100%', marginTop:'-3px'}}>
          <MangoLeafToran/>
        </div>

        {/* Bunting flags */}
        <div className="hero__bunting" style={{position:'relative', width:'100%'}}>
          <Bunting/>
        </div>

        {/* Lanterns on sides */}
        <div className="hero__lanterns">
          <Lantern side="left"/>
          <Lantern side="right"/>
        </div>

        {/* Main text content */}
        <div className="hero__inner">
          <span className="hero__om">ওঁ</span>
          <span className="hero__shubho">শুভ বিবাহ</span>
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
            <p className="hero__married">শুভ বিবাহ সম্পন্ন! 🌺</p>
          ) : (
            <div className="countdown">
              {units.map(u => (
                <div className="countdown__unit" key={u.label}>
                  <span className="countdown__num">{String(u.value).padStart(2,'0')}</span>
                  <span className="countdown__label">{u.label}</span>
                </div>
              ))}
            </div>
          )}

          <div className="hero__cta">
            <a href="#events" className="btn">View Events</a>
            <a href="#rsvp" className="btn btn--ghost" style={{color:'var(--red)',borderColor:'var(--red)'}}>RSVP</a>
          </div>
        </div>

        {/* Howrah Bridge silhouette behind content */}
        <HowrahBridge/>

        {/* Marigold garland at bottom */}
        <div className="hero__garland" style={{position:'relative', bottom:0}}>
          <MarigoldGarland/>
        </div>

      </div>

      {/* Scroll indicator outside the card */}
      <a href="#story" className="hero__scroll" aria-label="Scroll down"><span/></a>
    </section>
  )
}
