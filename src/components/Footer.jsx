import { Link } from 'react-router-dom'
import DamaSeridi from './DamaSeridi'

const MAPS_URL = 'https://www.google.com/maps/place/Shoku+Sandwichbar/@39.866529,32.6796048,17z'

export default function Footer() {
  return (
    <>
    {/* Footer eşiği — tepsi kağıdının dama deseni. Her sayfada aynı kapanış. */}
    <DamaSeridi yukseklik={36} />

    <footer
      className="relative w-full pt-12 pb-7 px-10 sm:px-14 md:px-20"
      style={{ background: 'var(--color-primary)', borderTop: '1px solid rgba(255, 255, 255,0.08)' }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Üst: Devasa marka adı */}
        <div className="mb-10">
          <h2
            className="font-display uppercase leading-none"
            style={{
              fontSize:      'clamp(2rem, 7vw, 6rem)',
              color:         'var(--color-light)',
              letterSpacing: '-0.02em',
            }}
          >
            SHO-KU
          </h2>
          <p
            className="font-hand mt-2 text-base"
            style={{ color: 'rgba(255, 255, 255,0.5)' }}
          >
            best bad food in the town
          </p>
        </div>

        {/* Orta: Kolonlar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">

          {/* Menü linkleri */}
          <div>
            <p className="font-display text-xs tracking-[0.3em] uppercase mb-5" style={{ color: 'var(--color-accent)' }}>
              Keşfet
            </p>
            <ul className="flex flex-col gap-3">
              {[
                { l: 'Anasayfa',   to: '/'           },
                { l: 'Menü',       to: '/menu'       },
                { l: 'Hakkımızda', to: '/hakkimizda' },
                { l: 'İletişim',   to: '/iletisim'   },
              ].map(({ l, to }) => (
                <li key={l}>
                  <Link
                    to={to}
                    className="font-body text-sm transition-colors duration-300 hover:text-brand-bordo"
                    style={{ color: 'rgba(255, 255, 255,0.6)' }}
                  >
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Adres */}
          <div>
            <p className="font-display text-xs tracking-[0.3em] uppercase mb-5" style={{ color: 'var(--color-accent)' }}>
              Adres
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm leading-relaxed transition-colors duration-300 hover:text-brand-bordo"
              style={{ color: 'rgba(255, 255, 255,0.6)' }}
            >
              İç Kapı, Prof. Dr. Ahmet Taner Kışlalı,<br />
              Selçuk Yula Cad No: 25 C No: 24,<br />
              06810 Çankaya / Ankara
            </a>
          </div>

          {/* Saatler + sosyal */}
          <div>
            <p className="font-display text-xs tracking-[0.3em] uppercase mb-5" style={{ color: 'var(--color-accent)' }}>
              Çalışma Saatleri
            </p>
            <p className="font-body text-sm leading-relaxed mb-5" style={{ color: 'rgba(255, 255, 255,0.6)' }}>
              Hafta içi · 12:00 — 22:00<br />
              Hafta sonu · 12:00 — 23:00
            </p>
            <a
              href="https://www.instagram.com/shokusandwichbar/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body font-semibold text-xs tracking-[0.2em] uppercase transition-opacity duration-300 hover:opacity-60"
              style={{ color: 'var(--color-light)' }}
            >
              {/* lang="en": Instagram kullanıcı adı — uppercase "İ" üretmemeli */}
              <span lang="en">@shokusandwichbar</span> →
            </a>
          </div>
        </div>

        {/* Alt: copyright */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: '1px solid rgba(255, 255, 255,0.06)' }}
        >
          <p className="font-body text-xs" style={{ color: 'rgba(255, 255, 255,0.3)' }}>
            © {new Date().getFullYear()} Shoku Sandwich Bar. Tüm hakları saklıdır.
          </p>
          <p className="font-body text-xs" style={{ color: 'rgba(255, 255, 255,0.3)' }}>
            Crafted hot. Served loud. Built different.
          </p>
        </div>
      </div>
    </footer>

    {/* Çerçeveyi tamamlayan alt bordo bar */}
    <div style={{ height: '25px', background: '#773636', width: '100%' }} />
    </>
  )
}
