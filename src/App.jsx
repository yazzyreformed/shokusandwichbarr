import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VideoSection from './components/VideoSection'
import OneCikanlar from './components/OneCikanlar'
import MenuKategorileri from './components/MenuKategorileri'
import SosyalMedya from './components/SosyalMedya'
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
          borderTop:     '25px solid #8B1A1A',
          borderLeft:    '25px solid #8B1A1A',
          borderRight:   '25px solid #8B1A1A',
          zIndex:        9999,
          pointerEvents: 'none',
        }}
      />

      <main className="bg-brand-dark overflow-x-hidden">
        <Navbar />
        <Hero />
<VideoSection />
        <OneCikanlar />
        <MenuKategorileri />
        <SosyalMedya />
        <Footer />
      </main>
    </>
  )
}
