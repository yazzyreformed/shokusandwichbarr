/*
  MENÜ KATEGORİLERİ — Kaynak: component-havuzu-main-2 / components/sections/SingleFinMenu.tsx
  Mekanik birebir: üst üste dizili dev başlıklar; imleç bir başlığa gelince başlık accent
  rengine döner ve İKİ YANINA eğik polaroid görseller kayarak girer. Saf CSS hover
  (`.mk-baslik:hover ~ .mk-foto`) — JS yok, tepki anında.

  VİBE UYARLAMASI:
   · Young Serif → Cy Grotesk Grand (sitenin display fontu), uppercase.
   · Zeytin yeşili/krem palet → krem zemin + kömür siyahı başlık + bordo accent.
   · Kaynaktaki DALGALI ÇİZGİ atıldı (kullanıcı: "siteni vibe'ını bozar"). Yerine markanın
     kendi malzemesi: servis kağıdının KIRMIZI-BEYAZ DAMA şeridi. Aynı mekanik
     (scaleX .6→1 + opacity), bambaşka karakter.
*/

const KATEGORILER = [
  {
    isim:  'Sandwiches',
    href:  '/menu#sandwiches',
    sol:   { src: '/images/4.jpg', egim: -7 },
    sag:   { src: '/images/1.jpg', egim:  6 },
  },
  {
    isim:  'Snacks',
    href:  '/menu#snacks',
    sol:   { src: '/images/2.jpg', egim:  8 },
    sag:   { src: '/images/3.jpg', egim:  6 },
  },
  {
    isim:  'Sweets',
    href:  '/menu#sweets',
    sol:   { src: '/images/ekmek.jpg',  egim:  7 },
    sag:   { src: '/thestage/3.jpg',    egim: -5 },
  },
]

export default function MenuKategorileri() {
  return (
    <section className="mk-section">
      <style>{`
        .mk-section{
          position: relative;
          background: var(--color-light);
          padding: clamp(5rem, 12vh, 9rem) 0;
          overflow: clip;
        }

        .mk-eyebrow{
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: .45em;
          text-transform: uppercase;
          color: var(--color-accent);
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
          color: #150C0C;
          text-decoration: none;
          white-space: nowrap;
          transition: color 420ms cubic-bezier(.22,1,.36,1),
                      transform 420ms cubic-bezier(.22,1,.36,1);
        }
        .mk-baslik:hover{
          color: var(--color-accent);
          transform: scale(1.015);
        }

        /* DAMA ŞERİDİ — dalgalı çizginin yerine geçen marka malzemesi.
           Servis kağıdının deseni: 12px'lik bordo/krem kareler. */
        .mk-dama{
          position: absolute;
          left: 50%;
          bottom: -.42em;
          width: clamp(140px, 66%, 300px);
          height: 22px;                       /* 2 sıra 11px kare — küçükken noktalı çizgi gibi okunuyor */
          background:
            repeating-conic-gradient(var(--color-accent) 0% 25%, #FFFFFF 0% 50%) 0 0 / 22px 22px;
          transform: translateX(-50%) scaleX(.6);
          opacity: 0;
          pointer-events: none;
          transition: opacity 380ms ease,
                      transform 500ms cubic-bezier(.22,1,.36,1);
        }
        .mk-baslik:hover .mk-dama{
          opacity: 1;
          transform: translateX(-50%) scaleX(1);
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
          box-shadow: 0 26px 50px -18px rgba(21,12,12,.5);
          opacity: 0;
          pointer-events: none;
          will-change: transform, opacity;
          transition: opacity 550ms cubic-bezier(.22,1,.36,1),
                      transform 600ms cubic-bezier(.22,1,.36,1);
        }
        .mk-foto-sol { left:  clamp(1.5rem, 4vw, 5rem);  transform: translate(-44px,-50%) rotate(var(--egim)) scale(.9); }
        .mk-foto-sag { right: clamp(1.5rem, 4vw, 5rem);  transform: translate( 44px,-50%) rotate(var(--egim)) scale(.9); }

        .mk-baslik:hover ~ .mk-foto-sol,
        .mk-baslik:hover ~ .mk-foto-sag{
          opacity: 1;
          transform: translate(0,-50%) rotate(var(--egim)) scale(1);
        }

        @media (max-width: 767px){
          .mk-foto{ display: none; }
          .mk-satir{ min-height: clamp(92px, 14vh, 150px); }
        }
        @media (prefers-reduced-motion: reduce){
          .mk-baslik, .mk-dama, .mk-foto{ transition-duration: 1ms; }
        }
      `}</style>

      <p className="mk-eyebrow">✦&nbsp;&nbsp;Menü&nbsp;&nbsp;✦</p>

      {KATEGORILER.map((kat) => (
        <div className="mk-satir" key={kat.isim}>
          {/* lang="en": belge lang="tr" olduğu için text-transform:uppercase
              küçük "i"yi "İ" yapıyordu (SANDWİCHES). Kategori adları İngilizce. */}
          <a className="mk-baslik" href={kat.href} lang="en">
            {kat.isim}
            <span className="mk-dama" aria-hidden="true" />
          </a>

          <img
            className="mk-foto mk-foto-sol"
            src={kat.sol.src}
            alt=""
            loading="lazy"
            style={{ '--egim': `${kat.sol.egim}deg` }}
          />
          <img
            className="mk-foto mk-foto-sag"
            src={kat.sag.src}
            alt=""
            loading="lazy"
            style={{ '--egim': `${kat.sag.egim}deg` }}
          />
        </div>
      ))}
    </section>
  )
}
