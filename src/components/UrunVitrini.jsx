import { useState } from 'react'

/*
  ÜRÜN VİTRİNİ — Kaynak: component-havuzu-main-2 / components/sections/TheOneBurgerViewer.tsx
  (orijinali theoneburgerbcn.com'un BurgersViewer bölümü)

  NE İÇİN VAR: Anasayfadaki OneCikanlar (menü tabelası) bölümüne ALTERNATİF sunum.
  Anasayfaya bağlı DEĞİL — yalnız /kategori-alternatif sayfasından açılıyor.
  Müşteri onaylarsa OneCikanlar'ın yerine geçebilir.

  Mekanik (kaynaktan birebir): 3 kolonluk grid. Hover yokken üç ürün yan yana.
  Bir kolona girilince o ürün yerinde kalır, diğer iki kolon rol değiştirir →
  biri açıklama paneli, biri kayan tipografi (marquee) paneli olur. Ürün
  görseli hover'da scale(1.25) ile yaklaşır. Pointer konumu grid genişliğine
  bölünerek hesaplanıyor; kolonlar yeniden dizilse de hover takip ediyor.

  PALET UYARLAMASI:
   · Kaynaktaki #efefef gri zemin → marka kağıdı (--brand-kagit). Ürün
     çekimlerinin fon rengiyle aynı ton, görsel zemine dikişsiz oturuyor.
   · Kaynaktaki #ef3205 turuncu marquee paneli → marka bordosu.
   · Kaynağın Kunst fontları → marka font stack'i (display + body).

  GÖRSEL: üç ürün de şimdilik /gorsel10.jpg (menu_tasarimi/Gorsel10.jpg).
  DİKKAT (06.08.2026): o görselin zemini krem (#F7E4DD) ve sitenin kağıt tonu
  artık DÜZ BEYAZ. Bu bölüm bir yerde kullanılacaksa görselin zemini beyaza
  çekilmeli, yoksa fotoğrafın krem kutusu zeminin üstünde görünür.
  Ürün başına gerçek çekim gelince URUNLER[].gorsel alanları ayrışacak.
*/

const GORSEL = '/gorsel10.jpg'

const URUNLER = [
  {
    id: 'tavuk',
    no: 'No 9',
    ad: 'Çıtır Tavuk',
    fiyat: '550',
    gorsel: GORSEL,
    alt: 'Çıtır tavuk sandviç',
    aciklama: '150 gr Moğol usulü kızarmış tavuk, mor coleslaw ve sriracha mayonez. Çıtırlığı masaya kadar dayanır.',
    kelimeler: ['Çıtır', 'Coleslaw', 'Sriracha', 'Marul'],
  },
  {
    id: 'bonfile',
    no: 'No 6',
    ad: 'Dana Bonfile',
    fiyat: '810',
    gorsel: GORSEL,
    alt: 'Dana bonfile sandviç',
    aciklama: '130 gr dana bonfile, demi-glace ve chimichurri. Menünün en çok sipariş edilen kalemi, sebepsiz değil.',
    kelimeler: ['Bonfile', 'Demi-glace', 'Chimichurri', 'Mozzarella'],
  },
  {
    id: 'smash',
    no: 'No 3',
    ad: 'Trüflü Smash',
    fiyat: '660',
    gorsel: GORSEL,
    alt: 'Trüflü smash sandviç',
    aciklama: '150 gr smash köfte, el yapımı trüf mayonez, çıtır soğan ve stracciatella. Ağır top.',
    kelimeler: ['Smash', 'Trüf', 'Çıtır soğan', 'Stracciatella'],
  },
]

function UrunKarti({ urun, aktif, onEnter }) {
  return (
    <article
      className="uv-kart"
      onMouseEnter={onEnter}
      onFocus={onEnter}
      tabIndex={0}
      aria-label={urun.ad}
    >
      <img
        className={`uv-foto${aktif ? ' aktif' : ''}`}
        src={urun.gorsel}
        alt={urun.alt}
        loading="lazy"
        draggable={false}
      />
      {/* lang="en" değil: ürün adları Türkçe — "İ" doğru çıksın diye uppercase yok */}
      <p className="uv-etiket font-display">
        <span className="uv-no">{urun.no}</span>
        {urun.ad}.
      </p>
    </article>
  )
}

function AciklamaPaneli({ urun }) {
  return (
    <article className="uv-aciklama" key={`ac-${urun.id}`}>
      <p className="font-display">{urun.aciklama}</p>
      <span className="uv-fiyat font-display">{urun.fiyat}<i>₺</i></span>
    </article>
  )
}

function KayanPanel({ urun }) {
  const satir = [...urun.kelimeler, ...urun.kelimeler, ...urun.kelimeler]
  return (
    <article className="uv-kayan" key={`ky-${urun.id}`} aria-hidden="true">
      <div className="uv-ray sola font-display">
        {satir.map((k, i) => <span key={`a-${k}-${i}`}>{k}</span>)}
      </div>
      <div className="uv-ray saga font-display">
        {satir.map((k, i) => <span key={`b-${k}-${i}`}>{k}</span>)}
      </div>
      <div className="uv-ray sola kucuk font-display">
        {satir.map((k, i) => <span key={`c-${k}-${i}`}>{k}</span>)}
      </div>
    </article>
  )
}

export default function UrunVitrini() {
  const [aktif, setAktif] = useState(null)

  /* Kolonlar rol değiştirdiği için mouseenter tek başına yetmiyor —
     pointer'ın grid içindeki x'i 3'e bölünüp hangi kolonda olduğu bulunuyor. */
  const pointerdanGuncelle = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const i = Math.max(0, Math.min(2, Math.floor(((e.clientX - r.left) / r.width) * 3)))
    const sonraki = URUNLER[i].id
    setAktif((o) => (o === sonraki ? o : sonraki))
  }

  const [u0, u1, u2] = URUNLER

  const hucreler = !aktif
    ? [
        <UrunKarti key={u0.id} urun={u0} aktif={false} onEnter={() => setAktif(u0.id)} />,
        <UrunKarti key={u1.id} urun={u1} aktif={false} onEnter={() => setAktif(u1.id)} />,
        <UrunKarti key={u2.id} urun={u2} aktif={false} onEnter={() => setAktif(u2.id)} />,
      ]
    : aktif === u0.id
      ? [
          <UrunKarti key={u0.id} urun={u0} aktif onEnter={() => setAktif(u0.id)} />,
          <AciklamaPaneli key={`${u0.id}-ac`} urun={u0} />,
          <KayanPanel key={`${u0.id}-ky`} urun={u0} />,
        ]
      : aktif === u1.id
        ? [
            <KayanPanel key={`${u1.id}-ky`} urun={u1} />,
            <UrunKarti key={u1.id} urun={u1} aktif onEnter={() => setAktif(u1.id)} />,
            <AciklamaPaneli key={`${u1.id}-ac`} urun={u1} />,
          ]
        : [
            <AciklamaPaneli key={`${u2.id}-ac`} urun={u2} />,
            <KayanPanel key={`${u2.id}-ky`} urun={u2} />,
            <UrunKarti key={u2.id} urun={u2} aktif onEnter={() => setAktif(u2.id)} />,
          ]

  return (
    <section className="uv-section" aria-label="Ürün vitrini">
      <style>{`
        .uv-section {
          width: 100%;
          padding: clamp(2.5rem, 5vw, 5rem) 0;
          background: var(--brand-kagit);
          color: var(--brand-ink);
          overflow: clip;
        }

        .uv-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          width: 100%;
          border-top: 2px solid var(--brand-bordo);
          border-bottom: 2px solid var(--brand-bordo);
          background: var(--brand-kagit);
        }
        .uv-grid > * + * { border-left: 2px solid var(--brand-bordo); }

        .uv-kart, .uv-aciklama, .uv-kayan {
          position: relative;
          aspect-ratio: 1 / 1;
          min-width: 0;
          overflow: hidden;
          background: var(--brand-kagit);
        }

        .uv-kart { cursor: pointer; outline: none; }

        /* Kaynakta object-fit:cover — burger PNG'leri kareyi dolduruyordu ve etiket
           görselin üstünde yaşıyordu. Bizim çekimde sandviç kareyi taşırıp ürün adını
           yutuyordu; contain + alttan cömert padding ile görsel küçültüldü, altta
           etikete ait temiz bir kağıt şeridi kaldı. */
        .uv-foto {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          box-sizing: border-box;
          padding: clamp(1rem, 2.4vw, 2.6rem)
                   clamp(1rem, 2.4vw, 2.6rem)
                   clamp(5rem, 9vw, 9.5rem);
          object-fit: contain;
          transform: scale(1);
          /* merkez değil biraz yukarısı — büyürken etiketin üstüne inmesin */
          transform-origin: 50% 42%;
          transition: transform 300ms ease-in-out;
          will-change: transform;
          user-select: none;
        }
        .uv-kart:hover .uv-foto,
        .uv-kart:focus-visible .uv-foto,
        .uv-foto.aktif { transform: scale(1.08); }

        .uv-etiket {
          position: absolute;
          right: clamp(1.25rem, 3.1vw, 5rem);
          bottom: clamp(1rem, 2.15vw, 3rem);
          z-index: 2;
          margin: 0;
          font-size: clamp(1.6rem, 2.4vw, 3.4rem);
          line-height: 1;
          text-align: right;
          text-transform: uppercase;
          letter-spacing: -0.01em;
          user-select: none;
        }
        /* ürün numarası — etiketin üstünde küçük, bordo */
        .uv-no {
          display: block;
          font-size: 0.42em;
          letter-spacing: 0.24em;
          color: var(--brand-bordo);
          margin-bottom: 0.55em;
        }

        .uv-aciklama {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          justify-content: flex-end;
          gap: clamp(0.75rem, 1.4vw, 1.4rem);
          padding: clamp(1.5rem, 4.2vw, 5rem);
          text-align: right;
        }
        .uv-aciklama p {
          max-width: 18ch;
          margin: 0;
          font-size: clamp(1.05rem, 1.9vw, 2.6rem);
          line-height: 1.12;
          text-transform: uppercase;
          letter-spacing: -0.01em;
          animation: uv-aciklama-gir 850ms cubic-bezier(.22, 1, .36, 1) both;
        }
        .uv-fiyat {
          font-size: clamp(1.2rem, 2vw, 2.4rem);
          color: var(--brand-bordo);
          animation: uv-aciklama-gir 850ms cubic-bezier(.22, 1, .36, 1) 90ms both;
        }
        .uv-fiyat i { font-style: normal; font-size: 0.5em; opacity: .6; margin-left: 3px; }

        .uv-kayan {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: clamp(1rem, 2vw, 2.2rem);
          background: var(--brand-bordo);
          color: var(--brand-white);
        }
        .uv-ray {
          display: flex;
          width: max-content;
          gap: clamp(1.5rem, 3vw, 4rem);
          font-size: clamp(2.4rem, 4.6vw, 6rem);
          line-height: 0.85;
          white-space: nowrap;
          text-transform: uppercase;
          animation: uv-marquee-sol 12s linear infinite;
          will-change: transform;
        }
        .uv-ray.saga { animation-name: uv-marquee-sag; }
        .uv-ray.kucuk {
          font-size: clamp(1.3rem, 2.6vw, 3.6rem);
          color: var(--brand-ink);
        }
        .uv-ray span { display: inline-block; }

        @keyframes uv-aciklama-gir {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: none; }
        }
        @keyframes uv-marquee-sol {
          from { transform: translateX(0); }
          to   { transform: translateX(-33.333%); }
        }
        @keyframes uv-marquee-sag {
          from { transform: translateX(-33.333%); }
          to   { transform: translateX(0); }
        }

        @media (max-width: 767px) {
          .uv-grid {
            grid-template-columns: 1fr;
            border-left: 2px solid var(--brand-bordo);
            border-right: 2px solid var(--brand-bordo);
          }
          .uv-grid > * + * { border-left: 0; border-top: 2px solid var(--brand-bordo); }
          .uv-kart, .uv-aciklama, .uv-kayan { aspect-ratio: 1.15 / 1; }
        }

        @media (prefers-reduced-motion: reduce) {
          .uv-foto { transition-duration: 1ms; }
          .uv-ray { animation: none; }
          .uv-aciklama p, .uv-fiyat { animation: none; }
        }
      `}</style>

      <div
        className="uv-grid"
        onPointerMove={pointerdanGuncelle}
        onPointerLeave={() => setAktif(null)}
      >
        {hucreler}
      </div>
    </section>
  )
}
