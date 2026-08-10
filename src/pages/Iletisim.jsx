import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const MAPS_URL   = 'https://www.google.com/maps/place/Shoku+Sandwichbar/@39.866529,32.6796048,17z'
const MAPS_EMBED = 'https://maps.google.com/maps?q=39.866529,32.6796048&z=17&output=embed'

function Frame() {
  return (
    <div aria-hidden="true" style={{
      position: 'fixed', inset: 0,
      borderTop: '25px solid var(--brand-bordo)',
      borderLeft: '25px solid var(--brand-bordo)',
      borderRight: '25px solid var(--brand-bordo)',
      zIndex: 9999, pointerEvents: 'none',
    }} />
  )
}

/*
  İLETİŞİM — /iletisim

  Sayfa sıcak kağıt tonunda (işletme isteği, 03.08.2026): site geneli koyu, bu
  sayfa "dark mode" gibi duruyordu. Adres/saat kartı bordo kalıyor —
  açık sayfada tek renk bloğu olarak gözü doğrudan bilgiye götürüyor.
*/
export default function Iletisim() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--brand-kagit)' }}>
      <Frame />
      <Navbar ton="acik" />

      <main className="flex-1 pt-40 pb-24 px-8 sm:px-12 md:px-16">
        {/* Başlık */}
        <div className="text-center mb-16">
          <p
            className="font-body text-xs tracking-[0.45em] uppercase mb-5"
            style={{ color: 'var(--brand-bordo)' }}
          >
            ✦&nbsp;&nbsp;BİZİMLE İLETİŞİME GEÇİN&nbsp;&nbsp;✦
          </p>
          <h1
            className="font-display uppercase leading-none"
            style={{
              fontSize:      'clamp(2.8rem, 8vw, 6.5rem)',
              color:         'var(--brand-ink)',
              letterSpacing: '-0.02em',
            }}
          >
            Bize Ulaşın
          </h1>
        </div>

        {/* İki kart */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* SOL: Bilgi kartı */}
          <div
            className="rounded-3xl p-10 sm:p-12 flex flex-col justify-center"
            style={{
              background: 'linear-gradient(150deg, var(--brand-bordo) 0%, var(--brand-deep) 100%)',
              minHeight:  '480px',
            }}
          >
            {/* Adres */}
            <p className="font-display text-xs tracking-[0.3em] uppercase mb-3" style={{ color: 'rgb(var(--brand-kagit-rgb) / .6)' }}>
              Adres
            </p>
            <p className="font-body text-xl sm:text-2xl leading-snug mb-9" style={{ color: 'var(--color-light)' }}>
              İç Kapı, Prof. Dr. Ahmet Taner Kışlalı,<br />
              Selçuk Yula Cad No: 25 C No: 24,<br />
              06810 Çankaya / Ankara
            </p>

            {/* Çalışma saatleri */}
            <p className="font-display text-xs tracking-[0.3em] uppercase mb-3" style={{ color: 'rgb(var(--brand-kagit-rgb) / .6)' }}>
              Çalışma Saatleri
            </p>
            <p className="font-body text-lg sm:text-xl leading-relaxed mb-10" style={{ color: 'var(--color-light)' }}>
              Hafta içi · 12:00 — 22:00<br />
              Hafta sonu · 12:00 — 23:00
            </p>

            {/* Yol tarifi butonu */}
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start font-body font-semibold text-sm tracking-wide px-7 py-3.5 rounded-full transition-all duration-300 hover:scale-105"
              style={{ background: 'var(--color-light)', color: 'var(--color-primary)' }}
            >
              Yol tarifi al <span>→</span>
            </a>
          </div>

          {/* SAĞ: Harita kartı — açık zeminde kenarlık bordodan, yoksa
              harita sayfanın içinde yüzüyormuş gibi duruyor */}
          <div
            className="rounded-3xl overflow-hidden"
            style={{ minHeight: '480px', border: '1px solid rgb(var(--brand-bordo-rgb) / 0.22)' }}
          >
            <iframe
              title="Shoku Sandwich Bar konum"
              src={MAPS_EMBED}
              className="w-full h-full"
              style={{ border: 0, minHeight: '480px', filter: 'grayscale(0.15)' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
