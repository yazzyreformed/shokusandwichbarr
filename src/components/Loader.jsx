import { useEffect, useRef, useState } from 'react'

export default function Loader({ onDone }) {
  const videoRef  = useRef(null)
  const [fading, setFading] = useState(false)

  const finish = () => {
    setFading(true)
    setTimeout(() => onDone?.(), 600)
  }

  useEffect(() => {
    const v = videoRef.current
    if (!v) return

    v.play().catch(() => {})

    // Video bitince kapat
    v.addEventListener('ended', finish)

    // Güvence: 6 saniye sonra her durumda kapat
    const guard = setTimeout(finish, 6000)

    return () => {
      v.removeEventListener('ended', finish)
      clearTimeout(guard)
    }
  }, [])

  return (
    <div
      style={{
        position:   'fixed',
        inset:       0,
        zIndex:      99999,
        background: '#8B1A1A',
        display:    'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity:    fading ? 0 : 1,
        transition: 'opacity 0.6s cubic-bezier(0.4,0,0.2,1)',
        pointerEvents: fading ? 'none' : 'all',
      }}
    >
      <video
        ref={videoRef}
        src="/loader.mp4"
        muted
        playsInline
        style={{
          width:     'min(420px, 80vw)',
          height:    'auto',
          borderRadius: '16px',
        }}
      />
    </div>
  )
}
