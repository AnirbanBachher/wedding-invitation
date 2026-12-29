import { wedding } from '../weddingConfig.js'

export default function Invitation() {
  return (
    <section className="section invitation reveal">
      <div className="ornament">❦</div>
      <h2 className="section__title">You are invited</h2>
      <p className="invitation__text">{wedding.invitation}</p>
    </section>
  )
}
