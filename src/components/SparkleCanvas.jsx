import { useEffect, useRef } from 'react'

/* Twinkling gold sparkles on the background */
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

    const sparkles = Array.from({ length: 40 }, () => makeSpark())

    function makeSpark() {
      return {
        x:     Math.random() * (w || 1280),
        y:     Math.random() * (h || 900),
        r:     1 + Math.random() * 2.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.02 + Math.random() * 0.04,
        color: Math.random() > 0.5 ? '#f5d87a' : '#ffffff',
      }
    }

    function drawStar(x, y, r, alpha) {
      ctx.save()
      ctx.translate(x, y)
      ctx.globalAlpha = alpha
      ctx.fillStyle = '#f5d87a'
      // 4-point star
      ctx.beginPath()
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4
        const radius = i % 2 === 0 ? r : r * 0.35
        ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius)
      }
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }

    function tick() {
      ctx.clearRect(0, 0, w, h)
      for (const s of sparkles) {
        s.phase += s.speed
        const alpha = (Math.sin(s.phase) + 1) / 2 * 0.8
        drawStar(s.x, s.y, s.r, alpha)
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
        zIndex: 4,
      }}
      aria-hidden="true"
    />
  )
}
