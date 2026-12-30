import { useEffect, useRef } from 'react'

/* Canvas-based particles: falling rose petals + marigold petals */
export default function PetalCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf
    let w, h

    function resize() {
      w = canvas.width  = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Petal types
    const TYPES = [
      { color: '#e8001f', w: 10, h: 7 },   // rose red
      { color: '#f5820a', w: 9,  h: 6 },   // marigold orange
      { color: '#f5c518', w: 8,  h: 5 },   // marigold yellow
      { color: '#ffb3ba', w: 11, h: 7 },   // soft pink
      { color: '#fff0a0', w: 7,  h: 5 },   // pale yellow
    ]

    // Create petals
    const petals = Array.from({ length: 55 }, () => makePetal())

    function makePetal(fromTop = false) {
      const type = TYPES[Math.floor(Math.random() * TYPES.length)]
      return {
        x:    Math.random() * (w || 1280),
        y:    fromTop ? -20 : Math.random() * (h || 900),
        vx:   (Math.random() - 0.5) * 1.2,
        vy:   0.6 + Math.random() * 1.4,
        rot:  Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.06,
        sw:   type.w * (0.7 + Math.random() * 0.6),
        sh:   type.h * (0.7 + Math.random() * 0.6),
        color: type.color,
        alpha: 0.5 + Math.random() * 0.5,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.02 + Math.random() * 0.02,
      }
    }

    function drawPetal(p) {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.globalAlpha = p.alpha
      ctx.fillStyle = p.color
      ctx.beginPath()
      // Elliptical petal
      ctx.ellipse(0, 0, p.sw / 2, p.sh / 2, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    function tick() {
      ctx.clearRect(0, 0, w, h)
      for (const p of petals) {
        p.wobble += p.wobbleSpeed
        p.x  += p.vx + Math.sin(p.wobble) * 0.6
        p.y  += p.vy
        p.rot += p.vrot
        if (p.y > h + 20) {
          Object.assign(p, makePetal(true))
        }
        drawPetal(p)
      }
      raf = requestAnimationFrame(tick)
    }

    tick()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 5,
      }}
      aria-hidden="true"
    />
  )
}
