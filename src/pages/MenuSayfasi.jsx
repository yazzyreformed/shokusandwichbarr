import { useState, useEffect, useRef } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

/* ── MENÜ VERİSİ ─────────────────────────────────────────────────────── */
const MENU = [
  {
    id: 'sandwiches',
    baslik: 'SANDWICHES',
    urunler: [
      { etiket: 'NO 1', fiyat: '550', aciklama: '150 gr smash köfte, balzamik glaze, karamelize pembe domates, fesleğen, suda mozzarella peyniri. Yanında turşu ve Japon salatalıkları.' },
      { etiket: 'NO 2', fiyat: '600', aciklama: '150 gr smash köfte, el yapımı aioli sos, dana bacon, double cheddar peyniri, karamelize soğan. Yanında turşu ve Japon salatalıkları.' },
      { etiket: 'NO 3', fiyat: '580', aciklama: '150 gr smash köfte, el yapımı trüflü mayonez, çıtır soğan, ızgara mantar, parmesan peyniri. Yanında turşu ve Japon salatalıkları.' },
      { etiket: 'NO 4', fiyat: '550', aciklama: '150 gr smash köfte, el yapımı acı picante sos, jalapeno biberi, double cheddar peyniri. Yanında turşu ve Japon salatalıkları.' },
      { etiket: 'NO 5', fiyat: '550', aciklama: '150 gr smash köfte, el yapımı ballı hardal, pembe domates, Yedikule marul. Yanında Japon salatalıkları.' },
      { etiket: 'NO 6', fiyat: '700', aciklama: '120 gr sekiz saat pişmiş tiftiklenmiş dana döş, el yapımı BBQ sos, tatlı burger turşusu, double cheddar peyniri, karamelize soğan. Yanında turşu ve Japon salatalıkları.' },
      { etiket: 'NO 7', fiyat: '730', aciklama: '120 gr sekiz saat pişmiş dana döş, Yedikule marul, chili confit aioli sos, İsveç emmental peyniri. Yanında turşu ve Japon salatalıkları.' },
      { etiket: 'NO 8', fiyat: '480', aciklama: '150 gr kızarmış tavuk, mor coleslaw, el yapımı sriracha mayonez, Yedikule marul. Yanında turşu ve Japon salatalıkları.' },
    ],
  },
  {
    id: 'snacks',
    baslik: 'SNACKS',
    urunler: [
      { etiket: null, isim: 'Sade Patates Kızartması',                                                              fiyat: '150', aciklama: null },
      { etiket: null, isim: 'Trüflü & Parmesanlı Patates Kızartması',                                               fiyat: '200', aciklama: null },
      { etiket: null, isim: 'Trüf Köpüklü Aioli Soslu Parmesanlı Patates Kızartması',                               fiyat: '250', aciklama: null },
      { etiket: null, isim: 'Kızarmış Shokupan Ekmekleri, Peynir Sos, Şerit Biber, Frenk Soğanı, Çıtır Dana Bacon', fiyat: '270', aciklama: null },
    ],
  },
  {
    id: 'sweets',
    baslik: 'SWEETS',
    urunler: [
      { etiket: null, isim: 'Kasnak Tiramisu (alkollü/alkolsüz)', fiyat: '390', aciklama: 'El yapımı mascarpone kreması ile yapılan tiramisumuz masaya servis edilir.' },
      { etiket: null, isim: 'Chocolate Ravioli',                   fiyat: '350', aciklama: 'Vişne sosuyla servis edilir.' },
    ],
  },
  {
    id: 'drinks',
    baslik: 'DRINKS',
    urunler: [
      { etiket: null, isim: 'Özerhisar Ayran',                        fiyat: '90'  },
      { etiket: null, isim: 'Fesleğenli Ayran',                        fiyat: '95'  },
      { etiket: null, isim: 'Coca Cola',                                fiyat: '90'  },
      { etiket: null, isim: 'Coca Cola Zero',                           fiyat: '90'  },
      { etiket: null, isim: 'Fanta',                                    fiyat: '90'  },
      { etiket: null, isim: 'Fuse Tea — Limon, Mango, Şeftali',        fiyat: '90'  },
      { etiket: null, isim: 'Tunç Gazozu',                              fiyat: '90'  },
      { etiket: null, isim: 'Sprite',                                   fiyat: '90'  },
      { etiket: null, isim: 'Su',                                       fiyat: '50'  },
    ],
  },
  {
    id: 'extra',
    baslik: 'EXTRA',
    tip: 'extra',
    urunler: [
      { isim: 'Burger köftesi',                  fiyat: '100' },
      { isim: 'Cheddar peyniri',                  fiyat: '35'  },
      { isim: 'Dana bacon',                        fiyat: '50'  },
      { isim: 'El yapımı aioli sos',               fiyat: '35'  },
      { isim: 'El yapımı sriracha sos',             fiyat: '35'  },
      { isim: 'El yapımı acı picante sos',          fiyat: '35'  },
      { isim: 'El yapımı BBQ sos',                  fiyat: '35'  },
      { isim: 'El yapımı chili confit aioli sos',   fiyat: '35'  },
      { isim: 'El yapımı ballı hardal',              fiyat: '35'  },
      { isim: 'El yapımı trüflü mayonez sos',        fiyat: '35'  },
      { isim: 'Dörtlü sos tabağı',                   fiyat: '100' },
    ],
  },
]

/* ── İÇERİK BİLEŞENLERİ ──────────────────────────────────────────────── */

function SandwichListesi({ urunler }) {
  return (
    <div className="w-full">
      {urunler.map((u, i) => (
        <div
          key={u.etiket}
          className="group flex items-start gap-6 py-7 transition-all duration-200"
          style={{
            borderBottom: i < urunler.length - 1
              ? '1px solid rgba(245,245,245,0.06)'
              : 'none',
          }}
        >
          {/* NO badge */}
          <div className="flex-shrink-0 pt-0.5">
            <span
              className="font-bungee text-xs tracking-wider px-2.5 py-1 rounded"
              style={{ background: 'var(--color-accent)', color: 'var(--color-light)' }}
            >
              {u.etiket}
            </span>
          </div>

          {/* Açıklama */}
          <p
            className="flex-1 font-manrope text-sm leading-relaxed"
            style={{ color: 'rgba(245,245,245,0.5)' }}
          >
            {u.aciklama}
          </p>

          {/* Fiyat */}
          <div className="flex-shrink-0 text-right">
            <span className="font-bungee text-2xl" style={{ color: 'var(--color-light)' }}>
              {u.fiyat}
              <span className="text-base" style={{ color: 'var(--color-accent)' }}>₺</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

function StandartListesi({ urunler }) {
  return (
    <div className="w-full">
      {urunler.map((u, i) => (
        <div
          key={i}
          className="flex items-baseline justify-between gap-4 py-5"
          style={{
            borderBottom: i < urunler.length - 1
              ? '1px solid rgba(245,245,245,0.06)'
              : 'none',
          }}
        >
          <div className="flex-1 min-w-0">
            <span
              className="font-manrope font-semibold text-base"
              style={{ color: 'var(--color-light)' }}
            >
              {u.isim}
            </span>
            {u.aciklama && (
              <p
                className="font-manrope text-sm italic mt-1"
                style={{ color: 'rgba(245,245,245,0.35)' }}
              >
                {u.aciklama}
              </p>
            )}
          </div>
          {/* Noktalı çizgi */}
          <div
            className="flex-1 h-px mx-4 hidden sm:block"
            style={{
              background: 'repeating-linear-gradient(90deg, rgba(245,245,245,0.15) 0, rgba(245,245,245,0.15) 3px, transparent 3px, transparent 8px)',
              marginBottom: '4px',
            }}
          />
          <span className="font-bungee text-xl flex-shrink-0" style={{ color: 'var(--color-light)' }}>
            {u.fiyat}
            <span className="text-sm" style={{ color: 'var(--color-accent)' }}>₺</span>
          </span>
        </div>
      ))}
    </div>
  )
}

function ExtraListesi({ urunler }) {
  return (
    <div className="flex flex-wrap gap-3 pt-2">
      {urunler.map((u) => (
        <div
          key={u.isim}
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-full transition-all duration-200 hover:border-brand-orange"
          style={{
            border:     '1px solid rgba(245,245,245,0.1)',
            background: 'rgba(245,245,245,0.03)',
          }}
        >
          <span className="font-manrope text-sm" style={{ color: 'rgba(245,245,245,0.65)' }}>
            {u.isim}
          </span>
          <span className="font-bungee text-sm" style={{ color: 'var(--color-accent)' }}>
            {u.fiyat}₺
          </span>
        </div>
      ))}
    </div>
  )
}

/* ── ANA SAYFA ────────────────────────────────────────────────────────── */
export default function MenuSayfasi() {
  const [aktif, setAktif]     = useState('sandwiches')
  const [gorunen, setGorunen] = useState('sandwiches')
  const [fade, setFade]       = useState(true)
  const timerRef              = useRef(null)

  const kategoriSec = (id) => {
    if (id === aktif) return
    setFade(false)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setGorunen(id)
      setAktif(id)
      setFade(true)
    }, 200)
  }

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const aktifKategori = MENU.find((m) => m.id === gorunen)

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--color-primary)' }}>

      {/* Çerçeve */}
      <div aria-hidden="true" style={{
        position: 'fixed', inset: 0,
        borderTop: '25px solid #8B1A1A',
        borderLeft: '25px solid #8B1A1A',
        borderRight: '25px solid #8B1A1A',
        zIndex: 9999, pointerEvents: 'none',
      }} />

      <Navbar />

      {/* ── İki kolonlu ana layout ────────────────────────────────── */}
      <div className="flex flex-1 pt-28">

        {/* SOL: Sidebar ─────────────────────────────────────────── */}
        <aside
          className="hidden md:flex flex-col justify-center sticky top-0 h-screen px-10 lg:px-14"
          style={{
            width: '280px',
            flexShrink: 0,
            borderRight: '1px solid rgba(245,245,245,0.07)',
          }}
        >
          {/* Logo / site adı */}
          <p
            className="font-bungee text-xs tracking-[0.3em] uppercase mb-12"
            style={{ color: 'rgba(245,245,245,0.2)' }}
          >
            SHO-KU
          </p>

          {/* Kategori listesi */}
          <nav className="flex flex-col gap-1">
            {MENU.map((cat) => {
              const isAktif = aktif === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => kategoriSec(cat.id)}
                  className="text-left font-bungee uppercase transition-all duration-300 py-2.5 px-3 rounded-lg tracking-wider"
                  style={{
                    fontSize:   isAktif ? '1.05rem' : '0.85rem',
                    color:      isAktif ? 'var(--color-light)' : 'rgba(245,245,245,0.25)',
                    background: isAktif ? 'rgba(139,26,26,0.15)' : 'transparent',
                    borderLeft: isAktif ? '2px solid var(--color-accent)' : '2px solid transparent',
                    letterSpacing: '0.1em',
                  }}
                >
                  {cat.baslik}
                </button>
              )
            })}
          </nav>

          {/* Alt dekoratif */}
          <p
            className="font-manrope italic text-xs mt-auto"
            style={{ color: 'rgba(245,245,245,0.15)', lineHeight: 1.7 }}
          >
            best bad food<br />in the town
          </p>
        </aside>

        {/* SAĞ: İçerik ───────────────────────────────────────────── */}
        <main className="flex-1 flex flex-col px-10 sm:px-14 lg:px-20 py-10 overflow-y-auto">

          {/* Kategori başlığı + büyük faded watermark */}
          <div className="relative mb-10 overflow-hidden">
            {/* Watermark */}
            <span
              className="absolute -top-6 left-0 font-bungee uppercase leading-none select-none pointer-events-none"
              style={{
                fontSize: 'clamp(5rem, 18vw, 14rem)',
                color:    'rgba(139,26,26,0.06)',
                letterSpacing: '-0.03em',
                transition: 'opacity 0.2s',
                opacity: fade ? 1 : 0,
              }}
            >
              {aktifKategori.baslik}
            </span>

            {/* Başlık */}
            <h2
              className="relative font-bungee uppercase leading-none"
              style={{
                fontSize:      'clamp(2.2rem, 5vw, 4rem)',
                color:         'var(--color-light)',
                letterSpacing: '-0.01em',
                paddingTop:    '0.5rem',
                transition:    'opacity 0.2s, transform 0.2s',
                opacity:       fade ? 1 : 0,
                transform:     fade ? 'translateY(0)' : 'translateY(8px)',
              }}
            >
              {aktifKategori.baslik}
            </h2>
          </div>

          {/* İçerik */}
          <div
            style={{
              transition: 'opacity 0.2s, transform 0.2s',
              opacity:    fade ? 1 : 0,
              transform:  fade ? 'translateY(0)' : 'translateY(10px)',
              maxWidth:   '760px',
            }}
          >
            {aktifKategori.id === 'sandwiches' && <SandwichListesi urunler={aktifKategori.urunler} />}
            {aktifKategori.tip === 'extra'      && <ExtraListesi   urunler={aktifKategori.urunler} />}
            {!['sandwiches', 'extra'].includes(aktifKategori.id) && aktifKategori.tip !== 'extra' && (
              <StandartListesi urunler={aktifKategori.urunler} />
            )}
          </div>

          {/* Mobil kategori butonları */}
          <div className="flex md:hidden flex-wrap gap-2 mt-12 pt-8" style={{ borderTop: '1px solid rgba(245,245,245,0.08)' }}>
            {MENU.map((cat) => (
              <button
                key={cat.id}
                onClick={() => kategoriSec(cat.id)}
                className="font-bungee text-xs uppercase tracking-widest px-4 py-2 rounded-full transition-all duration-300"
                style={{
                  background: aktif === cat.id ? 'var(--color-accent)' : 'rgba(245,245,245,0.07)',
                  color:      aktif === cat.id ? 'var(--color-light)'  : 'rgba(245,245,245,0.4)',
                  border:     'none',
                }}
              >
                {cat.baslik}
              </button>
            ))}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  )
}
