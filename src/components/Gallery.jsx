import { wedding } from '../weddingConfig.js'

// Per-photo metadata: aspect ratio class and face focal point
// orientation: 'portrait' (tall) | 'landscape' (wide) | 'square'
// pos: CSS object-position to keep faces in frame
const photoMeta = {
  '/moment-1.jpg':  { orientation: 'portrait',   pos: 'center 55%' },  // couple at sunset, faces lower
  '/moment-2.jpg':  { orientation: 'portrait',   pos: 'center top'  },  // couple standing, faces upper
  '/moment-3.jpg':  { orientation: 'landscape',  pos: 'center'      },  // ghat sitting
  '/moment-4.jpg':  { orientation: 'landscape',  pos: 'center'      },  // steps sitting
  '/moment-5.jpg':  { orientation: 'portrait',   pos: 'center'      },  // mural
  '/moment-6.jpg':  { orientation: 'portrait',   pos: 'center top'  },  // engagement ring ceremony, faces top
  '/moment-7.jpg':  { orientation: 'portrait',   pos: 'center top'  },  // couple face-to-face, faces top
  '/moment-8.jpg':  { orientation: 'landscape',  pos: 'center'      },  // ring in palm close-up
  '/moment-9.jpg':  { orientation: 'portrait',   pos: 'center 60%'  },  // Varanasi night ghat, faces mid-lower
  '/moment-10.jpg': { orientation: 'portrait',   pos: 'center'      },  // blue wall steps
  '/moment-11.jpg': { orientation: 'portrait',   pos: 'center 65%'  },  // river ghat, couple backs
}

export default function Gallery() {
  const { gallery } = wedding
  return (
    <section id="gallery" className="section gallery reveal">
      <h2 className="section__title">Our Moments</h2>
      <p className="section__sub">A glimpse of our journey together</p>
      <div className="gallery__grid">
        {gallery.map((src, i) => {
          const meta = photoMeta[src] || { orientation: 'portrait', pos: 'center' }
          return (
            <figure
              className={`gallery__item gallery__item--${meta.orientation}`}
              key={i}
            >
              <img
                src={src}
                alt={`Moment ${i + 1}`}
                loading="lazy"
                style={{ objectPosition: meta.pos }}
              />
            </figure>
          )
        })}
      </div>
    </section>
  )
}
