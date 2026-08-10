import { useEffect, useRef } from 'react'

/*
  YAZI–MEDYA ŞERİDİ — Kaynak: component-havuzu-main-2 / components/sections/OnimaYeast.tsx
  Mekanik birebir: üst üste dizili dev yazı satırları + ortada tek görsel. Satırların bir
  kısmı görselin ÖNÜNDE, bir kısmı ARKASINDA (z-sandviç). Scroll'da tüm grup dikey süzülür;
  görsel metinden daha uzun olduğu için aynı yüzde daha çok piksel kayar → aralarında drift.

  VİBE UYARLAMASI:
   · Açık yeşil zemin → marka BORDOSU (--brand-bordo). Sayfayı saran çerçevenin rengi; krem
     kategoriler ile koyu sosyal medya bölümü arasında geçişi bu taşıyor.
   · Font ağırlık merdiveni (700/600/500/400) display fontunda yok — derinliği OPAKLIK taşıyor:
     öndeki satırlar tam krem, arkadakiler %48. Katman hissi korunuyor.
   · İçerik: markanın sloganı "BEST BAD FOOD" + ortada mutfak videosu (/sonkisim.mp4).
*/

const BORDO = 'var(--brand-bordo)'
const KREM  = 'var(--brand-kagit)'  /* 06.08.2026: krem → düz beyaz, token'dan */

/* z: 20 = görselin önünde, 0 = arkasında */
const SATIRLAR = [
  { id: 'a', z: 20, opak: 1    },
  { id: 'b', z:  0, opak: 0.48 },
  { id: 'c', z:  0, opak: 0.48 },
  { id: 'd', z: 20, opak: 1    },
]

export default function ShokupanSeridi() {
  const wrapRef  = useRef(null)
  const videoRef = useRef(null)

  /*
    Video görünürlüğe bağlı oynatılır. Tarayıcılar ekran dışındaki sessiz
    autoplay videolarını güç tasarrufu için duraklatıyor ve geri sardığında
    her zaman kendiliğinden devam ettirmiyor — bölüm ekrana girdiğinde
    donmuş (dolayısıyla "siyah kutu" gibi duran) bir kare kalıyordu.
  */
  useEffect(() => {
    const v = videoRef.current
    if (!v) return

    let ekranda = false
    const oynat = () => { v.play().catch(() => {}) }

    const gozlemci = new IntersectionObserver(
      ([giris]) => {
        ekranda = giris.isIntersecting
        ekranda ? oynat() : v.pause()
      },
      { threshold: 0.01 },
    )
    gozlemci.observe(v)

    /* sekme geri gelince — ama yalnızca bölüm hâlâ ekrandaysa — devam etsin */
    const gorunurluk = () => { if (!document.hidden && ekranda) oynat() }
    document.addEventListener('visibilitychange', gorunurluk)

    return () => {
      gozlemci.disconnect()
      document.removeEventListener('visibilitychange', gorunurluk)
    }
  }, [])

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const hedefler = Array.from(wrap.querySelectorAll('.sh-satir, .sh-gorsel'))
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

    let cur = 0.5
    let raf = 0

    const tick = () => {
      const vh = window.innerHeight || 1
      const r  = wrap.getBoundingClientRect()
      /* 0 = section alttan girerken, 1 = üstten çıkarken */
      const prog = clamp((vh - r.top) / (vh + r.height), 0, 1)
      cur += (prog - cur) * 0.12                 // scrub yumuşatması
      const p = 25 - 50 * cur                    // +25% → -25%
      /* yüzde her elemanın KENDİ yüksekliğine göre → uzun görsel daha çok kayar */
      hedefler.forEach((el) => { el.style.transform = `translateY(${p.toFixed(2)}%)` })
      raf = Math.abs(prog - cur) > 0.0008 ? requestAnimationFrame(tick) : 0
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }

    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', kick)

    const r0 = wrap.getBoundingClientRect()
    cur = clamp((window.innerHeight - r0.top) / (window.innerHeight + r0.height), 0, 1)
    tick()

    return () => {
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', kick)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="sh-section">
      <style>{`
        .sh-section{
          position: relative;
          background: ${BORDO};
          color: ${KREM};
          padding: clamp(1.5rem, 3vh, 2.5rem) 0 clamp(4rem, 8vh, 7rem);
          overflow: clip;
          text-align: center;
        }
        .sh-kapsayici{
          max-width: 1500px;
          margin: 0 auto;
          padding: 0 clamp(1.2rem, 4vw, 3rem);
        }
        .sh-etiket{
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-weight: 600;
          font-size: 11px;
          letter-spacing: .45em;
          text-transform: uppercase;
          color: rgb(var(--brand-kagit-rgb) / .62);
          margin: 0 0 clamp(1rem, 2.5vw, 2rem);
        }

        .sh-sarmal{
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }
        .sh-satir{
          position: relative;
          margin: 0 0 -.5rem;          /* satırlar hafif iç içe */
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          text-transform: uppercase;
          /* "BEST BAD FOOD" 13 karakter — display fontunda ~8.5em eder.
             10.5vw genişliğin ~%89'unu doldurur; daha büyüğü iki yandan kırpılır. */
          font-size: clamp(1.8rem, 10.5vw, 11rem);
          line-height: 1.02;
          letter-spacing: -.01em;
          white-space: nowrap;
          color: ${KREM};
          will-change: transform;
        }

        /* ortadaki görsel — z10: a/d satırlarının ARKASINDA, b/c satırlarının ÖNÜNDE */
        .sh-gorsel-alan{
          position: absolute;
          inset: 0;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
        }
        .sh-gorsel{
          width: clamp(190px, 25vw, 440px);
          aspect-ratio: 408 / 562;
          margin-top: -3%;
          overflow: hidden;
          will-change: transform;
          box-shadow: 0 40px 80px rgba(0,0,0,.45);
        }
        .sh-gorsel video{
          width: 100%; height: 100%;
          object-fit: cover;
          display: block;
          /* fallback rengi siyah değil BORDO: kare boyanmasa bile bölümün
             içinde siyah bir delik gibi durmasın */
          background: ${BORDO};
          /* kendi katmanına alınmış video, clip'lenmiş + transform'lu ata
             içinde macOS'ta boyanmayıp siyah kalabiliyor; kendi 3B katmanını
             zorlamak bunu düzeltiyor */
          transform: translateZ(0);
          backface-visibility: hidden;
        }

        @media (max-width: 767px){
          .sh-satir{ font-size: 11vw; }
          .sh-gorsel{ width: 54vw; }
        }
      `}</style>

      <div className="sh-kapsayici">
        {/* lang="en": marka adı İngilizce — uppercase "Sandwich" → "SANDWİCH" olmasın */}
        <div className="sh-etiket" lang="en">✦&nbsp;&nbsp;Shō-ku Sandwich Bar&nbsp;&nbsp;✦</div>

        <div className="sh-sarmal" ref={wrapRef}>
          {SATIRLAR.map((s) => (
            <div
              key={s.id}
              className="sh-satir"
              style={{ zIndex: s.z, opacity: s.opak }}
              aria-hidden={s.id !== 'a'}
            >
              Best bad food
            </div>
          ))}

          <div className="sh-gorsel-alan" aria-hidden="true">
            <div className="sh-gorsel">
              {/* preload="auto" idi: video sayfanın çok altındayken bile
                  tamamen (2 MB) iniyordu. "metadata" ile açılışta yalnızca
                  başlık okunuyor, görüntüyü poster karşılıyor, gövde de
                  autoPlay görünür alana girince geliyor. */}
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/sonkisim-poster.jpg"
              >
                <source src="/sonkisim.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
