import { useEffect, useState } from 'react'
import { wedding } from '../weddingConfig.js'

/* ─────────────────────────────────────────────────────
   TOP DECORATIONS
───────────────────────────────────────────────────── */

function CornerLotus() {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 70 Q10 40 30 20 Q20 45 10 70Z" fill="currentColor" opacity="0.8"/>
      <path d="M10 70 Q30 55 50 45 Q28 58 10 70Z" fill="currentColor" opacity="0.6"/>
      <path d="M10 70 Q38 60 55 30 Q35 55 10 70Z" fill="currentColor" opacity="0.5"/>
      <path d="M10 70 Q45 60 60 15 Q40 52 10 70Z" fill="currentColor" opacity="0.35"/>
      <path d="M10 70 Q30 50 70 10" stroke="currentColor" strokeWidth="1.5" opacity="0.4" fill="none"/>
      <circle cx="22" cy="58" r="2" fill="currentColor" opacity="0.5"/>
      <circle cx="38" cy="42" r="2" fill="currentColor" opacity="0.4"/>
      <circle cx="54" cy="26" r="2" fill="currentColor" opacity="0.3"/>
    </svg>
  )
}

function Bunting() {
  const flags = ['#c0001a','#d4941a','#c0001a','#d4941a','#c0001a','#d4941a','#c0001a','#d4941a','#c0001a','#d4941a','#c0001a','#d4941a','#c0001a']
  const W = 680; const spacing = W / (flags.length - 1)
  return (
    <svg viewBox={`0 0 ${W} 70`} fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{width:'100%',height:'70px',display:'block'}}>
      {flags.map((_, i) => i < flags.length - 1 && (
        <path key={`s${i}`} d={`M${i*spacing} 8 Q${i*spacing + spacing/2} 28 ${(i+1)*spacing} 8`} stroke="var(--gold-soft)" strokeWidth="1.2" fill="none" opacity="0.7"/>
      ))}
      {flags.map((color, i) => (
        <g key={i} style={{animation:`floatFlag ${1.8 + i*0.15}s ease-in-out infinite`}}>
          <polygon points={`${i*spacing-9},8 ${i*spacing+9},8 ${i*spacing},32`} fill={color} stroke="var(--gold-soft)" strokeWidth="1" opacity="0.9"/>
          <circle cx={i*spacing} cy="14" r="2.5" fill="var(--gold-pale)" opacity="0.8"/>
        </g>
      ))}
    </svg>
  )
}

function MangoLeafToran() {
  const leaves = Array.from({length: 11}, (_, i) => i)
  return (
    <svg viewBox="0 0 680 50" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{width:'100%',height:'50px',display:'block'}}>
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
      style={{ width:36, height:80, animation:'swingLantern 3s ease-in-out infinite', transformOrigin:'top center', animationDelay: side==='right' ? '0.4s' : '0s' }}>
      <line x1="18" y1="0" x2="18" y2="10" stroke="var(--gold-soft)" strokeWidth="1.5"/>
      <ellipse cx="18" cy="12" rx="11" ry="4" fill="var(--gold)" opacity="0.9"/>
      <path d="M7 12 Q5 30 7 46 Q12 52 18 52 Q24 52 29 46 Q31 30 29 12 Z" fill="var(--red)" stroke="var(--gold)" strokeWidth="1.2"/>
      {[18,24,30,36,42].map(y => <line key={y} x1="7" y1={y} x2="29" y2={y} stroke="var(--gold-soft)" strokeWidth="0.8" opacity="0.6"/>)}
      <polygon points="18,22 22,30 18,38 14,30" fill="var(--gold-pale)" opacity="0.8"/>
      <ellipse cx="18" cy="46" rx="11" ry="4" fill="var(--gold)" opacity="0.9"/>
      <line x1="18" y1="50" x2="18" y2="62" stroke="var(--gold-soft)" strokeWidth="1.5"/>
      <ellipse cx="18" cy="64" rx="4" ry="6" fill="var(--gold-pale)" opacity="0.7"/>
    </svg>
  )
}

function AlponaDivider() {
  return (
    <svg viewBox="0 0 320 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%', maxWidth:320, height:24, margin:'0.6rem auto'}}>
      <line x1="0" y1="12" x2="110" y2="12" stroke="var(--gold)" strokeWidth="1" opacity="0.5"/>
      <circle cx="160" cy="12" r="8" stroke="var(--gold)" strokeWidth="1" fill="none"/>
      <circle cx="160" cy="12" r="3" fill="var(--gold)" opacity="0.6"/>
      <path d="M152 12 L148 8 M152 12 L148 16 M168 12 L172 8 M168 12 L172 16" stroke="var(--gold)" strokeWidth="1" opacity="0.5"/>
      <circle cx="140" cy="12" r="2.5" stroke="var(--gold)" strokeWidth="1" fill="none"/>
      <circle cx="180" cy="12" r="2.5" stroke="var(--gold)" strokeWidth="1" fill="none"/>
      <line x1="210" y1="12" x2="320" y2="12" stroke="var(--gold)" strokeWidth="1" opacity="0.5"/>
    </svg>
  )
}

/* ─────────────────────────────────────────────────────
   ILLUSTRATED SCENE  (Kolkata skyline + couple + taxi)
   viewBox="0 0 680 340"  –  full-width at bottom of card
───────────────────────────────────────────────────── */

function IllustratedScene() {
  return (
    <svg
      viewBox="0 0 680 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width:'100%', display:'block', marginTop:'0.5rem' }}
      aria-label="Illustrated Kolkata wedding scene with bride, groom, yellow taxi and Howrah Bridge"
    >

      {/* ── Sky gradient ── */}
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe8c8"/>
          <stop offset="100%" stopColor="#ffd0a0"/>
        </linearGradient>
        <linearGradient id="river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b8d4e8"/>
          <stop offset="100%" stopColor="#8ab8d4"/>
        </linearGradient>
        <linearGradient id="taxiBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe44a"/>
          <stop offset="100%" stopColor="#f5c518"/>
        </linearGradient>
        <linearGradient id="sareeFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c0001a"/>
          <stop offset="100%" stopColor="#8b0014"/>
        </linearGradient>
        <linearGradient id="dhoti" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffdf5"/>
          <stop offset="100%" stopColor="#f0e8d0"/>
        </linearGradient>
        <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5c8a0"/>
          <stop offset="100%" stopColor="#e8a878"/>
        </linearGradient>
        <radialGradient id="divaGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8c0" stopOpacity="0.9"/>
          <stop offset="100%" stopColor="#f5820a" stopOpacity="0"/>
        </radialGradient>
      </defs>

      {/* Sky */}
      <rect width="680" height="340" fill="url(#sky)"/>

      {/* ── BLOSSOM TREES (flanking) ── */}
      {/* Left tree */}
      <g opacity="0.9">
        <rect x="38" y="130" width="8" height="130" fill="#6b3a1e" rx="3"/>
        <rect x="34" y="160" width="5" height="60" fill="#6b3a1e" rx="2" transform="rotate(-25,34,160)"/>
        <rect x="46" y="150" width="5" height="50" fill="#6b3a1e" rx="2" transform="rotate(20,46,150)"/>
        {/* Blossoms */}
        {[[30,115],[42,108],[55,118],[28,135],[48,125],[35,100],[60,105],[22,122]].map(([cx,cy],i) => (
          <circle key={i} cx={cx} cy={cy} r={10+i%4*2} fill={i%2===0?"#f9b8c8":"#f5d0dc"} opacity="0.85"/>
        ))}
        {[[38,110],[50,100],[25,128],[55,108]].map(([cx,cy],i) => (
          <circle key={`w${i}`} cx={cx} cy={cy} r={6} fill="white" opacity="0.5"/>
        ))}
      </g>
      {/* Right tree */}
      <g opacity="0.9">
        <rect x="634" y="130" width="8" height="130" fill="#6b3a1e" rx="3"/>
        <rect x="630" y="160" width="5" height="60" fill="#6b3a1e" rx="2" transform="rotate(25,630,160)"/>
        <rect x="642" y="150" width="5" height="50" fill="#6b3a1e" rx="2" transform="rotate(-20,642,150)"/>
        {[[620,115],[632,108],[645,118],[618,135],[642,125],[625,100],[650,105],[658,122]].map(([cx,cy],i) => (
          <circle key={i} cx={cx} cy={cy} r={10+i%4*2} fill={i%2===0?"#f9b8c8":"#f5d0dc"} opacity="0.85"/>
        ))}
        {[[622,110],[648,100],[655,128],[635,108]].map(([cx,cy],i) => (
          <circle key={`w${i}`} cx={cx} cy={cy} r={6} fill="white" opacity="0.5"/>
        ))}
      </g>

      {/* ── VICTORIA MEMORIAL (left bg) ── */}
      <g opacity="0.75">
        {/* Main dome */}
        <ellipse cx="130" cy="155" rx="38" ry="12" fill="#f0ece4"/>
        <path d="M92 155 Q92 115 130 108 Q168 115 168 155 Z" fill="#f0ece4"/>
        {/* Small dome on top */}
        <ellipse cx="130" cy="108" rx="10" ry="4" fill="#e8e4dc"/>
        <path d="M120 108 Q120 95 130 92 Q140 95 140 108Z" fill="#e8e4dc"/>
        <line x1="130" y1="92" x2="130" y2="82" stroke="#c8c0b0" strokeWidth="1.5"/>
        {/* Wings */}
        <rect x="70" y="145" width="30" height="30" fill="#e8e4dc" rx="2"/>
        <rect x="160" y="145" width="30" height="30" fill="#e8e4dc" rx="2"/>
        {/* Columns */}
        {[80,88,96,104,164,172,180,188].map(x => <rect key={x} x={x} y="148" width="3" height="27" fill="#d8d4cc" rx="1"/>)}
        {/* Ground */}
        <rect x="68" y="175" width="124" height="5" fill="#c8c4bc" rx="2"/>
        <rect x="80" y="180" width="100" height="8" fill="#b8b4ac" rx="2"/>
      </g>

      {/* ── TEMPLE (right bg) ── */}
      <g opacity="0.75">
        {/* Main shikhara */}
        <path d="M520 185 L520 110 Q530 85 540 75 Q550 85 560 110 L560 185Z" fill="#c87050"/>
        {/* Side towers */}
        <path d="M508 185 L508 125 Q514 108 520 100 Q526 108 526 125" fill="#b86040"/>
        <path d="M554 185 L554 125 Q560 108 566 100 Q572 108 572 125 L572 185Z" fill="#b86040"/>
        {/* Kalash finials */}
        <ellipse cx="540" cy="73" rx="5" ry="8" fill="#d4941a"/>
        <circle cx="540" cy="66" r="4" fill="#d4941a"/>
        <circle cx="540" cy="62" r="2" fill="#f5c518"/>
        <ellipse cx="514" cy="99" rx="3" ry="5" fill="#d4941a"/>
        <circle cx="514" cy="94" r="2.5" fill="#f5c518"/>
        <ellipse cx="566" cy="99" rx="3" ry="5" fill="#d4941a"/>
        <circle cx="566" cy="94" r="2.5" fill="#f5c518"/>
        {/* Arch entrance */}
        <path d="M528 185 L528 155 Q540 145 552 155 L552 185Z" fill="#8b3010"/>
        {/* Decorative bands */}
        {[130,145,155,165,175].map(y => <line key={y} x1="508" y1={y} x2="572" y2={y} stroke="#a05030" strokeWidth="0.8" opacity="0.6"/>)}
        <rect x="506" y="183" width="68" height="6" fill="#9a4030" rx="1"/>
      </g>

      {/* ── HOOGHLY RIVER ── */}
      <path d="M0 200 Q170 190 340 198 Q510 206 680 195 L680 220 Q510 230 340 222 Q170 214 0 220Z" fill="url(#river)" opacity="0.7"/>
      {/* Small boats */}
      <path d="M200 207 Q208 204 216 207 L213 211 L203 211Z" fill="#8b5a2b" opacity="0.6"/>
      <line x1="208" y1="204" x2="208" y2="197" stroke="#8b5a2b" strokeWidth="1" opacity="0.6"/>
      <path d="M200 199 L208 197 L216 199Z" fill="#c0001a" opacity="0.5"/>
      <path d="M450 203 Q458 200 466 203 L463 207 L453 207Z" fill="#8b5a2b" opacity="0.6"/>
      <line x1="458" y1="200" x2="458" y2="193" stroke="#8b5a2b" strokeWidth="1" opacity="0.6"/>

      {/* ── HOWRAH BRIDGE (centre bg) ── */}
      <g opacity="0.65">
        {/* River bank on both sides */}
        <rect x="0" y="215" width="130" height="6" fill="#9a8060" rx="2"/>
        <rect x="550" y="215" width="130" height="6" fill="#9a8060" rx="2"/>
        {/* Main towers */}
        <rect x="128" y="140" width="18" height="80" fill="#78808a"/>
        <path d="M128 140 L137 125 L146 140Z" fill="#6a7278"/>
        <rect x="534" y="140" width="18" height="80" fill="#78808a"/>
        <path d="M534 140 L543 125 L552 140Z" fill="#6a7278"/>
        {/* Top cross braces on towers */}
        <rect x="124" y="150" width="26" height="4" fill="#6a7278"/>
        <rect x="530" y="150" width="26" height="4" fill="#6a7278"/>
        {/* Main cantilever trusses */}
        <path d="M137 125 L340 115 L543 125" stroke="#78808a" strokeWidth="4" fill="none"/>
        <path d="M137 185 L340 175 L543 185" stroke="#78808a" strokeWidth="3" fill="none"/>
        {/* Vertical hangers */}
        {[160,185,210,235,260,290,320,350,380,410,440,470,500,525].map((x,i) => (
          <line key={i} x1={x} y1={130+i%2*5} x2={x} y2={180} stroke="#78808a" strokeWidth="1.2" opacity="0.8"/>
        ))}
        {/* Diagonal truss pattern */}
        {[160,210,260,310,360,410,460,510].map((x,i) => (
          <line key={`d${i}`} x1={x} y1="130" x2={x+40} y2="175" stroke="#6a7278" strokeWidth="0.8" opacity="0.6"/>
        ))}
        {/* Road deck */}
        <rect x="130" y="183" width="420" height="5" fill="#8a9098" rx="1"/>
        {/* Railing */}
        <line x1="130" y1="183" x2="550" y2="183" stroke="#6a7278" strokeWidth="1.5"/>
      </g>

      {/* ── Ground / alpona ── */}
      <rect x="0" y="260" width="680" height="80" fill="#faf4e8"/>
      {/* Alpona ground pattern */}
      <g opacity="0.35">
        {/* Centre alpona under couple */}
        <ellipse cx="340" cy="275" rx="80" ry="12" fill="none" stroke="var(--gold)" strokeWidth="1"/>
        <ellipse cx="340" cy="275" rx="55" ry="8" fill="none" stroke="var(--gold)" strokeWidth="0.8"/>
        {/* Petal motifs */}
        {[0,45,90,135,180,225,270,315].map(a => (
          <ellipse key={a}
            cx={340 + Math.cos(a*Math.PI/180)*65}
            cy={275 + Math.sin(a*Math.PI/180)*10}
            rx="8" ry="5"
            fill="var(--gold)" opacity="0.4"
            transform={`rotate(${a},${340+Math.cos(a*Math.PI/180)*65},${275+Math.sin(a*Math.PI/180)*10})`}
          />
        ))}
        {/* Dots */}
        {[-70,-50,-30,0,30,50,70].map(dx => (
          <circle key={dx} cx={340+dx} cy="285" r="2" fill="var(--gold)" opacity="0.5"/>
        ))}
      </g>

      {/* ── YELLOW AMBASSADOR TAXI ── */}
      <g transform="translate(230,215)">
        {/* Shadow */}
        <ellipse cx="110" cy="68" rx="105" ry="8" fill="rgba(0,0,0,0.12)"/>
        {/* Body */}
        <path d="M12 45 Q15 22 38 18 L80 14 L152 16 Q172 18 198 28 L218 45 L218 62 L12 62Z" fill="url(#taxiBody)"/>
        {/* Roof */}
        <path d="M42 18 L50 4 L170 4 L180 18Z" fill="#f0c010"/>
        {/* Black roof */}
        <path d="M50 4 L55 0 L165 0 L170 4Z" fill="#1a1a1a"/>
        {/* Windows */}
        <path d="M52 18 L56 7 L100 7 L100 18Z" fill="#c8e8f8" opacity="0.9" stroke="#b8c8d0" strokeWidth="0.8"/>
        <path d="M105 7 L105 18 L155 18 L158 7Z" fill="#c8e8f8" opacity="0.9" stroke="#b8c8d0" strokeWidth="0.8"/>
        <path d="M160 7 L163 18 L180 18 L176 7Z" fill="#c8e8f8" opacity="0.9" stroke="#b8c8d0" strokeWidth="0.8"/>
        {/* Window pillars */}
        <rect x="101" y="6" width="4" height="13" fill="#e8a800"/>
        <rect x="156" y="6" width="4" height="13" fill="#e8a800"/>
        {/* Body black fenders */}
        <path d="M12 45 L12 55 Q14 62 24 62 L40 62 L40 45Z" fill="#222"/>
        <path d="M200 45 L200 55 Q198 62 188 62 L172 62 L172 45Z" fill="#222"/>
        {/* Headlights */}
        <ellipse cx="210" cy="38" rx="8" ry="6" fill="#fffce0" stroke="#d4a800" strokeWidth="1"/>
        <ellipse cx="210" cy="38" rx="5" ry="4" fill="white" opacity="0.8"/>
        {/* Rear */}
        <ellipse cx="14" cy="38" rx="6" ry="5" fill="#ff6060" opacity="0.8" stroke="#cc3030" strokeWidth="1"/>
        {/* Wheels */}
        <circle cx="58" cy="62" r="18" fill="#222"/>
        <circle cx="58" cy="62" r="12" fill="#444"/>
        <circle cx="58" cy="62" r="6" fill="#888"/>
        <circle cx="58" cy="62" r="2" fill="#bbb"/>
        <circle cx="168" cy="62" r="18" fill="#222"/>
        <circle cx="168" cy="62" r="12" fill="#444"/>
        <circle cx="168" cy="62" r="6" fill="#888"/>
        <circle cx="168" cy="62" r="2" fill="#bbb"/>
        {/* Door details */}
        <path d="M42 25 L42 55 L100 55 L100 25" stroke="#d4a800" strokeWidth="1" fill="none" opacity="0.5"/>
        <path d="M105 25 L105 55 L170 55 L170 25" stroke="#d4a800" strokeWidth="1" fill="none" opacity="0.5"/>
        {/* Door handles */}
        <rect x="94" y="38" width="8" height="3" fill="#c89000" rx="1"/>
        <rect x="118" y="38" width="8" height="3" fill="#c89000" rx="1"/>
        {/* Destination board */}
        <rect x="58" y="4" width="44" height="8" fill="#ffffc0" rx="2" stroke="#b8a000" strokeWidth="0.5"/>
        <text x="80" y="10" textAnchor="middle" fontFamily="sans-serif" fontSize="4" fill="#333">KOLKATA</text>
        {/* Taxi sign on roof */}
        <rect x="85" y="-6" width="40" height="8" fill="#000" rx="2"/>
        <text x="105" y="-0.5" textAnchor="middle" fontFamily="sans-serif" fontSize="5" fill="#f5c518" fontWeight="bold">TAXI</text>
        {/* Front grill */}
        <rect x="204" y="38" width="14" height="12" fill="#c89000" rx="2"/>
        {[40,43,46,48].map(y => <line key={y} x1="205" y1={y} x2="217" y2={y} stroke="#a07000" strokeWidth="0.7"/>)}
        {/* Chrome bumper */}
        <rect x="8" y="58" width="12" height="5" fill="#c0c0c0" rx="2"/>
        <rect x="204" y="58" width="14" height="5" fill="#c0c0c0" rx="2"/>
      </g>

      {/* ── GROOM (left of taxi, standing) ── */}
      <g transform="translate(248,165)">
        {/* Legs / dhoti lower */}
        <path d="M18 100 L14 148 L20 148 L22 118 L26 118 L28 148 L34 148 L30 100Z" fill="url(#dhoti)"/>
        {/* Dhoti fold */}
        <path d="M14 115 Q22 120 30 115" stroke="#d0c8a8" strokeWidth="1.2" fill="none" opacity="0.6"/>
        {/* Kurta torso */}
        <path d="M12 60 Q10 80 10 100 L30 100 Q32 80 30 60Z" fill="#fffdf5" stroke="#e0d8b8" strokeWidth="0.8"/>
        {/* Kurta details */}
        <line x1="21" y1="62" x2="21" y2="92" stroke="#e0d8b8" strokeWidth="0.8" opacity="0.6"/>
        <circle cx="21" cy="65" r="1.5" fill="#d4941a" opacity="0.8"/>
        <circle cx="21" cy="72" r="1.5" fill="#d4941a" opacity="0.8"/>
        <circle cx="21" cy="79" r="1.5" fill="#d4941a" opacity="0.8"/>
        {/* Arms */}
        <path d="M12 65 Q2 72 4 88 L8 86 Q9 74 15 68Z" fill="url(#dhoti)"/>
        {/* Right arm reaching toward bride */}
        <path d="M30 65 Q42 72 46 82 L42 84 Q40 76 28 70Z" fill="url(#dhoti)"/>
        {/* Neck */}
        <rect x="18" y="52" width="6" height="10" fill="url(#skin)" rx="2"/>
        {/* Head */}
        <ellipse cx="21" cy="44" rx="12" ry="13" fill="url(#skin)"/>
        {/* Hair */}
        <path d="M9 40 Q10 28 21 26 Q32 28 33 40 L31 36 Q21 30 11 36Z" fill="#1a0a00"/>
        {/* Topor (conical crown) */}
        <path d="M12 36 L21 8 L30 36 Z" fill="#fffdf5" opacity="0.95"/>
        <path d="M14 36 L21 10 L28 36" fill="none" stroke="#d4941a" strokeWidth="0.8"/>
        {[20,26,30,34].map(y => <line key={y} x1="12" y1={y} x2="30" y2={y} stroke="#d4941a" strokeWidth="0.5" opacity="0.5"/>)}
        <circle cx="21" cy="8" r="2" fill="#f5c518"/>
        {/* Face */}
        <ellipse cx="17" cy="44" rx="2.5" ry="2" fill="#0a0a0a" opacity="0.8"/>
        <ellipse cx="25" cy="44" rx="2.5" ry="2" fill="#0a0a0a" opacity="0.8"/>
        <path d="M16 50 Q21 54 26 50" stroke="#c08060" strokeWidth="1.2" fill="none"/>
        <path d="M14 42 Q17 40 20 42" stroke="#1a0a00" strokeWidth="1" fill="none"/>
        <path d="M22 42 Q25 40 28 42" stroke="#1a0a00" strokeWidth="1" fill="none"/>
        {/* Bindi */}
        <circle cx="21" cy="38" r="1.2" fill="#c0001a" opacity="0.8"/>
        {/* Marigold garland */}
        <path d="M10 68 Q21 76 32 68" stroke="#f5820a" strokeWidth="3" fill="none" opacity="0.9"/>
        {[10,13,16,19,22,25,28,31].map(x => <circle key={x} cx={x} cy={68+Math.sin((x-10)/22*Math.PI)*8} r={2} fill={x%4<2?"#f5820a":"#f5c518"}/>)}
        {/* Sandals */}
        <path d="M14 148 L8 152 L22 152 L20 148Z" fill="#8b6020"/>
        <path d="M28 148 L24 152 L38 152 L34 148Z" fill="#8b6020"/>
      </g>

      {/* ── BRIDE (right of groom, center) ── */}
      <g transform="translate(290,155)">
        {/* Saree pleats / skirt */}
        <path d="M14 95 Q8 115 10 148 L18 148 L20 115 L22 148 L30 148 L30 115 L32 148 L40 148 Q42 115 36 95Z" fill="url(#sareeFill)"/>
        {/* Saree gold border on skirt */}
        <path d="M10 148 L40 148" stroke="#d4941a" strokeWidth="2.5"/>
        <path d="M10 142 Q25 138 40 142" stroke="#d4941a" strokeWidth="1.2" fill="none" opacity="0.7"/>
        {/* Saree pleats detail */}
        {[12,16,20,24,28,32,36].map(x => <line key={x} x1={x} y1="95" x2={x} y2="148" stroke="#8b0014" strokeWidth="0.6" opacity="0.5"/>)}
        {/* Blouse / torso */}
        <path d="M14 60 Q12 78 14 95 L36 95 Q38 78 36 60Z" fill="#8b0014"/>
        {/* Gold blouse border */}
        <path d="M14 60 L36 60" stroke="#d4941a" strokeWidth="1.5"/>
        <path d="M14 95 L36 95" stroke="#d4941a" strokeWidth="1"/>
        {/* Pallu drape over left shoulder */}
        <path d="M14 65 Q4 72 2 90 Q6 95 10 92 Q14 80 18 70Z" fill="#c0001a" stroke="#d4941a" strokeWidth="0.8"/>
        {/* Arms */}
        <path d="M36 68 Q46 74 46 86 L42 84 Q42 74 32 70Z" fill="url(#skin)"/>
        <path d="M14 68 Q8 74 10 84 L14 82 Q14 74 18 70Z" fill="url(#skin)"/>
        {/* Gold bangles */}
        {[82,86,90].map(y => <ellipse key={y} cx="10" cy={y} rx="4" ry="2" fill="none" stroke="#d4941a" strokeWidth="1.5"/>)}
        {/* Neck */}
        <rect x="22" y="52" width="6" height="10" fill="url(#skin)" rx="2"/>
        {/* Necklace */}
        <path d="M18 62 Q25 70 32 62" stroke="#d4941a" strokeWidth="1.5" fill="none"/>
        {[20,23,25,27,30].map(x => <circle key={x} cx={x} cy={62+Math.sin((x-18)/14*Math.PI)*8} r={1.5} fill="#f5c518"/>)}
        {/* Head */}
        <ellipse cx="25" cy="40" rx="11" ry="13" fill="url(#skin)"/>
        {/* Hair bun */}
        <path d="M14 34 Q14 22 25 20 Q36 22 36 34 L33 30 Q25 24 17 30Z" fill="#0a0505"/>
        <ellipse cx="25" cy="22" rx="8" ry="6" fill="#0a0505"/>
        {/* Gajra flowers in hair */}
        {[-6,-3,0,3,6].map(dx => <circle key={dx} cx={25+dx} cy="17" r="2.5" fill="white" opacity="0.9"/>)}
        {[-5,-2,1,4].map(dx => <circle key={dx} cx={25+dx} cy="17" r="1.2" fill="#f5c518"/>)}
        {/* Sindoor in hair parting */}
        <line x1="25" y1="22" x2="25" y2="30" stroke="#c0001a" strokeWidth="2" opacity="0.9"/>
        {/* Face */}
        <ellipse cx="20" cy="40" rx="2.5" ry="2" fill="#0a0a0a" opacity="0.8"/>
        <ellipse cx="30" cy="40" rx="2.5" ry="2" fill="#0a0a0a" opacity="0.8"/>
        {/* Kajal */}
        <path d="M17 40 Q20 38 23 40" stroke="#0a0a0a" strokeWidth="1.2" fill="none"/>
        <path d="M27 40 Q30 38 33 40" stroke="#0a0a0a" strokeWidth="1.2" fill="none"/>
        <path d="M18 46 Q25 51 32 46" stroke="#c06060" strokeWidth="1.2" fill="none"/>
        {/* Red bindi */}
        <circle cx="25" cy="34" r="2.5" fill="#c0001a"/>
        <circle cx="25" cy="34" r="1" fill="#ff4040"/>
        {/* Marigold garland on bride */}
        <path d="M14 72 Q25 82 36 72" stroke="#f5820a" strokeWidth="3" fill="none" opacity="0.9"/>
        {[14,17,20,23,25,28,31,34].map(x => <circle key={x} cx={x} cy={72+Math.sin((x-14)/22*Math.PI)*10} r={2} fill={x%4<2?"#f5820a":"#f5c518"}/>)}
        {/* Ankle bells / payal */}
        <path d="M12 148 L8 152 L22 152 L18 148Z" fill="#c0001a" stroke="#d4941a" strokeWidth="0.8"/>
        <path d="M28 148 L26 152 L40 152 L36 148Z" fill="#c0001a" stroke="#d4941a" strokeWidth="0.8"/>
        {/* Gold border at hem */}
        <path d="M8 152 L40 152" stroke="#d4941a" strokeWidth="2"/>
        {/* Earring */}
        <ellipse cx="14" cy="42" rx="2" ry="4" fill="#f5c518" stroke="#d4941a" strokeWidth="0.5"/>
        <ellipse cx="36" cy="42" rx="2" ry="4" fill="#f5c518" stroke="#d4941a" strokeWidth="0.5"/>
        {/* Clasped hand reaching to groom */}
        <ellipse cx="46" cy="86" rx="5" ry="4" fill="url(#skin)"/>
      </g>

      {/* Joined hands (overlapping) */}
      <ellipse cx="338" cy="253" rx="6" ry="4" fill="#e8a878" opacity="0.7"/>

      {/* ── DIYAS (foreground) ── */}
      {/* Left diya group */}
      {[[158,268],[172,272],[164,276]].map(([x,y],i) => (
        <g key={i}>
          <radialGradient id={`glow${i}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffc0" stopOpacity="0.7"/>
            <stop offset="100%" stopColor="#f5820a" stopOpacity="0"/>
          </radialGradient>
          <circle cx={x} cy={y-6} r={10} fill={`url(#glow${i})`}/>
          <ellipse cx={x} cy={y+4} rx="10" ry="4" fill="#c06820"/>
          <ellipse cx={x} cy={y} rx="8" ry="3" fill="#d4941a"/>
          <path d={`M${x} ${y} Q${x-2} ${y-10} ${x} ${y-14} Q${x+2} ${y-10} ${x} ${y}`} fill="#f5820a" style={{animation:'divaFlicker 0.9s ease-in-out infinite alternate', animationDelay:`${i*0.3}s`}}/>
          <path d={`M${x} ${y-14} Q${x+1} ${y-18} ${x} ${y-20}`} fill="#fff8c0" opacity="0.9" style={{animation:'divaFlicker 0.9s ease-in-out infinite alternate', animationDelay:`${i*0.3+0.1}s`}}/>
        </g>
      ))}
      {/* Right diya group */}
      {[[508,268],[522,272],[514,276]].map(([x,y],i) => (
        <g key={`rd${i}`}>
          <circle cx={x} cy={y-6} r={10} fill="url(#divaGlow)"/>
          <ellipse cx={x} cy={y+4} rx="10" ry="4" fill="#c06820"/>
          <ellipse cx={x} cy={y} rx="8" ry="3" fill="#d4941a"/>
          <path d={`M${x} ${y} Q${x-2} ${y-10} ${x} ${y-14} Q${x+2} ${y-10} ${x} ${y}`} fill="#f5820a" style={{animation:'divaFlicker 0.9s ease-in-out infinite alternate', animationDelay:`${i*0.3+0.15}s`}}/>
          <path d={`M${x} ${y-14} Q${x+1} ${y-18} ${x} ${y-20}`} fill="#fff8c0" opacity="0.9" style={{animation:'divaFlicker 0.9s ease-in-out infinite alternate', animationDelay:`${i*0.3+0.25}s`}}/>
        </g>
      ))}

      {/* ── KALASH (bottom-left) ── */}
      <g transform="translate(185,255)">
        <ellipse cx="20" cy="38" rx="20" ry="5" fill="#b87820" opacity="0.4"/>
        {/* Pot body */}
        <path d="M6 36 Q4 20 10 10 Q20 4 30 10 Q36 20 34 36Z" fill="#d4941a"/>
        <path d="M8 20 Q20 16 32 20" stroke="#f5c518" strokeWidth="1" fill="none" opacity="0.6"/>
        <path d="M6 30 Q20 26 34 30" stroke="#f5c518" strokeWidth="1" fill="none" opacity="0.6"/>
        {/* Neck */}
        <rect x="16" y="2" width="8" height="8" fill="#c08020" rx="2"/>
        {/* Mango leaves fanning out */}
        {[-30,-15,0,15,30].map((rot,i) => (
          <ellipse key={i} cx="20" cy="-2" rx="5" ry="10" fill="#2d6a2d" opacity="0.8"
            transform={`rotate(${rot},20,2)`}/>
        ))}
        {/* Coconut */}
        <circle cx="20" cy="-10" r="8" fill="#6b3a1e"/>
        <circle cx="20" cy="-10" r="4" fill="#4a2810"/>
        {/* Red stripe */}
        <path d="M6 36 Q20 32 34 36" stroke="#c0001a" strokeWidth="2.5"/>
      </g>

      {/* ── ROSOGOLLA BOWL (bottom-right) ── */}
      <g transform="translate(488,260)">
        <ellipse cx="22" cy="32" rx="22" ry="5" fill="#b87820" opacity="0.3"/>
        <path d="M0 28 Q0 10 22 10 Q44 10 44 28 Q44 36 22 36 Q0 36 0 28Z" fill="#f0ece0" stroke="#d4941a" strokeWidth="1.5"/>
        {/* Rosogollas */}
        {[[12,20],[22,16],[32,20],[8,28],[22,26],[36,28],[16,30],[28,30]].map(([x,y],i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={6} fill="white" stroke="#e0d8c0" strokeWidth="0.8"/>
            <ellipse cx={x} cy={y} rx="4" ry="3" fill="white" opacity="0.6"/>
          </g>
        ))}
        {/* Syrup */}
        <ellipse cx="22" cy="32" rx="20" ry="4" fill="#f5d87a" opacity="0.3"/>
      </g>

      {/* ── MARIGOLD GARLAND at bottom ── */}
      <path d="M0 310 Q170 298 340 306 Q510 314 680 304" stroke="#8B6914" strokeWidth="1.5" fill="none" opacity="0.6"/>
      {Array.from({length:24},(_,i)=>{
        const x = (i/23)*660+10; const y=306+Math.sin((i/23)*Math.PI)*8; const r=7+(i%3)*2
        return (
          <g key={i}>
            {[0,45,90,135,180,225,270,315].map(a=>(
              <ellipse key={a}
                cx={x+Math.cos(a*Math.PI/180)*r*0.6} cy={y+Math.sin(a*Math.PI/180)*r*0.6}
                rx={r*0.3} ry={r*0.5}
                fill={i%2===0?'#f5820a':'#d4941a'} opacity="0.85"
                transform={`rotate(${a},${x+Math.cos(a*Math.PI/180)*r*0.6},${y+Math.sin(a*Math.PI/180)*r*0.6})`}
              />
            ))}
            <circle cx={x} cy={y} r={r*0.28} fill="#f5c518" opacity="0.9"/>
          </g>
        )
      })}

      {/* ── Scattered rose petals ── */}
      {[[120,240,'#e8001f'],[200,250,'#f9b8c8'],[420,245,'#e8001f'],[580,252,'#f9b8c8'],
        [300,265,'#f5c518'],[460,260,'#f9b8c8'],[150,270,'#e8001f'],[530,255,'#f5c518']].map(([x,y,c],i)=>(
        <ellipse key={i} cx={x} cy={y} rx="5" ry="3" fill={c} opacity="0.6"
          transform={`rotate(${i*35},${x},${y})`}/>
      ))}

    </svg>
  )
}

/* ─────────────────────────────────────────────────────
   MAIN HERO
───────────────────────────────────────────────────── */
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
      <div className={`hero__card${entered ? ' hero__card--entered' : ''}`}>

        {/* Corner lotuses */}
        <div className="hero__corner hero__corner--tl" style={{color:'var(--gold)'}}><CornerLotus/></div>
        <div className="hero__corner hero__corner--tr" style={{color:'var(--gold)'}}><CornerLotus/></div>
        <div className="hero__corner hero__corner--bl" style={{color:'var(--gold)'}}><CornerLotus/></div>
        <div className="hero__corner hero__corner--br" style={{color:'var(--gold)'}}><CornerLotus/></div>

        {/* Mango leaf toran */}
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

        {/* Full illustrated Kolkata scene */}
        <div className="hero__scene">
          <IllustratedScene/>
        </div>

      </div>

      <a href="#story" className="hero__scroll" aria-label="Scroll down"><span/></a>
    </section>
  )
}
