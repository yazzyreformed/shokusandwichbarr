import { Link } from 'react-router-dom'

const MAPS_URL = 'https://www.google.com/maps/place/Shoku+Sandwichbar/@39.866529,32.6796048,17z'
const IG_URL   = 'https://www.instagram.com/shokusandwichbar/'

/*
  FOOTER — iki sütunlu imza düzeni.

  Sol %60: yalnızca wordmark. Marka imzası burada nefes alsın diye başka
  hiçbir şey konmuyor; logo sütunun tamamını kaplıyor.
  Sağ %40: tıklanabilir ne varsa (linkler, adres, Instagram) ve telif satırı.
  Böylece gözün gideceği yer ile parmağın gideceği yer ayrışıyor.

  Mobilde grid tek sütuna düşüyor: önce logo, altında linkler.
*/

/* Sağ sütundaki iki link kolonu */
const KESFET = [
  { l: 'Anasayfa',   to: '/'           },
  { l: 'Menü',       to: '/menu'       },
  { l: 'Hakkımızda', to: '/hakkimizda' },
  { l: 'İletişim',   to: '/iletisim'   },
  { l: 'Franchise',  to: '/franchise'  },
]

export default function Footer() {
  return (
    <>
      <footer
        className="ft"
        style={{
          background: 'var(--color-primary)',
          borderTop:  '1px solid rgb(var(--brand-kagit-rgb) / .08)',
        }}
      >
        <style>{`
          .ft{
            position: relative;
            width: 100%;
            padding: clamp(2.25rem, 4.5vw, 3.5rem) clamp(1.5rem, 5vw, 5rem) clamp(1.75rem, 2.5vw, 2.25rem);
          }
          .ft-izgara{
            display: grid;
            grid-template-columns: 60% 1fr;
            gap: clamp(2.5rem, 5vw, 4rem);
            align-items: start;
          }

          /* ── SOL: wordmark ───────────────────────────────────────── */
          .ft-logo{
            margin: 0;
            color: var(--brand-kagit);
          }
          .ft-logo .brand-logo{ width: 100%; }

          /* ── SAĞ: tıklanabilirler ────────────────────────────────── */
          .ft-sag{
            display: flex;
            flex-direction: column;
            gap: clamp(1.25rem, 2vw, 1.75rem);
          }
          .ft-baslik{
            font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
            font-weight: 600;
            font-size: 11px;
            letter-spacing: .3em;
            text-transform: uppercase;
            color: var(--color-accent);
            margin: 0 0 .8rem;
          }
          .ft-metin{
            font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
            font-size: 13px;
            line-height: 1.6;
            color: rgb(var(--brand-kagit-rgb) / .6);
            margin: 0;
            /* 50ch: masaüstünde iki satıra sığsın — üç satır footer'ı
               gereksiz uzatıyordu */
            max-width: 50ch;
          }

          .ft-kolonlar{
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: clamp(1.5rem, 3vw, 2.5rem);
          }
          .ft-liste{
            list-style: none;
            margin: 0;
            padding: 0;
            display: flex;
            flex-direction: column;
            gap: .5rem;
          }
          .ft-bag{
            font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
            font-size: 13px;
            color: rgb(var(--brand-kagit-rgb) / .6);
            text-decoration: none;
            transition: color .3s ease;
          }
          .ft-bag:hover{ color: var(--brand-kagit); }

          .ft-alt{
            margin-top: clamp(1.5rem, 2.5vw, 2rem);
            padding-top: 1rem;
            border-top: 1px solid rgb(var(--brand-kagit-rgb) / .1);
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            gap: .5rem 1.5rem;
            font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
            font-size: 11px;
            letter-spacing: .18em;
            text-transform: uppercase;
            color: rgb(var(--brand-kagit-rgb) / .32);
          }

          /* Mobil: tek sütun — önce logo, altında linkler */
          @media (max-width: 767px){
            .ft-izgara{ grid-template-columns: 1fr; }

            /* Footer linkleri 18px yüksekliğindeydi; parmakla isabet
               ettirmek için çok küçüktü (WCAG asgarisi 44px). Satır
               boşluğunu link'in KENDİ dolgusuna çevirince tıklanabilir
               alan büyüyor, aradaki görsel boşluk aynı kalıyor. */
            .ft-liste{ gap: 0; }
            .ft-bag{
              display: inline-flex;
              min-height: 44px;
              align-items: center;
            }
          }

          /* App.jsx'teki sabit çerçeve soldan 25px'i örtüyor; alt sınır
             1.5rem (24px) idi, linkler çerçevenin altına giriyordu. */
          @media (max-width: 480px){
            .ft{ padding-inline: 30px; }
          }
        `}</style>

        <div className="ft-izgara">
          {/* ── SOL %60 — wordmark ── */}
          <h2 aria-label="The Sho-ku" className="ft-logo">
            <span className="brand-logo" aria-hidden="true" />
          </h2>

          {/* ── SAĞ — tıklanabilir her şey ── */}
          <div className="ft-sag">
            <div>
              <p className="ft-baslik">Shoku Sandwich Bar</p>
              <p className="ft-metin">
                Her gün taze shokupan, el yapımı soslar ve Çayyolu’nda uzun
                masalar. Gündüz mutfak, gece sahne.
              </p>
            </div>

            <div className="ft-kolonlar">
              {/* Kolon 1 — sayfa linkleri */}
              <div>
                <p className="ft-baslik">Keşfet</p>
                <ul className="ft-liste">
                  {KESFET.map(({ l, to }) => (
                    <li key={l}>
                      <Link to={to} className="ft-bag">{l}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Kolon 2 — dış bağlantılar ve bilgi */}
              <div>
                <p className="ft-baslik">Bize Ulaş</p>
                <ul className="ft-liste">
                  <li>
                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ft-bag"
                    >
                      Yol Tarifi
                    </a>
                  </li>
                  <li>
                    {/* lang="en": kullanıcı adı — uppercase "İ" üretmemeli */}
                    <a
                      href={IG_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ft-bag"
                      lang="en"
                    >
                      @shokusandwichbar
                    </a>
                  </li>
                  <li>
                    <Link to="/iletisim" className="ft-bag">
                      Rezervasyon
                    </Link>
                  </li>
                  <li>
                    <span className="ft-bag" style={{ display: 'block', lineHeight: 1.6 }}>
                      Hafta içi · 12:00 — 22:00<br />
                      Hafta sonu · 12:00 — 23:00
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <address
              className="ft-metin"
              style={{ fontStyle: 'normal' }}
            >
              İç Kapı, Prof. Dr. Ahmet Taner Kışlalı, Selçuk Yula Cad
              No: 25 C No: 24, 06810 Çankaya / Ankara
            </address>
          </div>
        </div>

        <div className="ft-alt">
          <span>© {new Date().getFullYear()} Shoku Sandwich Bar</span>
          <span lang="en">Crafted hot. Served loud. Built different.</span>
        </div>
      </footer>

      {/* Çerçeveyi tamamlayan alt bordo bar */}
      <div style={{ height: '25px', background: 'var(--brand-bordo)', width: '100%' }} />
    </>
  )
}
