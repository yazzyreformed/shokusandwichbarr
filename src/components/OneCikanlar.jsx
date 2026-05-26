import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const URUNLER = [
  { isim: 'NO 8 — Çıtır Tavuk', gorsel: '/images/1.jpg',  from: { x: -200, y: 0 } },
  { isim: 'NO 6 — Dana Döş',    gorsel: '/images/2.jpg',  from: { x: 0,    y: -200 } },
  { isim: 'NO 3 — Trüflü Smash',gorsel: '/images/3.jpg',  from: { x: 0,    y: 200 } },
  { isim: 'Sho-Ku Special',     gorsel: '/images/4.jpg',  from: { x: 200,  y: 0 } },
]

export default function OneCikanlar() {
  const sectionRef = useRef(null)
  const cardRefs   = useRef([])
  const nameRefs   = useRef([])

  useEffect(() => {
    const cards = cardRefs.current
    const names = nameRefs.current

    /* Başlangıç durumu */
    URUNLER.forEach((u, i) => {
      gsap.set(cards[i], { x: u.from.x, y: u.from.y, opacity: 0 })
      gsap.set(names[i], { opacity: 0, y: 12 })
    })

    /* Kart animasyonu */
    const cardTl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
      },
    })

    cardTl.to(cards, {
      x: 0,
      y: 0,
      opacity: 1,
      duration: 0.75,
      ease: 'power3.out',
      stagger: 0.15,
    })

    /* İsim fade-in — kartlar yerine oturduktan 0.6s sonra */
    cardTl.to(names, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: 'power2.out',
      stagger: 0.1,
    }, '+=0.1')

    return () => {
      cardTl.kill()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="menu"
      className="w-full py-32 px-10 sm:px-14 md:px-20 lg:px-28 overflow-hidden"
      style={{ background: 'var(--color-primary)' }}
    >
      {/* Başlık */}
      <div className="text-center mb-16">
        <span
          className="block text-xs tracking-[0.45em] uppercase font-manrope mb-4"
          style={{ color: 'var(--color-accent)' }}
        >
          ✦ Menüden Seçmeler
        </span>
        <h2
          className="font-bungee uppercase tracking-widest"
          style={{
            fontSize: 'clamp(1.8rem, 4vw, 3.2rem)',
            color: 'var(--color-light)',
            letterSpacing: '0.08em',
          }}
        >
          Öne Çıkan Lezzetler
        </h2>
      </div>

      {/* Kart grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {URUNLER.map((urun, i) => (
          <div
            key={urun.isim}
            ref={(el) => (cardRefs.current[i] = el)}
            className="flex flex-col gap-4"
          >
            {/* Görsel */}
            <div
              className="w-full overflow-hidden rounded-2xl"
              style={{ aspectRatio: '1 / 1' }}
            >
              <img
                src={urun.gorsel}
                alt={urun.isim}
                className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-105"
              />
            </div>

            {/* İsim */}
            <p
              ref={(el) => (nameRefs.current[i] = el)}
              className="font-manrope font-semibold text-sm sm:text-base tracking-wide"
              style={{ color: 'var(--color-light)' }}
            >
              {urun.isim}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
