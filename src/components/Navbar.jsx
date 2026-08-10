import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

/* lang: etiketler CSS ile uppercase'e çevriliyor. Sayfa Türkçe olduğu için
   "Franchise" → "FRANCHİSE" oluyordu; İngilizce kelimeye lang="en" verilince
   noktasız I üretiliyor. Türkçe etiketlere DOKUNMA — "İletişim"deki İ doğru. */
const links = [
  { label: 'Anasayfa',   href: '/'           },
  { label: 'Menu',       href: '/menu'       },
  { label: 'Hakkımızda', href: '/hakkimizda' },
  { label: 'İletişim',   href: '/iletisim'   },
  { label: 'Franchise',  href: '/franchise', lang: 'en' },
]

/* Navbar iki zemin üstünde yaşıyor: sitenin koyu sayfaları ve menü sayfasının
   kağıt zemini. Tek ton ikisinde birden okunmuyor — koyu varyantın soluk beyaz
   pasif linkleri açık kağıtta kayboluyordu. */
const TONLAR = {
  koyu: {
    zemin:  'rgba(21, 12, 12, 0.32)',
    kenar:  '1px solid rgb(var(--brand-kagit-rgb) / .1)',
    aktif:  'var(--brand-kagit)',
    pasif:  'rgb(var(--brand-kagit-rgb) / .38)',
  },
  acik: {
    zemin:  'rgb(var(--brand-kagit-rgb) / .62)',
    kenar:  '1px solid rgb(var(--brand-bordo-rgb) / 0.22)',
    aktif:  'var(--brand-bordo)',
    pasif:  'rgb(var(--brand-bordo-rgb) / 0.42)',
  },
}

/* Mobil eşiği. Bu genişliğin ALTINDA hap menü yerini hamburger + tam ekran
   panele bırakıyor; ÜSTÜNDE masaüstü hapı bire bir eskisi gibi kalıyor.
   640px = Tailwind `sm`; hapın beş etiketi rahat taşıdığı en dar ölçü. */
const MOBIL = 640

export default function Navbar({ ton = 'koyu' }) {
  const { pathname } = useLocation()
  const t = TONLAR[ton] ?? TONLAR.koyu
  const [acik, setAcik] = useState(false)

  const isActive = (href) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(href + '/')
  }

  /* Sayfa değişince panel kapansın — link'e basınca kendiliğinden kapanır ama
     geri/ileri tuşuyla gelen değişimde açık kalıyordu. */
  useEffect(() => { setAcik(false) }, [pathname])

  /* Panel açıkken arka plan kaymasın + Esc ile kapansın.
     Masaüstüne genişletilirse panel kapanır, yoksa görünmez bir katman
     tıklamaları yutuyordu. */
  useEffect(() => {
    if (!acik) return
    const oncekiOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const tus = (e) => { if (e.key === 'Escape') setAcik(false) }
    const olcu = () => { if (window.innerWidth >= MOBIL) setAcik(false) }
    window.addEventListener('keydown', tus)
    window.addEventListener('resize', olcu)
    return () => {
      document.body.style.overflow = oncekiOverflow
      window.removeEventListener('keydown', tus)
      window.removeEventListener('resize', olcu)
    }
  }, [acik])

  return (
    <>
      <style>{`
        /* Masaüstü hapı ve mobil düğme birbirinin yerine geçiyor */
        .nav-hap    { display: none; }
        .nav-mobil  { display: inline-flex; }
        @media (min-width: ${MOBIL}px) {
          .nav-hap   { display: flex; }
          .nav-mobil { display: none; }
        }

        /* Hamburger → çarpı dönüşümü */
        .nav-cizgi {
          display: block;
          width: 20px;
          height: 2px;
          border-radius: 2px;
          transition: transform .28s ease, opacity .2s ease;
        }
        .nav-acik .nav-cizgi:nth-child(1) { transform: translateY(6px) rotate(45deg); }
        .nav-acik .nav-cizgi:nth-child(2) { opacity: 0; }
        .nav-acik .nav-cizgi:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }

        .nav-panel {
          position: fixed;
          inset: 0;
          z-index: 40;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 4px;
          padding: 96px 32px 48px;
          background: var(--brand-ink);
          animation: nav-gir .22s ease-out;
        }
        @keyframes nav-gir { from { opacity: 0 } to { opacity: 1 } }

        .nav-panel a {
          display: block;
          padding: 14px 0;                 /* dokunma hedefi 48px'in üstünde */
          font-size: clamp(30px, 9vw, 44px);
          line-height: 1.12;
          text-transform: uppercase;
          color: rgb(var(--brand-kagit-rgb) / .45);
          transition: color .2s ease;
        }
        .nav-panel a[data-aktif="1"] { color: var(--brand-kagit); }

        .nav-panel-alt {
          margin-top: 28px;
          padding-top: 20px;
          border-top: 1px solid rgb(var(--brand-kagit-rgb) / .14);
          font-size: 12px;
          letter-spacing: .16em;
          text-transform: uppercase;
          color: rgb(var(--brand-kagit-rgb) / .4);
        }

        @media (prefers-reduced-motion: reduce) {
          .nav-panel { animation: none; }
          .nav-cizgi { transition: none; }
        }
      `}</style>

      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center mt-8 md:mt-10 px-4">
        {/* ── Masaüstü: eskisiyle birebir aynı hap ── */}
        <div
          className="nav-hap items-center gap-2 sm:gap-6 md:gap-10 px-3 sm:px-7 md:px-10 py-3 sm:py-3.5 rounded-full"
          style={{
            background:           t.zemin,
            backdropFilter:       'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border:               t.kenar,
          }}
        >
          {links.map(({ label, href, lang }) => {
            const active = isActive(href)
            return (
              <Link
                key={label}
                to={href}
                lang={lang}
                onClick={() => { if (active) window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                className="font-display text-[9px] sm:text-xs md:text-sm tracking-normal sm:tracking-widest uppercase inline-block transition-colors duration-300 whitespace-nowrap"
                style={{
                  transform: 'scaleX(1.05)',
                  color:     active ? t.aktif : t.pasif,
                }}
                onMouseEnter={(e) => { if (!active) e.currentTarget.style.color = t.aktif }}
                onMouseLeave={(e) => { if (!active) e.currentTarget.style.color = t.pasif }}
              >
                {label}
              </Link>
            )
          })}
        </div>

        {/* ── Mobil: hamburger düğmesi ──
            Eskiden beş etiket 9px'e kadar küçültülüp aynı hapa sığdırılıyordu;
            ne okunuyor ne de parmakla isabet ettirilebiliyordu. */}
        <button
          type="button"
          className={`nav-mobil items-center gap-3 rounded-full ${acik ? 'nav-acik' : ''}`}
          aria-label={acik ? 'Menüyü kapat' : 'Menüyü aç'}
          aria-expanded={acik}
          aria-controls="mobil-menu"
          onClick={() => setAcik((v) => !v)}
          style={{
            position:             'relative',
            zIndex:               41,
            minHeight:            48,
            padding:              '12px 20px',
            background:           acik ? 'transparent' : t.zemin,
            backdropFilter:       acik ? 'none' : 'blur(16px)',
            WebkitBackdropFilter: acik ? 'none' : 'blur(16px)',
            border:               acik ? '1px solid transparent' : t.kenar,
            color:                acik ? 'var(--brand-kagit)' : t.aktif,
          }}
        >
          <span aria-hidden="true" className="flex flex-col gap-[4px]">
            <i className="nav-cizgi" style={{ background: 'currentColor' }} />
            <i className="nav-cizgi" style={{ background: 'currentColor' }} />
            <i className="nav-cizgi" style={{ background: 'currentColor' }} />
          </span>
          <span
            className="font-display text-xs uppercase tracking-widest"
            style={{ transform: 'scaleX(1.05)' }}
          >
            {acik ? 'Kapat' : 'Menü'}
          </span>
        </button>
      </nav>

      {/* ── Mobil panel ── */}
      {acik && (
        <div className="nav-panel" id="mobil-menu">
          <div>
            {links.map(({ label, href, lang }) => (
              <Link
                key={label}
                to={href}
                lang={lang}
                data-aktif={isActive(href) ? '1' : '0'}
                className="font-display"
                onClick={() => {
                  setAcik(false)
                  if (isActive(href)) window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                {label}
              </Link>
            ))}
          </div>
          <p className="nav-panel-alt" lang="en">Best bad food in town</p>
        </div>
      )}
    </>
  )
}
