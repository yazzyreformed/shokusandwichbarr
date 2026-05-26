import { useEffect, useRef, useState } from 'react'

const KATEGORILER = [
  { isim: 'SANDWICHES', href: '/menu#sandwiches', gorsel: '/images/2.jpg' },
  { isim: 'SNACKS',     href: '/menu#snacks',     gorsel: '/images/1.jpg' },
  { isim: 'SWEETS',     href: '/menu#sweets',     gorsel: '/images/3.jpg' },
]

export default function MenuKategorileri() {
  const [cursor, setCursor]   = useState({ x: 0, y: 0, visible: false, gorsel: null })
  const rafRef                = useRef(null)
  const posRef                = useRef({ x: 0, y: 0 })

  /* Smooth cursor follow with rAF */
  useEffect(() => {
    const onMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', onMove)

    const tick = () => {
      setCursor((prev) => ({
        ...prev,
        x: posRef.current.x,
        y: posRef.current.y,
      }))
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const showCursor = (gorsel) =>
    setCursor((p) => ({ ...p, visible: true, gorsel }))

  const hideCursor = () =>
    setCursor((p) => ({ ...p, visible: false, gorsel: null }))

  return (
    <section
      className="relative w-full pt-16 pb-24 overflow-hidden"
      style={{ background: 'var(--color-light)' }}
    >
      {/* Custom cursor */}
      <div
        className="fixed pointer-events-none z-50 rounded-full overflow-hidden"
        style={{
          width:      '120px',
          height:     '120px',
          top:        cursor.y - 60,
          left:       cursor.x - 60,
          opacity:    cursor.visible ? 1 : 0,
          transform:  cursor.visible ? 'scale(1)' : 'scale(0.6)',
          transition: 'opacity 0.25s ease, transform 0.25s ease',
          boxShadow:  '0 8px 32px rgba(0,0,0,0.22)',
        }}
      >
        {cursor.gorsel && (
          <img
            src={cursor.gorsel}
            alt=""
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Kategori listesi */}
      <div className="flex flex-col sm:flex-row items-center justify-center">
        {KATEGORILER.map((kat, i) => (
          <div key={kat.isim} className="flex items-center">

            {/* Dikey ayırıcı */}
            {i > 0 && (
              <div
                className="hidden sm:block mx-4 md:mx-5"
                style={{
                  width:      '1px',
                  height:     'clamp(2.5rem, 5vw, 4rem)',
                  background: 'rgba(26,26,26,0.2)',
                }}
              />
            )}

            {/* Kategori linki */}
            <a
              href={kat.href}
              className="group relative font-bungee leading-none select-none"
              style={{
                fontSize:       'clamp(2rem, 6vw, 10rem)',
                color:          '#1a1a1a',
                letterSpacing:  '-0.02em',
                textDecoration: 'none',
              }}
              onMouseEnter={() => showCursor(kat.gorsel)}
              onMouseLeave={hideCursor}
            >
              {/* Text rengi hover */}
              <span
                className="relative inline-block transition-colors duration-300 group-hover:text-brand-orange"
              >
                {kat.isim}

                {/* Alttan kayan turuncu underline */}
                <span
                  className="absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full rounded-full"
                  style={{
                    background:  'var(--color-accent)',
                    transition:  'width 0.3s cubic-bezier(0.4,0,0.2,1)',
                  }}
                />
              </span>
            </a>

          </div>
        ))}
      </div>

    </section>
  )
}
