import { useEffect, useRef, useState } from 'react'

/*
  GOOGLE YORUMLARI

  Bölüm koyu camdan KAĞIT zemine taşındı: öncesi (SosyalMedya) ve sonrası
  (Footer) koyu; arada aydınlık bir sayfa açılınca bölüm sitenin geri kalanına
  yapışmıyor, kendi başına bir durak oluyor.

  KAYAN YORUM KARTLARI KALDIRILDI (işletme isteği, 03.08.2026): yorumların
  hepsi 5 yıldızlıydı, tekrara düşüyordu ve sayfayı uzatıyordu. Geriye bölümün
  işe yarayan kısmı kaldı — puan özeti ve "Google'da yorum yap" çağrısı.
  Yorum verisi de silindi; geri istenirse Google Places'ten çekilmesi doğrusu,
  elle yazılmış kopyalarını tekrar gömmek değil.

  Puan kartı markanın mekânsal imzasını taşıyor: üst köşeleri cömertçe
  yuvarlatılmış, tabanı düz KEMER (kimlik kılavuzu s.78 — mağaza cephesi).
  Yıldızlar altın sarısı DEĞİL, bordo — palet dışına çıkmıyor.

  Hareket: kart görününce yıldızlar pop-in, puan/sayı count-up.
*/

const GOOGLE_PUAN      = 4.2
const YORUM_SAYISI     = 1100
const GOOGLE_YORUM_URL = 'https://www.google.com/maps/search/?api=1&query=Shoku+Sandwichbar'

/* ─── SVG ikonlar ─── */
function StarIcon({ size = 13 }) {
  /* fill: currentColor — kağıt zeminde bordo, koyu kutuda beyaz olabilsin diye */
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

function GoogleIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  )
}

/* ─── Puan kartı — kemer formunda ─── */
function PuanKarti() {
  const ref                   = useRef(null)
  const [gorundu, setGorundu] = useState(false)
  const [puan, setPuan]       = useState(0)
  const [sayi, setSayi]       = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGorundu(true)
          io.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  /* count-up — 1.5s ease-out */
  useEffect(() => {
    if (!gorundu) return
    const SURE = 1500
    const t0   = performance.now()
    let raf    = 0
    const tick = (t) => {
      const p    = Math.min((t - t0) / SURE, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      setPuan(GOOGLE_PUAN * ease)
      setSayi(Math.round(YORUM_SAYISI * ease))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [gorundu])

  return (
    <div ref={ref} className={`gy-plaka${gorundu ? ' gy-in' : ''}`}>
      <div className="gy-plaka-ic">
        {/* Yıldızlar — sırayla pop-in */}
        <div className="gy-plaka-yildiz">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className="gy-star" style={{ animationDelay: `${0.25 + i * 0.1}s` }}>
              <StarIcon size={20} />
            </span>
          ))}
        </div>

        <p className="gy-puan">
          {puan.toFixed(1)}
          <span className="gy-puan-bes">/ 5</span>
        </p>

        <p className="gy-sayi">{sayi}+ Google yorumu</p>

        <div className="gy-plaka-etiket">
          <GoogleIcon size={14} />
          <span>Google Yorumları</span>
        </div>
      </div>
    </div>
  )
}

export default function GoogleYorumlari() {
  return (
    <section className="gy grain">
      <style>{`
        .gy{
          position: relative;
          background: var(--brand-kagit);
          overflow: hidden;
        }

        @keyframes gy-pop {
          0%   { transform: scale(.3) rotate(-35deg); opacity: 0; }
          70%  { transform: scale(1.12) rotate(4deg); opacity: 1; }
          100% { transform: scale(1) rotate(0);       opacity: 1; }
        }

        /* ── ÜST BLOK — solda söz, sağda puan ── */
        .gy-ust{
          max-width: 1280px;
          margin: 0 auto;
          padding: clamp(3.5rem, 8vw, 6rem) clamp(1.5rem, 4vw, 3rem);
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(0, .75fr);
          gap: clamp(2rem, 5vw, 4rem);
          align-items: center;
        }

        .gy-etiket{
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: .7rem;
          font-weight: 600;
          letter-spacing: .4em;
          text-transform: uppercase;
          color: var(--brand-bordo);
          margin: 0 0 1.1rem;
        }

        .gy-baslik{
          font-family: 'Cy Grotesk Grand', 'Archivo Black', Impact, sans-serif;
          font-size: clamp(2.1rem, 6vw, 4.6rem);
          line-height: .9;
          letter-spacing: -.02em;
          text-transform: uppercase;
          color: var(--brand-bordo);
          /* kağıt zeminde başlığa hacim veren offset — kimlikteki tabela hissi */
          text-shadow: 4px 4px 0 rgb(var(--brand-bordo-rgb) / .16);
          margin: 0;
        }

        .gy-spot{
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: clamp(.88rem, 1.2vw, 1rem);
          line-height: 1.65;
          color: rgba(21, 12, 12, .6);
          max-width: 46ch;
          margin: 1.25rem 0 0;
        }

        .gy-cta{
          display: inline-flex; align-items: center; gap: .7rem;
          margin-top: 1.9rem;
          padding: 1rem 1.9rem;
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-weight: 700; font-size: .75rem; letter-spacing: .2em;
          text-transform: uppercase; text-decoration: none;
          color: var(--brand-white);
          background: var(--brand-bordo);
          border-radius: 1.4rem 1.4rem 6px 6px;   /* küçük kemer */
          box-shadow: 0 10px 26px rgb(var(--brand-bordo-rgb) / .28);
          transition: transform .3s cubic-bezier(.22,1,.36,1), box-shadow .3s ease, background .3s ease;
        }
        .gy-cta:hover{
          transform: translateY(-3px);
          background: var(--brand-deep);
          box-shadow: 0 16px 34px rgb(var(--brand-bordo-rgb) / .34);
        }
        .gy-cta:active{ transform: translateY(0); }

        /* ── PUAN KARTI ── */
        .gy-plaka{
          justify-self: center;
          width: 100%;
          max-width: 360px;
          background: var(--brand-kagit);
          border: 2px solid var(--brand-bordo);
          border-radius: clamp(2.2rem, 6vw, 3.4rem) clamp(2.2rem, 6vw, 3.4rem) 8px 8px;
          overflow: hidden;
          box-shadow: 0 18px 44px rgba(21, 12, 12, .16);
          opacity: 0;
          transform: translateY(28px) rotate(-1.2deg);
        }
        .gy-plaka.gy-in{
          opacity: 1;
          transform: translateY(0) rotate(-1.2deg);
          transition: opacity .6s ease, transform .6s cubic-bezier(.22,1,.36,1);
        }
        .gy-plaka-ic{
          display: flex; flex-direction: column; align-items: center; gap: .85rem;
          padding: clamp(2rem, 4vw, 2.75rem) 1.5rem clamp(1.75rem, 3.5vw, 2.4rem);
          text-align: center;
        }
        .gy-plaka-yildiz{
          display: flex; gap: .35rem;
          color: var(--brand-bordo);
        }
        .gy-star{ display: inline-flex; opacity: 0; }
        .gy-in .gy-star{ animation: gy-pop .42s cubic-bezier(.34,1.56,.64,1) forwards; }

        .gy-puan{
          margin: 0;
          font-family: 'Cy Grotesk Grand', 'Archivo Black', Impact, sans-serif;
          font-size: clamp(3rem, 7vw, 4.4rem);
          line-height: .95;
          color: var(--brand-bordo);
        }
        .gy-puan-bes{ font-size: .3em; opacity: .45; margin-left: .35em; }

        .gy-sayi{
          margin: 0;
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: .85rem;
          color: rgba(21, 12, 12, .55);
        }
        .gy-plaka-etiket{
          display: flex; align-items: center; gap: .5rem;
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: .62rem; font-weight: 700; letter-spacing: .2em;
          text-transform: uppercase;
          color: rgba(21, 12, 12, .45);
        }

        @media (max-width: 900px){
          .gy-ust{ grid-template-columns: 1fr; text-align: center; justify-items: center; }
          .gy-spot{ margin-inline: auto; }
        }

        @media (prefers-reduced-motion: reduce){
          .gy-star{ opacity: 1; }
          .gy-plaka{ opacity: 1; transform: none; }
        }
      `}</style>

      <div className="gy-ust">
        <div>
          <p className="gy-etiket">✦&nbsp;&nbsp;Google Yorumları&nbsp;&nbsp;✦</p>
          <h2 className="gy-baslik">Bizi Gelenler<br />Anlatsın</h2>
          <p className="gy-spot">
            Sandviçi biz yapıyoruz, hikâyeyi masaya oturanlar yazıyor.
            Bir şey yediyseniz iki satır da siz yazın — hepsini okuyoruz.
          </p>

          <a className="gy-cta" href={GOOGLE_YORUM_URL} target="_blank" rel="noopener noreferrer">
            <GoogleIcon size={16} />
            Google’da yorum yap
          </a>
        </div>

        <PuanKarti />
      </div>
    </section>
  )
}
