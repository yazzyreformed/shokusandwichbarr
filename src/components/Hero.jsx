import { useEffect, useRef, useState } from 'react'

const SLIDES = ['/hero.jpg', '/hero2.jpg', '/hero3.jpg']
const INTERVAL = 4000   // ms per slide
const DURATION = 1000   // crossfade duration (ms) — keep in sync with CSS transition

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [prev, setPrev]       = useState(null)
  const timerRef              = useRef(null)

  const goTo = (idx) => {
    setCurrent((c) => {
      setPrev(c)
      return idx
    })
  }

  /* Auto-advance */
  useEffect(() => {
    timerRef.current = setInterval(() => {
      goTo((current + 1) % SLIDES.length)
    }, INTERVAL)
    return () => clearInterval(timerRef.current)
  }, [current])

  /* Clear "prev" after crossfade completes */
  useEffect(() => {
    if (prev === null) return
    const t = setTimeout(() => setPrev(null), DURATION)
    return () => clearTimeout(t)
  }, [prev])

  return (
    <section className="grain relative w-full h-screen min-h-[600px] flex flex-col overflow-hidden">

      {/* ── Background slides ───────────────────────────────────────── */}
      {SLIDES.map((src, i) => {
        const isActive = i === current
        const isPrev   = i === prev
        return (
          <div
            key={src}
            className="absolute inset-0 w-full h-full"
            style={{
              backgroundImage:    `url('${src}')`,
              backgroundSize:     'cover',
              backgroundPosition: '62% center',
              backgroundRepeat:   'no-repeat',
              opacity:            isActive ? 1 : isPrev ? 1 : 0,
              zIndex:             isActive ? 1 : isPrev ? 0 : -1,
              transition:         isActive
                ? `opacity ${DURATION}ms ease`
                : isPrev
                  ? 'none'
                  : 'none',
            }}
          />
        )
      })}

      {/* ── Cinematic overlay ──────────────────────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 2,
          background: [
            'radial-gradient(ellipse at 70% 50%, transparent 30%, rgba(10,8,6,0.72) 100%)',
            'linear-gradient(to top,   rgba(10,8,6,0.82) 0%, rgba(10,8,6,0.12) 55%, transparent 100%)',
            'linear-gradient(to right, rgba(10,8,6,0.45) 0%, transparent 60%)',
          ].join(', '),
        }}
      />

      {/* ── Hero content — bottom left ─────────────────────────────── */}
      <div className="relative flex-1 flex items-end justify-start" style={{ zIndex: 10 }}>
        <div className="pb-8 pl-10 pr-6 sm:pl-14 md:pl-16 lg:pl-20">

          <h1
            className="font-bungee leading-none text-brand-cream uppercase"
            style={{
              fontSize:      'clamp(3.2rem, 8.5vw, 7rem)',
              letterSpacing: '-0.01em',
              textShadow:    '0 2px 8px rgba(0,0,0,0.55), 0 6px 24px rgba(0,0,0,0.35)',
            }}
          >
            <span style={{ display: 'block', whiteSpace: 'nowrap' }}>Best Bad Food</span>
            <span style={{ display: 'block', whiteSpace: 'nowrap' }}>In The</span>
            <span style={{ display: 'block', whiteSpace: 'nowrap' }}>Town</span>
          </h1>

          <p className="font-manrope text-brand-cream/75 mt-4 mb-8 text-base sm:text-lg tracking-wide max-w-md">
            Crafted hot. Served loud. Built different.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              className="font-manrope font-semibold text-sm sm:text-base text-brand-dark bg-brand-orange
                         px-7 py-3.5 rounded-md tracking-wide shadow-lg
                         transition-all duration-300 hover:scale-105 hover:brightness-110 active:scale-95"
            >
              Sipariş Ver
            </button>

            <button
              className="btn-secondary font-manrope font-semibold text-sm sm:text-base text-brand-cream
                         px-7 py-3.5 rounded-md tracking-wide
                         border border-brand-cream/40 hover:border-brand-cream/70"
            >
              Menüyü Gör
            </button>
          </div>
        </div>
      </div>

      {/* ── Slide dots + scroll indicator — bottom center ──────────── */}
      <div className="relative w-full flex flex-col items-center gap-3 pb-6" style={{ zIndex: 10 }}>

        {/* Dot indicators */}
        <div className="flex items-center gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                clearInterval(timerRef.current)
                goTo(i)
              }}
              aria-label={`Slayt ${i + 1}`}
              className="transition-all duration-300"
              style={{
                width:         i === current ? '28px' : '6px',
                height:        '6px',
                borderRadius:  '9999px',
                background:    i === current ? 'var(--color-accent)' : 'rgba(245,245,245,0.35)',
                border:        'none',
                cursor:        'pointer',
                padding:       0,
              }}
            />
          ))}
        </div>

        {/* Mouse scroll indicator */}
        <div className="flex flex-col items-center gap-2 opacity-60">
          <div className="w-[22px] h-[36px] rounded-full border border-brand-cream/50 flex justify-center pt-1.5">
            <div className="scroll-dot w-[4px] h-[8px] rounded-full bg-brand-cream/80" />
          </div>
          <div className="w-px h-6 border-l border-dashed border-brand-cream/30" />
        </div>

      </div>
    </section>
  )
}
