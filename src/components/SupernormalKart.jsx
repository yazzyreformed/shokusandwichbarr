import { useEffect, useRef } from 'react'

/*
  SupernormalKart — Kaynak: component-havuzu-main-2 / components/sections/SupernormalHero.tsx
  Ne yapar: Önce tek başına dev başlık (scroll "kilidi" = sticky pin). Scroll'da video alttan
            yukarı tam yüksekliğe büyür (beyaz başlık video üstünde, arkadaki başlıkla tam
            hizalı), sonra video sağa doğru daralıp dikey karta döner → arkadaki
            başlık ortaya çıkar. Final konuma gelince scroll devam eder.
  Renkler proje paletine uyarlandı (brand-ink zemin + brand-white başlık). Video: /yeni.mp4
  Kaynaktaki 12px→64px border-radius animasyonu çıkarıldı — çerçeve köşeli.

  EL (shaka) — kaynakta yok, bu projeye özel:
    Kart sağa daralırken açılan sol boşluğa el "açılarak" giriyor. Hepsi
    scroll progress'ine bağlı (kendi başına dönen bir loop DEĞİL):
      · avuç içinden dışa doğru büyüyen noktasal (radial) maske  (--rv değişkeni)
      · scale 0.86 → 1 ve giriş açısı 118° → 104°, ease-out ile yerine oturma
      · opaklık rampası
    Açılma, kartın sol kenarı elin sağ kenarını geçtikten SONRA başlar (JS'te
    hesaplanıyor) — yani el hiçbir karede videonun üstüne binmiyor.
    Yerine oturunca bilekten (transform-origin: bottom center) ±10°'lik salınım devralır.
    Görsel: /el-krem.png — elson.png'den üretildi (RGB krem'e çevrildi, alfa/tarama dokusu aynen).
*/

const BG   = '#150C0C'   // brand-ink
const TEXT = '#FFFFFF'   // brand-white
const EL   = '/el-krem.png'   // bordo denemek için: /el-bordo.png

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const mapRange = (inMin, inMax, outMin, outMax, v) =>
  clamp(
    outMin + ((v - inMin) / (inMax - inMin)) * (outMax - outMin),
    Math.min(outMin, outMax),
    Math.max(outMin, outMax),
  )

export default function SupernormalKart() {
  const wrapRef    = useRef(null)
  const elementRef = useRef(null)
  const inTextRef  = useRef(null)
  const elRef      = useRef(null)
  const ctaRef     = useRef(null)

  useEffect(() => {
    const wrap    = wrapRef.current
    const element = elementRef.current
    const inText  = inTextRef.current
    const el      = elRef.current
    const cta     = ctaRef.current
    if (!wrap || !element || !inText) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      // sade final görünüm: küçük dikey kart sağda, el çizilmiş hâlde
      element.style.height = '100%'
      element.style.width  = '32%'
      inText.style.opacity = '0'
      if (el) {
        el.style.opacity   = '1'
        el.style.transform = 'translate(-50%, -50%) rotate(104deg) scale(1)'
        el.style.setProperty('--rv', '118')
      }
      if (cta) { cta.style.opacity = '1'; cta.style.transform = 'none' }
      return
    }

    let raf = 0
    const render = () => {
      raf = 0
      const r = wrap.getBoundingClientRect()
      // wrap içinde ne kadar ilerledik (start top top → end bottom bottom)
      const scrollable = r.height - window.innerHeight
      const progress   = clamp(-r.top / Math.max(scrollable, 1), 0, 1)

      // Faz A — büyüme (height 0 → 100%)
      const grow   = mapRange(0.05, 0.68, 0, 1, progress)
      // Faz B — daralma (width 100% → 32%)
      const shrink = mapRange(0.58, 1.0, 0, 1, progress)

      element.style.height = `${(grow * 100).toFixed(2)}%`
      element.style.width  = `${(100 - shrink * 68).toFixed(2)}%`

      // Beyaz başlık VIEWPORT'a sabit (arkadaki başlıkla tam çakışık, tek yazı gibi).
      // Kart sağa-yaslı daraldıkça sol kenarı sağa kayar → ters translate ile telafi.
      const containerW    = element.parentElement?.clientWidth || 0
      const cardLeftShift = containerW * shrink * 0.68
      inText.style.transform = `translateX(${(-cardLeftShift).toFixed(1)}px)`

      /* ── EL ───────────────────────────────────────────────────────
         Kartın sol kenarı elin sağ kenarını geçmeden el çizilmeye başlamaz.
         El 90° döndürülmüş olduğu için ekrandaki yarı genişliği = offsetHeight/2
         (transform'dan bağımsız layout ölçüsü → salınım titreşim yaratmaz).      */
      if (el && containerW) {
        const elSagKenar = el.offsetLeft + el.offsetHeight / 2 + 28   // 28px nefes payı
        const temiz      = clamp(elSagKenar / (containerW * 0.68), 0, 0.94)
        const cizim      = mapRange(temiz, Math.min(temiz + 0.5, 1), 0, 1, shrink)
        const yumusak    = 1 - Math.pow(1 - cizim, 3)                 // ease-out

        const opak = mapRange(temiz, temiz + 0.06, 0, 1, shrink)

        el.style.setProperty('--rv', (cizim * 130 - 12).toFixed(1))
        el.style.opacity   = opak.toFixed(3)
        el.style.transform =
          `translate(-50%, -50%) rotate(${(104 + (1 - yumusak) * 14).toFixed(2)}deg)` +
          ` scale(${(0.86 + yumusak * 0.14).toFixed(3)})`

        /* CTA elle EŞ ZAMANLI doğar: aynı opaklık rampası, aynı ease-out */
        if (cta) {
          cta.style.opacity   = opak.toFixed(3)
          cta.style.transform = `translateY(${((1 - yumusak) * 16).toFixed(1)}px)`
        }
      }
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(render)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    render()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="snk-section">
      <style>{`
        .snk-section {
          position: relative;
          background: ${BG};
          color: ${TEXT};
        }
        /* uzun scroll alanı = pin trigger */
        .snk-wrap {
          position: relative;
          height: 360vh;
          overflow: clip;
        }
        /* sol/sağ çerçeve boşluğu — sayfadaki 25px fixed border payı dahil */
        .snk-pad {
          --snk-pad: clamp(2.25rem, 4vw, 3.5rem);
          padding-left:  var(--snk-pad);
          padding-right: var(--snk-pad);
          height: 100%;
        }
        /* CSS sticky ile pin */
        .snk-sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          padding: clamp(84px, 12vh, 120px) 0 40px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;   /* dikeyde altta (alttan büyüme) */
          align-items: flex-end;        /* yatayda sağda (sağa daralma) */
          overflow: clip;
        }

        /* video kartı — JS height/width animasyonu (çerçeve köşeli) */
        .snk-element {
          position: relative;
          z-index: 3;
          width: 100%;
          height: 0;
          border-radius: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          will-change: height, width;
        }
        .snk-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          background: ${BG};
        }
        /* video üstündeki BEYAZ başlık — sabit */
        .snk-in-text {
          position: absolute;
          z-index: 4;
          bottom: 10px;
          left: 2.75rem;
          margin: 0;
          color: #fff;
          letter-spacing: -0.01em;
          line-height: 1.02;
          font-size: clamp(2rem, 5.4vw, 82px);   /* display fontu, gövde fontundan çok daha geniş */
          text-transform: uppercase;
          white-space: nowrap;
          pointer-events: none;
          text-shadow: 0 2px 20px rgba(0,0,0,0.45);
        }


        /* ── EL (shaka) ──────────────────────────────────────────────
           Sarmalayıcı: konum + 90° yatırma (alt/bilek sola bakar) + maske ilerlemesi.
           İçteki img: bilekten salınım. İkisi ayrı katman → biri diğerini ezmez.  */
        .snk-el {
          position: absolute;
          left: calc(23.5vw - var(--snk-pad));  /* çeyrek merkezinden hafif sola */
          top: 28%;                             /* ve hafif aşağı */
          width: clamp(150px, 17vw, 268px);
          z-index: 5;
          opacity: 0;
          pointer-events: none;
          transform: translate(-50%, -50%) rotate(104deg) scale(0.86);
          will-change: transform, opacity;
          --rv: -12;                            /* maske yarıçapı (%) — JS sürer */
        }
        .snk-el img {
          display: block;
          width: 100%;
          height: auto;
          transform-origin: bottom center;      /* = bilek */
          animation: snk-el-salla 1.5s cubic-bezier(0.45, 0, 0.55, 1) infinite;
          /* avuç içinden dışa doğru büyüyen noktasal maske */
          -webkit-mask-image: radial-gradient(circle farthest-corner at 50% 64%,
            #000 calc(var(--rv) * 1% - 11%), rgba(0,0,0,0) calc(var(--rv) * 1% + 11%));
          mask-image: radial-gradient(circle farthest-corner at 50% 64%,
            #000 calc(var(--rv) * 1% - 11%), rgba(0,0,0,0) calc(var(--rv) * 1% + 11%));
        }
        /* eşit olmayan genlik + tek yönlü döngü → metronom değil, gerçek el sallama */
        @keyframes snk-el-salla {
          0%   { transform: rotate(-9deg); }
          18%  { transform: rotate(7deg); }
          32%  { transform: rotate(-4deg); }
          50%  { transform: rotate(11deg); }
          66%  { transform: rotate(-6deg); }
          82%  { transform: rotate(6deg); }
          100% { transform: rotate(-9deg); }
        }

        /* arkadaki zemin + krem başlık (final state'te görünür)
           z-index YOK (auto): stacking context kurmasın ki içindeki CTA z=5 ile
           kartın üstüne çıkabilsin. Kartın altında kalması DOM sırasından geliyor. */
        .snk-second {
          position: absolute;
          inset: 0;
          background: ${BG};
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 0 0 50px 2.75rem;  /* in-text ile aynı hizada */
        }
        .snk-alt { position: relative; }
        .snk-out-text {
          margin: 0;
          color: ${TEXT};
          letter-spacing: -0.01em;
          line-height: 1.02;
          font-size: clamp(2rem, 5.4vw, 82px);
          text-transform: uppercase;
          white-space: nowrap;
        }

        /* ── CTA ─────────────────────────────────────────────────────
           bottom:100% = başlığın üst kenarı. Absolute olduğu için başlığın
           konumunu DEĞİŞTİRMEZ (beyaz kopyayla piksel hizası korunur).
           z=5 ile kartın üstüne çıkar: elle AYNI ANDA doğar, kartın açılmasını
           beklemez (opaklığı JS'te elin ilerlemesine bağlı). */
        .snk-cta-blok {
          position: absolute;
          left: 0;
          bottom: 100%;
          margin-bottom: clamp(28px, 3.4vh, 46px);
          z-index: 5;
          opacity: 0;
          will-change: opacity, transform;
        }

        .snk-cta {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 15px 30px;
          border-radius: 4px;
          background: #773636;
          color: ${TEXT};
          font-weight: 600;
          font-size: 0.8rem;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          text-decoration: none;
          box-shadow: 0 12px 30px rgba(0,0,0,0.45);
          transition: transform 300ms cubic-bezier(.22,1,.36,1), filter 300ms ease-out;
        }
        .snk-cta:hover { transform: translateY(-2px); filter: brightness(1.15); }
        .snk-cta:active { transform: translateY(0); }
        .snk-ok { transition: transform 300ms cubic-bezier(.22,1,.36,1); }
        .snk-cta:hover .snk-ok { transform: translateX(5px); }

        @media (max-width: 991px) {
          .snk-wrap { height: 320vh; }
          .snk-in-text, .snk-out-text { letter-spacing: -1.5px; }
        }
        @media (max-width: 600px) {
          /* max-width: final'de sağa daralan kartın altında kalmasın (ikisinde de aynı → satır kırılımı birebir) */
          .snk-in-text, .snk-out-text {
            font-size: 7.4vw;
            white-space: normal;
            line-height: 1.08;
            max-width: 62%;
          }
          .snk-in-text { left: 1.25rem; }
          .snk-second { padding: 0 0 50px 1.25rem; }
          .snk-el { width: clamp(96px, 30vw, 150px); top: 22%; }
          /* dar ekranda kart sağda dar bir şerit — metin ona girmesin */
          .snk-cta-blok { margin-bottom: 22px; }
          .snk-cta { padding: 13px 22px; font-size: 0.72rem; letter-spacing: 0.18em; }
        }

        @media (prefers-reduced-motion: reduce) {
          .snk-el img { animation: none; }
        }
      `}</style>

      <div className="snk-wrap" ref={wrapRef}>
        <div className="snk-pad">
          <div className="snk-sticky">
            {/* el (shaka) — kart sağa çekilirken boşalan alana çizilir */}
            <div className="snk-el" ref={elRef} aria-hidden="true">
              <img src={EL} alt="" />
            </div>

            {/* arkadaki zemin + krem başlık + gerekçe/CTA */}
            <div className="snk-second">
              <div className="snk-alt">
                {/* Başlığın ÜSTÜNE absolute yaslanır: akışa girmediği için
                    krem başlık yerinden oynamaz → beyaz kopyayla hizası bozulmaz. */}
                <div className="snk-cta-blok" ref={ctaRef}>
                  <a className="snk-cta font-body" href="/menu">
                    Menüyü gör
                    <span className="snk-ok" aria-hidden="true">→</span>
                  </a>
                </div>

                <h2 className="snk-out-text font-display" aria-hidden="true">
                  Bu ekmek
                  <br />
                  sıradan
                  <br />
                  değil.
                </h2>
              </div>
            </div>

            {/* öndeki video kartı + beyaz başlık */}
            <div className="snk-element" ref={elementRef}>
              <video className="snk-video" autoPlay muted loop playsInline>
                <source src="/yeni.mp4" type="video/mp4" />
              </video>
              <h2 className="snk-in-text font-display" ref={inTextRef}>
                Bu ekmek
                <br />
                sıradan
                <br />
                değil.
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
