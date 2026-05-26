import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

export default function RouteLoader() {
  const location              = useLocation()
  const [visible, setVisible] = useState(false)
  const [fading,  setFading]  = useState(false)
  const videoRef              = useRef(null)
  const prevPath              = useRef(location.pathname)
  const timerRef              = useRef(null)

  useEffect(() => {
    // İlk render'da tetiklenmesin
    if (location.pathname === prevPath.current) return
    prevPath.current = location.pathname

    // Kısa loader göster
    setFading(false)
    setVisible(true)

    const v = videoRef.current
    if (v) { v.currentTime = 0; v.play().catch(() => {}) }

    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setFading(true)
      setTimeout(() => setVisible(false), 500)
    }, 800)
  }, [location.pathname])

  useEffect(() => () => clearTimeout(timerRef.current), [])

  if (!visible) return null

  return (
    <div
      style={{
        position:  'fixed',
        inset:      0,
        zIndex:     99998,
        background: '#8B1A1A',
        opacity:    fading ? 0 : 1,
        transition: 'opacity 0.5s ease',
        pointerEvents: fading ? 'none' : 'all',
      }}
    >
      <video
        ref={videoRef}
        src="/loader.mp4"
        muted
        playsInline
        loop
        style={{ width: 'min(420px, 80vw)', height: 'auto', borderRadius: '16px' }}
      />
    </div>
  )
}
