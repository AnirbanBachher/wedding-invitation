import { useState, useEffect } from 'react'
import { wedding } from '../weddingConfig.js'

export default function Gate() {
  const [state, setState] = useState('closed') // closed → opening → gone

  // Respect reduced-motion
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function open() {
    if (state !== 'closed') return
    setState('opening')
    setTimeout(() => setState('gone'), reduce ? 0 : 2200)
  }

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open() }
    }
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
      {/* Left door */}
      <div className="gate__door gate__door--l" />

      {/* Centre seal */}
      <div className="gate__seal">
        <span className="gate__seal-monogram">
          {wedding.bride.name[0]}&amp;{wedding.groom.name[0]}
        </span>
        <span className="gate__seal-date">
          {wedding.dateLabel.split(',')[1]?.trim() ?? wedding.dateLabel}
        </span>
      </div>

      {/* Right door */}
      <div className="gate__door gate__door--r" />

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
