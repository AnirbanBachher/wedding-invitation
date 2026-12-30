import { wedding } from '../weddingConfig.js'

export default function Gallery() {
  const { gallery } = wedding

  return (
    <section id="gallery" className="section gallery reveal">
      <h2 className="section__title">Our Moments</h2>
      <p className="section__sub">A glimpse of our journey together</p>
      <div className="gallery__grid">
        {gallery.map((src, i) => (
          <figure className="gallery__item" key={i}>
            <img src={src} alt={`Moment ${i + 1}`} loading="lazy" />
          </figure>
        ))}
      </div>
    </section>
  )
}
