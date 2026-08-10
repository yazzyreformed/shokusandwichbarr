import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

/*
  İMZA EKMEK — SHOKUPAN (06.08.2026)

  NİYE BÖYLE BİR BÖLÜM: menüdeki her sandviç aynı ekmekle yapılıyor, yani
  markanın asıl imzası ekmek. Ama anasayfada zaten üç tane "bak ve geç"
  bölümü var (hero, Roll with the real, Best bad food). Dördüncü bir afiş
  sayfayı düzleştirirdi. Bu yüzden bölüm BİLGİ VEREN ve DOKUNULAN bir parça
  olarak kuruldu: ziyaretçi fotoğrafın üstündeki noktalara ya da yandaki
  satırlara gelince ekmeğin o özelliği açılıyor. Sayfadaki tek pointer
  etkileşimi burada — komşu bölümler scroll'la çalışıyor, bu el ile.

  ÜÇ NOKTA fotoğrafın gerçek yerlerine oturuyor (kare 1365×1365 görsel,
  yüzdeler doğrudan görsel koordinatı):
    01 kare form   → somunun düz ön yüzü             (%60, %60)
    02 kabuk       → sağdaki karamelize kabuk duvarı (%82, %47)
    03 iç doku     → elle açılan tel tel iç          (%57, %33)
  Fotoğraf değişirse bu üç yüzdeyi de güncelle (KISIMLAR dizisi).

  Sağ sütunun dibinde bir ara kesme sandviç fotoğrafı (/gorsel10.jpg) vardı;
  işletme isteğiyle kaldırıldı, orası bilerek boş. Geri istenirse: o görselin
  zemini tam olarak #F7E4DD — sitenin kağıt tonunun aynısı — yani çerçevesiz
  ve gölgesiz konursa "kesilmiş" duruyor. Görsel opak olduğu için üstüne
  drop-shadow verilirse ya da koyu bir zemine bindirilirse dikdörtgen kutusu
  ortaya çıkar.

  METİN: işletmenin kendi tanımı esas alındı — "ince, aromatik bir kabuğa ve
  yumuşak bir iç dokuya sahip Japon tarzı ekmek". Üretim süreciyle ilgili
  uydurma detay (saat, derece, maya) YOK; yalnızca shokupan'ın genel
  nitelikleri ve işletmenin verdiği cümle.

  Ana görsel /images/ekmek.jpg. İşletmenin dört somunlu kalıp fotoğrafı
  gelirse tek satırda değişir (GORSEL sabiti) — yalnız nokta yüzdeleri de
  yeniden ayarlanmalı.
*/

const GORSEL = '/images/ekmek.jpg'

const KISIMLAR = [
  {
    no:      '01',
    baslik:  'Kalıpta pişen kare ekmek',
    metin:   'Shokupan kalıbında pişiyor; dilimi kare, kenarları düz çıkıyor. ' +
             'Sandviçin formunu tabak değil, ekmeğin kendisi belirliyor.',
    x: 60, y: 60,
  },
  {
    no:      '02',
    baslik:  'İnce, aromatik kabuk',
    metin:   'Kabuğu kalın değil — ince ve kokulu. Kızarınca çıtırlık buradan ' +
             'geliyor, sandviç ağırlaşmıyor.',
    x: 82, y: 47,
  },
  {
    no:      '03',
    baslik:  'Yumuşak, tel tel iç doku',
    metin:   'Sütlü hamurun içi pamuk gibi. Koparılmıyor, tel tel açılıyor; ' +
             'sosu içine çekiyor ama dağılmıyor.',
    x: 57, y: 33,
  },
]

export default function ImzaEkmek() {
  const [aktif, setAktif] = useState(0)
  const bolumRef = useRef(null)

  /* Bölüm ekrana girince içerik sırayla belirsin — sitenin başka
     bölümlerinde de (Hakkımızda, Roll with the real) kullanılan yöntem. */
  useEffect(() => {
    const el = bolumRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-gorunur')
      return
    }
    const gozlemci = new IntersectionObserver(
      ([giris], obs) => {
        if (!giris.isIntersecting) return
        el.classList.add('is-gorunur')
        obs.disconnect()
      },
      { threshold: 0.18 },
    )
    gozlemci.observe(el)
    return () => gozlemci.disconnect()
  }, [])

  return (
    <section className="iek" ref={bolumRef} aria-labelledby="iek-baslik">
      <style>{`
        .iek{
          position: relative;
          /* Koyu kart yığını ile bordo "Best bad food" bandının arasında
             kağıt bir nefes — palet ritmi: koyu → kağıt → bordo. */
          background: var(--brand-kagit);
          color: var(--brand-bordo);
          padding: clamp(4.5rem, 9vw, 8.5rem) clamp(26px, 4vw, 64px);
          overflow: clip;
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', system-ui, sans-serif;
        }
        .iek *{ box-sizing: border-box; }
        .iek-kapsayici{ max-width: 1440px; margin: 0 auto; }

        /* ── Başlık bandı ─────────────────────────────────────────────── */
        .iek-etiket{
          display: flex;
          align-items: center;
          gap: 14px;
          margin: 0;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: .45em;
          text-transform: uppercase;
          color: rgb(var(--brand-bordo-rgb) / .55);
        }
        .iek-etiket i{
          font-style: normal;
          font-size: 15px;
          letter-spacing: .06em;
          opacity: .8;
        }
        .iek-baslik{
          margin: clamp(.6rem, 1.4vw, 1.1rem) 0 0;
          font-family: 'Cy Grotesk Grand', 'Archivo Black', 'Impact', sans-serif;
          font-size: clamp(3.2rem, 12vw, 10.5rem);
          font-weight: 900;
          letter-spacing: -.035em;
          line-height: .84;
          text-transform: uppercase;
          color: var(--brand-bordo);
        }
        .iek-giris{
          max-width: 52ch;
          margin: clamp(1.1rem, 2vw, 1.6rem) 0 0;
          font-size: clamp(1rem, 1.35vw, 1.24rem);
          font-weight: 500;
          line-height: 1.55;
          color: rgb(var(--brand-bordo-rgb) / .78);
        }
        .iek-giris strong{ font-weight: 700; color: var(--brand-bordo); }

        /* ── İki sütun ────────────────────────────────────────────────── */
        .iek-grid{
          display: grid;
          grid-template-columns: 1.02fr .98fr;
          gap: clamp(2rem, 5vw, 5.5rem);
          align-items: stretch;
          margin-top: clamp(2.6rem, 5vw, 4.5rem);
        }
        /* Sağ sütun sütun yüksekliğini doldurur; sonuç bloğu (sandviç +
           menü bağlantısı) margin-top:auto ile en dibe iner, böylece
           soldaki kemerin ALT KENARIYLA hizalanır. */
        .iek-sag{
          display: flex;
          flex-direction: column;
        }

        /* ── Sol: kemer içinde fotoğraf + noktalar ────────────────────── */
        .iek-medya{ position: relative; margin: 0; }
        .iek-cerceve{
          position: relative;
          aspect-ratio: 1;
          box-shadow: 0 30px 70px rgb(var(--brand-bordo-rgb) / .22);
          /* açılış: kemer aşağıdan yükselerek gelir */
          opacity: 0;
          transform: translateY(28px);
          transition: opacity .85s cubic-bezier(.16,1,.3,1),
                      transform .85s cubic-bezier(.16,1,.3,1);
        }
        .iek.is-gorunur .iek-cerceve{ opacity: 1; transform: none; }
        .iek-cerceve img{
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* Noktaların içinde sayı YOK (işletme isteği) — sade bir işaret.
           Boş kalınca 44px iri duruyordu, ölçü bir tık kısıldı; dokunma
           hedefi hâlâ rahat. */
        .iek-nokta{
          position: absolute;
          transform: translate(-50%, -50%);
          display: block;
          width: clamp(26px, 2.4vw, 34px);
          aspect-ratio: 1;
          padding: 0;
          border: 1.5px solid rgb(var(--brand-kagit-rgb) / .85);
          border-radius: 50%;
          background: rgb(var(--brand-bordo-rgb) / .55);
          backdrop-filter: blur(3px);
          -webkit-backdrop-filter: blur(3px);
          cursor: pointer;
          transition: transform .3s cubic-bezier(.2,.8,.2,1),
                      background-color .3s ease, box-shadow .3s ease;
        }
        .iek-nokta[data-aktif="true"]{
          background: var(--brand-bordo);
          transform: translate(-50%, -50%) scale(1.2);
          box-shadow: 0 0 0 9px rgb(var(--brand-bordo-rgb) / .16);
        }

        /* ── Sağ: açılır satırlar ─────────────────────────────────────── */
        .iek-liste{
          list-style: none;
          margin: 0;
          padding: 0;
          border-top: 1px solid rgb(var(--brand-bordo-rgb) / .18);
        }
        .iek-liste li{
          border-bottom: 1px solid rgb(var(--brand-bordo-rgb) / .18);
          /* açılış: satırlar sırayla */
          opacity: 0;
          transform: translateY(14px);
          transition: opacity .6s ease, transform .6s cubic-bezier(.16,1,.3,1);
        }
        .iek.is-gorunur .iek-liste li{ opacity: 1; transform: none; }
        .iek.is-gorunur .iek-liste li:nth-child(2){ transition-delay: .09s; }
        .iek.is-gorunur .iek-liste li:nth-child(3){ transition-delay: .18s; }

        .iek-satir{
          display: flex;
          align-items: baseline;
          gap: clamp(14px, 1.6vw, 22px);
          width: 100%;
          padding: clamp(1.05rem, 1.8vw, 1.5rem) 0;
          border: 0;
          background: none;
          color: rgb(var(--brand-bordo-rgb) / .55);
          font-family: inherit;
          text-align: left;
          cursor: pointer;
          transition: color .25s ease;
        }
        .iek-satir:hover,
        .iek-satir[aria-expanded="true"]{ color: var(--brand-bordo); }
        .iek-satir:focus-visible{
          outline: 2px solid var(--brand-bordo);
          outline-offset: 4px;
        }
        .iek-no{
          flex: 0 0 auto;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .22em;
          padding-top: .35em;
        }
        .iek-satir-baslik{
          font-family: 'Cy Grotesk Grand', 'Archivo Black', 'Impact', sans-serif;
          font-size: clamp(1.35rem, 2.5vw, 2.05rem);
          font-weight: 700;
          letter-spacing: -.02em;
          line-height: 1.06;
          text-transform: uppercase;
        }
        .iek-panel{
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows .42s cubic-bezier(.2,.8,.2,1),
                      opacity .3s ease;
          opacity: 0;
        }
        .iek-panel[data-acik="true"]{ grid-template-rows: 1fr; opacity: 1; }
        .iek-panel > div{ overflow: hidden; }
        .iek-panel p{
          max-width: 46ch;
          margin: 0 0 clamp(1.1rem, 1.8vw, 1.5rem);
          padding-left: calc(11px + clamp(14px, 1.6vw, 22px));
          font-size: clamp(.95rem, 1.15vw, 1.08rem);
          line-height: 1.62;
          color: rgb(var(--brand-bordo-rgb) / .72);
        }

        /* ── Sonuç: menü bağlantısı ───────────────────────────────────── */
        /* Burada bir zamanlar kesme sandviç fotoğrafı (/gorsel10.jpg) vardı;
           işletme isteğiyle kaldırıldı, alan bilerek boş bırakıldı. Bağlantı
           margin-top:auto ile dibe iniyor, yani soldaki kemerin alt kenarıyla
           hizada duruyor; aradaki boşluk kompozisyonun nefesi. */
        .iek-sonuc{
          display: flex;
          align-items: flex-end;
          margin-top: auto;
          padding-top: clamp(1.6rem, 3vw, 2.6rem);
        }
        .iek-bag{
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: clamp(.8rem, 2vw, 1.6rem);
          color: var(--brand-bordo);
          font-size: clamp(.78rem, .95vw, .9rem);
          font-weight: 700;
          letter-spacing: .1em;
          line-height: 1.3;
          text-transform: uppercase;
          text-decoration: none;
        }
        .iek-bag span{
          display: grid;
          flex: 0 0 auto;
          width: 42px;
          height: 42px;
          place-items: center;
          border: 1.5px solid var(--brand-bordo);
          border-radius: 50%;
          font-size: 20px;
          transition: background-color .22s ease, color .22s ease;
        }
        .iek-bag:hover span{ background: var(--brand-bordo); color: var(--brand-kagit); }

        /* ── Dar ekran ────────────────────────────────────────────────── */
        @media (max-width: 940px){
          .iek-grid{ grid-template-columns: 1fr; gap: clamp(2rem, 6vw, 3rem); }
          .iek-cerceve{ max-width: 560px; margin-inline: auto; }
          /* Tek sütuna düşünce dipteki boşluğun anlamı kalmıyor; bağlantı
             listenin hemen ardından geliyor. */
          .iek-sonuc{ margin-top: 0; }
          .iek-bag{ margin-bottom: 0; }
        }

        /* ── Azaltılmış hareket ───────────────────────────────────────── */
        @media (prefers-reduced-motion: reduce){
          .iek-cerceve,
          .iek-liste li{ opacity: 1 !important; transform: none !important; transition: none; }
          .iek-panel{ transition: none; }
          .iek-nokta{ transition: none; }
        }
      `}</style>

      <div className="iek-kapsayici">
        <header>
          <p className="iek-etiket">
            ✦&nbsp;&nbsp;İmza ekmek&nbsp;&nbsp;✦
            {/* lang="ja": shokupan'ın kendi yazımı — 食 (yemek) + パン (ekmek) */}
            <i lang="ja">食パン</i>
          </p>
          <h2 className="iek-baslik" id="iek-baslik">Shokupan</h2>
          <p className="iek-giris">
            İnce, aromatik bir kabuğa ve yumuşak bir iç dokuya sahip Japon tarzı ekmek.
            Menüdeki <strong>her sandviç</strong> bu ekmeğin arasında çıkıyor —
            değişen tek şey arasına giren.
          </p>
        </header>

        <div className="iek-grid">
          {/* ── Sol: fotoğraf + üstündeki noktalar ── */}
          <figure className="iek-medya">
            <div className="iek-cerceve kemer">
              <img
                src={GORSEL}
                alt="Fırından yeni çıkmış shokupan somunundan elle tel tel iç doku çekiliyor"
                width="1365"
                height="1365"
                loading="lazy"
                decoding="async"
              />

              {/* Noktalar fare/dokunma için görsel kısayol; asıl erişilebilir
                  kontrol yandaki satır düğmeleri, o yüzden bunlar okuyuculardan
                  gizli ve sekme sırasının dışında. */}
              {KISIMLAR.map((k, i) => (
                <button
                  key={k.no}
                  type="button"
                  className="iek-nokta"
                  style={{ left: `${k.x}%`, top: `${k.y}%` }}
                  data-aktif={aktif === i}
                  aria-hidden="true"
                  tabIndex={-1}
                  onMouseEnter={() => setAktif(i)}
                  onClick={() => setAktif(i)}
                />
              ))}
            </div>
          </figure>

          {/* ── Sağ: açılır satırlar + sonuç ── */}
          <div className="iek-sag">
            <ol className="iek-liste">
              {KISIMLAR.map((k, i) => (
                <li key={k.no}>
                  <button
                    type="button"
                    className="iek-satir"
                    aria-expanded={aktif === i}
                    aria-controls={`iek-panel-${k.no}`}
                    onMouseEnter={() => setAktif(i)}
                    onFocus={() => setAktif(i)}
                    onClick={() => setAktif(i)}
                  >
                    <span className="iek-no">{k.no}</span>
                    <span className="iek-satir-baslik">{k.baslik}</span>
                  </button>

                  <div
                    className="iek-panel"
                    id={`iek-panel-${k.no}`}
                    data-acik={aktif === i}
                    aria-hidden={aktif !== i}
                  >
                    <div><p>{k.metin}</p></div>
                  </div>
                </li>
              ))}
            </ol>

            <div className="iek-sonuc">
              <Link className="iek-bag" to="/menu">
                <span aria-hidden="true">➜</span>
                Bu ekmekle<br />yapılan her şey
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
