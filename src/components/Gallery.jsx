import { wedding } from '../weddingConfig.js'

// If you don't have photos yet, we show tasteful placeholder tiles.
const placeholders = Array.from({ length: 6 }, (_, i) => i)

export default function Gallery() {
  const { gallery } = wedding
  const hasPhotos = gallery && gallery.length > 0

  return (
    <section id="gallery" className="section gallery reveal">
      <h2 className="section__title">Moments</h2>
      <div className="gallery__grid">
        {hasPhotos
          ? gallery.map((src, i) => (
              <figure className="gallery__item" key={i}>
                <img src={src} alt={`Moment ${i + 1}`} loading="lazy" />
              </figure>
            ))
          : placeholders.map((i) => (
              <figure className="gallery__item gallery__item--empty" key={i}>
                <span>❧</span>
              </figure>
            ))}
      </div>
      {!hasPhotos && (
        <p className="gallery__hint">
          Add your photos in <code>src/weddingConfig.js</code>.
        </p>
      )}
    </section>
  )
}
