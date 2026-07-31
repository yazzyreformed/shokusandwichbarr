import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SupernormalKart from './components/SupernormalKart'
import VideoSection from './components/VideoSection'
import OneCikanlar from './components/OneCikanlar'
import MenuKategorileri from './components/MenuKategorileri'
import ShokupanSeridi from './components/ShokupanSeridi'
import SosyalMedya from './components/SosyalMedya'
import GoogleYorumlari from './components/GoogleYorumlari'
import DamaSeridi from './components/DamaSeridi'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      {/* Fixed çerçeve — üst, sol, sağ kenar (alt yok) */}
      <div
        aria-hidden="true"
        style={{
          position:      'fixed',
          inset:         0,
          borderTop:     '25px solid #773636',
          borderLeft:    '25px solid #773636',
          borderRight:   '25px solid #773636',
          zIndex:        9999,
          pointerEvents: 'none',
        }}
      />

      {/* overflow-x-clip (hidden değil) — hidden scroll container yaratıp sticky'yi bozuyor */}
      <main className="bg-brand-ink overflow-x-clip">
        <Navbar />
        <Hero />
        <SupernormalKart />
        <VideoSection />
        <OneCikanlar />
        {/* koyu → kağıt eşiği: tepsi kağıdının dama deseni */}
        <DamaSeridi yukseklik={40} />
        <MenuKategorileri />
        <ShokupanSeridi />
        <SosyalMedya />
        <GoogleYorumlari />
        <Footer />
      </main>
    </>
  )
}
