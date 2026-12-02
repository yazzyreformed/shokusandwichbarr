import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

/*
  STACKED MENU CARDS — Kaynak: outputs/stacked-menu-cards (bağımsız HTML component)
  React'e taşındı; iframe/HTML embed YOK, tüm işaretleme JSX.

  MEKANİK (kaynaktan birebir):
   · Yığılma native `position: sticky`. Her kart bir öncekinden birkaç piksel
     daha aşağıda duruyor (top +0 / +10 / +20px), böylece alttaki kartın ÜST
     KENARI arkada görünür kalıyor.
   · script.js'teki scroll döngüsü burada useEffect içinde. Kart başına iki
     ilerleme hesaplanıyor:
       arrival → kart yerine otururken: sağdan/soldan (sıra ile) kayarak,
                 dönerek ve hafif öne eğilerek geliyor, tam oturunca düzleşiyor.
       cover   → bir sonraki kart üstüne binerken: küçülüyor, yukarı çekiliyor,
                 kararıyor ve çok hafif blur alıyor.
     İkisi de CSS değişkenine yazılıyor; asıl dönüşümü CSS yapıyor.
   · Görseller scroll'a bağlı hafif parallax: kart gelirken aşağıdan süzülüyor,
     üstü örtülürken yukarı kaçıyor (--image-y).
   · prefers-reduced-motion: tüm scroll hareketi kapanıyor, kartlar sabit duruyor.

  MARKA UYARLAMASI (kaynak paleti siteye ait değildi):
    kaynak            → burada
    #f4eadc cream     → --brand-kagit  #F7E4DD
    #ff8ab7 pink      → --brand-bordo  #7A1F26   (marka ana rengi)
    #470415 burgundy  → --brand-grey   #A7A8AA   (PANTONE Cool Grey 6C)
    #e7ff4d acid      → --brand-kagit             (focus halkası)
  Üçlü kartın rengi böylece kılavuzun "Ana Renkler" sayfasındaki üç renk
  oluyor: bordo · gri · kağıt. Deacon Black yerine sitenin display fontu.

  Kartlar tıklanabilir: hepsi menü sayfasına gidiyor (kaynakta da /menu idi).

  KAYNAKTAN ÇIKARILANLAR (işletme isteği, 06.08.2026): kaynakta kartların
  ÜSTÜNDE bir giriş başlığı ("Pick your main character" + ipucu + ok), ALTINDA
  da bir çıkış bloğu ("Karar veremedin mi? / Tüm menüyü gör") vardı. İkisi de
  kaldırıldı — bölümde yalnızca kayan kart yığını var, kartların önünde ve
  arkasında sadece boşluk. Geri istenirse ikisi de kaynak dosyasında duruyor.
*/

/* Sticky durak noktası. Kaynakta clamp(58px, 8vh, 92px) idi; bu sitede
   üstte 25px'lik sabit bordo çerçeve (App.jsx) ve onun altında yüzen
   fixed navbar var (mt-8/10 + ~46px yükseklik ≈ 86px). Kartlar navbar'ın
   ALTINDA duracak şekilde kaynağın değerine o pay eklendi. */
const KART_UST = 'clamp(100px, calc(8vh + 36px), 124px)'

const KARTLAR = [
  {
    id:      'no-9',
    ton:     'kagit',
    ustEtiket: 'Moğol işi tavuk',
    ustEtiketLang: 'tr',
    sira:    '01',
    korece: '쇼쿠 메뉴',
    baslik:  'NO 9',
    gorsel:  '/no9.webp',
    poz:     '50% 50%',
    alt:     'NO 9 Moğol işi tavuklu, aktif karbonlu ekmekli SHO-KU sandviç',
    altYazi: 'Moğol işi tavuk · sweet chilli · karbonlu ekmek',
    ariaLabel: 'NO 9 için menüyü aç',
  },
  {
    id:      'no-5',
    ton:     'bordo',
    ustEtiket: 'Beef sando',
    ustEtiketLang: 'tr',
    sira:    '02',
    korece: '서울 스타일',
    baslik:  'NO 5',
    /* Kaynak bir tanıtım videosunun karesi (880x720). WebSR/Anime4K
       cnn-2x-l-rl ile ARDI ARDINA İKİ KEZ 2x büyütüldü (880 -> 1760 -> 3520),
       sonra 1620x2025'e indirildi. Tek geçişte 1080x1350 çıkıyordu; kart retina
       ekranda ~1700 aygıt pikseli boyandığı için o ölçü yetmiyor, görüntü
       bulanık kalıyordu. Diğer iki kart gerçek fotoğraf olduğu için 1080'de
       sorun çıkarmıyor — bu kartın fotoğrafı çekilirse onunla değiştirin ve
       bu büyütmeye gerek kalmaz. */
    gorsel:  '/no5.webp',
    poz:     '50% 50%',
    alt:     'NO 5 beef sando, Café de Paris sosunun içinde dört dilim',
    altYazi: 'Beef sando · café de paris sos',
    ariaLabel: 'NO 5 için menüyü aç',
  },
  {
    id:      'no-7',
    ton:     'gri',
    ustEtiket: 'Dana bonfile',
    ustEtiketLang: 'tr',
    sira:    '03',
    korece: '같이 먹자',
    baslik:  'NO 7',
    gorsel:  '/no7.webp',
    poz:     '50% 50%',
    alt:     'NO 7 dana bonfileli, peynir dip soslu SHO-KU sandviç',
    altYazi: 'Dana bonfile · peynir dip sos · yeşil biber',
    ariaLabel: 'NO 7 için menüyü aç',
  },
]

export default function StackedMenuCards() {
  /* Kart <a> elemanları — scroll döngüsü CSS değişkenlerini bunlara yazıyor */
  const kartRefs = useRef([])

  useEffect(() => {
    const kartlar = kartRefs.current.filter(Boolean)
    if (!kartlar.length) return

    const azHareket = window.matchMedia('(prefers-reduced-motion: reduce)')
    const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v))

    /* script.js/updateStack — değerler kaynaktakiyle birebir */
    const guncelle = () => {
      const kapali       = azHareket.matches
      const ortmeMesafe  = Math.max(190, window.innerHeight * 0.34)
      const varisCizgisi = window.innerHeight * 0.94
      const girisMesafe  = Math.min(window.innerWidth * 0.14, 150)

      kartlar.forEach((kart, i) => {
        const ust        = kart.getBoundingClientRect().top
        const stickyUst  = Number.parseFloat(getComputedStyle(kart).top) || 0
        const varisAralik = Math.max(260, varisCizgisi - stickyUst)
        const varis      = kapali ? 1 : clamp((varisCizgisi - ust) / varisAralik)
        const varisEase  = 1 - Math.pow(1 - varis, 3)
        /* çift sıradaki kart soldan, tek sıradaki sağdan geliyor */
        const yon        = i % 2 === 0 ? -1 : 1

        /* Bir sonraki kart yaklaştıkça 0 → 1: üsttekinin ne kadar örtüldüğü */
        const sonraki = kartlar[i + 1]
        let ortme = 0
        if (sonraki) {
          const sonrakiUst       = sonraki.getBoundingClientRect().top
          const sonrakiStickyUst =
            Number.parseFloat(getComputedStyle(sonraki).top) || stickyUst
          ortme = clamp((sonrakiStickyUst + ortmeMesafe - sonrakiUst) / ortmeMesafe)
        }

        const s = kart.style
        s.setProperty('--cover', ortme.toFixed(3))
        s.setProperty('--entry-x', `${yon * (1 - varisEase) * girisMesafe}px`)
        s.setProperty('--entry-y', `${(1 - varisEase) * 34}px`)
        s.setProperty('--entry-rotate', `${yon * (1 - varisEase) * 6.5}deg`)
        s.setProperty('--entry-tilt', `${(1 - varisEase) * 3.5}deg`)
        s.setProperty('--cover-y', `${ortme * -24}px`)
        s.setProperty('--cover-scale', (1 - ortme * 0.07).toFixed(4))
        s.setProperty('--cover-rotate', `${yon * ortme * 1.4}deg`)
        s.setProperty('--cover-brightness', (1 - ortme * 0.2).toFixed(3))
        s.setProperty('--cover-blur', `${ortme * 0.75}px`)
        s.setProperty('--image-y', `${(1 - varisEase) * 18 - ortme * 34}px`)
        s.setProperty('--content-opacity', (0.35 + varisEase * 0.65).toFixed(3))
        s.setProperty('--title-y', `${(1 - varisEase) * 28}px`)
      })
    }

    let planlandi = false
    const planla = () => {
      if (planlandi) return
      planlandi = true
      requestAnimationFrame(() => {
        guncelle()
        planlandi = false
      })
    }

    window.addEventListener('scroll', planla, { passive: true })
    window.addEventListener('resize', planla)
    azHareket.addEventListener('change', planla)
    guncelle()

    return () => {
      window.removeEventListener('scroll', planla)
      window.removeEventListener('resize', planla)
      azHareket.removeEventListener('change', planla)
    }
  }, [])

  return (
    /* lang="en": kart başlıkları ve etiketlerin çoğu İngilizce. Sayfa lang="tr"
       olduğu için text-transform:uppercase Türkçe kuralıyla çalışıp
       "CRİSPY CHİCKEN" üretiyordu. Türkçe parçalara tek tek lang="tr" verildi. */
    <section className="skm" lang="en" aria-label="Menu cards">
      <style>{`
        .skm{
          /* Değişkenler :root'a değil bölümün kendisine — global çakışma yok */
          --kagit: var(--brand-kagit);
          --bordo: var(--brand-bordo);
          --gri:   var(--brand-grey);
          --ink:   var(--brand-ink);
          --kart-ust: ${KART_UST};

          position: relative;
          padding: 1px clamp(26px, 4vw, 64px) 10vh;
          isolation: isolate;
          /* Kaynakta siyah + üstte hafif ışık halesi vardı; buradaki karşılığı
             marka zeminleri: --brand-line lekesi --brand-ink'e karışıyor.
             Bölüm üstte RollWithReal'in kağıdı, altta ShokupanSeridi'nin
             bordosu arasında koyu bir nefes olarak duruyor. */
          background:
            radial-gradient(circle at 50% 16%, #2E1B1B 0, var(--ink) 42%),
            var(--ink);
          color: var(--kagit);
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', system-ui, sans-serif;
        }
        .skm *{ box-sizing: border-box; }

        /* ── Yığın ───────────────────────────────────────────────────── */
        .skm__kartlar{
          width: min(100%, 900px);
          margin: 0 auto;
          /* Kartların önünde ve arkasında yalnızca boşluk var — üstteki
             giriş başlığı ve alttaki "tüm menüyü gör" çıkışı işletme
             isteğiyle kaldırıldı (06.08.2026). Bu iki pay, ilk kartın
             kağıt zeminli RollWithReal'den hemen sonra yapışık başlamaması,
             son kartın da bir sonraki bölüm gelmeden önce yerini
             tamamlaması için duruyor. */
          padding-top: 14vh;
          /* Altta ayrıca pay YOK: son kartın kendi 22vh'lik margin'i zaten
             ekranda kalma süresini veriyor; üstüne pay eklenirse kart
             çıktıktan sonra boş koyu bir alan kalıyordu. */
          padding-bottom: 0;
        }

        .skm-kart{
          --angle: 0deg;
          --entry-x: 0px;
          --entry-y: 0px;
          --entry-rotate: 0deg;
          --entry-tilt: 0deg;
          --cover-y: 0px;
          --cover-scale: 1;
          --cover-rotate: 0deg;
          --cover-brightness: 1;
          --cover-blur: 0px;
          --image-y: 0px;
          --content-opacity: 1;
          --title-y: 0px;
          --origin-x: 50%;
          position: sticky;
          top: var(--kart-ust);
          z-index: 1;
          display: block;
          width: min(88vw, 760px);
          height: min(80vh, 790px);
          min-height: 570px;
          margin: 0 auto 22vh;
          color: var(--ink);
          text-decoration: none;
          perspective: 1200px;
        }
        /* Her kart bir öncekinden birkaç px aşağıda durur → alttakinin üst
           kenarı arkada görünür kalır. Duruş açıları da sırayla ters. */
        .skm-kart:nth-child(1){ --angle: -1.3deg;  --origin-x: 18%; z-index: 1; }
        .skm-kart:nth-child(2){
          --angle: 1.15deg; --origin-x: 82%; z-index: 2;
          top: calc(var(--kart-ust) + 10px);
        }
        .skm-kart:nth-child(3){
          --angle: -.7deg;  --origin-x: 18%; z-index: 3;
          top: calc(var(--kart-ust) + 20px);
        }

        .skm-kart__kagit{
          display: grid;
          width: 100%;
          height: 100%;
          grid-template-rows: auto auto minmax(0, 1fr) auto;
          padding: clamp(15px, 2vw, 26px);
          overflow: hidden;
          border: clamp(3px, .35vw, 6px) solid currentColor;
          background: var(--yuzey);
          box-shadow: 0 28px 70px rgb(0 0 0 / 48%);
          transform:
            perspective(1400px)
            translate3d(var(--entry-x), calc(var(--entry-y) + var(--cover-y)), 0)
            rotateX(var(--entry-tilt))
            rotateZ(calc(var(--angle) + var(--entry-rotate) + var(--cover-rotate)))
            scale(var(--cover-scale));
          transform-origin: var(--origin-x) top;
          filter: brightness(var(--cover-brightness)) blur(var(--cover-blur));
          transition:
            transform 190ms cubic-bezier(.22, 1, .36, 1),
            filter 190ms ease-out,
            box-shadow 220ms ease;
          will-change: transform, filter;
        }
        .skm-kart:hover .skm-kart__kagit,
        .skm-kart:focus-visible .skm-kart__kagit{
          box-shadow: 0 34px 90px rgb(0 0 0 / 65%);
        }
        .skm-kart:focus-visible{
          outline: 4px solid var(--kagit);
          outline-offset: 8px;
        }

        /* Kılavuzun üç ana rengi — kaynağın krem/pembe/bordo üçlüsünün yerine */
        .skm-kart--kagit{ --yuzey: var(--kagit); color: var(--brand-bordo); }
        .skm-kart--bordo{ --yuzey: var(--bordo); color: var(--kagit); }
        .skm-kart--gri  { --yuzey: var(--gri);   color: var(--ink); }

        .skm-kart__ust,
        .skm-kart__alt{
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          font-size: clamp(10px, .82vw, 13px);
          font-weight: 900;
          letter-spacing: .12em;
          line-height: 1;
          text-transform: uppercase;
          opacity: var(--content-opacity);
          transition: opacity 180ms ease-out;
        }
        .skm-kart__ust{
          padding-bottom: 10px;
          border-bottom: 2px solid currentColor;
        }
        .skm-kart__ust strong{
          display: grid;
          width: 35px;
          height: 35px;
          flex: 0 0 auto;
          place-items: center;
          border: 2px solid currentColor;
          border-radius: 50%;
        }

        .skm-kart h3{
          position: relative;
          z-index: 2;
          margin: 10px 0 8px;
          font-family: 'Cy Grotesk Grand', 'Archivo Black', 'Impact', sans-serif;
          font-size: clamp(58px, 6.8vw, 108px);
          font-weight: 900;
          letter-spacing: -.055em;
          line-height: .74;
          text-align: center;
          text-transform: uppercase;
          white-space: nowrap;
          opacity: var(--content-opacity);
          transform: translate3d(0, var(--title-y), 0);
          transition: opacity 180ms ease-out, transform 190ms cubic-bezier(.22, 1, .36, 1);
        }

        .skm-kart__foto{
          min-height: 0;
          margin: 0;
          overflow: hidden;
          border: 3px solid currentColor;
          background: var(--ink);
        }
        .skm-kart__foto img{
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 54%;
          filter: saturate(1.06) contrast(1.03);
          /* scroll parallax (--image-y) + hover'da bir tık daha yakın plan */
          transform: translate3d(0, var(--image-y), 0) scale(1.065);
          transition: transform 260ms cubic-bezier(.2, .75, .2, 1);
          will-change: transform;
        }
        .skm-kart:hover .skm-kart__foto img,
        .skm-kart:focus-visible .skm-kart__foto img{
          transform: translate3d(0, var(--image-y), 0) scale(1.095);
        }

        .skm-kart__alt{ padding-top: 13px; }
        .skm-kart__alt span{ max-width: 64%; line-height: 1.25; }
        .skm-kart__alt strong{ white-space: nowrap; }

        /* Kart yığınının kapanışı — hero'daki SHO-KU + menü CTA grubunun
           koyu zemin için ortalanmış karşılığı. */
        .skm__final-cta{
          display: flex;
          width: min(100%, 900px);
          margin: -4vh auto 2vh;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: clamp(12px, 1.4vw, 20px);
          text-align: center;
        }
        .skm__final-logo{
          display: block;
          width: clamp(180px, 20vw, 310px);
          height: auto;
          filter: brightness(0) invert(1);
          user-select: none;
        }
        .skm__final-link{
          display: inline-flex;
          min-height: 44px;
          align-items: center;
          justify-content: center;
          padding: 12px 25px;
          border: 1px solid rgb(255 255 255 / .82);
          border-radius: 4px;
          background: #fff;
          color: var(--bordo);
          font-size: clamp(.72rem, .82vw, .86rem);
          font-weight: 800;
          letter-spacing: .08em;
          line-height: 1;
          text-decoration: none;
          text-transform: uppercase;
          transition: background-color 180ms ease, color 180ms ease, transform 180ms ease;
        }
        .skm__final-link:hover{
          background: var(--bordo);
          color: #fff;
          transform: translateY(-2px);
        }
        .skm__final-link:focus-visible{
          outline: 3px solid #fff;
          outline-offset: 5px;
        }

        /* ── Kırılma noktası (kaynaktaki ölçüler) ────────────────────── */
        @media (max-width: 680px){
          .skm{
            /* Mobil navbar: 32px üst boşluk + 48px düğme = 80px'te bitiyor.
               Kartlar tam oraya yapışmasın diye 12px pay. */
            --kart-ust: 92px;
            /* 30px: App.jsx'teki 25px'lik sabit çerçeveyi geçiyor. 16px'te
               kartın sol kenarı çerçevenin altında kalıyordu. */
            padding-inline: 30px;
          }
          .skm-kart{
            /* 94vw, bölümün kendi padding'ini saymadığı için kart kabından
               ~20px taşıyordu; sağdaki sıra rozeti (01/02/03) ekran dışında
               kalıyordu. %100 artık padding'in içinde kalan alanı alıyor,
               kalan pay da kartın ±1.3° duruş açısına gidiyor. */
            width: 100%;
            max-width: 520px;
            height: 76vh;
            min-height: 550px;
            margin-bottom: 18vh;
          }
          .skm-kart:nth-child(2){ top: calc(var(--kart-ust) + 7px); }
          .skm-kart:nth-child(3){ top: calc(var(--kart-ust) + 14px); }
          .skm-kart__kagit{ padding: 13px; }
          .skm-kart h3{ margin-top: 12px; font-size: clamp(52px, 15vw, 80px); }
          .skm-kart__ust span:last-child{ display: none; }
          .skm-kart__alt{ align-items: flex-end; }
          .skm-kart__alt span{ max-width: 58%; }
        }

        /* ── Azaltılmış hareket ──────────────────────────────────────── */
        @media (prefers-reduced-motion: reduce){
          .skm-kart__kagit{
            filter: none !important;
            transform: rotate(var(--angle)) !important;
            transition: none;
          }
          .skm-kart__ust,
          .skm-kart__alt,
          .skm-kart h3{
            opacity: 1 !important;
            transform: none !important;
            transition: none;
          }
          .skm-kart__foto img{
            transform: none !important;
            transition: none;
          }
        }
      `}</style>

      <div className="skm__kartlar">
        {KARTLAR.map((k, i) => (
          <Link
            key={k.id}
            to="/menu"
            className={`skm-kart skm-kart--${k.ton}`}
            aria-label={k.ariaLabel}
            ref={(el) => { kartRefs.current[i] = el }}
          >
            <article className="skm-kart__kagit">
              <header className="skm-kart__ust">
                <span lang={k.ustEtiketLang}>{k.ustEtiket}</span>
                <strong>{k.sira}</strong>
                <span lang="ko">{k.korece}</span>
              </header>

              <h3>{k.baslik}</h3>

              <figure className="skm-kart__foto">
                <img
                  src={k.gorsel}
                  alt={k.alt}
                  width="1080"
                  height="1350"
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: k.poz }}
                />
              </figure>

              <footer className="skm-kart__alt">
                <span>{k.altYazi}</span>
                <strong lang="tr">Menüyü aç →</strong>
              </footer>
            </article>
          </Link>
        ))}
      </div>

      <div className="skm__final-cta">
        <img
          className="skm__final-logo"
          src="/shoku-letter-pattern.png"
          alt="SHO-KU"
          draggable="false"
        />
        <Link className="skm__final-link" to="/menu">Menüyü Gör</Link>
      </div>
    </section>
  )
}
