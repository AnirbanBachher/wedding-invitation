import { wedding } from '../weddingConfig.js'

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

export default function Footer() {
  return (
    <footer className="footer">
      <LotusOrnament />
      <span className="footer__ashirbaad">আশীর্বাদ করুন — Bless the couple</span>
      <p className="footer__closing">{wedding.closing}</p>
      <p className="footer__names">
        {wedding.bride.name} &amp; {wedding.groom.name}
        <span className="footer__names-bn">মানিশা ও অনির্বাণ</span>
      </p>
      <p className="footer__date">{wedding.dateLabel}</p>
    </footer>
  )
}
