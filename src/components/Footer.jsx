import { wedding } from '../weddingConfig.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="ornament">❦</div>
      <p className="footer__closing">{wedding.closing}</p>
      <p className="footer__names">
        {wedding.bride.name} &amp; {wedding.groom.name}
      </p>
      <p className="footer__date">{wedding.dateLabel}</p>
    </footer>
  )
}
