import Navbar from './components/Navbar'
import Hero from './components/Hero'
import RollWithReal from './components/RollWithReal'
import StackedMenuCards from './components/StackedMenuCards'
import ImzaEkmek from './components/ImzaEkmek'
import ShokupanSeridi from './components/ShokupanSeridi'
import MenuKategorileri from './components/MenuKategorileri'
import SosyalMedya from './components/SosyalMedya'
import GoogleYorumlari from './components/GoogleYorumlari'
import Footer from './components/Footer'

/*
  ANASAYFA — bölüm sırası.

  İşletme isteğiyle (03.08.2026) iki bölüm anasayfadan ÇIKARILDI:
    · OneCikanlar     — öne çıkan lezzetler tabelası
    · MenuKategorileri — Sandwiches / Snacks / Sweets kategori blokları
  Gerekçe: sayfa fazla kalabalıktı, ikisi de menü sayfasının işini tekrar
  ediyordu. Component dosyaları duruyor; geri istenirse import edilip
  aşağıya eklemek yeterli.

  Bölüm eşiklerindeki dama (kareli) şeridi de aynı geri bildirimde
  kaldırıldı — işletme o deseni artık kullanmıyor.

  05.08.2026 — Hero ile "BEST BAD FOOD" (ShokupanSeridi) arasındaki iki bölüm
  de anasayfadan çıkarıldı:
    · SupernormalKart — "Sandviçten fazlası" üçlü hikâye bloğu
    · VideoSection    — "The Stage" editoryal bölümü
  Yerlerine aşağıda BOŞ ALAN bırakıldı; yeni componentler oraya gelecek.
  Component dosyaları silinmedi, duruyor.

  Birinci boşluğa RollWithReal ("Roll with the real"), ikinciye StackedMenuCards
  (sticky üst üste binen menü kartları) yerleşti — iki boşluk da doldu.
*/

export default function App() {
  return (
    <>
      {/* Fixed çerçeve — üst, sol, sağ kenar (alt yok) */}
      <div
        aria-hidden="true"
        style={{
          position:      'fixed',
          inset:         0,
          borderTop:     '25px solid var(--brand-bordo)',
          borderLeft:    '25px solid var(--brand-bordo)',
          borderRight:   '25px solid var(--brand-bordo)',
          zIndex:        9999,
          pointerEvents: 'none',
        }}
      />

      {/* overflow-x-clip (hidden değil) — hidden scroll container yaratıp sticky'yi bozuyor */}
      <main className="bg-brand-ink overflow-x-clip">
        <Navbar ton="acik" />
        <Hero />
        <RollWithReal />

        <StackedMenuCards />
        <ImzaEkmek />
        <ShokupanSeridi />
        <MenuKategorileri />
        <SosyalMedya />
        <GoogleYorumlari />
        <Footer />
      </main>
    </>
  )
}
