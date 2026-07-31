import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import DamaSeridi from '../components/DamaSeridi'
import UrunVitrini from '../components/UrunVitrini'

/*
  KATEGORİ ALTERNATİFİ — /kategori-alternatif

  Bu sayfa sitenin bir parçası DEĞİL: navigasyonda yok, anasayfadan link
  verilmiyor. Tek işi, anasayfadaki OneCikanlar (menü tabelası) bölümüne
  alternatif bir sunum olan UrunVitrini'ni müşteriye tek başına göstermek.

  Yapı: koyu başlık bloğu → dama eşiği → kağıt zeminde vitrin → dönüş linki.
  Onaylanırsa UrunVitrini App.jsx'te OneCikanlar'ın yerine geçer; onaylanmazsa
  bu sayfa ve component silinir — anasayfada hiçbir iz bırakmaz.
*/

function Cerceve() {
  return (
    <div aria-hidden="true" style={{
      position: 'fixed', inset: 0,
      borderTop:   '25px solid #773636',
      borderLeft:  '25px solid #773636',
      borderRight: '25px solid #773636',
      zIndex: 9999, pointerEvents: 'none',
    }} />
  )
}

export default function KategoriAlternatif() {
  return (
    <div className="bg-brand-ink overflow-x-clip">
      <Cerceve />
      <Navbar />

      <style>{`
        .ka-ust {
          background: var(--brand-ink);
          padding: clamp(150px, 20vh, 210px) clamp(2.5rem, 5.8vw, 84px) clamp(48px, 6vh, 76px);
        }
        .ka-eyebrow {
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-weight: 600; font-size: 11px; letter-spacing: .45em;
          text-transform: uppercase; color: var(--brand-bordo);
        }
        .ka-baslik {
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          text-transform: uppercase; color: var(--brand-white);
          font-size: clamp(28px, 4vw, 46px); line-height: 1;
          letter-spacing: -.01em; margin-top: 16px;
        }
        .ka-not {
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: 14px; line-height: 1.7; color: rgba(255,255,255,.55);
          max-width: 60ch; margin-top: 20px;
        }
        .ka-alt {
          background: var(--brand-kagit);
          display: flex; justify-content: space-between; align-items: center;
          gap: 20px; flex-wrap: wrap;
          padding: clamp(28px, 4vh, 48px) clamp(2.5rem, 5.8vw, 84px) clamp(56px, 8vh, 96px);
        }
        .ka-link {
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-weight: 600; font-size: 12px; letter-spacing: .28em;
          text-transform: uppercase; color: rgba(21,12,12,.5);
          transition: color 300ms ease-out;
        }
        .ka-link:hover { color: var(--brand-bordo); }
      `}</style>

      <header className="ka-ust">
        <div className="ka-eyebrow">✦&nbsp;&nbsp;Alternatif sunum&nbsp;&nbsp;✦</div>
        <h1 className="ka-baslik">Üç kapı, tek seçim.</h1>
        <p className="ka-not">
          Anasayfadaki menü tabelasına alternatif. Kolonlardan birine gelin: seçtiğiniz
          ürün yerinde kalırken diğer iki kolon açıklamaya ve kayan tipografiye dönüşüyor.
          Görseller şimdilik aynı çekim — ürün başına gerçek fotoğraflar gelince ayrışacak.
        </p>
      </header>

      {/* koyu → kağıt eşiği, anasayfadaki ile aynı geçiş */}
      <DamaSeridi yukseklik={40} />

      <UrunVitrini />

      <div className="ka-alt">
        <a className="ka-link" href="/">← Anasayfaya dön</a>
        <a className="ka-link" href="/menu">Tüm menüyü gör →</a>
      </div>

      <Footer />
    </div>
  )
}
