import { useEffect, useRef } from 'react'

/* Premium sparkle renderer
   - Multi-point stars with glow halo
   - Slow gentle drift
   - Random birth/death cycle (not all same phase)
   - Mix of gold stars and white diamond glints
*/
export default function SparkleCanvas() {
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

    function makeSpark() {
      const isGold = Math.random() > 0.4
      return {
        x:      Math.random() * (w || 1280),
        y:      Math.random() * (h || 900),
        r:      0.8 + Math.random() * 2.8,
        phase:  Math.random() * Math.PI * 2,
        speed:  0.012 + Math.random() * 0.025,
        // slow drift
        vx:     (Math.random() - 0.5) * 0.15,
        vy:     (Math.random() - 0.5) * 0.08,
        points: Math.random() > 0.5 ? 4 : 6,
        color:  isGold ? '#f5d060' : '#ffffff',
        glow:   isGold ? 'rgba(245,200,80,0.35)' : 'rgba(255,255,255,0.3)',
      }
    }

    const sparks = Array.from({ length: 55 }, makeSpark)

    function drawStar(x, y, r, alpha, points, color, glowColor) {
      if (alpha < 0.01) return
      ctx.save()
      ctx.translate(x, y)

      // Outer glow
      ctx.globalAlpha = alpha * 0.5
      const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 3.5)
      grd.addColorStop(0,   glowColor)
      grd.addColorStop(1,   'rgba(0,0,0,0)')
      ctx.fillStyle = grd
      ctx.beginPath()
      ctx.arc(0, 0, r * 3.5, 0, Math.PI * 2)
      ctx.fill()

      // Star shape
      ctx.globalAlpha = alpha
      ctx.fillStyle = color
      ctx.beginPath()
      for (let i = 0; i < points * 2; i++) {
        const angle = (i * Math.PI) / points - Math.PI / 2
        const radius = i % 2 === 0 ? r : r * 0.3
        if (i === 0) ctx.moveTo(Math.cos(angle) * radius, Math.sin(angle) * radius)
        else         ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius)
      }
      ctx.closePath()
      ctx.fill()

      // Cross-flare on larger ones
      if (r > 1.8) {
        ctx.globalAlpha = alpha * 0.6
        ctx.strokeStyle = color
        ctx.lineWidth = 0.5
        ctx.beginPath()
        ctx.moveTo(-r * 2.5, 0); ctx.lineTo(r * 2.5, 0)
        ctx.moveTo(0, -r * 2.5); ctx.lineTo(0, r * 2.5)
        ctx.stroke()
      }

      ctx.restore()
    }

    function tick() {
      ctx.clearRect(0, 0, w, h)
      for (const s of sparks) {
        s.phase += s.speed
        s.x += s.vx
        s.y += s.vy
        // Wrap
        if (s.x < -10) s.x = w + 10
        if (s.x > w + 10) s.x = -10
        if (s.y < -10) s.y = h + 10
        if (s.y > h + 10) s.y = -10

        const alpha = Math.pow((Math.sin(s.phase) + 1) / 2, 1.5) * 0.9
        drawStar(s.x, s.y, s.r, alpha, s.points, s.color, s.glow)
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
      style={{ position:'fixed', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:4 }}
      aria-hidden="true"
    />
  )
}
