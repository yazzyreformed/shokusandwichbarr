import { useEffect, useRef, useState } from 'react'

const STAGE_IMAGES = Array.from({ length: 8 }, (_, i) => `/thestage/${i + 1}.jpg`)
const SLIDE_INTERVAL = 1250

function ImageCarousel() {
  const [current, setCurrent] = useState(0)
  const [prev, setPrev]       = useState(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => {
        setPrev(c)
        return (c + 1) % STAGE_IMAGES.length
      })
    }, SLIDE_INTERVAL)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (prev === null) return
    const t = setTimeout(() => setPrev(null), 700)
    return () => clearTimeout(t)
  }, [prev])

  return (
    <div className="relative w-full h-full overflow-hidden">
      {STAGE_IMAGES.map((src, i) => {
        const isActive = i === current
        const isPrev   = i === prev
        return (
          <img
            key={src}
            src={src}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              opacity:    isActive ? 1 : 0,
              zIndex:     isActive ? 1 : isPrev ? 0 : -1,
              transition: isActive ? 'opacity 0.7s ease' : 'none',
            }}
          />
        )
      })}
    </div>
  )
}

export default function VideoSection() {
  const videoRef = useRef(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }, [])

  return (
    <section style={{ background: 'var(--color-primary)', width: '100%' }}>

      {/* ── ROW 1: Metin SOL | Video SAĞ ─────────────────────────── */}
      <div className="flex flex-col md:flex-row" style={{ height: '60vh' }}>

        {/* Metin */}
        <div
          className="flex-1 flex flex-col justify-center px-10 sm:px-14 md:px-16 lg:px-20 py-14"
          style={{ borderRight: '1px solid rgba(245,245,245,0.08)' }}
        >
          <span
            className="font-manrope text-xs tracking-[0.4em] uppercase mb-6"
            style={{ color: 'var(--color-accent)' }}
          >
            ✦ 01
          </span>
          <h2
            className="font-bungee uppercase leading-none"
            style={{
              fontSize:      'clamp(2.2rem, 4.5vw, 5.2rem)',
              color:         'var(--color-light)',
              letterSpacing: '-0.01em',
              textShadow:    '0 2px 20px rgba(0,0,0,0.4)',
            }}
          >
            Şehirde<br />kuralları<br />yıkan<br />bir yer var.
          </h2>
        </div>

        {/* Video */}
        <div className="flex-1 overflow-hidden" style={{ height: '100%' }}>
          <video
            ref={videoRef}
            src="/video.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            style={{ display: 'block' }}
          />
        </div>
      </div>

      {/* Yatay ayırıcı */}
      <div style={{ height: '1px', background: 'rgba(245,245,245,0.08)' }} />

      {/* ── ROW 2: Carousel SOL | Metin SAĞ ─────────────────────── */}
      <div className="flex flex-col-reverse md:flex-row" style={{ height: '60vh' }}>

        {/* Carousel */}
        <div className="flex-1 overflow-hidden" style={{ height: '100%' }}>
          <ImageCarousel />
        </div>

        {/* Yatay ayırıcı (sadece mobil) */}
        <div className="block md:hidden" style={{ height: '1px', background: 'rgba(245,245,245,0.08)' }} />

        {/* Metin */}
        <div
          className="flex-1 flex flex-col justify-center px-10 sm:px-14 md:px-16 lg:px-20 py-14"
          style={{ borderLeft: '1px solid rgba(245,245,245,0.08)' }}
        >
          <span
            className="font-manrope text-xs tracking-[0.4em] uppercase mb-6"
            style={{ color: 'var(--color-accent)' }}
          >
            ✦ 02
          </span>

          <h2
            className="font-bungee uppercase leading-none mb-5"
            style={{
              fontSize:      'clamp(1.6rem, 3.2vw, 3.8rem)',
              color:         'var(--color-light)',
              letterSpacing: '-0.01em',
            }}
          >
            SHOKU SANDWICH BAR<br />× COOKTHESTAGE
          </h2>

          <p
            className="font-manrope text-lg sm:text-xl leading-relaxed"
            style={{ color: 'rgba(245,245,245,0.55)' }}
          >
            Turning nights into stages 🪩🤙🏼🔥
          </p>
        </div>

      </div>

    </section>
  )
}
