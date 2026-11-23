import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import MenuBasligi from '../components/MenuBasligi'

/*
  MENÜ SAYFASI — konsept "NUMARA"

  Çekirdek fikir: bu markanın sandviçlerinin adı yok, numarası var (NO 1…NO 10).
  Menünün en tuhaf ve en akılda kalıcı yanı bu.

  SANDVİÇ KALEMİ BASILI MENÜNÜN DİZİLİMİNİ BİREBİR İZLER (işletme isteği,
  03.08.2026 — referans: tepsi menüsünün kendisi):

      NO 1                                   630₺
      150 gr Smash Köfte
      El yapımı burger sos, double cheddar peyniri, göbek marul ve kırmızı soğan.
      Yanında: Karides cipsi, el yapımı karışık turşu ve shot turşu suyu.

  Üç karar buradan çıkıyor, üçü de bilinçli:
   1. BAŞLIK "NO 1" — sıfır dolgusuz, iki nokta yok. Ürünün adı bu. Daha önce
      solda dev bir "01" çapası vardı; basılı menüde öyle bir eleman YOK,
      kaldırıldı.
   2. ET ve MALZEME AYNI STİLDE iki ayrı satır. İşletmenin "150 gr Sucuk Köfte
      zaten ürünün içeriği, başlık gibi yazmasın" demesinin karşılığı bu:
      et bir başlık değil, içeriğin ilk satırı — malzemelerle aynı puntoda.
   3. "Yanında" satırı daha küçük ve soluk; basılı menüde de öyle.

  Adı GERÇEKTEN olan kategoriler (içecek, yancı, ekstra, tatlı) bu dizilime
  girmez — onlar `izgara` yerleşiminde kendi adlarıyla listelenir.

  GÖRSEL YOK — işletme isteğiyle menü tamamen görselsiz (bkz. tepsi menüsü:
  o da yazıyla çalışır). Satırın yükünü artık tek başına tipografi taşıyor;
  buraya ürün fotoğrafı geri eklenmeden önce bu kararı hatırla.

  ÇAPA — numarası olmayan kategorilerde (içecek, ekstra, yancı) satırın dev
  display elemanını FİYAT doldurur; o kategorilerde en işe yarar bilgi odur.

  YOĞUNLUĞA GÖRE YERLEŞİM — açıklaması olan kategoriler tam genişlik tek kolon
  ('satir'); seyrek kategoriler aynı satır dilinde ama çok kolon ('izgara'), yoksa
  satırın sağı boş kalıyor.

  Zemin: --brand-kagit (#F7E4DD) — basılı tepsi menüsünün kağıt tonu. Site geneli
  koyu; menü sayfasının kağıda dönmesi o menüye bilinçli bir selam.

  Veri kaynağı: işletmenin basılı tepsi menüsü, 23.11.2026 tarihli sürüm.
  (Bu sürümde NO 6 iki gramajla satılıyor — tek fiyat yerine `fiyatlar`
   dizisi kullanan tek kalem o; bkz. SatirListesi.)
*/

const YANINDA_STD = 'Karides cipsi, el yapımı karışık turşu ve shot turşu suyu.'

const MENU = [
  {
    id: 'sandwiches',
    baslik: 'SANDWICHES',
    yerlesim: 'satir',
    /* `etiket` = satırın başlığı, `ana` = etin satırı, `aciklama` = malzemeler.
       `ana` ile `aciklama` ekranda AYNI stilde çıkar (bkz. dosya başındaki not);
       veride ayrı durmalarının sebebi basılı menüdeki satır kırılımı.

       `fiyat` tek fiyat; `fiyatlar` gramaja göre birden çok fiyat (NO 6). */
    urunler: [
      { etiket: 'No #1.',  fiyat: '630', ana: '150 gr Smash Köfte',     aciklama: 'El yapımı burger sos, double cheddar peyniri, göbek marul ve kırmızı soğan.', yaninda: YANINDA_STD },
      { etiket: 'No #2.',  fiyat: '710', ana: '150 gr Smash Köfte',     aciklama: 'El yapımı aioli sos, double cheddar peyniri, dana bacon ve karamelize soğan.', yaninda: YANINDA_STD },
      { etiket: 'No #3.',  fiyat: '680', ana: '150 gr Smash Köfte',     aciklama: 'El yapımı trüf mayonez, kremalı mantar sos, stracciatella peyniri ve çıtır soğan.', yaninda: YANINDA_STD },
      { etiket: 'No #4.',  fiyat: '670', ana: '150 gr Smash Köfte',     aciklama: 'Double cheddar peyniri, ballı jalapeño mayonez ve jalapeño çıtırı.', yaninda: YANINDA_STD },
      { etiket: 'No #5.',  fiyat: '910', ana: '130 gr Beef Sando',      aciklama: 'Café de Paris sos.', yaninda: 'Patates Kızartması' },
      { etiket: 'No #6.',  ana: 'Dana Bonfile',                         aciklama: 'El yapımı teriyaki sos ve avokado kreması.', yaninda: YANINDA_STD,
        fiyatlar: [{ gramaj: '120 gr', fiyat: '810' }, { gramaj: '180 gr', fiyat: '990' }] },
      { etiket: 'No #7.',  fiyat: '890', ana: '130 gr Dana Bonfile',    aciklama: 'Peynir dip sos, yeşil biber ve beyaz soğan.', yaninda: YANINDA_STD },
      { etiket: 'No #8.',  fiyat: '850', ana: '120 gr Dana Tiftik',     aciklama: 'El yapımı ilikli et suyu ve mozzarella peyniri.', yaninda: YANINDA_STD, aci: true },
      { etiket: 'No #9.',  fiyat: '580', ana: '150 gr Moğol İşi Tavuk', aciklama: 'Yedikule marul, el yapımı sweet chilli mayonez; aktif karbonlu ekmek ile.', yaninda: YANINDA_STD, aci: true },
      { etiket: 'No #10.', fiyat: '560', ana: '150 gr Katsu Tavuk',     aciklama: 'El yapımı ranch sos ve yaban mersinli coleslaw.', yaninda: YANINDA_STD },
      /* KIDS MENÜ'nün numarası yok — başlık yuvasını kendi adı dolduruyor */
      { etiket: 'KIDS MENÜ', fiyat: '510', ana: '100 gr Smash Köfte', aciklama: 'Cheddar peyniri, pembe domates ve Yedikule marul.', yaninda: 'Patates Kızartması' },
    ],
  },
  {
    /* Basılı menüde "YANCILAR" */
    id: 'yancilar',
    baslik: 'YANCILAR',
    yerlesim: 'izgara',
    kolon: 2,
    urunler: [
      { ana: 'Sade Patates Kızartması',            fiyat: '225' },
      { ana: 'Trüf Parmesanlı Patates Kızartması', fiyat: '295' },
      { ana: 'Cheddar Soslu Patates Kızartması',   fiyat: '250' },
      { ana: 'Corn Tempura',   aciklama: 'Teriyaki sos ve lime mayonez ile',   fiyat: '250' },
      { ana: 'Mantar Tempura', aciklama: 'Ranch sos ve togarashi baharatı ile', fiyat: '250' },
    ],
  },
  {
    /* Basılı menüde "İÇECEKLER" */
    id: 'icecekler',
    baslik: 'İÇECEKLER',
    yerlesim: 'izgara',
    kolon: 3,
    urunler: [
      { ana: 'Özerhisar Ayran',  fiyat: '110' },
      { ana: 'Fesleğenli Ayran', fiyat: '115' },
      { ana: 'Coca-Cola',        fiyat: '110' },
      { ana: 'Fanta',            fiyat: '110' },
      { ana: 'Fuse Tea', aciklama: 'Şeftali, mango, limon', fiyat: '110' },
      { ana: 'Tunç Gazozu',      fiyat: '110' },
      { ana: 'Sprite',           fiyat: '110' },
      { ana: 'Soda',             fiyat: '80'  },
      { ana: 'Su',               fiyat: '60'  },
    ],
  },
  {
    /* Basılı menüde tatlılar düz bir liste — üç kalem de aynı ağırlıkta.
       (Eski sürümde tek ürünlük dev bir bant vardı; menü üç kaleme çıkınca
        biri diğerlerinden büyük duruyordu, işletme isteğiyle kaldırıldı.) */
    id: 'tatli',
    baslik: 'TATLI',
    yerlesim: 'izgara',
    kolon: 3,
    urunler: [
      { ana: 'Tiramisu',              aciklama: 'Alkollü / Alkolsüz', fiyat: '485' },
      { ana: 'Creme Brulee Tiramisu', aciklama: 'Alkolsüz',           fiyat: '485' },
      { ana: 'Tiramisu Box',                                          fiyat: '600' },
    ],
  },
  {
    /* Basılı menüde "EKSTRALAR" — sos listesi, görsel yuvası yok */
    id: 'ekstralar',
    baslik: 'EKSTRALAR',
    yerlesim: 'izgara',
    kolon: 3,
    urunler: [
      { ana: 'Burger Köftesi',                fiyat: '150' },
      { ana: 'Cheddar Peyniri',               fiyat: '35'  },
      { ana: 'Dana Bacon',                    fiyat: '75'  },
      { ana: 'El Yapımı Aioli Sos',           fiyat: '35'  },
      { ana: 'El Yapımı Sweet Chilli Mayonez', fiyat: '35' },
      { ana: 'El Yapımı Trüflü Mayonez',      fiyat: '35'  },
      { ana: 'El Yapımı Burger Sos',          fiyat: '35'  },
      { ana: 'El Yapımı Ranch Sos',           fiyat: '35'  },
      { ana: 'Dörtlü Sos Tabağı',             fiyat: '100' },
      { ana: 'Peynir Dip Sos',                fiyat: '50'  },
      { ana: 'Yaban Mersinli Coleslaw',       fiyat: '50'  },
    ],
  },
]

/* ── Kategori rayı — sadece yazı ──────────────────────────────────────── */
function KategoriRayi({ aktif, sec }) {
  return (
    <nav className="mn-ray" aria-label="Menü kategorileri">
      {MENU.map((k) => (
        <button
          key={k.id}
          type="button"
          onClick={() => sec(k.id)}
          className={`mn-ray-item${k.id === aktif ? ' on' : ''}`}
          aria-current={k.id === aktif ? 'true' : undefined}
        >
          {/* lang="en": belge lang="tr", uppercase küçük "i"yi "İ" yapıyor */}
          <span className="ad" lang="en">{k.baslik}</span>
        </button>
      ))}
    </nav>
  )
}

/* Acı işareti — basılı menüdeki küçük alev. Yazı ("ACI") değil ikon, çünkü
   basılı menüde de öyle ve satırın okuma ritmini bölmüyor. */
function AlevIkonu() {
  return (
    <svg className="mn-alev" viewBox="0 0 24 24" fill="currentColor" role="img" aria-label="Acı">
      <path d="M13.4 1.6c.3 3-1 4.6-2.4 6C9.4 9.2 7.8 10.8 7.8 14a6.2 6.2 0 0 0 12.4 0c0-4.2-2.6-6.6-4.6-8.6-1.2-1.2-2.2-2.4-2.2-3.8zM10.6 15.4c0-1.7 1-2.6 1.9-3.5.6.7 1.1 1.5 1.1 2.4 0 .7.5 1.2 1.1 1.2.5 0 .9-.3 1.1-.8.5.7.8 1.5.8 2.3a3.4 3.4 0 0 1-6.8 0c0-.6.3-1.1.8-1.6z" />
    </svg>
  )
}

/* ── Tam genişlik satır — basılı menüdeki sandviç kalemi ───────────────── */
function SatirListesi({ urunler }) {
  return (
    <div className="mn-satirlar">
      {urunler.map((u) => (
        <article className="mn-satir" key={u.etiket ?? u.ana}>
          {/* Üst satır: solda ürünün adı (NO 1), sağda fiyat */}
          <div className="mn-ust">
            {/* lang="en": belge lang="tr", uppercase küçük "i"yi "İ" yapıyor */}
            <h3 className="mn-no" lang="en">{u.etiket}</h3>
            {u.aci && <AlevIkonu />}
            {u.rozet && <span className="mn-rozet">{u.rozet}</span>}
            {/* Gramaja göre iki fiyat (NO 6) — tek fiyatlı kalemlerde `fiyat` */}
            {u.fiyatlar ? (
              <div className="mn-fiyat coklu">
                {u.fiyatlar.map((f) => (
                  <span key={f.gramaj}><i>{f.gramaj}</i>{f.fiyat}₺</span>
                ))}
              </div>
            ) : (
              <div className="mn-fiyat">{u.fiyat}₺</div>
            )}
          </div>

          {/* Et ve malzemeler AYNI stilde iki satır — biri diğerinin başlığı değil */}
          <div className="mn-icerik">
            {u.ana && <p>{u.ana}</p>}
            {u.aciklama && <p>{u.aciklama}</p>}
          </div>

          {u.yaninda && <p className="mn-yaninda">Yanında: {u.yaninda}</p>}
        </article>
      ))}
    </div>
  )
}

/* ── Çok kolon — seyrek kategoriler ───────────────────────────────────── */
function IzgaraListesi({ urunler, kolon }) {
  return (
    <div className="mn-izgara" style={{ '--kolon': kolon }}>
      {urunler.map((u) => (
        <article className="mn-hucre" key={u.ana}>
          <div className="mn-capa kucuk">{u.fiyat}₺</div>
          <div className="mn-metin">
            <h3 className="mn-ana">{u.ana}</h3>
            {u.aciklama && <p className="mn-aciklama">{u.aciklama}</p>}
          </div>
        </article>
      ))}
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
          borderTop:   '25px solid var(--brand-bordo)',
          borderLeft:  '25px solid var(--brand-bordo)',
          borderRight: '25px solid var(--brand-bordo)',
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
          padding-top: 96px;
          padding-bottom: clamp(3rem, 8vh, 6rem);
        }

        /* ── kategori rayı — görselsiz, sadece yazı ──
           Küçük ürün fotoğrafları kaldırıldı; ray artık bir sekme şeridi.
           Aktif olan bordo doluya geçiyor, gerisi kağıt üstünde çizgili. */
        .mn-ray{
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
          padding: clamp(1.2rem, 3vh, 2rem) 1.9rem 0;
        }
        .mn-ray-item{
          flex: 0 0 auto;
          padding: 11px 20px 12px;
          border: 2px solid var(--brand-bordo);
          border-radius: 4px;
          background: transparent;
          cursor: pointer;
          text-align: center;
          transition: background 220ms ease;
        }
        .mn-ray-item .ad{
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          font-size: 12px; letter-spacing: .1em;
          color: var(--brand-bordo);
          transition: color 220ms ease;
        }
        .mn-ray-item:hover{ background: rgb(var(--brand-bordo-rgb) / .1); }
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

        /* ── ÇAPA — ızgara kategorilerinde fiyatın oturduğu display yuvası ── */
        .mn-capa{
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          font-size: clamp(1.6rem, 3vw, 2.5rem);
          line-height: .78;
          letter-spacing: -.02em;
          color: var(--brand-bordo);
          flex: 0 0 auto;
          transition: color 240ms ease, -webkit-text-stroke-color 240ms ease;
        }

        /* ── SANDVİÇ KALEMİ — basılı menünün dizilimi ── */
        .mn-satirlar{ border-top: 2px solid var(--brand-bordo); }
        .mn-satir{
          position: relative;
          padding: clamp(1rem, 2.2vw, 1.4rem) clamp(.6rem, 2vw, 1.3rem);
          border-bottom: 2px solid var(--brand-bordo);
          transition: background 240ms ease;
        }

        /* üst satır: ad solda, fiyat sağda — aradaki boşluğu fiyat itiyor */
        .mn-ust{
          display: flex;
          align-items: center;
          gap: .55rem;
        }
        .mn-no{
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          font-size: clamp(1.3rem, 2.6vw, 1.95rem);
          line-height: 1;
          letter-spacing: -.01em;
          color: var(--brand-bordo);
          margin: 0;
          transition: color 240ms ease;
        }
        .mn-fiyat{
          margin-left: auto;
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          font-size: clamp(1.15rem, 2.2vw, 1.7rem);
          line-height: 1;
          color: var(--brand-bordo); flex: 0 0 auto;
          transition: color 240ms ease;
        }

        /* Gramajlı ikili fiyat — gramaj etiketi gövde yazısında ve küçük,
           fiyat display puntosunda kalıyor ki satırın çapası bozulmasın. */
        .mn-fiyat.coklu{
          display: flex; align-items: baseline;
          gap: clamp(.6rem, 1.6vw, 1.1rem);
          flex-wrap: wrap; justify-content: flex-end;
        }
        .mn-fiyat.coklu i{
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-style: normal; font-weight: 600;
          font-size: .46em; letter-spacing: .02em;
          margin-right: .35em; opacity: .75;
        }

        /* Et satırı ve malzeme satırı AYNI stilde — biri diğerinin başlığı
           değil, ikisi de içerik (bkz. dosya başındaki not). */
        .mn-icerik{ margin-top: .55rem; }
        .mn-icerik p{
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-weight: 600;
          font-size: clamp(.86rem, 1.3vw, .97rem);
          line-height: 1.5;
          color: var(--brand-ink);
          margin: 0;
          max-width: 78ch;
          transition: color 240ms ease;
        }
        /* "Yanında" — basılı menüde de daha küçük ve soluk */
        .mn-yaninda{
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: .74rem; line-height: 1.5;
          color: #9b7f7f; margin: .5rem 0 0;
          transition: color 240ms ease;
        }

        /* em DEĞİL rem: başlığın puntosuna bağlasaydık "KIDS MENÜ" gibi uzun
           başlıkların yanında da büyüyüp orantısız duruyordu. */
        .mn-alev{
          width: 1.3rem; height: 1.3rem; flex: 0 0 auto;
          color: var(--brand-bordo);
          transition: color 240ms ease;
        }
        /* "vegetarian" — basılı menüdeki gibi konturlu, küçük harf hap */
        .mn-rozet{
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-weight: 600; font-size: .6rem; letter-spacing: .06em;
          color: var(--brand-bordo);
          border: 1.5px solid var(--brand-bordo);
          padding: 3px 9px 2px; border-radius: 20px;
          transition: color 240ms ease, border-color 240ms ease;
        }

        /* hover: satır bordoya döner, içindeki her şey beyaza geçer */
        @media (hover: hover){
          .mn-satir:hover{ background: var(--brand-bordo); }
          .mn-satir:hover .mn-no,
          .mn-satir:hover .mn-fiyat,
          .mn-satir:hover .mn-alev,
          .mn-satir:hover .mn-icerik p{ color: var(--brand-white); }
          .mn-satir:hover .mn-yaninda{ color: rgb(var(--brand-kagit-rgb) / .62); }
          .mn-satir:hover .mn-rozet{
            color: var(--brand-white); border-color: var(--brand-white);
          }
        }

        /* ── çok kolon ızgara ──
           Ad + (varsa) açıklama; sandviç kalemiyle aynı dili konuşan ama
           tek satıra sığan sade bir hücre. */
        .mn-metin{ flex: 1 1 auto; min-width: 0; }
        .mn-ana{
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-weight: 600; font-size: clamp(.86rem, 1.3vw, .97rem);
          color: var(--brand-ink); margin: 0;
          transition: color 240ms ease;
        }
        .mn-aciklama{
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: .74rem; line-height: 1.5;
          color: #9b7f7f; margin: .25rem 0 0;
          transition: color 240ms ease;
        }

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
        @media (hover: hover){
          .mn-hucre:hover{ background: var(--brand-bordo); }
          .mn-hucre:hover .mn-capa{
            color: transparent; -webkit-text-stroke: 1.5px var(--brand-white);
          }
          .mn-hucre:hover .mn-ana{ color: var(--brand-white); }
          .mn-hucre:hover .mn-aciklama{ color: rgb(var(--brand-kagit-rgb) / .8); }
        }

        /* ══ MOBİL ══
           Sandviç kaleminin dizilimi zaten dikey — dar ekranda bozulmuyor,
           yalnız punto ve boşluklar kısılıyor. */
        @media (max-width: 767px){
          .mn-sayfa{ padding-top: 84px; }
          /* App.jsx'teki sabit çerçeve soldan ve sağdan 25px'i örtüyor.
             1.2rem (19.2px) iç boşlukta ilk ve son kategori çipi çerçevenin
             altına giriyordu; 28px çerçeveyi geçip 3px pay bırakıyor. */
          .mn-ray{ gap: 6px; padding-inline: 28px; }
          .mn-ray-item{ padding: 9px 14px 10px; }
          .mn-ray-item .ad{ font-size: 10.5px; }

          .mn-satir{ padding: 1rem .4rem 1.2rem; }
          .mn-icerik{ margin-top: .45rem; }

          .mn-izgara{ grid-template-columns: 1fr; }
        }

        @media (prefers-reduced-motion: reduce){
          .mn-capa, .mn-satir, .mn-hucre{ transition-duration: 1ms !important; }
        }
      `}</style>

      <main className="mn-sayfa">
        {/* kağıt zemin → navbar'ın açık tonu */}
        <Navbar ton="acik" />

        <MenuBasligi />

        <KategoriRayi aktif={aktif} sec={setAktif} />

        <div className="mn-govde">
          {kategori.yerlesim === 'satir' && (
            <SatirListesi urunler={kategori.urunler} />
          )}
          {kategori.yerlesim === 'izgara' && (
            <IzgaraListesi urunler={kategori.urunler} kolon={kategori.kolon} />
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}
