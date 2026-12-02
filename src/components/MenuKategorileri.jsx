import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

/*
  MENÜ KATEGORİLERİ — Sandwiches / Snacks / Sweets
  Ana projeden (shokusandwichbar) alındı, 06.08.2026. Mekanik birebir: üst üste
  dizili dev başlıklar; aktif satırın İKİ YANINA eğik polaroid görseller kayarak
  girer.

  KAYNAKTAN İKİ SAPMA:
   1. DAMA ŞERİDİ ÇIKARILDI — işletme o deseni artık kullanmıyor. Aktif
      kategorinin tek işareti kendi rengi ve yanlarda açılan fotoğraflar.
   2. ZEMİN AÇIK — kaynakta koyuydu (--brand-ink). Açık zeminde aktif satır beyaz
      olamayacağı için vurgu ters çevrildi: pasif satırlar soluk bordo, aktif
      satır tam bordo. Fotoğraf gölgesi de siyahtan bordo tonuna alındı; beyaz
      zeminde siyah gölge kirli duruyordu.

  Dokunmatikte aktifliği fare değil SCROLL taşıyor: hover olayı dokunmatikte hiç
  tetiklenmediği için ekranın orta bandından geçen satır aktif oluyor.
*/

const KATEGORILER = [
  {
    isim: 'Sandwiches',
    href: '/menu#sandwiches',
    sol:  { src: '/sandwiches1.jpg', egim: -7 },
    sag:  { src: '/sandwiches2.jpg', egim:  6 },
  },
  {
    isim: 'Snacks',
    href: '/menu#snacks',
    sol:  { src: '/snacks1.jpg', egim:  8 },
    sag:  { src: '/snacks2.jpg', egim:  6 },
  },
  {
    isim: 'Sweets',
    href: '/menu#sweets',
    /* 02.12.2026: işletmenin kendi tiramisu fotoğrafları (1080x1350, webp). */
    sol:  { src: '/sweets1.webp', egim:  7 },
    sag:  { src: '/sweets2.webp', egim: -5 },
  },
]

export default function MenuKategorileri() {
  const [aktifKat, setAktifKat] = useState('Snacks')
  const satirRefs = useRef([])

  useEffect(() => {
    if (!window.matchMedia('(hover: none), (pointer: coarse)').matches) return

    const satirlar = satirRefs.current.filter(Boolean)
    if (!satirlar.length) return

    const gozlemci = new IntersectionObserver(
      (girisler) => {
        const giren = girisler.find((g) => g.isIntersecting)
        if (giren) setAktifKat(giren.target.dataset.kategori)
      },
      /* ekranın orta %10'luk bandı — satır oradan geçince aktif olur */
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )
    satirlar.forEach((s) => gozlemci.observe(s))
    return () => gozlemci.disconnect()
  }, [])

  return (
    <section className="mk-section">
      <style>{`
        .mk-section{
          position: relative;
          background: var(--brand-kagit);
          padding: clamp(5rem, 12vh, 9rem) 0;
          overflow: clip;
        }

        .mk-eyebrow{
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: .45em;
          text-transform: uppercase;
          color: var(--brand-bordo);
          text-align: center;
          margin: 0 0 clamp(2rem, 5vh, 3.5rem);
        }

        .mk-satir{
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: clamp(120px, 19vh, 250px);
        }

        .mk-baslik{
          position: relative;
          z-index: 2;
          display: inline-block;
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          text-transform: uppercase;
          font-size: clamp(2.4rem, 8vw, 7rem);
          line-height: .9;
          letter-spacing: -.02em;
          /* beyaz zeminde vurgu ters: pasif soluk, aktif tam bordo */
          color: rgb(var(--brand-bordo-rgb) / .26);
          text-decoration: none;
          white-space: nowrap;
          transition: color 420ms cubic-bezier(.22,1,.36,1),
                      transform 420ms cubic-bezier(.22,1,.36,1);
        }
        .mk-baslik:hover,
        .mk-baslik.aktif{
          color: var(--brand-bordo);
          transform: scale(1.015);
        }

        /* yanlardaki polaroidler */
        .mk-foto{
          position: absolute;
          top: 50%;
          z-index: 1;
          width: clamp(150px, 18vw, 290px);
          aspect-ratio: 35 / 45;
          border-radius: 4px;
          object-fit: cover;
          box-shadow: 0 26px 50px -18px rgb(var(--brand-bordo-rgb) / .38);
          opacity: 0;
          pointer-events: none;
          will-change: transform, opacity;
          transition: opacity 550ms cubic-bezier(.22,1,.36,1),
                      transform 600ms cubic-bezier(.22,1,.36,1);
        }
        .mk-foto-sol { left:  clamp(1.5rem, 4vw, 5rem);  transform: translate(-44px,-50%) rotate(var(--egim)) scale(.9); }
        .mk-foto-sag { right: clamp(1.5rem, 4vw, 5rem);  transform: translate( 44px,-50%) rotate(var(--egim)) scale(.9); }

        .mk-baslik:hover ~ .mk-foto-sol,
        .mk-baslik:hover ~ .mk-foto-sag,
        .mk-foto.aktif {
          opacity: 1;
          transform: translate(0,-50%) rotate(var(--egim)) scale(1);
        }

        @media (max-width: 767px){
          .mk-foto{ display: none; }
          .mk-satir{ min-height: clamp(92px, 14vh, 150px); }
          /* Parmak basınca anında geri bildirim: hover yok, :active var. */
          .mk-baslik:active{ color: var(--brand-bordo); }
          /* Satırın tamamı dokunma hedefi olsun — dev yazının etrafındaki
             boşluğa denk gelen dokunuşlar da linke gitsin. */
          .mk-baslik{ padding: .35em 0; }
        }
        @media (prefers-reduced-motion: reduce){
          .mk-baslik, .mk-foto{ transition-duration: 1ms; }
        }
      `}</style>

      {/* Etiket "Menü" değil "Tüm menü": anasayfada bu bölümden önce zaten bir
          ürün vitrini (StackedMenuCards) var ve o da menüye çıkıyor. İkisi aynı
          şeyi iki kez söylemesin diye bu bölüm vitrin değil, menünün dizini
          olarak konumlandı — huninin son adımı. */}
      <p className="mk-eyebrow">✦&nbsp;&nbsp;Tüm menü&nbsp;&nbsp;✦</p>

      {KATEGORILER.map((kat, i) => {
        const isAktif = kat.isim === aktifKat
        return (
          <div
            className="mk-satir"
            key={kat.isim}
            data-kategori={kat.isim}
            ref={(el) => { satirRefs.current[i] = el }}
            onMouseEnter={() => setAktifKat(kat.isim)}
          >
            {/* lang="en": belge lang="tr" olduğu için text-transform:uppercase
                küçük "i"yi "İ" yapıyordu (SANDWİCHES). Kategori adları İngilizce. */}
            <Link className={`mk-baslik${isAktif ? ' aktif' : ''}`} to={kat.href} lang="en">
              {kat.isim}
            </Link>

            <img
              className={`mk-foto mk-foto-sol${isAktif ? ' aktif' : ''}`}
              src={kat.sol.src}
              alt=""
              loading="lazy"
              style={{ '--egim': `${kat.sol.egim}deg` }}
            />
            <img
              className={`mk-foto mk-foto-sag${isAktif ? ' aktif' : ''}`}
              src={kat.sag.src}
              alt=""
              loading="lazy"
              style={{ '--egim': `${kat.sag.egim}deg` }}
            />
          </div>
        )
      })}
    </section>
  )
}
