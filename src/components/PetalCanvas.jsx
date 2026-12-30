import { useEffect, useRef } from 'react'

/* High-quality physics petal renderer
   - Bezier-curve petal shapes (not plain ellipses)
   - Radial gradient fill for depth
   - Perspective: smaller near top, larger near bottom
   - Fade in at top, fade out at bottom
   - Gentle air-current drift, realistic rotation tumble
*/
export default function PetalCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf, w, h

    function resize() {
      w = canvas.width  = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const PALETTES = [
      { base: '#e8001f', mid: '#ff6080', tip: '#ffb0b8' }, // rose red
      { base: '#c0001a', mid: '#e84060', tip: '#ffaabb' }, // deep rose
      { base: '#f5820a', mid: '#ffb04a', tip: '#ffe0a0' }, // marigold
      { base: '#d4941a', mid: '#f5c850', tip: '#fff0b0' }, // gold marigold
      { base: '#f9b8c8', mid: '#ffdce8', tip: '#ffffff' }, // cherry blossom
    ]

    function makePetal(fromTop = false) {
      const pal = PALETTES[Math.floor(Math.random() * PALETTES.length)]
      const scale = 0.5 + Math.random() * 0.9  // size variety
      return {
        x:         Math.random() * (w || 1280),
        y:         fromTop ? -(20 + Math.random() * 60) : Math.random() * (h || 900),
        vx:        (Math.random() - 0.5) * 0.8,
        vy:        0.5 + Math.random() * 1.1,
        rot:       Math.random() * Math.PI * 2,
        vrot:      (Math.random() - 0.5) * 0.045,
        tilt:      Math.random() * Math.PI,  // 3-D tilt compressed y-axis
        vtilt:     (Math.random() - 0.5) * 0.03,
        scale,
        wobble:    Math.random() * Math.PI * 2,
        wobbleSpd: 0.015 + Math.random() * 0.02,
        airDrift:  Math.random() * Math.PI * 2,
        airSpd:    0.008 + Math.random() * 0.012,
        pal,
      }
    }

    const petals = Array.from({ length: 38 }, () => makePetal())

    // Draw a realistic 5-petal flower petal shape using bezier curves
    function drawPetalShape(ctx, sw, sh) {
      ctx.beginPath()
      // A teardrop petal: wide at base, pointed at tip
      ctx.moveTo(0, sh)           // tip
      ctx.bezierCurveTo(
        -sw * 0.55,  sh * 0.5,
        -sw * 0.7,  -sh * 0.1,
         0,         -sh * 0.05
      )
      ctx.bezierCurveTo(
         sw * 0.7,  -sh * 0.1,
         sw * 0.55,  sh * 0.5,
         0,          sh
      )
      ctx.closePath()
    }

    function drawPetal(p) {
      const sw = 9 * p.scale
      const sh = 15 * p.scale
      // Perspective compression via tilt
      const yScale = Math.abs(Math.cos(p.tilt)) * 0.4 + 0.3

      // Edge fade
      const edgeFadeTop = Math.min(1, p.y / 80)
      const edgeFadeBot = Math.min(1, (h - p.y) / 100)
      const alpha = Math.min(edgeFadeTop, edgeFadeBot) * 0.82

      if (alpha < 0.01) return

      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.scale(1, yScale)
      ctx.globalAlpha = alpha

      // Radial gradient for petal depth
      const grad = ctx.createRadialGradient(0, sh * 0.3, 0, 0, sh * 0.1, sw * 1.1)
      grad.addColorStop(0,   p.pal.tip)
      grad.addColorStop(0.4, p.pal.mid)
      grad.addColorStop(1,   p.pal.base)

      ctx.fillStyle = grad
      drawPetalShape(ctx, sw, sh)
      ctx.fill()

      // Subtle vein line
      ctx.strokeStyle = p.pal.base
      ctx.lineWidth = 0.5
      ctx.globalAlpha = alpha * 0.35
      ctx.beginPath()
      ctx.moveTo(0, sh)
      ctx.quadraticCurveTo(0, 0, 0, -sh * 0.05)
      ctx.stroke()

      ctx.restore()
    }

    function tick() {
      ctx.clearRect(0, 0, w, h)
      for (const p of petals) {
        // Air current
        p.airDrift += p.airSpd
        p.wobble   += p.wobbleSpd
        p.x  += p.vx + Math.sin(p.airDrift) * 0.9 + Math.sin(p.wobble * 0.7) * 0.4
        p.y  += p.vy + Math.cos(p.wobble * 0.5) * 0.15
        p.rot   += p.vrot
        p.tilt  += p.vtilt

        if (p.y > h + 30) Object.assign(p, makePetal(true))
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
      style={{ position:'fixed', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:5 }}
      aria-hidden="true"
    />
  )
}
