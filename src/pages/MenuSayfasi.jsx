import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import MenuBasligi from '../components/MenuBasligi'
import { IKONLAR } from '../components/Ikonlar'

/*
  MENÜ SAYFASI — konsept "NUMARA"

  Çekirdek fikir: bu markanın sandviçlerinin adı yok, numarası var (NO 1…NO 10).
  Menünün en tuhaf ve en akılda kalıcı yanı bu. Burada numara bir rozet değil,
  satırın ÇAPASI: dev rakam solda durur, ürün fotoğrafı rakamın üstüne biner.
  Satıra gelince satır bordoya döner, rakam içi boşalıp outline'a düşer, ürün büyür.

  ÇAPA DEVRİ — numarası olmayan kategorilerde (içecek, ekstra, yancı) dev yuvayı
  FİYAT doldurur. Böylece her satırda tek dev display elemanı olması grameri korunur;
  o kategorilerde en işe yarar bilgi zaten fiyattır.

  YOĞUNLUĞA GÖRE YERLEŞİM — açıklaması olan kategoriler tam genişlik tek kolon
  ('satir'); seyrek kategoriler aynı satır dilinde ama çok kolon ('izgara'), yoksa
  satırın sağı boş kalıyor. Ekstralarda görsel yuvası hiç yok.

  Zemin: --brand-kagit (#F7E4DD) — ürün fotoğraflarının çekim zeminiyle aynı ton,
  arkaplansız görseller sayfaya dikişsiz otursun diye. Site geneli koyu; menü
  sayfasının kağıda dönmesi basılı tepsi menüsüne bilinçli bir selam.

  Veri kaynağı: işletmenin basılı tepsi menüsü, 23.06.2026 tarihli sürüm.
*/

const GORSEL = '/menu/urun-placeholder.jpg'   // geçici — her ürün için ayrı çekim gelecek

const YANINDA_STD = 'Karpuz, kavun, jalapeño çıtırı ve shot turşu suyu.'

const MENU = [
  {
    id: 'sandwiches',
    baslik: 'SANDWICHES',
    yerlesim: 'satir',
    gorsel: GORSEL,
    urunler: [
      { no: '01', etiket: 'NO 1',  ana: '150 gr Sucuk Köfte',    fiyat: '610', gorsel: GORSEL, aciklama: 'Acı çilek reçeli, köz biber ve patlıcan salatası, stracciatella peyniri.', yaninda: YANINDA_STD, rozet: 'ACI' },
      { no: '02', etiket: 'NO 2',  ana: '150 gr Smash Köfte',    fiyat: '690', gorsel: GORSEL, aciklama: 'El yapımı aioli sos, dana bacon, double cheddar peyniri ve karamelize soğan.', yaninda: YANINDA_STD },
      { no: '03', etiket: 'NO 3',  ana: '150 gr Smash Köfte',    fiyat: '660', gorsel: GORSEL, aciklama: 'El yapımı trüf mayonez, çıtır soğan, kremalı mantar sos ve stracciatella peyniri.', yaninda: YANINDA_STD },
      { no: '04', etiket: 'NO 4',  ana: '150 gr Smash Köfte',    fiyat: '650', gorsel: GORSEL, aciklama: 'Double cheddar peyniri, ballı jalapeño mayonez ve jalapeño çıtırı.', yaninda: YANINDA_STD, rozet: 'ACI' },
      { no: '05', etiket: 'NO 5',  ana: '130 gr Beef Sando',     fiyat: '890', gorsel: GORSEL, aciklama: 'Café de Paris sos.', yaninda: 'Patates Kızartması' },
      { no: '06', etiket: 'NO 6',  ana: '130 gr Dana Bonfile',   fiyat: '810', gorsel: GORSEL, aciklama: 'Demi-glace sos, chimichurri sos, mozzarella peyniri ve aioli sos.', yaninda: YANINDA_STD },
      { no: '07', etiket: 'NO 7',  ana: '130 gr Dana Bonfile',   fiyat: '810', gorsel: GORSEL, aciklama: 'Peynir dip sos ve acı chili biberi.', yaninda: YANINDA_STD },
      { no: '08', etiket: 'NO 8',  ana: '150 gr Kızarmış Tavuk', fiyat: '550', gorsel: GORSEL, aciklama: 'Sezar sos, Yedikule marulu, kırmızı marul ve stracciatella peyniri.', yaninda: YANINDA_STD, rozet: 'ACI' },
      { no: '09', etiket: 'NO 9',  ana: '150 gr Kızarmış Tavuk', fiyat: '550', gorsel: GORSEL, aciklama: 'Mor coleslaw, sriracha mayonez ve Yedikule marulu.', yaninda: YANINDA_STD },
      { no: '10', etiket: 'NO 10', ana: '150 gr Falafel',        fiyat: '490', gorsel: GORSEL, aciklama: 'Pancar mayonez, Yedikule marulu ve pekmezli mayonez.', yaninda: YANINDA_STD, rozet: 'VEGETARIAN' },
      /* KIDS MENÜ'nün numarası yok — çapa yuvasını kendi adı dolduruyor */
      { no: 'KIDS', kucukCapa: true, etiket: 'KIDS MENÜ', ana: '100 gr Köfte', fiyat: '490', gorsel: GORSEL, aciklama: 'Cheddar peyniri, pembe domates ve Yedikule marulu.', yaninda: 'Patates Kızartması' },
    ],
  },
  {
    /* Basılı menüde "YANCILAR" */
    id: 'yancilar',
    baslik: 'YANCILAR',
    yerlesim: 'izgara',
    kolon: 2,
    gorsel: GORSEL,
    urunler: [
      { ana: 'Sade Patates Kızartması',            fiyat: '190', gorsel: GORSEL },
      { ana: 'Trüf Parmesanlı Patates Kızartması', fiyat: '280', gorsel: GORSEL },
      { ana: 'Türk işi Patates Kızartması',        fiyat: '275', gorsel: GORSEL },
      { ana: 'Sebze Tempura',                      fiyat: '225', gorsel: GORSEL },
      { ana: 'Corn Tempura', aciklama: 'Teriyaki ve Lime Mayonez ile', fiyat: '225', gorsel: GORSEL },
    ],
  },
  {
    /* Basılı menüde "İÇECEKLER" */
    id: 'icecekler',
    baslik: 'İÇECEKLER',
    yerlesim: 'izgara',
    kolon: 3,
    gorsel: GORSEL,
    urunler: [
      { ana: 'Özerhisar Ayran',  fiyat: '100', gorsel: GORSEL },
      { ana: 'Fesleğenli Ayran', fiyat: '105', gorsel: GORSEL },
      { ana: 'Coca-Cola',        fiyat: '100', gorsel: GORSEL },
      { ana: 'Fanta',            fiyat: '100', gorsel: GORSEL },
      { ana: 'Fuse Tea',         fiyat: '100', gorsel: GORSEL },
      { ana: 'Tunç Gazozu',      fiyat: '100', gorsel: GORSEL },
      { ana: 'Sprite',           fiyat: '100', gorsel: GORSEL },
      { ana: 'Soda',             fiyat: '75',  gorsel: GORSEL },
      { ana: 'Su',               fiyat: '60',  gorsel: GORSEL },
    ],
  },
  {
    /* Tek ürün — basılı menüde de dev bir banttır, o hakkı burada da alıyor */
    id: 'tatli',
    baslik: 'TATLI',
    yerlesim: 'bant',
    gorsel: GORSEL,
    urunler: [
      { ana: 'TIRAMISU', altbilgi: ['ALKOLLÜ', 'ALKOLSÜZ'], fiyat: '450', gorsel: GORSEL },
    ],
  },
  {
    /* Basılı menüde "EKSTRALAR" — sos listesi, görsel yuvası yok */
    id: 'ekstralar',
    baslik: 'EKSTRALAR',
    yerlesim: 'izgara',
    kolon: 3,
    gorselsiz: true,
    /* Ekstralar sos ve porsiyon eklemesi — ürün fotoğrafı olmayacak.
       Rayda kılavuzun kendi ikon setinden çatal-kaşık-bıçak kullanılıyor. */
    gorsel: null,
    ikon: 'catalKasik',
    urunler: [
      { ana: 'Burger Köftesi',                   fiyat: '150' },
      { ana: 'Cheddar Peyniri',                  fiyat: '35'  },
      { ana: 'Dana Bacon',                       fiyat: '75'  },
      { ana: 'El Yapımı Aioli Sos',              fiyat: '35'  },
      { ana: 'El Yapımı Sriracha Sos',           fiyat: '35'  },
      { ana: 'El Yapımı Trüflü Mayonez',         fiyat: '35'  },
      { ana: 'El Yapımı Chili Confit Aioli Sos', fiyat: '35'  },
      { ana: 'Dörtlü Sos Tabağı',                fiyat: '100' },
      { ana: 'Peynir Dip Sos',                   fiyat: '50'  },
    ],
  },
]

/* ── Kategori rayı ───────────────────────────────────────────────────── */
function KategoriRayi({ aktif, sec }) {
  return (
    <nav className="mn-ray" aria-label="Menü kategorileri">
      {MENU.map((k) => {
        /* Fotoğrafı olmayan kategori marka ikon setine düşer (kılavuz s.24-25) */
        const Ikon = !k.gorsel && k.ikon ? IKONLAR[k.ikon] : null
        return (
          <button
            key={k.id}
            type="button"
            onClick={() => sec(k.id)}
            className={`mn-ray-item${k.id === aktif ? ' on' : ''}`}
            aria-current={k.id === aktif ? 'true' : undefined}
          >
            {Ikon
              ? <span className="mn-ray-ikon"><Ikon size={52} /></span>
              : <img src={k.gorsel} alt="" loading="lazy" />}
            {/* lang="en": belge lang="tr", uppercase küçük "i"yi "İ" yapıyor */}
            <span className="ad" lang="en">{k.baslik}</span>
          </button>
        )
      })}
    </nav>
  )
}

/* ── Tam genişlik satır — açıklaması olan kategoriler ─────────────────── */
function SatirListesi({ urunler }) {
  return (
    <div className="mn-satirlar">
      {urunler.map((u, i) => (
        <article className="mn-satir" key={u.etiket ?? u.ana}>
          <div className={`mn-capa${u.kucukCapa ? ' kucuk' : ''}`}>
            {u.no ?? `${u.fiyat}₺`}
          </div>

          <img className="mn-urun" src={u.gorsel} alt={u.ana} loading={i < 3 ? 'eager' : 'lazy'} />

          <div className="mn-metin">
            <h3 className="mn-ana">
              {u.ana}
              {u.rozet && <span className="mn-rozet">{u.rozet}</span>}
            </h3>
            {u.aciklama && <p className="mn-aciklama">{u.aciklama}</p>}
            {u.yaninda && <p className="mn-yaninda">Yanında: {u.yaninda}</p>}
          </div>

          <div className="mn-fiyat">{u.fiyat}₺</div>
        </article>
      ))}
    </div>
  )
}

/* ── Çok kolon — seyrek kategoriler ───────────────────────────────────── */
function IzgaraListesi({ urunler, kolon, gorselsiz }) {
  return (
    <div
      className={`mn-izgara${gorselsiz ? ' gorselsiz' : ''}`}
      style={{ '--kolon': kolon }}
    >
      {urunler.map((u) => (
        <article className="mn-hucre" key={u.ana}>
          <div className="mn-capa kucuk">{u.fiyat}₺</div>
          {!gorselsiz && <img className="mn-urun" src={u.gorsel} alt={u.ana} loading="lazy" />}
          <div className="mn-metin">
            <h3 className="mn-ana">{u.ana}</h3>
            {u.aciklama && <p className="mn-aciklama">{u.aciklama}</p>}
          </div>
        </article>
      ))}
    </div>
  )
}

/* ── Tek ürünlük bant — tatlı ─────────────────────────────────────────── */
function UrunBandi({ urun }) {
  return (
    <div className="mn-bant">
      <img className="mn-bant-urun" src={urun.gorsel} alt={urun.ana} loading="lazy" />
      <h3 className="mn-bant-ad" lang="en">{urun.ana}</h3>
      <div className="mn-bant-alt">
        {urun.altbilgi.map((s) => <span key={s}>{s}</span>)}
      </div>
      <div className="mn-bant-fiyat">{urun.fiyat}₺</div>
    </div>
  )
}

/* ── Sayfa ────────────────────────────────────────────────────────────── */
export default function MenuSayfasi() {
  const [aktif, setAktif] = useState('sandwiches')
  const kategori = MENU.find((k) => k.id === aktif)

  return (
    <>
      {/* Sayfayı saran bordo çerçeve — site geneliyle aynı */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed', inset: 0,
          borderTop:   '25px solid #773636',
          borderLeft:  '25px solid #773636',
          borderRight: '25px solid #773636',
          zIndex: 9999, pointerEvents: 'none',
        }}
      />

      <style>{`
        .mn-sayfa{
          background: var(--brand-kagit);
          min-height: 100vh;
          /* clip (hidden değil) — hidden scroll container yaratıp sticky'yi bozuyor.
             Olmazsa fixed navbar dar ekranda sayfayı yatay kaydırıyor. */
          overflow-x: clip;
          /* padding — margin DEĞİL: .mn-dama'ya margin-top verilirse
             collapse olup kağıt zeminin dışına taşıyor, üstte koyu şerit kalıyor */
          padding-top: 96px;
          padding-bottom: clamp(3rem, 8vh, 6rem);
        }

        /* ── dama geçiş şeridi ──
           Basılı menünün kenar şeridiyle aynı malzeme: 2 sıra × 22px bordo kare.
           Navbar ile içerik arasındaki eşik. */
        .mn-dama{
          height: 44px;
          background-color: var(--brand-kagit);
          background-image: repeating-conic-gradient(
            var(--brand-bordo) 0% 25%, transparent 0% 50%);
          background-size: 44px 44px;
        }

        /* ── kategori rayı ── */
        .mn-ray{
          display: flex;
          justify-content: center;
          gap: 6px;
          padding: clamp(1.2rem, 3vh, 2rem) 1.9rem 0;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .mn-ray::-webkit-scrollbar{ display: none; }
        .mn-ray-item{
          flex: 0 0 auto;
          width: 132px;
          padding: 10px 6px 12px;
          border: none;
          border-radius: 4px;
          background: transparent;
          cursor: pointer;
          text-align: center;
          transition: background 220ms ease;
        }
        .mn-ray-item img{
          width: 66px; height: 66px;
          object-fit: contain;
          display: block; margin: 0 auto 6px;
          transition: transform 260ms cubic-bezier(.22,1,.36,1);
        }
        /* fotoğrafı olmayan kategori — marka ikon seti, fotoğrafla aynı yuvada */
        .mn-ray-ikon{
          width: 66px; height: 66px;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 6px;
          color: var(--brand-bordo);
          transition: transform 260ms cubic-bezier(.22,1,.36,1), color 220ms ease;
        }
        .mn-ray-item:hover .mn-ray-ikon{ transform: translateY(-4px) scale(1.06); }
        .mn-ray-item.on .mn-ray-ikon{ color: var(--brand-white); }
        .mn-ray-item .ad{
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          font-size: 10.5px; letter-spacing: .09em;
          color: var(--brand-bordo);
          transition: color 220ms ease;
        }
        .mn-ray-item:hover img{ transform: translateY(-4px) scale(1.06); }
        .mn-ray-item.on{ background: var(--brand-bordo); }
        .mn-ray-item.on .ad{ color: var(--brand-white); }

        /* ── ortak gövde ── */
        .mn-govde{
          max-width: 1100px;
          margin: 0 auto;
          /* yan boşluğun tabanı 25px'lik sabit bordo çerçeveden BÜYÜK olmalı —
             çerçeve içeriğin üstüne çiziliyor, altında kalan yazıyı kırpıyor */
          padding: clamp(1rem, 3vh, 2rem) clamp(1.9rem, 4vw, 2.2rem) 0;
        }

        /* ── ÇAPA — satırın dev display elemanı ── */
        .mn-capa{
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          font-size: clamp(3rem, 6vw, 5.75rem);
          line-height: .78;
          letter-spacing: -.04em;
          color: var(--brand-bordo);
          flex: 0 0 auto;
          transition: color 240ms ease, -webkit-text-stroke-color 240ms ease;
        }
        .mn-capa.kucuk{ font-size: clamp(1.6rem, 3vw, 2.5rem); letter-spacing: -.02em; }

        /* ── tam genişlik satırlar ── */
        .mn-satirlar{ border-top: 2px solid var(--brand-bordo); }
        .mn-satir{
          position: relative;
          display: flex;
          align-items: center;
          gap: clamp(1rem, 2.5vw, 1.7rem);
          padding: .6rem clamp(.6rem, 2vw, 1.3rem);
          min-height: 132px;
          border-bottom: 2px solid var(--brand-bordo);
          transition: background 240ms ease;
        }
        .mn-satir .mn-capa{ width: 150px; }
        .mn-urun{
          width: clamp(112px, 13vw, 150px);
          flex: 0 0 auto;
          margin: -1rem 0;
          transform: rotate(-5deg);
          filter: drop-shadow(0 10px 18px rgba(21,12,12,.22));
          transition: transform 320ms cubic-bezier(.22,1,.36,1);
        }
        .mn-metin{ flex: 1 1 auto; min-width: 0; }
        .mn-ana{
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-weight: 700; font-size: clamp(.9rem, 1.4vw, 1rem);
          color: var(--brand-ink); margin: 0;
          transition: color 240ms ease;
        }
        .mn-aciklama{
          font-family: 'Courier New', Courier, monospace;
          font-style: italic; font-size: .8rem; line-height: 1.55;
          color: #6b4a4a; margin: .25rem 0 0;
          transition: color 240ms ease;
        }
        .mn-yaninda{
          font-family: 'Courier New', Courier, monospace;
          font-size: .68rem; color: #9b7f7f; margin: .45rem 0 0;
          transition: color 240ms ease;
        }
        .mn-rozet{
          display: inline-block; vertical-align: 2px; margin-left: .5rem;
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-weight: 700; font-size: .5rem; letter-spacing: .14em;
          background: var(--brand-bordo); color: var(--brand-white);
          padding: 2px 7px; border-radius: 20px;
          transition: background 240ms ease, color 240ms ease;
        }
        .mn-fiyat{
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          font-size: clamp(1.2rem, 2vw, 1.6rem);
          color: var(--brand-bordo); flex: 0 0 auto;
          transition: color 240ms ease;
        }

        /* hover: satır bordoya döner, rakam outline'a düşer, ürün büyür */
        @media (hover: hover){
          .mn-satir:hover{ background: var(--brand-bordo); }
          .mn-satir:hover .mn-capa{
            color: transparent;
            -webkit-text-stroke: 2px var(--brand-white);
          }
          .mn-satir:hover .mn-ana,
          .mn-satir:hover .mn-fiyat{ color: var(--brand-white); }
          .mn-satir:hover .mn-aciklama{ color: rgba(255,255,255,.82); }
          .mn-satir:hover .mn-yaninda{ color: rgba(255,255,255,.55); }
          .mn-satir:hover .mn-rozet{
            background: var(--brand-white); color: var(--brand-bordo);
          }
          .mn-satir:hover .mn-urun{ transform: rotate(-5deg) scale(1.14); }
        }

        /* ── çok kolon ızgara ── */
        .mn-izgara{
          display: grid;
          grid-template-columns: repeat(var(--kolon), minmax(0, 1fr));
          gap: 0 clamp(1rem, 3vw, 2rem);
          border-top: 2px solid var(--brand-bordo);
        }
        .mn-hucre{
          display: flex; align-items: center; gap: .9rem;
          padding: .9rem .3rem;
          border-bottom: 2px solid var(--brand-bordo);
          transition: background 220ms ease;
        }
        /* min-width — sabit width DEĞİL: "150₺" gibi üç haneli fiyatlar
           sabit yuvayı taşırıp ürün adının üstüne biniyordu */
        .mn-hucre .mn-capa{
          width: auto;
          min-width: 92px;
          font-size: clamp(1.35rem, 2.4vw, 2rem);
        }
        .mn-hucre .mn-urun{
          width: 66px; margin: -.5rem 0;
          filter: drop-shadow(0 6px 12px rgba(21,12,12,.18));
        }
        @media (hover: hover){
          .mn-hucre:hover{ background: var(--brand-bordo); }
          .mn-hucre:hover .mn-capa{
            color: transparent; -webkit-text-stroke: 1.5px var(--brand-white);
          }
          .mn-hucre:hover .mn-ana{ color: var(--brand-white); }
          .mn-hucre:hover .mn-aciklama{ color: rgba(255,255,255,.8); }
          .mn-hucre:hover .mn-urun{ transform: scale(1.12); }
        }

        /* ── tek ürünlük bant (tatlı) ── */
        .mn-bant{
          position: relative;
          display: flex; align-items: center;
          gap: clamp(1rem, 3vw, 2.5rem);
          background: var(--brand-bordo);
          padding: clamp(1.4rem, 4vw, 2.6rem) clamp(1.4rem, 4vw, 3rem);
          overflow: hidden;
        }
        .mn-bant-urun{
          width: clamp(120px, 16vw, 190px); flex: 0 0 auto;
          transform: rotate(-6deg);
          filter: drop-shadow(0 14px 26px rgba(0,0,0,.35));
        }
        .mn-bant-ad{
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          font-size: clamp(2.4rem, 7vw, 5.5rem); line-height: .85;
          letter-spacing: -.02em; color: var(--brand-white); margin: 0;
        }
        .mn-bant-alt{
          display: flex; flex-direction: column;
          border-left: 2px solid rgba(255,255,255,.5);
          padding-left: clamp(.7rem, 1.6vw, 1.1rem);
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-weight: 600; font-size: .72rem; letter-spacing: .1em;
          color: rgba(255,255,255,.9); line-height: 1.5;
        }
        .mn-bant-fiyat{
          margin-left: auto;
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          font-size: clamp(1.6rem, 3vw, 2.4rem); color: var(--brand-white);
        }

        /* ══ MOBİL — sahne yeniden kurulur, küçültülmez ══
           Satır tek sıradan iki sıraya çıkar: üstte çapa + ürün + fiyat,
           altta tam genişlik metin. Rakam çapa kalır ama satırı yutmaz. */
        @media (max-width: 767px){
          .mn-sayfa{ padding-top: 84px; }
          .mn-dama{ height: 32px; background-size: 32px 32px; }
          .mn-ray{ justify-content: flex-start; scroll-snap-type: x mandatory; }
          .mn-ray-item{ width: 104px; scroll-snap-align: center; }
          .mn-ray-item img,
          .mn-ray-ikon{ width: 52px; height: 52px; }

          .mn-satir{
            flex-wrap: wrap;
            align-items: center;
            min-height: 0;
            padding: 1rem .4rem 1.2rem;
            row-gap: .5rem;
          }
          .mn-satir .mn-capa{ width: auto; font-size: 3.4rem; }
          .mn-satir .mn-urun{
            width: 108px; margin: -.6rem 0 -.6rem auto;
          }
          .mn-satir .mn-fiyat{ width: 100%; text-align: right; order: 4; }
          .mn-metin{ flex: 1 0 100%; order: 3; }

          .mn-izgara{ grid-template-columns: 1fr; }

          .mn-bant{ flex-wrap: wrap; row-gap: .8rem; }
          .mn-bant-fiyat{ margin-left: 0; }
        }

        @media (prefers-reduced-motion: reduce){
          .mn-ray-item img, .mn-urun, .mn-capa,
          .mn-satir, .mn-hucre{ transition-duration: 1ms !important; }
        }
      `}</style>

      <main className="mn-sayfa">
        {/* kağıt zemin → navbar'ın açık tonu */}
        <Navbar ton="acik" />
        <div className="mn-dama" aria-hidden="true" />

        <MenuBasligi />

        <KategoriRayi aktif={aktif} sec={setAktif} />

        <div className="mn-govde">
          {kategori.yerlesim === 'satir' && (
            <SatirListesi urunler={kategori.urunler} />
          )}
          {kategori.yerlesim === 'izgara' && (
            <IzgaraListesi
              urunler={kategori.urunler}
              kolon={kategori.kolon}
              gorselsiz={kategori.gorselsiz}
            />
          )}
          {kategori.yerlesim === 'bant' && (
            <UrunBandi urun={kategori.urunler[0]} />
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}
