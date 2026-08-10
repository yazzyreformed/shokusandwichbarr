import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

/*
  404 — eskiden tanımsız bir adres açıldığında (ör. /menü, eski bir link)
  Routes hiçbir şey eşleştirmiyordu ve ziyaretçi bomboş siyah bir sayfada
  kalıyordu; navbar bile yoktu, siteye dönüş yolu kapalıydı.
*/

export default function Bulunamadi() {
  return (
    <>
      <style>{`
        .yok-sayfa{
          display: flex;
          min-height: 100svh;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 22px;
          padding: 140px 32px 90px;
          background: var(--brand-ink);
          color: var(--brand-kagit);
          text-align: center;
        }
        .yok-kod{
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          font-size: clamp(84px, 22vw, 200px);
          line-height: .82;
          letter-spacing: -.04em;
          color: var(--brand-bordo);
        }
        .yok-baslik{
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          font-size: clamp(26px, 6vw, 44px);
          line-height: 1.05;
          text-transform: uppercase;
        }
        .yok-metin{
          max-width: 44ch;
          font-size: clamp(15px, 3.6vw, 17px);
          line-height: 1.6;
          color: rgb(var(--brand-kagit-rgb) / .72);
        }
        .yok-linkler{
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          justify-content: center;
          margin-top: 10px;
        }
        .yok-linkler a{
          display: inline-flex;
          min-height: 48px;          /* mobilde dokunma hedefi */
          align-items: center;
          padding: 0 24px;
          border: 1px solid rgb(var(--brand-kagit-rgb) / .5);
          border-radius: 999px;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .12em;
          text-transform: uppercase;
          text-decoration: none;
          color: var(--brand-kagit);
          transition: background-color .2s ease, color .2s ease;
        }
        .yok-linkler a:hover{
          background: var(--brand-kagit);
          color: var(--brand-ink);
        }
      `}</style>

      <Navbar />

      <main className="yok-sayfa">
        <p className="yok-kod" aria-hidden="true">404</p>
        <h1 className="yok-baslik">Bu sandviç menüde yok</h1>
        <p className="yok-metin">
          Aradığın sayfayı bulamadık — adres değişmiş ya da hiç var olmamış
          olabilir. Aşağıdan devam edebilirsin.
        </p>
        <div className="yok-linkler">
          <Link to="/">Anasayfa</Link>
          <Link to="/menu">Menü</Link>
          <Link to="/iletisim">İletişim</Link>
        </div>
      </main>

      <Footer />
    </>
  )
}
