import { useEffect, useRef, useState } from 'react'

const VIDEOS = [
  { src: '/sosyalmedya/1.mp4' },
  { src: '/sosyalmedya/2.mp4' },
  { src: '/sosyalmedya/3.mp4' },
  { src: '/sosyalmedya/4.mp4' },
  { src: '/sosyalmedya/5.mp4' },
  { src: '/sosyalmedya/6.mp4' },
  { src: '/sosyalmedya/7.mp4' },
]

const TOTAL = VIDEOS.length

/* Ortaya göre göreceli konum (-n … +n) */
function virtualRel(realIdx, current, total) {
  const cur = ((current % total) + total) % total
  const offset = realIdx - cur
  const norm = ((offset % total) + total) % total
  return norm > total / 2 ? norm - total : norm
}

/* Her kartın translateX değeri */
function getTransform(i, current, total, centerVw, sideVw, gapVw) {
  const rel = virtualRel(i, current, total)
  const n   = Math.abs(rel)
  const sign = Math.sign(rel)
  if (n === 0) return 'translateX(-50%)'
  const offset = sign * (n * (sideVw + gapVw) + (centerVw - sideVw) / 2)
  return `translateX(calc(-50% + ${offset}vw))`
}

export default function SosyalMedya() {
  const [current, setCurrent] = useState(0)
  const [mounted, setMounted] = useState(false)
  const [dims, setDims]       = useState({ center: 17, side: 12.5, gap: 1.2 })
  const videoRefs             = useRef([])
  const sectionRef            = useRef(null)
  const wheelLocked           = useRef(false)
  const dragStart             = useRef(0)
  const isDragging            = useRef(false)
  const touchStart            = useRef(0)

  /* Responsive boyutlar */
  useEffect(() => {
    setMounted(true)
    const update = () => {
      if (window.innerWidth < 640) {
        setDims({ center: 62, side: 48, gap: 2.5 })
      } else if (window.innerWidth < 1024) {
        setDims({ center: 32, side: 24, gap: 1.6 })
      } else {
        setDims({ center: 17, side: 12.5, gap: 1.2 })
      }
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  /* Section görünür olunca merkez videoyu başlat */
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        const cur = ((current % TOTAL) + TOTAL) % TOTAL
        const v = videoRefs.current[cur]
        if (!v) return
        if (entry.isIntersecting) v.play().catch(() => {})
        else { v.pause(); v.currentTime = 0 }
      },
      { threshold: 0.2 }
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [current])

  /* Aktif videoyu oynat, diğerlerini durdur */
  useEffect(() => {
    const cur = ((current % TOTAL) + TOTAL) % TOTAL
    videoRefs.current.forEach((v, i) => {
      if (!v) return
      if (i === cur) { v.currentTime = 0; v.play().catch(() => {}) }
      else           { v.pause(); v.currentTime = 0 }
    })
  }, [current])

  const go = (dir) => setCurrent((c) => c + dir)

  /* Gesture handlers */
  const onTouchStart = (e) => { touchStart.current = e.touches[0].clientX }
  const onTouchEnd   = (e) => {
    const diff = touchStart.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 40) go(diff > 0 ? 1 : -1)
  }
  const onWheel = (e) => {
    if (Math.abs(e.deltaX) > 8) {
      if (wheelLocked.current) return
      wheelLocked.current = true
      go(e.deltaX > 0 ? 1 : -1)
      setTimeout(() => { wheelLocked.current = false }, 750)
    }
  }
  const onPointerDown = (e) => {
    if (e.pointerType === 'touch') return
    isDragging.current = true
    dragStart.current  = e.clientX
  }
  const onPointerUp = (e) => {
    if (e.pointerType === 'touch' || !isDragging.current) return
    isDragging.current = false
    const diff = dragStart.current - e.clientX
    if (Math.abs(diff) > 40) go(diff > 0 ? 1 : -1)
  }

  const activeDot = ((current % TOTAL) + TOTAL) % TOTAL

  return (
    <section
      ref={sectionRef}
      className="w-full py-24 md:py-32 overflow-hidden select-none"
      style={{ background: 'var(--color-primary)' }}
    >
      {/* Başlık */}
      <div className="text-center mb-10 md:mb-20 px-6">
        <p
          className="font-body text-xs tracking-[0.45em] uppercase mb-5"
          style={{ color: 'var(--color-accent)' }}
        >
          ✦&nbsp;&nbsp;SOSYAL MEDYA&nbsp;&nbsp;✦
        </p>

        <h2
          className="font-display uppercase leading-none"
          style={{
            fontSize:      'clamp(2rem, 5.5vw, 5rem)',
            color:         'var(--color-light)',
            letterSpacing: '-0.01em',
          }}
        >
          Hikâyemize Ortak Olun
        </h2>

        <a
          href="https://www.instagram.com/shokusandwichbar/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-5 font-body font-semibold text-xs tracking-[0.28em] uppercase transition-opacity duration-300 hover:opacity-50"
          style={{ color: 'rgba(255, 255, 255,0.45)' }}
        >
          {/* lang="en": Instagram kullanıcı adı — uppercase "İ" üretmemeli */}
          <span lang="en">@shokusandwichbar</span>
          <span>→</span>
        </a>
      </div>

      {/* Karusel */}
      {mounted && (
        <div
          className="relative w-full overflow-visible touch-pan-y"
          style={{
            height:     `calc(${(dims.center * 16) / 9}vw + 32px)`,
            userSelect: 'none',
            cursor:     'grab',
          }}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onWheel={onWheel}
        >
          {VIDEOS.map((item, i) => {
            const rel      = virtualRel(i, current, TOTAL)
            const isCenter = rel === 0
            const absRel   = Math.abs(rel)
            const isBuffer = absRel === 4
            const visible  = absRel <= 3

            return (
              <div
                key={item.src}
                className="absolute flex flex-col items-center"
                style={{
                  left:      '50%',
                  bottom:    0,
                  width:     isCenter ? `${dims.center}vw` : `${dims.side}vw`,
                  transform: getTransform(i, current, TOTAL, dims.center, dims.side, dims.gap),
                  transition: isBuffer
                    ? 'none'
                    : 'transform 500ms cubic-bezier(0.25,1,0.5,1), opacity 400ms ease, width 400ms ease',
                  opacity:       isBuffer ? 0 : visible ? (isCenter ? 1 : absRel === 1 ? 0.55 : 0.25) : 0,
                  pointerEvents: visible ? 'auto' : 'none',
                  cursor:        isCenter ? 'default' : 'pointer',
                }}
                onClick={() => !isCenter && setCurrent(i)}
              >
                {/* Video kart */}
                {/* kemer-dar: kılavuz s.78'deki cephe kapısının silueti;
                    dikey 9/16 kartta ölçülü yay kullanılıyor */}
                <div
                  className="relative w-full overflow-hidden kemer-dar"
                  style={{
                    aspectRatio: '9/16',
                    boxShadow: isCenter
                      ? '0 24px 60px rgba(0,0,0,0.7)'
                      : '0 4px 20px rgba(0,0,0,0.4)',
                    border: isCenter
                      ? '1px solid rgba(119,54,54,0.5)'
                      : '1px solid rgba(255, 255, 255,0.06)',
                  }}
                >
                  <video
                    ref={(el) => { videoRefs.current[i] = el }}
                    src={item.src}
                    muted
                    playsInline
                    loop
                    className="w-full h-full object-cover pointer-events-none"
                  />

                  {/* Kenar karartma — aktif değil */}
                  {!isCenter && (
                    <div
                      className="absolute inset-0"
                      style={{ background: 'rgba(10,8,6,0.45)' }}
                    />
                  )}

                  {/* Aktif kart: alt bordo gradient */}
                  {isCenter && (
                    <div
                      className="absolute bottom-0 left-0 right-0"
                      style={{
                        height:     '40%',
                        background: 'linear-gradient(to top, rgba(10,8,6,0.6) 0%, transparent 100%)',
                      }}
                    />
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Dot indikatörler */}
      <div className="flex justify-center gap-2.5 mt-8 md:mt-14">
        {VIDEOS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent((c) => c + virtualRel(i, c, TOTAL))}
            className="h-[5px] rounded-full border-none p-0 transition-all duration-300 cursor-pointer"
            style={{
              width:           i === activeDot ? '28px' : '6px',
              backgroundColor: i === activeDot
                ? 'var(--color-accent)'
                : 'rgba(255, 255, 255,0.2)',
            }}
          />
        ))}
      </div>
    </section>
  )
}
