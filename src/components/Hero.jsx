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
   ILLUSTRATED SCENE  — premium quality
   Three depth layers rendered via SVG filter blur:
     layer 0 (bg):  blurred 1.8px — far background
     layer 1 (mid): blurred 0.6px — landmarks
     layer 2 (fg):  sharp + drop-shadow — couple/taxi
───────────────────────────────────────────────────── */

function IllustratedScene() {
  return (
    <svg viewBox="0 0 680 370" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width:'100%', display:'block', marginTop:'0.5rem' }}
      aria-label="Illustrated Kolkata wedding scene">

      <defs>
        {/* Sky */}
        <linearGradient id="sc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#ffd6a0"/>
          <stop offset="40%"  stopColor="#ffb870"/>
          <stop offset="100%" stopColor="#ff9050"/>
        </linearGradient>
        {/* Ground */}
        <linearGradient id="sc-gnd" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#f7ecd5"/>
          <stop offset="100%" stopColor="#ede0c0"/>
        </linearGradient>
        {/* River */}
        <linearGradient id="sc-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#c8dff0"/>
          <stop offset="100%" stopColor="#9abcd8"/>
        </linearGradient>
        {/* Taxi body */}
        <linearGradient id="sc-taxi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#ffe84a"/>
          <stop offset="60%"  stopColor="#f5c510"/>
          <stop offset="100%" stopColor="#d4a000"/>
        </linearGradient>
        {/* Taxi roof */}
        <linearGradient id="sc-troof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#f0c010"/>
          <stop offset="100%" stopColor="#c89000"/>
        </linearGradient>
        {/* Window glass */}
        <linearGradient id="sc-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#e8f8ff" stopOpacity="0.95"/>
          <stop offset="100%" stopColor="#b0d8f0" stopOpacity="0.85"/>
        </linearGradient>
        {/* Wheel */}
        <radialGradient id="sc-wheel" cx="35%" cy="35%" r="65%">
          <stop offset="0%"   stopColor="#666"/>
          <stop offset="60%"  stopColor="#222"/>
          <stop offset="100%" stopColor="#111"/>
        </radialGradient>
        {/* Skin */}
        <linearGradient id="sc-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#f8d0a8"/>
          <stop offset="100%" stopColor="#e8a870"/>
        </linearGradient>
        {/* Saree */}
        <linearGradient id="sc-saree" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%"   stopColor="#d40020"/>
          <stop offset="50%"  stopColor="#c0001a"/>
          <stop offset="100%" stopColor="#800010"/>
        </linearGradient>
        {/* Blouse */}
        <linearGradient id="sc-blouse" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#a00018"/>
          <stop offset="100%" stopColor="#700010"/>
        </linearGradient>
        {/* Dhoti */}
        <linearGradient id="sc-dhoti" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#fffef8"/>
          <stop offset="100%" stopColor="#ece8d8"/>
        </linearGradient>
        {/* Kurta */}
        <linearGradient id="sc-kurta" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#ffffff"/>
          <stop offset="100%" stopColor="#ece8d8"/>
        </linearGradient>
        {/* Diya glow */}
        <radialGradient id="sc-flame" cx="50%" cy="80%" r="50%">
          <stop offset="0%"   stopColor="#fff8a0" stopOpacity="1"/>
          <stop offset="40%"  stopColor="#ffb040" stopOpacity="0.8"/>
          <stop offset="100%" stopColor="#ff6010" stopOpacity="0"/>
        </radialGradient>
        {/* Marigold */}
        <radialGradient id="sc-marigold" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#fff080"/>
          <stop offset="100%" stopColor="#f5820a"/>
        </radialGradient>
        {/* SVG blur filters for depth */}
        <filter id="blur-bg" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.6"/>
        </filter>
        <filter id="blur-mid" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="0.5"/>
        </filter>
        {/* Drop-shadow for foreground figures */}
        <filter id="fg-shadow" x="-20%" y="-5%" width="140%" height="130%">
          <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#5a1a00" floodOpacity="0.25"/>
        </filter>
        <filter id="taxi-shadow" x="-10%" y="-5%" width="120%" height="140%">
          <feDropShadow dx="3" dy="6" stdDeviation="4" floodColor="#3a1a00" floodOpacity="0.2"/>
        </filter>
      </defs>

      {/* ── SKY + HORIZON GLOW ── */}
      <rect width="680" height="370" fill="url(#sc-sky)"/>
      {/* Sun on horizon */}
      <ellipse cx="340" cy="195" rx="34" ry="12" fill="#fff0a0" opacity="0.5"/>
      <ellipse cx="340" cy="195" rx="22" ry="8"  fill="#ffe060" opacity="0.6"/>
      <ellipse cx="340" cy="195" rx="10" ry="5"  fill="#ffffff" opacity="0.8"/>

      {/* ── LAYER 0: FAR BACKGROUND (blurred) ── */}
      <g filter="url(#blur-bg)">
        {/* Victoria Memorial — left */}
        <g opacity="0.7">
          <rect x="52" y="148" width="118" height="46" fill="#f8f4ee" rx="2"/>
          {/* Dome */}
          <ellipse cx="111" cy="148" rx="34" ry="10" fill="#f0ece4"/>
          <path d="M77 148 Q77 112 111 104 Q145 112 145 148Z" fill="#f0ece4"/>
          <ellipse cx="111" cy="104" rx="10" ry="4" fill="#e4dfd5"/>
          <path d="M101 104 Q101 92 111 88 Q121 92 121 104Z" fill="#e4dfd5"/>
          <line x1="111" y1="88" x2="111" y2="78" stroke="#ccc8be" strokeWidth="1.5"/>
          <circle cx="111" cy="77" r="2.5" fill="#d4941a"/>
          {/* Wings */}
          <rect x="48"  y="142" width="32" height="34" fill="#ece8e0" rx="2"/>
          <rect x="142" y="142" width="32" height="34" fill="#ece8e0" rx="2"/>
          {/* Columns */}
          {[55,62,69,148,155,162].map(x=><rect key={x} x={x} y="145" width="3.5" height="31" fill="#d4d0c8" rx="1"/>)}
          <rect x="46" y="176" width="130" height="6" fill="#c0bbb0" rx="1"/>
        </g>

        {/* Temple — right */}
        <g opacity="0.7">
          <path d="M530 188 L530 102 Q542 72 554 60 Q566 72 578 102 L578 188Z" fill="#c87050"/>
          <path d="M518 188 L518 128 Q526 108 530 98" stroke="#b86040" strokeWidth="12" fill="none" strokeLinejoin="round"/>
          <path d="M578 98 Q582 108 590 128 L590 188" stroke="#b86040" strokeWidth="12" fill="none" strokeLinejoin="round"/>
          {/* Shikhara gradation bands */}
          {[115,130,145,158,170,180].map(y=><line key={y} x1="518" y1={y} x2="590" y2={y} stroke="#a84830" strokeWidth="1.2" opacity="0.5"/>)}
          {/* Kalash */}
          <ellipse cx="554" cy="58" rx="6" ry="10" fill="#d4941a"/>
          <circle cx="554" cy="50" r="5" fill="#c88010"/>
          <circle cx="554" cy="45" r="3" fill="#f5c518"/>
          <circle cx="554" cy="41" r="1.5" fill="#ffffff" opacity="0.9"/>
          <ellipse cx="522" cy="96" rx="4" ry="6" fill="#d4941a"/>
          <circle cx="522" cy="90" r="3" fill="#f5c518"/>
          <ellipse cx="586" cy="96" rx="4" ry="6" fill="#d4941a"/>
          <circle cx="586" cy="90" r="3" fill="#f5c518"/>
          {/* Arch entrance */}
          <path d="M541 188 L541 160 Q554 148 567 160 L567 188Z" fill="#6a2008"/>
          <rect x="516" y="185" width="76" height="7" fill="#9a4030" rx="1"/>
        </g>
      </g>

      {/* ── LAYER 1: MID-GROUND (slight blur) ── */}
      <g filter="url(#blur-mid)">
        {/* Hooghly River */}
        <path d="M0 192 Q170 182 340 190 Q510 198 680 186 L680 215 Q510 227 340 219 Q170 211 0 219Z"
          fill="url(#sc-river)" opacity="0.75"/>
        {/* Boat left */}
        <g opacity="0.65">
          <path d="M174 199 Q183 196 192 199 L189 204 L177 204Z" fill="#7a4820"/>
          <line x1="183" y1="196" x2="183" y2="188" stroke="#7a4820" strokeWidth="1.2"/>
          <path d="M174 190 L183 187 L192 190Z" fill="#c0001a" opacity="0.7"/>
        </g>
        {/* Boat right */}
        <g opacity="0.65">
          <path d="M472 196 Q481 193 490 196 L487 201 L475 201Z" fill="#7a4820"/>
          <line x1="481" y1="193" x2="481" y2="185" stroke="#7a4820" strokeWidth="1.2"/>
          <path d="M472 187 L481 184 L490 187Z" fill="#d4941a" opacity="0.7"/>
        </g>

        {/* Howrah Bridge */}
        <g opacity="0.72">
          {/* Bank approach */}
          <rect x="0"   y="210" width="128" height="8" fill="#9a7e58" rx="2"/>
          <rect x="554" y="210" width="126" height="8" fill="#9a7e58" rx="2"/>
          {/* Towers */}
          <rect x="118" y="130" width="22" height="88" fill="#6a7480" rx="2"/>
          <path d="M118 130 L129 112 L140 130Z" fill="#5a6470"/>
          <rect x="118" y="140" width="22" height="5" fill="#545e68" rx="1"/>
          <rect x="118" y="155" width="22" height="5" fill="#545e68" rx="1"/>
          <rect x="540" y="130" width="22" height="88" fill="#6a7480" rx="2"/>
          <path d="M540 130 L551 112 L562 130Z" fill="#5a6470"/>
          <rect x="540" y="140" width="22" height="5" fill="#545e68" rx="1"/>
          <rect x="540" y="155" width="22" height="5" fill="#545e68" rx="1"/>
          {/* Upper chord */}
          <path d="M129 112 Q340 100 551 112" stroke="#6a7480" strokeWidth="5" fill="none"/>
          {/* Lower chord */}
          <path d="M129 188 Q340 178 551 188" stroke="#6a7480" strokeWidth="4" fill="none"/>
          {/* Verticals */}
          {[150,174,198,222,248,274,302,330,358,386,412,438,462,488,514,538].map((x,i)=>(
            <line key={i} x1={x} y1={105+i%3*4} x2={x} y2={184} stroke="#5a6470" strokeWidth="1.4" opacity="0.9"/>
          ))}
          {/* X-diagonals */}
          {[150,198,248,302,358,412,462,514].map((x,i)=>(
            <g key={`xd${i}`}>
              <line x1={x}    y1="112" x2={x+44} y2="182" stroke="#545e68" strokeWidth="0.9" opacity="0.6"/>
              <line x1={x+44} y1="112" x2={x}    y2="182" stroke="#545e68" strokeWidth="0.9" opacity="0.6"/>
            </g>
          ))}
          {/* Road deck */}
          <rect x="118" y="183" width="444" height="7" fill="#7a8490" rx="1"/>
          <rect x="118" y="183" width="444" height="2" fill="#9aa0a8"/>
        </g>

        {/* Ground plane */}
        <rect x="0" y="250" width="680" height="120" fill="url(#sc-gnd)"/>
        {/* Alpona on ground */}
        <g opacity="0.28">
          <ellipse cx="340" cy="270" rx="95" ry="13" fill="none" stroke="#d4941a" strokeWidth="1.5"/>
          <ellipse cx="340" cy="270" rx="68" ry="9"  fill="none" stroke="#d4941a" strokeWidth="1"/>
          <ellipse cx="340" cy="270" rx="42" ry="6"  fill="none" stroke="#d4941a" strokeWidth="0.7"/>
          {[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>(
            <line key={a}
              x1={340+Math.cos(a*Math.PI/180)*42} y1={270+Math.sin(a*Math.PI/180)*6}
              x2={340+Math.cos(a*Math.PI/180)*95} y2={270+Math.sin(a*Math.PI/180)*13}
              stroke="#d4941a" strokeWidth="0.7" opacity="0.6"/>
          ))}
          {[-80,-55,-28,0,28,55,80].map(dx=>(
            <circle key={dx} cx={340+dx} cy="282" r="2.2" fill="#d4941a"/>
          ))}
        </g>

        {/* Blossom trees — flanking */}
        <g filter="url(#blur-mid)">
          {/* Left tree */}
          <rect x="34"  y="135" width="10" height="135" fill="#5a2e10" rx="4"/>
          <rect x="28"  y="168" width="7"  height="70"  fill="#5a2e10" rx="3" transform="rotate(-22,28,168)"/>
          <rect x="44"  y="158" width="7"  height="60"  fill="#5a2e10" rx="3" transform="rotate(18,44,158)"/>
          {[[28,118],[42,108],[56,120],[24,138],[48,128],[34,100],[62,106],[19,125],[50,95],[38,112]].map(([cx,cy],i)=>(
            <circle key={i} cx={cx} cy={cy} r={12+i%4*2.5}
              fill={i%3===0?'#f9b8c8':i%3===1?'#f5d0dc':'#fce8f0'} opacity="0.88"/>
          ))}
          {[[36,110],[50,99],[22,130],[58,106],[30,122]].map(([cx,cy],i)=>(
            <circle key={`wl${i}`} cx={cx} cy={cy} r={7} fill="white" opacity="0.45"/>
          ))}
          {/* Right tree */}
          <rect x="636" y="135" width="10" height="135" fill="#5a2e10" rx="4"/>
          <rect x="630" y="168" width="7"  height="70"  fill="#5a2e10" rx="3" transform="rotate(22,630,168)"/>
          <rect x="646" y="158" width="7"  height="60"  fill="#5a2e10" rx="3" transform="rotate(-18,646,158)"/>
          {[[622,118],[636,108],[650,120],[618,138],[644,128],[628,100],[656,106],[614,125],[648,95],[634,112]].map(([cx,cy],i)=>(
            <circle key={i} cx={cx} cy={cy} r={12+i%4*2.5}
              fill={i%3===0?'#f9b8c8':i%3===1?'#f5d0dc':'#fce8f0'} opacity="0.88"/>
          ))}
          {[[624,110],[648,99],[658,130],[636,106],[628,122]].map(([cx,cy],i)=>(
            <circle key={`wr${i}`} cx={cx} cy={cy} r={7} fill="white" opacity="0.45"/>
          ))}
        </g>
      </g>

      {/* ── LAYER 2: FOREGROUND (sharp + shadows) ── */}

      {/* YELLOW AMBASSADOR TAXI */}
      <g filter="url(#taxi-shadow)" transform="translate(216,218)">
        {/* Ground shadow */}
        <ellipse cx="124" cy="78" rx="118" ry="9" fill="rgba(60,20,0,0.18)"/>
        {/* Body */}
        <path d="M14 50 Q16 24 42 20 L88 15 L168 17 Q188 20 212 32 L234 50 L234 70 L14 70Z"
          fill="url(#sc-taxi)" stroke="#c89000" strokeWidth="1"/>
        {/* Roof */}
        <path d="M46 20 L54 2 L180 2 L190 20Z" fill="url(#sc-troof)" stroke="#b07800" strokeWidth="0.8"/>
        {/* Black roof cap */}
        <path d="M56 2 L60 -2 L174 -2 L178 2Z" fill="#111"/>
        {/* TAXI sign */}
        <rect x="90" y="-10" width="48" height="10" fill="#111" rx="2"/>
        <text x="114" y="-2.5" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="6"
          fill="#f5c518" fontWeight="bold" letterSpacing="1">TAXI</text>
        {/* Front window */}
        <path d="M174 20 L178 7 L200 9 L216 22Z" fill="url(#sc-glass)" stroke="#b8c0c8" strokeWidth="0.8"/>
        {/* Main windows */}
        <path d="M56  20 L60  5 L108 5 L108 20Z" fill="url(#sc-glass)" stroke="#b8c0c8" strokeWidth="0.8"/>
        <path d="M112 5  L112 20 L166 20 L170 5Z" fill="url(#sc-glass)" stroke="#b8c0c8" strokeWidth="0.8"/>
        {/* Window pillars */}
        <rect x="109" y="4" width="4" height="17" fill="#c89000"/>
        <rect x="167" y="4" width="4" height="17" fill="#c89000"/>
        {/* KOLKATA destination board */}
        <rect x="62" y="4" width="44" height="8" fill="#ffffd0" rx="1.5" stroke="#c0a000" strokeWidth="0.5"/>
        <text x="84" y="10" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="4.5" fill="#222">KOLKATA</text>
        {/* Black fenders */}
        <path d="M14 50 Q14 62 28 70 L50 70 L50 50Z" fill="#1a1a1a"/>
        <path d="M216 50 Q216 62 206 70 L184 70 L184 50Z" fill="#1a1a1a"/>
        {/* Rear lights */}
        <ellipse cx="16" cy="42" rx="7" ry="5" fill="#ff5050" stroke="#cc2020" strokeWidth="1" opacity="0.9"/>
        <ellipse cx="16" cy="42" rx="4" ry="3" fill="#ff9090" opacity="0.7"/>
        {/* Headlights */}
        <ellipse cx="225" cy="43" rx="9" ry="6" fill="#fffce0" stroke="#d4a000" strokeWidth="1"/>
        <ellipse cx="225" cy="43" rx="5" ry="3.5" fill="white" opacity="0.9"/>
        {/* Wheels — proper with hub detail */}
        {[66, 182].map(cx=>(
          <g key={cx}>
            <circle cx={cx} cy="70" r="20" fill="#1a1a1a" stroke="#333" strokeWidth="1"/>
            <circle cx={cx} cy="70" r="14" fill="url(#sc-wheel)"/>
            <circle cx={cx} cy="70" r="7"  fill="#555"/>
            <circle cx={cx} cy="70" r="3"  fill="#aaa"/>
            <circle cx={cx} cy="70" r="1.2" fill="#ddd"/>
            {[0,60,120,180,240,300].map(a=>(
              <line key={a}
                x1={cx+Math.cos(a*Math.PI/180)*3.5} y1={70+Math.sin(a*Math.PI/180)*3.5}
                x2={cx+Math.cos(a*Math.PI/180)*13}  y2={70+Math.sin(a*Math.PI/180)*13}
                stroke="#777" strokeWidth="1.5"/>
            ))}
          </g>
        ))}
        {/* Door seams */}
        <path d="M50 28 L50 62 L108 62 L108 28" stroke="#c89000" strokeWidth="1.2" fill="none" opacity="0.6"/>
        <path d="M112 28 L112 62 L184 62 L184 28" stroke="#c89000" strokeWidth="1.2" fill="none" opacity="0.6"/>
        {/* Door handles */}
        <rect x="100" y="43" width="10" height="4" fill="#a07000" rx="2"/>
        <rect x="130" y="43" width="10" height="4" fill="#a07000" rx="2"/>
        {/* Chrome bumpers */}
        <rect x="8"   y="64" width="16" height="6" fill="#d0d0d0" rx="2" stroke="#b0b0b0" strokeWidth="0.5"/>
        <rect x="220" y="64" width="16" height="6" fill="#d0d0d0" rx="2" stroke="#b0b0b0" strokeWidth="0.5"/>
        {/* Front grill */}
        <rect x="219" y="42" width="16" height="14" fill="#c89000" rx="2" stroke="#a07000" strokeWidth="0.8"/>
        {[44,47,50,54].map(y=><line key={y} x1="220" y1={y} x2="234" y2={y} stroke="#906000" strokeWidth="0.8"/>)}
        {/* Wing mirror */}
        <path d="M214 30 L224 30 L224 36 L214 36Z" fill="#e8a800" rx="1" stroke="#c08000" strokeWidth="0.5"/>
        {/* Number plate */}
        <rect x="220" y="62" width="16" height="6" fill="#fff" rx="1" stroke="#888" strokeWidth="0.5"/>
        <text x="228" y="67" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="3.5" fill="#333">WB01</text>
      </g>

      {/* GROOM — white dhoti-kurta, topor */}
      <g filter="url(#fg-shadow)" transform="translate(246,160)">
        {/* Legs */}
        <path d="M17 108 Q14 138 14 158 L22 158 L24 128 L28 128 L30 158 L38 158 Q38 138 35 108Z"
          fill="url(#sc-dhoti)"/>
        {/* Dhoti pleats */}
        {[16,20,24,28,32].map(x=>(
          <line key={x} x1={x} y1="108" x2={x-1} y2="155" stroke="#d8d0b8" strokeWidth="0.7" opacity="0.5"/>
        ))}
        <path d="M14 125 Q26 131 38 125" stroke="#c8c0a8" strokeWidth="1.2" fill="none" opacity="0.5"/>
        {/* Sandals */}
        <path d="M14 158 L8 163 L24 163 L22 158Z" fill="#8b6020" rx="1"/>
        <path d="M30 158 L26 163 L42 163 L38 158Z" fill="#8b6020" rx="1"/>
        {/* Kurta torso */}
        <path d="M12 65 Q9 85 9 108 L38 108 Q40 85 38 65Z" fill="url(#sc-kurta)"
          stroke="#e0dcc8" strokeWidth="0.8"/>
        {/* Kurta texture */}
        <path d="M25 68 L25 100" stroke="#e0dcc8" strokeWidth="1" opacity="0.5"/>
        <path d="M18 70 Q25 74 32 70" stroke="#d4941a" strokeWidth="0.8" fill="none" opacity="0.4"/>
        {/* Buttons */}
        {[72,80,88,96].map(y=>(
          <circle key={y} cx="25" cy={y} r="2" fill="#d4941a" opacity="0.9"/>
        ))}
        {/* Arms */}
        <path d="M12 70 Q0 78 2 96 L8 94 Q8 80 16 74Z" fill="url(#sc-skin)"/>
        <path d="M38 70 Q50 76 52 90 L46 92 Q44 80 32 74Z" fill="url(#sc-skin)"/>
        {/* Hands */}
        <ellipse cx="4"  cy="96" rx="5" ry="4" fill="url(#sc-skin)"/>
        <ellipse cx="50" cy="91" rx="5" ry="4" fill="url(#sc-skin)"/>
        {/* Neck */}
        <path d="M20 56 Q25 52 30 56 L30 68 L20 68Z" fill="url(#sc-skin)"/>
        {/* Head */}
        <ellipse cx="25" cy="44" rx="14" ry="15" fill="url(#sc-skin)"/>
        {/* Hair */}
        <path d="M11 40 Q11 26 25 23 Q39 26 39 40 L36 35 Q25 28 14 35Z" fill="#120800"/>
        {/* TOPOR — conical Bengali wedding crown */}
        <path d="M12 36 L25 4 L38 36Z" fill="#fffef8" stroke="#f5c518" strokeWidth="0.5"/>
        <path d="M14 36 L25 6 L36 36" fill="none" stroke="#d4941a" strokeWidth="1"/>
        {[18,23,27,31,34].map(y=>(
          <line key={y} x1={12+(y-18)*0.4} y1={y} x2={38-(y-18)*0.4} y2={y}
            stroke="#d4941a" strokeWidth="0.6" opacity="0.5"/>
        ))}
        <circle cx="25" cy="4" r="2.5" fill="#f5c518"/>
        <circle cx="25" cy="4" r="1"   fill="white" opacity="0.8"/>
        {/* Face details */}
        {/* Eyebrows */}
        <path d="M18 40 Q21 38 24 40" stroke="#120800" strokeWidth="1.5" fill="none"/>
        <path d="M26 40 Q29 38 32 40" stroke="#120800" strokeWidth="1.5" fill="none"/>
        {/* Eyes */}
        <ellipse cx="21" cy="44" rx="3.5" ry="2.5" fill="white" stroke="#120800" strokeWidth="0.8"/>
        <circle  cx="21" cy="44" r="1.5" fill="#2a0a00"/>
        <circle  cx="21.5" cy="43.2" r="0.6" fill="white" opacity="0.8"/>
        <ellipse cx="29" cy="44" rx="3.5" ry="2.5" fill="white" stroke="#120800" strokeWidth="0.8"/>
        <circle  cx="29" cy="44" r="1.5" fill="#2a0a00"/>
        <circle  cx="29.5" cy="43.2" r="0.6" fill="white" opacity="0.8"/>
        {/* Nose */}
        <path d="M23 49 Q25 53 27 49" stroke="#c08060" strokeWidth="1" fill="none"/>
        {/* Lips */}
        <path d="M20 54 Q25 58 30 54" stroke="#b07058" strokeWidth="1.5" fill="none"/>
        <path d="M20 54 Q25 56 30 54" fill="#c08870" opacity="0.5"/>
        {/* Tilak */}
        <line x1="25" y1="36" x2="25" y2="40" stroke="#c0001a" strokeWidth="2" opacity="0.8"/>
        <ellipse cx="25" cy="36" rx="2.5" ry="1.5" fill="#c0001a"/>
        {/* Marigold garland */}
        <path d="M9 76 Q25 86 41 76" stroke="#f5820a" strokeWidth="3.5" fill="none" opacity="0.9"/>
        {[9,12,15,18,21,24,27,30,33,36,39].map(x=>(
          <circle key={x} cx={x} cy={76+Math.sin((x-9)/30*Math.PI)*10}
            r={2.5} fill={x%4<2?'#f5820a':'#f5c518'} opacity="0.95"/>
        ))}
      </g>

      {/* BRIDE — red Banarasi saree */}
      <g filter="url(#fg-shadow)" transform="translate(292,150)">
        {/* Skirt / saree pleats */}
        <path d="M12 102 Q6 125 8 165 L16 165 L18 130 L22 165 L30 165 L34 130 L36 165 L44 165 Q46 125 40 102Z"
          fill="url(#sc-saree)"/>
        {/* Saree pleat lines */}
        {[12,16,20,24,28,32,36,40].map(x=>(
          <line key={x} x1={x} y1="102" x2={x} y2="162" stroke="#800010" strokeWidth="0.7" opacity="0.4"/>
        ))}
        {/* Gold border bottom */}
        <path d="M8 162 L44 162" stroke="#d4941a" strokeWidth="3"/>
        <path d="M8 155 Q26 150 44 155" stroke="#d4941a" strokeWidth="1.5" fill="none" opacity="0.7"/>
        {/* Gold hem embroidery dots */}
        {[10,15,20,25,30,35,40].map(x=>(
          <circle key={x} cx={x} cy="162" r="1.5" fill="#f5c518" opacity="0.9"/>
        ))}
        {/* Ankle sandals */}
        <path d="M10 165 L4 170 L20 170 L16 165Z" fill="#8b2010" stroke="#d4941a" strokeWidth="0.6"/>
        <path d="M28 165 L24 170 L42 170 L38 165Z" fill="#8b2010" stroke="#d4941a" strokeWidth="0.6"/>
        {/* Payal dots */}
        {[6,10,14,18,26,30,34,38].map(x=>(
          <circle key={x} cx={x} cy="166" r="1" fill="#d4941a" opacity="0.9"/>
        ))}
        {/* Blouse torso */}
        <path d="M14 65 Q11 83 12 102 L40 102 Q42 83 38 65Z" fill="url(#sc-blouse)"
          stroke="#d4941a" strokeWidth="0.8"/>
        {/* Blouse gold border top */}
        <path d="M14 65 L38 65" stroke="#d4941a" strokeWidth="1.5"/>
        <path d="M12 102 L40 102" stroke="#d4941a" strokeWidth="1.5"/>
        {/* Pallu / dupatta drape */}
        <path d="M14 72 Q2 80 0 100 Q4 108 10 104 Q14 90 18 78Z"
          fill="#c0001a" stroke="#d4941a" strokeWidth="0.8" opacity="0.95"/>
        {/* Pallu gold border */}
        <path d="M0 100 Q4 108 10 104" stroke="#d4941a" strokeWidth="1.5" fill="none"/>
        {/* Arms */}
        <path d="M38 72 Q50 80 50 95 L44 93 Q44 82 32 76Z" fill="url(#sc-skin)"/>
        <path d="M14 72 Q6 80 8 92 L14 90 Q14 80 20 76Z" fill="url(#sc-skin)"/>
        {/* Gold bangles left arm */}
        {[90,94,98].map(y=>(
          <ellipse key={y} cx="9" cy={y} rx="4.5" ry="2.5" fill="none" stroke="#d4941a" strokeWidth="2"/>
        ))}
        {/* Hands */}
        <ellipse cx="52" cy="95" rx="5.5" ry="4" fill="url(#sc-skin)"/>
        <ellipse cx="7"  cy="92" rx="5.5" ry="4" fill="url(#sc-skin)"/>
        {/* Mehndi hint on hand */}
        <path d="M4 90 Q7 88 10 90 Q7 93 4 90Z" fill="#8b4000" opacity="0.3"/>
        {/* Neck */}
        <path d="M22 56 Q27 51 32 56 L32 67 L22 67Z" fill="url(#sc-skin)"/>
        {/* Necklace */}
        <path d="M20 68 Q27 78 34 68" stroke="#d4941a" strokeWidth="2" fill="none"/>
        {[20,23,27,30,34].map(x=>(
          <circle key={x} cx={x} cy={68+Math.sin((x-20)/14*Math.PI)*10} r={2.2} fill="#f5c518" stroke="#d4941a" strokeWidth="0.5"/>
        ))}
        {/* Mangalsutra hint */}
        <path d="M27 68 L27 82" stroke="#111" strokeWidth="1" opacity="0.6"/>
        <circle cx="27" cy="82" r="2.2" fill="#111"/>
        {/* Head */}
        <ellipse cx="27" cy="40" rx="13" ry="15" fill="url(#sc-skin)"/>
        {/* Hair — dark, parted */}
        <path d="M14 36 Q14 22 27 18 Q40 22 40 36 L37 31 Q27 25 17 31Z" fill="#080408"/>
        {/* Hair bun */}
        <ellipse cx="27" cy="20" rx="10" ry="7" fill="#080408"/>
        {/* Gajra — white flowers in bun */}
        {[-7,-4,-1,2,5,8].map(dx=>(
          <circle key={dx} cx={27+dx} cy="15" r="3" fill="white" opacity="0.92"/>
        ))}
        {[-6,-3,0,3,6].map(dx=>(
          <circle key={dx} cx={27+dx} cy="15" r="1.4" fill="#f5c518"/>
        ))}
        {/* Sindoor in hair parting */}
        <line x1="27" y1="20" x2="27" y2="30" stroke="#c0001a" strokeWidth="2.5" opacity="0.9"/>
        {/* Face */}
        {/* Eyebrows — defined */}
        <path d="M19 38 Q22 35.5 25 37" stroke="#080408" strokeWidth="1.8" fill="none"/>
        <path d="M29 37 Q32 35.5 35 38" stroke="#080408" strokeWidth="1.8" fill="none"/>
        {/* Eyes with kajal */}
        <ellipse cx="22" cy="42" rx="4" ry="2.8" fill="white" stroke="#080408" strokeWidth="0.8"/>
        <circle  cx="22" cy="42" r="1.8" fill="#100408"/>
        <circle  cx="22.6" cy="41.2" r="0.7" fill="white" opacity="0.9"/>
        <path d="M18 42 L16 40" stroke="#080408" strokeWidth="0.8"/>
        <ellipse cx="32" cy="42" rx="4" ry="2.8" fill="white" stroke="#080408" strokeWidth="0.8"/>
        <circle  cx="32" cy="42" r="1.8" fill="#100408"/>
        <circle  cx="32.6" cy="41.2" r="0.7" fill="white" opacity="0.9"/>
        <path d="M36 42 L38 40" stroke="#080408" strokeWidth="0.8"/>
        {/* Nose ring */}
        <circle cx="22" cy="49" r="1.8" fill="none" stroke="#d4941a" strokeWidth="1.2"/>
        <circle cx="22" cy="49" r="0.6" fill="#f5c518" opacity="0.6"/>
        {/* Lips */}
        <path d="M20 54 Q27 58.5 34 54" stroke="#b03040" strokeWidth="1.5" fill="none"/>
        <path d="M20 54 Q27 56.5 34 54" fill="#c04050" opacity="0.5"/>
        <path d="M22 54 Q27 54.5 32 54" stroke="#801828" strokeWidth="0.8" fill="none"/>
        {/* Bindi — prominent */}
        <circle cx="27" cy="33" r="3.5" fill="#c0001a"/>
        <circle cx="27" cy="33" r="1.5" fill="#ff4040"/>
        <circle cx="27" cy="33" r="0.5" fill="white" opacity="0.7"/>
        {/* Earrings — jhumka style */}
        <ellipse cx="14" cy="43" rx="2.5" ry="4.5" fill="#f5c518" stroke="#d4941a" strokeWidth="0.8"/>
        <ellipse cx="14" cy="47" rx="3.5" ry="2.5" fill="#f5c518" stroke="#d4941a" strokeWidth="0.6"/>
        <ellipse cx="40" cy="43" rx="2.5" ry="4.5" fill="#f5c518" stroke="#d4941a" strokeWidth="0.8"/>
        <ellipse cx="40" cy="47" rx="3.5" ry="2.5" fill="#f5c518" stroke="#d4941a" strokeWidth="0.6"/>
        {/* Marigold garland */}
        <path d="M12 76 Q27 88 42 76" stroke="#f5820a" strokeWidth="3.5" fill="none" opacity="0.9"/>
        {[12,15,18,21,24,27,30,33,36,39,42].map(x=>(
          <circle key={x} cx={x} cy={76+Math.sin((x-12)/30*Math.PI)*12}
            r={2.5} fill={x%4<2?'#f5820a':'#f5c518'} opacity="0.95"/>
        ))}
      </g>

      {/* DIYAS — both sides */}
      {[
        [150,272,0],[165,268,0.3],[157,278,0.6],
        [510,272,0.15],[525,268,0.45],[517,278,0.75],
      ].map(([x,y,delay],i)=>(
        <g key={`diya${i}`}>
          <circle cx={x} cy={y-10} r={14} fill="url(#sc-flame)" opacity="0.8"/>
          <ellipse cx={x} cy={y+6}  rx="12" ry="5" fill="#b05810" opacity="0.6"/>
          <ellipse cx={x} cy={y}    rx="10" ry="4" fill="#c87828"/>
          <ellipse cx={x} cy={y-2}  rx="8"  ry="3" fill="#d4941a"/>
          {/* Wick base */}
          <ellipse cx={x} cy={y-4}  rx="4"  ry="1.5" fill="#8b4010" opacity="0.6"/>
          {/* Flame */}
          <path d={`M${x} ${y-4} Q${x-3} ${y-16} ${x} ${y-20} Q${x+3} ${y-16} ${x} ${y-4}`}
            fill="#f5820a" style={{animation:'divaFlicker 0.9s ease-in-out infinite alternate', animationDelay:`${delay}s`}}/>
          <path d={`M${x} ${y-18} Q${x+1} ${y-24} ${x} ${y-26}`}
            fill="#fff8b0" style={{animation:'divaFlicker 0.7s ease-in-out infinite alternate', animationDelay:`${delay+0.1}s`}}/>
        </g>
      ))}

      {/* KALASH — left foreground */}
      <g filter="url(#fg-shadow)" transform="translate(176,252)">
        <ellipse cx="22" cy="44" rx="22" ry="6" fill="rgba(80,40,0,0.2)"/>
        {/* Pot */}
        <path d="M4 42 Q2 22 10 10 Q22 2 34 10 Q42 22 40 42Z" fill="#d4941a"/>
        <path d="M4 42 Q22 36 40 42" stroke="#f5c518" strokeWidth="2"/>
        <path d="M6 25 Q22 20 38 25" stroke="#f5c518" strokeWidth="1" fill="none" opacity="0.5"/>
        <path d="M5 34 Q22 29 39 34" stroke="#f5c518" strokeWidth="1" fill="none" opacity="0.5"/>
        {/* Red stripe on pot */}
        <path d="M6 38 Q22 33 38 38" stroke="#c0001a" strokeWidth="2.5"/>
        {/* Neck */}
        <rect x="17" y="0" width="10" height="8" fill="#b87020" rx="2"/>
        <ellipse cx="22" cy="0" rx="8" ry="3" fill="#c88030"/>
        {/* Mango leaves */}
        {[-35,-18,0,18,35].map((rot,i)=>(
          <ellipse key={i} cx="22" cy="-5" rx="5.5" ry="12" fill="#2d6a2d" opacity="0.85"
            transform={`rotate(${rot},22,0)`}/>
        ))}
        {/* Coconut */}
        <circle cx="22" cy="-14" r="9"  fill="#6b3a1e"/>
        <circle cx="22" cy="-14" r="5"  fill="#4a2810"/>
        <circle cx="22" cy="-14" r="2"  fill="#2a1808" opacity="0.8"/>
      </g>

      {/* ROSOGOLLA BOWL — right foreground */}
      <g filter="url(#fg-shadow)" transform="translate(482,255)">
        <ellipse cx="26" cy="38" rx="26" ry="7" fill="rgba(80,40,0,0.15)"/>
        {/* Bowl */}
        <path d="M0 32 Q0 10 26 10 Q52 10 52 32 Q52 42 26 42 Q0 42 0 32Z"
          fill="#f5ece0" stroke="#d4941a" strokeWidth="1.5"/>
        {/* Rim decoration */}
        <path d="M2 32 Q26 36 50 32" stroke="#d4941a" strokeWidth="1" fill="none" opacity="0.5"/>
        {/* Rosogollas */}
        {[[13,22],[26,16],[39,22],[8,30],[26,28],[44,30],[16,34],[36,34]].map(([x,y],i)=>(
          <g key={i}>
            <circle cx={x} cy={y} r="7"  fill="white" stroke="#e0d8c8" strokeWidth="0.8"/>
            <ellipse cx={x} cy={y-1} rx="5" ry="3.5" fill="white" opacity="0.5"/>
            <ellipse cx={x+1} cy={y-2} rx="2" ry="1.5" fill="white" opacity="0.4"/>
          </g>
        ))}
        {/* Syrup glaze */}
        <ellipse cx="26" cy="37" rx="22" ry="4" fill="#f5d87a" opacity="0.3"/>
      </g>

      {/* MARIGOLD GARLAND — bottom of scene */}
      <path d="M0 342 Q170 330 340 338 Q510 346 680 334"
        stroke="#8B6914" strokeWidth="1.8" fill="none" opacity="0.7"/>
      {Array.from({length:28},(_,i)=>{
        const x = (i/27)*660+10
        const y = 338+Math.sin((i/27)*Math.PI)*9
        const r = 8+(i%3)*2.5
        return (
          <g key={i}>
            {[0,40,80,120,160,200,240,280,320].map(a=>(
              <ellipse key={a}
                cx={x+Math.cos(a*Math.PI/180)*r*0.58} cy={y+Math.sin(a*Math.PI/180)*r*0.55}
                rx={r*0.32} ry={r*0.52}
                fill={i%2===0?'#f5820a':'#d4941a'}
                transform={`rotate(${a},${x+Math.cos(a*Math.PI/180)*r*0.58},${y+Math.sin(a*Math.PI/180)*r*0.55})`}
              />
            ))}
            <circle cx={x} cy={y} r={r*0.3} fill="#f5c518" opacity="0.95"/>
          </g>
        )
      })}

      {/* Rose petals scattered */}
      {[
        [115,248,'#e8001f',15],[192,258,'#f9b8c8',55],[408,252,'#e8001f',-20],[572,258,'#f9b8c8',40],
        [295,268,'#f5c518',70],[455,264,'#f9b8c8',-35],[148,274,'#e8001f',25],[528,260,'#f5c518',-10],
        [228,255,'#ffb3ba',45],[480,252,'#d4941a',-50],
      ].map(([x,y,c,rot],i)=>(
        <path key={i}
          d={`M${x} ${y} Q${x-4} ${y-6} ${x} ${y-9} Q${x+4} ${y-6} ${x} ${y}`}
          fill={c} opacity="0.65" transform={`rotate(${rot},${x},${y})`}/>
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
