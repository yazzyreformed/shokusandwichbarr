import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

/*
  ROLL WITH THE REAL — Kaynak: outputs/roll-with-real (bağımsız HTML component)
  React'e birebir taşındı: ölçüler, katman sırası (z-index) ve kırılma
  noktaları kaynaktaki değerlerle aynı.

  KATMAN SIRASI (kaynaktaki gibi, değiştirme):
    z1  zemin           → .real-deal (isolation: isolate ile kendi bağlamı)
    z2  büyük görsel    → hey1.webp
    z3  başlık          → üç satır, sırayla beliriyor
    z4  küçük görsel    → hey2.webp — büyük görselin ÖNÜNE biniyor
    z5  story          → en üstte

  Kaynakta sahnenin üstünde ortalanmış bir "Discover the whole menu" butonu
  vardı; işletme isteğiyle kaldırıldı (06.08.2026) — hero ile bu bölüm aynı
  kağıt zemini paylaşıyor, buton o kesintisiz akışı ortadan bölüyordu. Bölüm
  artık hero'nun doğrudan devamı olarak okunuyor. Menüye giden yol bölümün
  kendi "Learn more" linki ve navbar üzerinden zaten açık.

  SCROLL DAVRANIŞI (üçü de kaynaktan birebir):
   1. Başlığın üç satırı ilk aşağı scroll'da sırayla geliyor (75ms/155ms gecikme).
   2. Büyük görsel "speed 3": sayfa hızının ~%16'sı, +150px → +32px → -50px.
   3. Küçük görsel "speed 4" ama TERS yön: bölüm ekranı geçerken 200px yukarı
      çıkıyor, böylece büyükle sadece beraber kaymıyor, önüne biniyor.

  STİL KAPSAMI: tüm seçiciler .real-deal altında; :root'a değişken yazılmıyor,
  html/body'ye dokunulmuyor. Kaynaktaki global kurallar (`* { box-sizing }`,
  `html/body { background }`) bilerek alınmadı — projenin global stiline
  karışırlardı; zemin rengi zaten section'ın kendisinde.
*/

/*
  RENKLER — kaynaktaki sabit hex'ler yerine sitenin palet token'ları.
  Kaynak sırasıyla #fae8df / #470415 / #31030f kullanıyordu; bunlar markanın
  kendi bordosu değildi. Token'a bağlamak paletin tek yerden yönetilmesini
  sağlıyor: index.css'te değer değişirse bu bölüm de kendiliğinden uyuyor.

    --brand-bordo  #7A1F26  · ana kırmızı-bordo (PANTONE 491 C)
    --brand-kagit  #F7E4DD  · sıcak kağıt zemini, hero ile aynı ton
*/
const KAGIT = 'var(--brand-kagit)'  /* arka plan */
const BORDO = 'var(--brand-bordo)'  /* ana bordo — başlık, metin */

export default function RollWithReal() {
  const sectionRef = useRef(null)
  const stageRef   = useRef(null)
  const heroRef    = useRef(null)
  const detailRef  = useRef(null)
  const titleRef   = useRef(null)

  /* ── 1. Başlık: ilk scroll'da üç satır sırayla ───────────────────────── */
  useEffect(() => {
    const title = titleRef.current
    if (!title) return

    const azHareket = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (azHareket.matches) {
      title.classList.add('is-visible')
      return
    }

    const goster = () => title.classList.add('is-visible')

    const ilkKare  = title.getBoundingClientRect()
    const ekranda  = ilkKare.top < window.innerHeight && ilkKare.bottom > 0

    /* Bölüm sayfa açılışında ekrandaysa: ilk aşağı scroll'u bekle.
       Değilse: ekrana girdiğinde tetikle. */
    if (ekranda && window.scrollY < 2) {
      const ilkScrollda = () => {
        if (window.scrollY < 8) return
        goster()
        window.removeEventListener('scroll', ilkScrollda)
      }
      window.addEventListener('scroll', ilkScrollda, { passive: true })
      return () => window.removeEventListener('scroll', ilkScrollda)
    }

    const gozlemci = new IntersectionObserver(
      ([giris], obs) => {
        if (!giris.isIntersecting) return
        goster()
        obs.disconnect()
      },
      { threshold: 0.04 },
    )
    gozlemci.observe(title)
    return () => gozlemci.disconnect()
  }, [])

  /* ── 2 + 3. Parallax: büyük görsel speed 3, küçük görsel ters speed 4 ── */
  useEffect(() => {
    const section = sectionRef.current
    const stage   = stageRef.current
    const hero    = heroRef.current
    const detail  = detailRef.current
    if (!section || !stage || !hero || !detail) return

    const azHareket = window.matchMedia('(prefers-reduced-motion: reduce)')

    const guncelle = () => {
      if (azHareket.matches) return

      /* Büyük fotoğraf sayfa scroll hızının ~%16'sı kadar hareket ediyor:
         girerken +150px, üst kenarda +32px, çıkarken -50px'e doğru. */
      const sectionTop = section.getBoundingClientRect().top
      const translateY = Math.max(-50, Math.min(150, 32 + sectionTop * 0.16))
      hero.style.transform = `translate3d(0, ${translateY}px, 0)`

      /* Destek görseli ters yönde (speed 4): bölüm ekranı geçerken 200px
         yükseliyor — bu yüzden büyüğü takip etmek yerine önüne biniyor.
         offsetTop layout değeri; transform'dan etkilenmiyor. */
      const dogalUst = stage.getBoundingClientRect().top + detail.offsetTop
      const ilerleme = Math.max(
        0,
        Math.min(1, (window.innerHeight - dogalUst) / (window.innerHeight * 0.5)),
      )
      detail.style.transform = `translate3d(0, ${-200 * ilerleme}px, 0)`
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
    guncelle()

    return () => {
      window.removeEventListener('scroll', planla)
      window.removeEventListener('resize', planla)
    }
  }, [])

  return (
    /* lang="en": bölümün metni baştan sona İngilizce. Sayfa lang="tr" olduğu
       için text-transform:uppercase Türkçe kuralıyla çalışıp "DISCOVER" →
       "DİSCOVER", "VIBE" → "VİBE" üretiyordu. Sitede aynı çözüm başka
       yerlerde de kullanılıyor. */
    <section className="real-deal" lang="en" aria-labelledby="real-deal-title" ref={sectionRef}>
      <style>{`
        /* Kaynağın Deacon Black @font-face bloğu kaldırıldı — bölüm artık
           sitenin kendi fontlarını kullanıyor (aşağıya bak). Font dosyası
           public/fonts/deacon-black.woff2 olarak duruyor; geri dönmek
           istenirse @font-face'i buraya yazmak yeterli. */

        .real-deal{
          /* değişkenler :root'a değil, bölümün kendisine — global çakışma yok */
          --paper:  ${KAGIT};
          --hot:    ${BORDO};
          --ink:    ${BORDO};
          /* Kaynakta taban 20px'ti. Bu projede sayfayı saran 25px'lik sabit
             bordo çerçeve var (App.jsx); 20px içerik onun ALTINDA kalıyordu.
             Taban 26px'e çekildi — 1000px üstünde 2.6vw zaten 26px'i aştığı
             için masaüstü ölçüleri kaynaktakiyle birebir aynı kalıyor. */
          --gutter: clamp(26px, 2.6vw, 54px);

          position: relative;
          /* KAYNAKTAN TEK SAPMA — kaynakta: clamp(1100px, 97.5vw, 1580px)
             O değerle bölüm ~1920px'e göre ayarlanmış; 1280–1600 arasında
             story bloğu alttan kesiliyor ve "Learn more" linki tamamen
             kırpılıp tıklanamaz hâle geliyordu (1440'ta 175px, 1280'de 208px).
             Burada SADECE alt pay açılıyor — hiçbir top/left/width değeri
             değişmedi, yani öğelerin konumu kaynaktakiyle birebir aynı.
             Alt sınır 1320px: 900–1200 arası story'nin top'u 980px'e
             sabitleniyor, oradaki içerik için taban yükseklik gerekiyor. */
          min-height: clamp(1320px, 116vw, 1620px);
          overflow: hidden;
          isolation: isolate;
          background: var(--paper);
          /* Kaynakta Arial'dı; sitenin gövde fontuna alındı ki komşu
             bölümlerle aynı tipografiyi konuşsun. Gerçek marka fontu
             stack'in başında, ücretsiz muadili arkasında — bkz. fonts.css */
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', system-ui, sans-serif;
          color: var(--ink);
        }
        .real-deal *{ box-sizing: border-box; }

        /* ── Sahne ───────────────────────────────────────────────────── */
        .real-deal__stage{
          position: relative;
          width: min(100%, 2048px);
          min-height: clamp(1030px, 92vw, 1510px);
          margin: 0 auto;
        }

        /* ── Başlık (z3) ─────────────────────────────────────────────── */
        .real-deal__title{
          position: absolute;
          z-index: 3;
          top: clamp(175px, 17vw, 350px);
          left: var(--gutter);
          margin: 0;
          color: var(--hot);
          /* Sitenin display fontu — ShokupanSeridi'nin dev tipografisiyle
             aynı stack. Kaynakta 'Deacon Black' vardı. */
          font-family: 'Cy Grotesk Grand', 'Archivo Black', 'Impact', sans-serif;
          font-size: clamp(126px, 15.7vw, 322px);
          font-stretch: condensed;
          font-weight: 900;
          letter-spacing: -0.03em;
          line-height: 0.79;
          text-transform: uppercase;
          pointer-events: none;
        }
        .real-deal__title span{
          display: block;
          white-space: nowrap;
          opacity: 0;
          clip-path: inset(0 100% 0 0);
          transform: translateY(0.14em);
        }
        /* Başlık üç ayrı satır halinde, mevcut giriş animasyonuyla görünür. */
        .real-deal__title.is-visible span{
          animation: real-deal-title-arrive 420ms cubic-bezier(0.2, 0.78, 0.22, 1) forwards;
        }
        .real-deal__title.is-visible span:nth-child(2){ animation-delay:  75ms; }
        .real-deal__title.is-visible span:nth-child(3){ animation-delay: 155ms; }

        @keyframes real-deal-title-arrive{
          to{
            opacity: 1;
            clip-path: inset(0 0 0 0);
            transform: translateY(0);
          }
        }

        /* ── Görseller ───────────────────────────────────────────────── */
        .real-deal__hero,
        .real-deal__detail{
          position: absolute;
          margin: 0;
          overflow: hidden;
          border-radius: 18px;
          will-change: transform;
        }

        /* Büyük görsel — z2 */
        .real-deal__hero{
          z-index: 2;
          top: clamp(100px, 8vw, 167px);
          right: clamp(20px, 4vw, 84px);
          width: min(53vw, 1120px);
          aspect-ratio: 2200 / 2295;
        }
        .real-deal__hero img,
        .real-deal__detail img{
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .real-deal__hero img{ object-position: 50% 10%; }

        /* Küçük görsel — z4: büyüğün ÖNÜNDE */
        .real-deal__detail{
          z-index: 4;
          top: clamp(640px, 50vw, 1024px);
          left: 27.65%;
          width: min(27vw, 424px);
          aspect-ratio: 1;
        }
        /* 02.12.2026: hey2.webp kaynakta kare kırpıldı (kutu da kare), bu
           yüzden object-position artık bir şeyi kırpmıyor — başka oranda bir
           görsele geçilirse yeniden anlam kazanır diye duruyor. */
        .real-deal__detail img{ object-position: center 20%; }

        /* ── Story (z5) ──────────────────────────────────────────────── */
        .real-deal__story{
          position: absolute;
          z-index: 5;
          top: clamp(980px, 88vw, 1230px);
          left: 52%;
          width: min(44%, 760px);
          color: var(--ink);
        }
        .real-deal__story h2{
          margin: 0 0 24px;
          /* başlık olduğu için display fontu — sitenin başlık konvansiyonu */
          font-family: 'Cy Grotesk Grand', 'Archivo Black', 'Impact', sans-serif;
          font-size: clamp(36px, 3.5vw, 52px);
          font-weight: 700;
          letter-spacing: -0.045em;
          line-height: 1;
          text-transform: uppercase;
        }
        .real-deal__story p{
          max-width: 720px;
          margin: 0;
          font-size: clamp(18px, 1.72vw, 24px);
          font-weight: 500;
          line-height: 1.35;
        }
        .real-deal__learn{
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-top: 28px;
          color: var(--ink);
          font-size: 15px;
          font-weight: 800;
          text-decoration: none;
          text-transform: uppercase;
        }
        .real-deal__learn span{
          display: grid;
          width: 44px;
          height: 44px;
          place-items: center;
          border: 1.5px solid var(--ink);
          border-radius: 50%;
          color: var(--hot);
          font-size: 24px;
          transition: color 180ms ease, background-color 180ms ease;
        }
        .real-deal__learn:hover span{
          background: var(--hot);
          color: var(--paper);
        }

        /* ── Kırılma noktaları (kaynaktaki ölçüler) ──────────────────── */
        @media (max-width: 1400px){
          .real-deal__detail{ left: 21%; }
        }

        @media (max-width: 900px){
          .real-deal{ min-height: 1500px; }
          .real-deal__stage{ min-height: 1430px; }
          .real-deal__hero{
            top: 30px;
            right: var(--gutter);
            width: calc(100% - var(--gutter) * 2);
            aspect-ratio: 1 / 1.05;
          }
          .real-deal__title{
            top: 355px;
            font-size: clamp(86px, 22vw, 174px);
            line-height: 0.82;
          }
          .real-deal__detail{
            top: 800px;
            left: auto;
            right: var(--gutter);
            width: min(56vw, 390px);
          }
          .real-deal__story{
            top: 1130px;
            left: var(--gutter);
            width: calc(100% - var(--gutter) * 2);
          }
        }

        /* Kaynakta bu blok 16px kenar boşluğu kullanıyordu; projedeki 25px'lik
           sabit çerçeve o içeriğin 9px'ini örtüyordu. Tüm 16px'ler 26px oldu,
           calc'ler de buna göre güncellendi. Başka hiçbir değer değişmedi. */
        @media (max-width: 520px){
          .real-deal{ min-height: 1260px; }
          .real-deal__stage{ min-height: 1190px; }
          .real-deal__hero{
            top: 24px;
            right: 26px;
            width: calc(100% - 52px);
            border-radius: 12px;
          }
          .real-deal__title{
            top: 305px;
            left: 26px;
            font-size: clamp(62px, 17.5vw, 92px);
          }
          .real-deal__detail{
            top: 630px;
            right: 26px;
            width: 58vw;
            border-radius: 12px;
          }
          .real-deal__story{
            top: 830px;
            left: 26px;
            width: calc(100% - 52px);
          }
          .real-deal__story h2{
            margin-bottom: 16px;
            font-size: 31px;
          }
          .real-deal__story p{ font-size: 16px; }
        }

        /* ── Azaltılmış hareket ──────────────────────────────────────── */
        @media (prefers-reduced-motion: reduce){
          .real-deal__hero,
          .real-deal__detail{
            transition: none;
            transform: none !important;
          }
          .real-deal__title span{
            opacity: 1;
            clip-path: none;
            animation: none !important;
            transform: none;
          }
        }
      `}</style>

      <div className="real-deal__stage" ref={stageRef}>
        <h1 className="real-deal__title" id="real-deal-title" ref={titleRef}>
          <span>Best</span>
          <span>Bad</span>
          <span>Food</span>
        </h1>

        {/* Büyük görsel — z2 */}
        <figure className="real-deal__hero" data-parallax="hero" ref={heroRef}>
          <img
            src="/hey1.webp"
            alt="Shoku mutfağında elde tutulan, üzeri mayonez ve taze soğanla süslenmiş çıtır lokma"
            width="1350"
            height="1688"
            loading="lazy"
            decoding="async"
          />
        </figure>

        {/* Küçük görsel — z4, büyüğün önüne biniyor */}
        <figure className="real-deal__detail" data-parallax="detail" aria-hidden="true" ref={detailRef}>
          <img
            src="/hey2.webp"
            alt=""
            width="1125"
            height="1125"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div className="real-deal__story">
          <h2>Şehirde kuralları yıkan bir yer var.</h2>
          <p>
            İlk ısırıkta anlarsın: dışı çıtır, içi yumuşacık shokupan ekmeği,
            bol malzeme ve el yapımı soslar. Her sandviç sıcak hazırlanır,
            yüksek sesle servis edilir. Sürpriz yok; her seferinde aynı güçlü
            SHO-KU lezzeti.
          </p>
          {/* Kaynaktaki #about bağlantısı → projenin hakkımızda sayfası */}
          <Link className="real-deal__learn" to="/hakkimizda">
            <span aria-hidden="true">➜</span>
            Bizi tanı
          </Link>
        </div>
      </div>
    </section>
  )
}
