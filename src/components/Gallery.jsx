import { wedding } from '../weddingConfig.js'

// Per-image focus overrides — moment-7 faces are in upper 35%
const focusMap = {
  '/moment-7.jpg': 'top',
  '/moment-9.jpg': '30% center',
  '/moment-11.jpg': '50% 30%',
}

export default function Gallery() {
  const { gallery } = wedding
  return (
    <section id="gallery" className="section gallery reveal">
      <h2 className="section__title">Our Moments</h2>
      <p className="section__sub">A glimpse of our journey together</p>
      <div className="gallery__grid">
        {gallery.map((src, i) => (
          <figure className="gallery__item" key={i}>
            <img
              src={src}
              alt={`Moment ${i + 1}`}
              loading="lazy"
              style={focusMap[src] ? { objectPosition: focusMap[src] } : undefined}
            />
          </figure>
        ))}
      </div>
    </section>
  )
}
