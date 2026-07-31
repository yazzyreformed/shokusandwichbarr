import { Fragment, useEffect, useRef, useState } from 'react'

/*
  KURAL YIKAN — anlatı: anlatilar/kural-yikan-anlati.md

  Mekanik kaynağı burritomadre.rs/en/ hero'su. Orada başlık bir Lottie (After
  Effects export'u); burada aynı hareket gerçek yazıyla kuruldu — Türkçe metin
  seçilebilir ve aranabilir kalsın diye.

  Lottie'den çıkarılan ve BİREBİR korunan değerler:
    · kelime yukarıdan iner: translateY(-100%) → 0
    · easing cubic-bezier(.5,0,0,1) — hızlanarak iner, sonda sert frenler
    · kelimeler birlikte fırlar (gecikme 0/35/76/121ms) ama sırayla oturur
      (süre 810/917/1052/1250ms) — eşit süreli stagger DEĞİL
    · hareket boyunca satır maskeli; oturunca maske kalkar ki kelime kutusunun
      dışına taşabilsin (kaynakta maskesiz kopyanın sert kesmeyle devreye
      girmesiyle yapılıyor, burada overflow'un serbest bırakılmasıyla)

  Kompozisyon da kaynaktan: başlık medyanın ÜSTÜNDE (z:2), büyük medya sağdan
  taşar, küçük kart sol altta ikisinin üstüne biner.
*/

/* Kaynakta "ROLL WITH THE REAL" = 4 animasyon grubu ama 3 SATIR — "WITH" ve
   "THE" aynı satırda, ayrı ayrı hareket ediyor. Aynı yapı burada da korundu:
   4 birim, 3 satır. Zamanlamalar Lottie'den (kare/60 → ms). */
const SATIRLAR = [
  [{ metin: 'Şehirde',      gecikme:   0, sure:  810 }],
  [{ metin: 'kuralları',    gecikme:  35, sure:  917 },
   { metin: 'yıkan',        gecikme:  76, sure: 1052 }],
  [{ metin: 'bir yer var.', gecikme: 121, sure: 1250 }],
]

/* Başlık iki kopya halinde yazılır ve medyanın sol kenarından kırpılır:
   kağıt tarafı bordo, medya tarafı beyaz. Satır bazlı renklendirme yanlış olurdu —
   başlık sola dayalı olduğu için satırın tamamı değil, yalnız SAĞ UCU medyaya biniyor. */
function Baslik({ ton }) {
  return (
    <h2 className={`ky-baslik ky-${ton}`} aria-hidden={ton === 'ust' ? 'true' : undefined}>
      {SATIRLAR.map((satir, i) => (
        <span key={i} className="ky-satir">
          {satir.map((b, j) => (
            <Fragment key={b.metin}>
              {/* boşluk span'ın DIŞINDA — inline-block'un başındaki boşluk
                  kırpılır, kelimeler birbirine yapışırdı */}
              {j > 0 && ' '}
              <span
                className="ky-kelime"
                style={{ transitionDuration: `${b.sure}ms`, transitionDelay: `${b.gecikme}ms` }}
              >
                {b.metin}
              </span>
            </Fragment>
          ))}
        </span>
      ))}
    </h2>
  )
}

const EASE = 'cubic-bezier(.5, 0, 0, 1)'
const TOPLAM = 1371   // en geç biten satır — maskeler bu anda kalkar

export default function KuralYikan() {
  const [oynat, setOynat]   = useState(false)
  const [bitti, setBitti]   = useState(false)
  const bolumRef            = useRef(null)

  /* Kaynaktaki tetikleyici: arriving_to_viewport, tek atım (loop yok) */
  useEffect(() => {
    const el = bolumRef.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOynat(true); setBitti(true)
      return
    }

    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      setOynat(true)
      obs.disconnect()
    }, { threshold: 0.25 })

    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  /* Maske ancak en geç satır oturduktan sonra kalkar */
  useEffect(() => {
    if (!oynat || bitti) return
    const t = setTimeout(() => setBitti(true), TOPLAM + 40)
    return () => clearTimeout(t)
  }, [oynat, bitti])

  return (
    <section ref={bolumRef} className="ky">
      <style>{`
        .ky{
          position: relative;
          background: var(--brand-kagit);
          padding: clamp(3.5rem, 9vh, 7rem) 0 clamp(4rem, 10vh, 8rem);
          overflow-x: clip;
        }

        .ky-sahne{
          --ky-pad:    clamp(1.9rem, 4vw, 3.1rem);
          --ky-medya:  min(60%, 768px);   /* kaynakta 768px */
          --ky-tasma:  clamp(1rem, 3.5vw, 3.2rem);  /* sağ kenardan taşma payı */
          position: relative;
          max-width: 1280px;
          margin: 0 auto;
          padding-inline: var(--ky-pad);
        }

        /* ── BÜYÜK MEDYA — kaynakta 768×801, sağ kenardan taşar ── */
        .ky-medya{
          position: relative;
          margin-left: auto;
          width: var(--ky-medya);
          aspect-ratio: 768 / 801;
          /* padding'i yutup üstüne taşma payı ekler → viewport kenarını geçer */
          margin-right: calc(-1 * (var(--ky-pad) + var(--ky-tasma)));
          overflow: hidden;
        }
        /* Videonun sol tarafı bordo perdeyle koyulaşır: beyaz başlık orada
           duruyor ve video karesi yer yer aydınlık. Kaynaktaki görsel zaten
           koyu kırmızı olduğu için orada perdeye gerek yok. */
        .ky-medya::after{
          content: '';
          position: absolute; inset: 0;
          pointer-events: none;
          background: linear-gradient(100deg,
            rgba(21,12,12,.86) 0%,
            rgba(21,12,12,.62) 32%,
            rgba(21,12,12,.18) 58%,
            rgba(21,12,12,0)   82%);
        }
        .ky-medya video{
          width: 100%; height: 100%;
          object-fit: cover; display: block;
        }

        /* ── BAŞLIK — medyanın ÜSTÜNDE, iki kırpılmış kopya ── */
        .ky-baslik{
          position: absolute;
          left:  var(--ky-pad);
          right: var(--ky-pad);
          top: clamp(1.5rem, 5vw, 4rem);
          z-index: 2;
          margin: 0;
          font-family: 'Cy Grotesk Grand', 'Archivo Black', Impact, sans-serif;
          /* 6.6vw: 1280px'te 84px → "kuralları" tam medya kenarında biter,
             "yıkan" bütünüyle medyanın üstüne düşer (kaynaktaki "THE" gibi).
             Üst sınır 5.6rem çünkü sahne 1280'de sabitleniyor; punto büyümeye
             devam ederse bindirme oranı bozulur. */
          font-size: clamp(2.2rem, 6.9vw, 5.8rem);
          line-height: .88;
          letter-spacing: -.025em;
          text-transform: uppercase;
          color: var(--brand-bordo);
          pointer-events: none;
        }

        /* satır maskesi — hareket boyunca kapalı, oturunca açılır */
        .ky-satir{
          display: block;
          overflow: hidden;
        }
        .ky-bitti .ky-satir{ overflow: visible; }

        .ky-kelime{
          display: inline-block;
          transform: translateY(-100%);
          transition-property: transform;
          transition-timing-function: ${EASE};
        }
        .ky-oynat .ky-kelime{ transform: translateY(0); }

        /* Kırpma çizgisi = medyanın sol kenarı.
           Medya sağa dayalı ve taşma payı kadar dışarı çıktığı için sol kenarı
           içerik kutusunun sağından (medya genişliği − taşma) kadar içeride. */
        .ky-baslik{ --x: calc(100% - var(--ky-medya) + var(--ky-tasma)); }
        .ky-alt{                             /* kağıt tarafı */
          color: var(--brand-bordo);
          clip-path: inset(0 calc(100% - var(--x)) 0 0);
        }
        .ky-ust{                              /* medya tarafı — video koyu, beyaz okunur */
          color: var(--brand-white);
          clip-path: inset(0 0 0 var(--x));
        }

        /* ── KÜÇÜK KART — sol altta, ikisinin üstüne biner ── */
        /* Kaynakta kart, büyük görselin sol-alt köşesini keser (52px bindirme).
           Sol konum yüzdeyle veriliyor ki genişlik piksel tavanına takılsa bile
           kartın sağ ucu medyanın sol kenarını geçsin. */
        .ky-kart{
          position: absolute;
          z-index: 3;
          left: clamp(1.5rem, 24%, 19rem);
          bottom: clamp(-2rem, -3vw, -1rem);
          width: clamp(150px, 27vw, 350px);
        }
        .ky-kart-gorsel{
          width: 100%;
          aspect-ratio: 1;
          overflow: hidden;
          box-shadow: 0 22px 50px rgba(21,12,12,.35);
        }
        .ky-kart-gorsel img{ width: 100%; height: 100%; object-fit: cover; display: block; }

        .ky-kart-alt{ margin-top: .85rem; }
        .ky-etiket{
          display: block;
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          font-size: clamp(.72rem, 1.15vw, .95rem);
          line-height: 1.25;
          letter-spacing: .02em;
          color: var(--brand-bordo);
          text-transform: uppercase;
        }
        .ky-alt-metin{
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: clamp(.72rem, 1vw, .85rem);
          color: rgba(21,12,12,.55);
          margin: .35rem 0 .6rem;
        }
        .ky-cta{
          display: inline-flex; align-items: center; gap: .4rem;
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-weight: 600; font-size: .72rem; letter-spacing: .18em;
          text-transform: uppercase; text-decoration: none;
          color: var(--brand-bordo);
          border-bottom: 1.5px solid currentColor;
          padding-bottom: 2px;
          transition: gap 260ms cubic-bezier(.22,1,.36,1), opacity 200ms ease;
        }
        .ky-cta:hover{ gap: .75rem; opacity: .7; }

        /* ── MOBİL — sahne yeniden kurulur ──
           Bindirme dar ekranda okunmaz hale geliyor: başlık akışa girer,
           medya altına düşer, kart medyanın köşesine oturur. */
        @media (max-width: 860px){
          .ky-baslik{
            position: static;
            margin-bottom: 1.6rem;
            font-size: clamp(2.3rem, 11vw, 4rem);
          }
          /* dar ekranda bindirme yok → kırpma da yok, ikinci kopya gereksiz */
          .ky-alt{ clip-path: none; }
          .ky-ust{ display: none; }
          .ky-medya{
            width: 100%;
            margin-right: 0;
            aspect-ratio: 4/5;
          }
          .ky-kart{
            position: relative;
            left: auto; bottom: auto;
            width: min(62%, 260px);
            margin: -3.5rem 0 0 auto;
            padding-right: 0;
          }
        }

        @media (prefers-reduced-motion: reduce){
          .ky-kelime{ transition-duration: 1ms !important; transform: none !important; }
        }
      `}</style>

      <div className={`ky-sahne${oynat ? ' ky-oynat' : ''}${bitti ? ' ky-bitti' : ''}`}>

        {/* iki kopya, medyanın sol kenarından kırpılıyor — üstteki dekoratif */}
        <Baslik ton="alt" />
        <Baslik ton="ust" />

        <div className="ky-medya kemer-dar">
          <video src="/video.mp4" autoPlay muted loop playsInline preload="metadata" />
        </div>

        <div className="ky-kart">
          <div className="ky-kart-gorsel kemer-dar">
            <img src="/thestage/3.jpg" alt="Shoku Sandwich Bar × CookTheStage gecesi" loading="lazy" />
          </div>
          <div className="ky-kart-alt">
            <span className="ky-etiket" lang="en">Shoku Sandwich Bar<br />× CookTheStage</span>
            <p className="ky-alt-metin">Turning nights into stages 🪩🤙🏼🔥</p>
            <a className="ky-cta" href="https://cookthestage.com" target="_blank" rel="noopener noreferrer">
              <span lang="en">Cookthestage</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
