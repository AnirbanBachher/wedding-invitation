import { wedding } from '../weddingConfig.js'

function LotusOrnament() {
  return (
    <svg className="ornament" viewBox="0 0 80 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M40 44 C40 44 20 32 20 20 C20 12 28 8 34 12 C36 13 38 15 40 18 C42 15 44 13 46 12 C52 8 60 12 60 20 C60 32 40 44 40 44Z" fill="currentColor" opacity="0.85"/>
      <path d="M40 38 C40 38 26 28 26 18 C26 13 31 10 36 13 C37.5 14 39 16 40 18 C41 16 42.5 14 44 13 C49 10 54 13 54 18 C54 28 40 38 40 38Z" fill="currentColor" opacity="0.5"/>
      <path d="M40 32 C40 32 32 24 32 17 C32 13.5 35.5 11.5 38 13.5 C39 14.5 39.5 16 40 18 C40.5 16 41 14.5 42 13.5 C44.5 11.5 48 13.5 48 17 C48 24 40 32 40 32Z" fill="currentColor" opacity="0.3"/>
      <line x1="8" y1="40" x2="34" y2="40" stroke="currentColor" strokeWidth="1" opacity="0.5"/>
      <line x1="46" y1="40" x2="72" y2="40" stroke="currentColor" strokeWidth="1" opacity="0.5"/>
      <circle cx="8" cy="40" r="2" fill="currentColor" opacity="0.5"/>
      <circle cx="72" cy="40" r="2" fill="currentColor" opacity="0.5"/>
    </svg>
  )
}

export default function Invitation() {
  return (
    <section className="section invitation reveal">
      <LotusOrnament />
      <h2 className="section__title">You are invited</h2>
      <p className="invitation__bengali">আপনাকে সাদরে আমন্ত্রণ জানাই</p>
      <p className="invitation__text">{wedding.invitation}</p>
    </section>
  )
}
