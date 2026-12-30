import { useRef, useEffect, useState } from 'react'

export default function VideoSection() {
  const videoRef = useRef(null)
  const sectionRef = useRef(null)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const hideTimer = useRef(null)

  // Auto-play when scrolled into view, pause when out
  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().then(() => setPlaying(true)).catch(() => {})
        } else {
          video.pause()
          setPlaying(false)
        }
      },
      { threshold: 0.3 }
    )
    io.observe(section)
    return () => io.disconnect()
  }, [])

  function togglePlay() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => {})
    } else {
      video.pause()
      setPlaying(false)
    }
  }

  function toggleMute() {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
  }

  // Show controls on tap/hover, auto-hide after 3s
  function handleInteraction() {
    setShowControls(true)
    clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setShowControls(false), 3000)
  }

  useEffect(() => () => clearTimeout(hideTimer.current), [])

  return (
    <section id="video" className="video-section reveal" ref={sectionRef}>
      <div className="video-section__inner">
        <h2 className="section__title">Our Story</h2>
        <p className="video-section__sub">A little moment we want to share with you</p>

        <div
          className="video-section__frame"
          onClick={handleInteraction}
          onMouseMove={handleInteraction}
          onTouchStart={handleInteraction}
        >
          <video
            ref={videoRef}
            src="/wedding-video.mp4"
            loop
            muted
            playsInline
            preload="metadata"
            className="video-section__video"
          />

          {/* Overlay controls — fade out when idle */}
          <div className={`video-section__controls${showControls ? ' video-section__controls--visible' : ''}`}>

            {/* Centre play/pause */}
            <button
              className="video-section__play"
              onClick={(e) => { e.stopPropagation(); togglePlay() }}
              aria-label={playing ? 'Pause' : 'Play'}
            >
              {playing ? (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" rx="1"/>
                  <rect x="14" y="4" width="4" height="16" rx="1"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5,3 19,12 5,21"/>
                </svg>
              )}
            </button>

            {/* Bottom-right sound toggle */}
            <button
              className={`video-section__sound${muted ? '' : ' video-section__sound--on'}`}
              onClick={(e) => { e.stopPropagation(); toggleMute() }}
              aria-label={muted ? 'Unmute' : 'Mute'}
            >
              {muted ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                  <line x1="23" y1="9" x2="17" y2="15"/>
                  <line x1="17" y1="9" x2="23" y2="15"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
                </svg>
              )}
              <span>{muted ? 'Tap for sound' : 'Sound on'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
