import { useEffect, useRef } from 'react'

function useFadeIn(direction = 'left') {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const translateX = direction === 'left' ? '-60px' : '60px'
    el.style.opacity  = '0'
    el.style.transform = `translateX(${translateX})`
    el.style.transition = 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)'

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.style.opacity   = '1'
        el.style.transform = 'translateX(0)'
        observer.disconnect()
      },
      { threshold: 0.15 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [direction])

  return ref
}

export default function Karsilama() {
  const leftRef  = useFadeIn('left')
  const rightRef = useFadeIn('right')

  return (
    <section
      id="about"
      className="w-full py-40 px-10 sm:px-14 md:px-20 lg:px-28"
      style={{ background: 'var(--color-primary)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-20 lg:gap-28">

        {/* ── Sol: metin bloğu ──────────────────────────────────────── */}
        <div ref={leftRef} className="flex-1 flex flex-col gap-6">

          {/* Eyebrow */}
          <span
            className="text-xs tracking-[0.4em] uppercase font-body"
            style={{ color: 'var(--color-accent)' }}
          >
            ✦ Hakkımızda
          </span>

          {/* Ana başlık */}
          <h2
            className="font-display leading-tight"
            style={{
              fontSize: 'clamp(2.6rem, 5.5vw, 4.5rem)',
              color: 'var(--color-light)',
              letterSpacing: '-0.01em',
            }}
          >
            Kurallara göre değil,<br />lezzete göre.
          </h2>

          {/* Açıklama */}
          <p
            className="font-body text-base sm:text-lg leading-relaxed max-w-md"
            style={{ color: 'rgba(255, 255, 255,0.6)' }}
          >
            Shokupan ekmeği, el yapımı soslar, 150gr smash köfte. Ankara'da bir ilk.
          </p>

          {/* Ayırıcı çizgi */}
          <div
            className="w-12 h-px"
            style={{ background: 'var(--color-accent)', opacity: 0.6 }}
          />

          {/* Slogan — marka kimliğinin üçüncü fontu: Covered By Your Grace.
              Font zaten eğik olduğu için synthetic italic uygulanmıyor. */}
          <p
            className="font-hand text-lg"
            style={{ color: 'rgba(255, 255, 255,0.45)', letterSpacing: '0.05em' }}
          >
            best bad food in the town
          </p>

        </div>

        {/* ── Sağ: görsel ──────────────────────────────────────────── */}
        <div
          ref={rightRef}
          className="flex-1 w-full max-w-lg md:max-w-none"
        >
          <div
            className="relative w-full overflow-hidden"
            style={{
              borderRadius: '12px',
              aspectRatio: '4 / 5',
              boxShadow: '0 32px 80px rgba(0,0,0,0.55)',
            }}
          >
            <img
              src="/images/sef-mutfak.jpg"
              alt="Shoku şef"
              className="w-full h-full object-cover"
              style={{ display: 'block' }}
            />
            {/* Hafif krem-turuncu ton overlay — görsele renk karakteri katar */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, rgba(119,54,54,0.08) 0%, transparent 60%)',
              }}
            />
          </div>
        </div>

      </div>
    </section>
  )
}
