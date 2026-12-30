import { useState, useEffect } from 'react'
import { wedding } from '../weddingConfig.js'

function DurgaSeal() {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:110,height:110}}>
      {/* Outer ring */}
      <circle cx="60" cy="60" r="56" stroke="var(--gold-deep,#a06810)" strokeWidth="2" fill="none" opacity="0.4"/>
      {/* Mukut / crown spires */}
      <path d="M60 6 L55 22 L60 18 L65 22 Z" fill="var(--gold-deep,#a06810)" opacity="0.8"/>
      <path d="M42 10 L38 24 L43 21 L46 25 Z" fill="var(--gold-deep,#a06810)" opacity="0.6"/>
      <path d="M78 10 L82 24 L77 21 L74 25 Z" fill="var(--gold-deep,#a06810)" opacity="0.6"/>
      {/* Face circle */}
      <circle cx="60" cy="62" r="32" fill="#f5d87a" opacity="0.15"/>
      {/* Eyes */}
      <ellipse cx="51" cy="58" rx="6" ry="4" fill="none" stroke="var(--gold-deep,#a06810)" strokeWidth="1.5"/>
      <ellipse cx="69" cy="58" rx="6" ry="4" fill="none" stroke="var(--gold-deep,#a06810)" strokeWidth="1.5"/>
      <circle cx="51" cy="58" r="2" fill="var(--gold-deep,#a06810)"/>
      <circle cx="69" cy="58" r="2" fill="var(--gold-deep,#a06810)"/>
      {/* Third eye */}
      <ellipse cx="60" cy="52" rx="3" ry="2" fill="var(--red-deep,#8b0014)" opacity="0.9"/>
      <circle cx="60" cy="52" r="1" fill="var(--gold-deep,#a06810)"/>
      {/* Nose */}
      <path d="M57 65 Q60 70 63 65" stroke="var(--gold-deep,#a06810)" strokeWidth="1.2" fill="none"/>
      {/* Lips */}
      <path d="M53 73 Q60 78 67 73" stroke="var(--red-deep,#8b0014)" strokeWidth="1.5" fill="none"/>
      {/* Lotus petals around face */}
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i) => (
        <ellipse key={i}
          cx={60 + Math.cos(a*Math.PI/180)*44}
          cy={62 + Math.sin(a*Math.PI/180)*44}
          rx="6" ry="10"
          fill="none"
          stroke="var(--gold-deep,#a06810)"
          strokeWidth="1"
          opacity="0.35"
          transform={`rotate(${a}, ${60+Math.cos(a*Math.PI/180)*44}, ${62+Math.sin(a*Math.PI/180)*44})`}
        />
      ))}
      {/* Monogram */}
      <text x="60" y="95" textAnchor="middle" fontFamily="'Great Vibes', cursive" fontSize="18" fill="var(--red-deep,#8b0014)" opacity="0.8">
        {wedding.bride.name[0]}&amp;{wedding.groom.name[0]}
      </text>
    </svg>
  )
}

function MangoLeafToranGate() {
  return (
    <svg viewBox="0 0 400 50" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{position:'absolute', top:0, left:0, right:0, width:'100%', height:50, pointerEvents:'none', zIndex:12}}>
      <path d="M0 15 Q100 38 200 20 Q300 2 400 20" stroke="#8B6914" strokeWidth="2" fill="none"/>
      {[0,1,2,3,4,5,6,7,8].map(i => {
        const x = (i/8)*380+10
        const y = 15 + Math.sin((i/8)*Math.PI)*18
        return (
          <g key={i}>
            <ellipse cx={x} cy={y+10} rx="7" ry="13" fill="#2d6a2d" opacity="0.8" transform={`rotate(${-10+i*2},${x},${y+10})`}/>
            <line x1={x} y1={y+2} x2={x} y2={y+20} stroke="#1a4a1a" strokeWidth="1" opacity="0.5"/>
          </g>
        )
      })}
    </svg>
  )
}

function DoorPattern({ flip }) {
  return (
    <svg viewBox="0 0 200 400" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{position:'absolute', inset:0, width:'100%', height:'100%', opacity:0.25}}
      preserveAspectRatio="xMidYMid slice">
      {/* Centre medallion */}
      <circle cx="100" cy="200" r="60" stroke="rgba(212,168,75,1)" strokeWidth="1.5" fill="none"/>
      <circle cx="100" cy="200" r="45" stroke="rgba(212,168,75,1)" strokeWidth="1" fill="none"/>
      {/* Lotus petals in medallion */}
      {[0,45,90,135,180,225,270,315].map((a,i) => (
        <ellipse key={i}
          cx={100 + Math.cos(a*Math.PI/180)*50}
          cy={200 + Math.sin(a*Math.PI/180)*50}
          rx="10" ry="20"
          fill="rgba(212,168,75,0.6)"
          transform={`rotate(${a},${100+Math.cos(a*Math.PI/180)*50},${200+Math.sin(a*Math.PI/180)*50})`}
        />
      ))}
      <circle cx="100" cy="200" r="18" fill="rgba(212,168,75,0.4)"/>
      {/* Corner ornaments */}
      {[[20,20],[180,20],[20,380],[180,380]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="8" stroke="rgba(212,168,75,0.8)" strokeWidth="1.5" fill="none"/>
      ))}
      {/* Border strips */}
      <rect x="10" y="10" width="180" height="380" rx="4" stroke="rgba(212,168,75,0.5)" strokeWidth="1.5" fill="none"/>
      <rect x="20" y="20" width="160" height="360" rx="2" stroke="rgba(212,168,75,0.3)" strokeWidth="1" fill="none"/>
    </svg>
  )
}

export default function Gate({ onGone }) {
  const skip = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('preview')
  const [state, setState] = useState(skip ? 'gone' : 'closed')
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function open() {
    if (state !== 'closed') return
    setState('opening')
    const delay = reduce ? 0 : 2200
    setTimeout(() => { setState('gone'); onGone?.() }, delay)
  }

  useEffect(() => {
    function onKey(e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open() } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (state === 'gone') return null

  return (
    <div
      className={`gate ${state === 'opening' ? 'gate--open' : ''}`}
      onClick={open}
      role="button"
      tabIndex={0}
      aria-label="Open the invitation"
    >
      {/* Mango leaf toran across the top */}
      <MangoLeafToranGate/>

      {/* Left door */}
      <div className="gate__door gate__door--l">
        <DoorPattern/>
      </div>

      {/* Centre seal with Durga face */}
      <div className="gate__seal">
        <DurgaSeal/>
      </div>

      {/* Right door */}
      <div className="gate__door gate__door--r">
        <DoorPattern flip/>
      </div>

      {/* Tap prompt */}
      <p className="gate__tap">
        <span>
          <span className="gate__tap-en">Tap to open</span>
          <span className="gate__tap-bn">খুলুন</span>
        </span>
      </p>
    </div>
  )
}
