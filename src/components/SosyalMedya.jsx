import { useEffect, useRef, useState } from 'react'

/*
  SOSYAL MEDYA — "yaramaz çocuk" sürümü.

  Karusel mekaniği aynı (sanal indeks + sürükle/kaydır/tekerlek); değişen kabuk:

   · İki çapraz ŞERİT — biri bordo sola, biri kağıt sağa kayıyor, birbirinin
     üstüne biniyor. Sticker duvarı / punk fanzin enerjisi; markanın kendi
     sloganını ("best bad food") bağırıyor.
   · Başlığın ikinci satırı İÇİ BOŞ (text-stroke) — spreyle yazılmış gibi.
   · Kartlar yelpaze gibi eğik diziliyor (merkezden uzaklaştıkça artan açı),
     ortadaki dimdik duruyor. Yan karta hover'da kart doğrulup büyüyor.
   · Aktif kartta eğik "OYNUYOR" etiketi.
   · CTA bir çıkartma: eğik duruyor, hover'da yerinde titriyor.

  Önceki (sakin) sürüm: SosyalMedya.onceki.jsx.bak
*/

/* poster: videonun ilk karesi. preload="none" ile birlikte karusel açılışta
   tek bayt video indirmiyor — yalnızca ortadaki kart oynamaya başlayınca
   kendi dosyasını çekiyor. Öncesinde yedi video birden yüklenmeye
   başlıyordu; mobil veriyle açılışta ~12 MB'lık bir yük demekti. */
const VIDEOS = [
  { src: '/sosyalmedya/1.mp4', poster: '/sosyalmedya/1-poster.jpg' },
  { src: '/sosyalmedya/2.mp4', poster: '/sosyalmedya/2-poster.jpg' },
  { src: '/sosyalmedya/3.mp4', poster: '/sosyalmedya/3-poster.jpg' },
  { src: '/sosyalmedya/4.mp4', poster: '/sosyalmedya/4-poster.jpg' },
  { src: '/sosyalmedya/5.mp4', poster: '/sosyalmedya/5-poster.jpg' },
  { src: '/sosyalmedya/6.mp4', poster: '/sosyalmedya/6-poster.jpg' },
  { src: '/sosyalmedya/7.mp4', poster: '/sosyalmedya/7-poster.jpg' },
]

const TOTAL = VIDEOS.length

/* Şerit yazısı — en:true olanlar İngilizce; sayfanın dili tr olduğu için
   uppercase'de "i" harfi "İ"ye dönüşmesin diye lang="en" ile işaretleniyor. */
const SERIT_A = [
  { t: 'Best bad food',     en: true  },
  { t: 'Takip et',          en: false },
  { t: '@shokusandwichbar', en: true  },
  { t: 'Kaydır',            en: false },
]
/* Alt şeritten "Her gün taze" ve "Ankara" çıkarıldı (işletme isteği,
   07.08.2026): ikisi de bilgi cümlesiydi, markanın tonunu taşımıyordu.
   Yerlerine bölümün havasını veren kısa marka satırları geldi —
   "Roll with the real" ise sayfanın üstündeki bölümle bilerek eşleşiyor. */
const SERIT_B = [
  { t: 'Roll with the real',    en: true  },
  { t: 'Shō-ku Sandwich Bar',   en: true  },
  { t: 'Big bite energy',       en: true  },
  { t: 'Messy on purpose',      en: true  },
]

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

/* ─── Çapraz kayan şerit ─── */
function Serit({ metinler, ton, yon }) {
  const dizi = [...metinler, ...metinler, ...metinler, ...metinler]
  return (
    <div className={`sm-serit sm-serit-${ton}`}>
      <div className={`sm-akis sm-akis-${yon}`}>
        {[0, 1].map((k) => (
          <div className="sm-akis-blok" key={k} aria-hidden={k === 1 ? 'true' : undefined}>
            {dizi.map((m, i) => (
              <span key={i} lang={m.en ? 'en' : undefined}>
                {m.t}
                <i className="sm-yildiz">✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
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
    <section ref={sectionRef} className="sm select-none">
      <style>{`
        .sm{
          position: relative;
          width: 100%;
          overflow: hidden;
          background: var(--brand-ink);
          padding: clamp(4rem, 9vw, 8rem) 0 clamp(3rem, 6vw, 5rem);
        }

        @keyframes sm-kay-sol  { 0% { transform: translateX(0); }    100% { transform: translateX(-50%); } }
        @keyframes sm-kay-sag  { 0% { transform: translateX(-50%); } 100% { transform: translateX(0); } }
        @keyframes sm-titre {
          0%, 100% { transform: rotate(-2deg); }
          25%       { transform: rotate(1.5deg) translateY(-2px); }
          50%       { transform: rotate(-3deg); }
          75%       { transform: rotate(2deg) translateY(-1px); }
        }
        @keyframes sm-nabiz { 0%, 100% { opacity: 1; } 50% { opacity: .25; } }

        /* ── BAŞLIK ── */
        .sm-ust{ position: relative; text-align: center; padding: 0 1.5rem; }
        .sm-etiket{
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: .7rem; font-weight: 600;
          letter-spacing: .45em; text-transform: uppercase;
          color: var(--brand-bordo);
          margin: 0 0 1.1rem;
        }
        .sm-baslik{
          margin: 0;
          font-family: 'Cy Grotesk Grand', 'Archivo Black', Impact, sans-serif;
          font-size: clamp(2.2rem, 7vw, 5.6rem);
          line-height: .88;
          letter-spacing: -.02em;
          text-transform: uppercase;
          color: var(--brand-white);
        }
        /* ikinci satır spreyle yazılmış gibi — içi boş, kenarı beyaz */
        .sm-bos{
          display: block;
          color: transparent;
          -webkit-text-stroke: clamp(1px, .18vw, 2.5px) var(--brand-white);
          transform: rotate(-1.4deg);
        }
        /* ── ÇAPRAZ ŞERİTLER ── */
        .sm-seritler{
          position: relative;
          margin: clamp(3.5rem, 7vw, 5.5rem) 0 clamp(2.5rem, 5vw, 4rem);
          z-index: 3;
        }
        .sm-serit{
          position: relative;
          width: 112%;
          margin-left: -6%;
          overflow: hidden;
          padding: .5rem 0;
        }
        .sm-serit-a{
          background: var(--brand-bordo);
          transform: rotate(-2.4deg);
          z-index: 1;
        }
        .sm-serit-b{
          background: var(--brand-kagit);
          transform: rotate(2deg);
          margin-top: -1.1rem;
          z-index: 2;
          box-shadow: 0 10px 30px rgba(0,0,0,.45);
        }
        .sm-akis{ display: flex; width: max-content; }
        .sm-akis-sol{ animation: sm-kay-sol 30s linear infinite; }
        .sm-akis-sag{ animation: sm-kay-sag 34s linear infinite; }
        .sm-akis-blok{ display: flex; }
        .sm-akis span{
          display: inline-flex; align-items: center;
          font-family: 'Cy Grotesk Grand', 'Archivo Black', Impact, sans-serif;
          font-size: clamp(.85rem, 1.6vw, 1.35rem);
          letter-spacing: .02em;
          text-transform: uppercase;
          white-space: nowrap;
          padding-right: 1.1rem;
        }
        .sm-serit-a span{ color: var(--brand-white); }
        .sm-serit-b span{ color: var(--brand-bordo); }
        .sm-yildiz{ font-style: normal; margin-left: 1.1rem; opacity: .55; }

        /* ── KARUSEL ── */
        .sm-sahne{
          position: relative;
          width: 100%;
          overflow: visible;
          cursor: grab;
          user-select: none;
          touch-action: pan-y;
        }
        .sm-sahne:active{ cursor: grabbing; }
        .sm-kart{ position: absolute; left: 50%; bottom: 0; display: flex; flex-direction: column; align-items: center; }
        .sm-cerceve{
          position: relative;
          width: 100%;
          aspect-ratio: 9/16;
          overflow: hidden;
        }
        .sm-cerceve video{
          width: 100%; height: 100%;
          object-fit: cover;
          pointer-events: none;
          display: block;
        }
        /* yan kartlar hover'da doğrulup öne fırlıyor */
        .sm-yan:hover{ filter: brightness(1.25); }

        /* aktif karta iğnelenmiş etiket */
        .sm-rozet{
          position: absolute;
          top: .9rem; left: -.6rem;
          z-index: 5;
          display: inline-flex; align-items: center; gap: .4rem;
          padding: .3rem .7rem;
          background: var(--brand-bordo);
          color: var(--brand-white);
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: .55rem; font-weight: 700; letter-spacing: .18em;
          text-transform: uppercase;
          transform: rotate(-6deg);
          box-shadow: 0 6px 16px rgba(0,0,0,.45);
        }
        .sm-rozet i{
          width: .38rem; height: .38rem; border-radius: 999px;
          background: var(--brand-white);
          animation: sm-nabiz 1.4s ease-in-out infinite;
        }

        /* ── NOKTALAR ── */
        .sm-noktalar{ display: flex; justify-content: center; align-items: center; gap: .6rem; margin-top: clamp(2rem, 4vw, 3.5rem); }
        .sm-nokta{
          position: relative;
          width: 8px; height: 8px;
          padding: 0; border: none;
          /* <button> içeriğini varsayılan olarak kırpıyor; aşağıdaki
             genişletilmiş dokunma katmanı bu olmadan görünmez kalıp
             tıklamayı yakalamıyordu. */
          overflow: visible;
          background: rgb(var(--brand-kagit-rgb) / .22);
          cursor: pointer;
          transform: rotate(45deg);
          transition: all .3s cubic-bezier(.34,1.56,.64,1);
        }
        /* Görünen nokta 8px; parmakla isabet ettirmek için çok küçüktü.
           Bu görünmez katman dokunma alanını büyütüyor — genişlik nokta
           aralığı kadar tutuldu (yanındakinin hedefini çalmasın), asıl
           büyüme dikeyde. Noktanın kendi görüntüsü değişmiyor.
           rotate(-45deg): nokta 45° döndürülmüş durumda, karşı dönüş
           olmadan bu katman da yan yatıp eğik bir şerit haline geliyordu. */
        .sm-nokta::before{
          content: '';
          position: absolute;
          top: 50%; left: 50%;
          width: 17px;
          height: 44px;
          transform: translate(-50%, -50%) rotate(-45deg);
        }
        .sm-nokta:hover{ background: rgb(var(--brand-kagit-rgb) / .45); }
        .sm-nokta-aktif{
          width: 26px; height: 10px;
          background: var(--brand-bordo);
          transform: rotate(-3deg);
        }

        /* ── ÇIKARTMA CTA ── */
        .sm-cta-alan{ display: flex; justify-content: center; margin-top: clamp(2.2rem, 5vw, 3.5rem); }
        .sm-cta{
          display: inline-flex; align-items: center; gap: .7rem;
          padding: .95rem 1.8rem;
          background: var(--brand-kagit);
          color: var(--brand-ink);
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-weight: 700; font-size: .74rem; letter-spacing: .2em;
          text-transform: uppercase; text-decoration: none;
          border-radius: 1.2rem 1.2rem 5px 5px;      /* küçük kemer */
          transform: rotate(-2deg);
          box-shadow: 0 12px 28px rgba(0,0,0,.5);
        }
        .sm-cta:hover{ animation: sm-titre .5s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce){
          .sm-akis-sol, .sm-akis-sag{ animation: none; }
          .sm-cta:hover{ animation: none; }
          .sm-rozet i{ animation: none; }
        }
      `}</style>

      {/* ── Başlık ── */}
      <div className="sm-ust">
        <p className="sm-etiket">✦&nbsp;&nbsp;Sosyal Medya&nbsp;&nbsp;✦</p>
        {/* "Hikâyemize" değil "Hikayemize": display fontta şapkalı Â büyük
            puntoda satırın ritmini bozuyordu (işletme isteği, 07.08.2026). */}
        <h2 className="sm-baslik">
          Hikayemize
          <span className="sm-bos">Ortak Olun</span>
        </h2>
      </div>

      {/* ── Çapraz şeritler ── */}
      <div className="sm-seritler" aria-hidden="true">
        <Serit metinler={SERIT_A} ton="a" yon="sol" />
        <Serit metinler={SERIT_B} ton="b" yon="sag" />
      </div>

      {/* ── Karusel ── */}
      {mounted && (
        <div
          className="sm-sahne"
          style={{ height: `calc(${(dims.center * 16) / 9}vw + 32px)` }}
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
            /* yelpaze: merkezden uzaklaştıkça artan eğim */
            const aci      = Math.max(-12, Math.min(12, rel * 4.5))

            return (
              <div
                key={item.src}
                className={`sm-kart${isCenter ? '' : ' sm-yan'}`}
                style={{
                  width:     isCenter ? `${dims.center}vw` : `${dims.side}vw`,
                  transform: `${getTransform(i, current, TOTAL, dims.center, dims.side, dims.gap)} rotate(${aci}deg)`,
                  transition: isBuffer
                    ? 'none'
                    : 'transform 500ms cubic-bezier(0.25,1,0.5,1), opacity 400ms ease, width 400ms ease, filter 300ms ease',
                  opacity:       isBuffer ? 0 : visible ? (isCenter ? 1 : absRel === 1 ? 0.6 : 0.28) : 0,
                  pointerEvents: visible ? 'auto' : 'none',
                  cursor:        isCenter ? 'default' : 'pointer',
                  zIndex:        10 - absRel,
                }}
                onClick={() => !isCenter && setCurrent(i)}
              >
                {/* kemer-dar: kılavuz s.78'deki cephe kapısının silueti;
                    dikey 9/16 kartta ölçülü yay kullanılıyor */}
                <div
                  className="sm-cerceve kemer-dar"
                  style={{
                    boxShadow: isCenter
                      ? '0 26px 60px rgba(0,0,0,0.75)'
                      : '0 6px 22px rgba(0,0,0,0.45)',
                    border: isCenter
                      ? '2px solid var(--brand-bordo)'
                      : '1px solid rgb(var(--brand-kagit-rgb) / .07)',
                  }}
                >
                  <video
                    ref={(el) => { videoRefs.current[i] = el }}
                    src={item.src}
                    poster={item.poster}
                    preload="none"
                    muted
                    playsInline
                    loop
                  />

                  {/* Kenar karartma — aktif değil */}
                  {!isCenter && (
                    <div className="absolute inset-0" style={{ background: 'rgba(10,8,6,0.5)' }} />
                  )}

                  {/* Aktif kart: alt karartma + oynuyor rozeti */}
                  {isCenter && (
                    <div
                      className="absolute bottom-0 left-0 right-0"
                      style={{
                        height:     '40%',
                        background: 'linear-gradient(to top, rgba(10,8,6,0.65) 0%, transparent 100%)',
                      }}
                    />
                  )}
                </div>

                {isCenter && (
                  <span className="sm-rozet">
                    <i />
                    Oynuyor
                  </span>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* ── Noktalar ── */}
      <div className="sm-noktalar">
        {VIDEOS.map((_, i) => (
          <button
            key={i}
            aria-label={`${i + 1}. video`}
            onClick={() => setCurrent((c) => c + virtualRel(i, c, TOTAL))}
            className={`sm-nokta${i === activeDot ? ' sm-nokta-aktif' : ''}`}
          />
        ))}
      </div>

      {/* ── CTA çıkartması ── */}
      <div className="sm-cta-alan">
        <a
          className="sm-cta"
          href="https://www.instagram.com/shokusandwichbar/"
          target="_blank"
          rel="noopener noreferrer"
        >
          {/* lang="en": Instagram kullanıcı adı — uppercase "İ" üretmemeli */}
          <span lang="en">@shokusandwichbar</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  )
}
