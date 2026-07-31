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
  const satirRef = useRef([])

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }, [])

  /* Medyalar yuvalarına otursun — görünürlükte tek atım, geri sarma yok.
     DİKKAT: tetik SATIR'dır, uçan bloğun kendisi değil. IntersectionObserver
     transform SONRASI kutuyu ölçer; blok başlangıçta kadraj dışında + section
     clip'liyken eşik hiç sağlanmaz ve animasyon hiç başlamaz (kilitlenir). */
  useEffect(() => {
    const satirlar = satirRef.current.filter(Boolean)
    if (!satirlar.length) return

    const io = new IntersectionObserver(
      (girisler) => {
        girisler.forEach((g) => {
          if (!g.isIntersecting) return
          g.target.querySelector('.vs-cerceve')?.classList.add('vs-gir')
          io.unobserve(g.target)
        })
      },
      { threshold: 0.25 },
    )
    satirlar.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    /* overflow:clip — uçan obje kadraj dışındayken sayfaya taşma/scroll yaratmasın */
    <section style={{ background: 'var(--color-primary)', width: '100%', overflow: 'clip' }}>
      <style>{`
        /* Medya bloğu AYRI BİR OBJE olarak kadraja uçar ve yuvasına oturur.
           Sinematik ipuçları: mesafe + ölçek + eğim + hareket bulanıklığı + havada gölge.
           Hepsi tek ease-out'ta söner → "hızlı geliş, kararlı varış". */
        .vs-cerceve{
          position: relative;
          z-index: 2;                       /* uçarken metnin ÜSTÜNDEN geçsin */
          transition:
            transform  1250ms cubic-bezier(.16,1,.3,1),
            filter      850ms cubic-bezier(.16,1,.3,1),
            box-shadow 1250ms cubic-bezier(.16,1,.3,1),
            opacity     600ms ease-out;
          will-change: transform, filter;
        }
        .vs-ic{ width:100%; height:100%; }

        /* başlangıç pozları — kadraj dışı */
        .vs-sol-ust{
          transform: translate(-58%, -74%) scale(.70) rotate(-7deg);
          filter: blur(8px);
          opacity: 0;
          box-shadow: 0 60px 120px rgba(0,0,0,.8);
        }
        .vs-sag{
          transform: translate(74%, 12%) scale(.74) rotate(6deg);
          filter: blur(8px);
          opacity: 0;
          box-shadow: 0 60px 120px rgba(0,0,0,.8);
        }
        /* yuvasına oturmuş hal */
        .vs-cerceve.vs-gir{
          transform: none;
          filter: blur(0);
          opacity: 1;
          box-shadow: 0 0 0 rgba(0,0,0,0);
        }

        /* CookTheStage — dış bağlantı. Menü CTA'sı dolu bordo olduğu için bu
           kontur: birincil eylem değil, iş ortağı linki. */
        .vs-cta{
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          align-self: flex-start;
          margin-top: 28px;
          padding: 14px 26px;
          border: 1px solid rgba(255, 255, 255,0.35);
          border-radius: 4px;
          overflow: hidden;
          color: var(--color-light);
          font-weight: 600;
          font-size: 0.78rem;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          text-decoration: none;
          transition: border-color 300ms ease-out, color 300ms ease-out;
        }
        /* soldan dolan bordo zemin */
        .vs-cta::before{
          content:'';
          position: absolute;
          inset: 0;
          background: var(--color-accent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 420ms cubic-bezier(.22,1,.36,1);
          z-index: -1;
        }
        .vs-cta:hover{ border-color: var(--color-accent); }
        .vs-cta:hover::before{ transform: scaleX(1); }
        .vs-cta-ok{ transition: transform 320ms cubic-bezier(.22,1,.36,1); }
        .vs-cta:hover .vs-cta-ok{ transform: translate(3px,-3px); }

        @media (prefers-reduced-motion: reduce){
          .vs-cerceve{transform:none !important;filter:none !important;opacity:1 !important;
                      box-shadow:none !important;transition:none}
        }
      `}</style>

      {/* ── ROW 1: Video SOL | Metin SAĞ ─────────────────────────── */}
      {/* flex-col-reverse: mobilde metin videonun üstünde kalsın */}
      <div
        className="flex flex-col-reverse md:flex-row"
        style={{ height: '60vh' }}
        ref={(el) => (satirRef.current[0] = el)}
      >

        {/* Video — sol üstten uçup yuvasına oturur */}
        <div className="flex-1 overflow-hidden vs-cerceve vs-sol-ust" style={{ height: '100%' }}>
          <div className="vs-ic">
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

        {/* Metin */}
        <div
          className="flex-1 flex flex-col justify-center px-10 sm:px-14 md:px-16 lg:px-20 py-14"
          style={{ borderLeft: '1px solid rgba(255, 255, 255,0.08)' }}
        >
          <span
            className="font-body text-xs tracking-[0.4em] uppercase mb-6"
            style={{ color: 'var(--color-accent)' }}
          >
            ✦ 01
          </span>
          <h2
            className="font-display uppercase leading-none"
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
      </div>

      {/* Yatay ayırıcı */}
      <div style={{ height: '1px', background: 'rgba(255, 255, 255,0.08)' }} />

      {/* ── ROW 2: Metin SOL | Carousel SAĞ ─────────────────────── */}
      <div
        className="flex flex-col md:flex-row"
        style={{ height: '60vh' }}
        ref={(el) => (satirRef.current[1] = el)}
      >

        {/* Metin */}
        <div
          className="flex-1 flex flex-col justify-center px-10 sm:px-14 md:px-16 lg:px-20 py-14"
          style={{ borderRight: '1px solid rgba(255, 255, 255,0.08)' }}
        >
          <span
            className="font-body text-xs tracking-[0.4em] uppercase mb-6"
            style={{ color: 'var(--color-accent)' }}
          >
            ✦ 02
          </span>

          <h2
            className="font-display uppercase leading-none mb-5"
            style={{
              fontSize:      'clamp(1.6rem, 3.2vw, 3.8rem)',
              color:         'var(--color-light)',
              letterSpacing: '-0.01em',
            }}
          >
            SHOKU SANDWICH BAR<br />× COOKTHESTAGE
          </h2>

          <p
            className="font-body text-lg sm:text-xl leading-relaxed"
            style={{ color: 'rgba(255, 255, 255,0.55)' }}
          >
            Turning nights into stages 🪩🤙🏼🔥
          </p>

          <a
            className="vs-cta font-body"
            href="https://cookthestage.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Cookthestage
            <span className="vs-cta-ok" aria-hidden="true">↗</span>
          </a>
        </div>

        {/* Yatay ayırıcı (sadece mobil) */}
        <div className="block md:hidden" style={{ height: '1px', background: 'rgba(255, 255, 255,0.08)' }} />

        {/* Carousel — sağdan uçup yuvasına oturur */}
        <div className="flex-1 overflow-hidden vs-cerceve vs-sag" style={{ height: '100%' }}>
          <div className="vs-ic">
            <ImageCarousel />
          </div>
        </div>

      </div>

    </section>
  )
}
