import useMedya from '../lib/useMedya'

/*
  HERO — masaüstünde üst marka alanı ve alt fotoğraf ayrı katmanlardır.
  Alt katmanda /hero-karbon.webp durur; görselin yalnızca fotoğraf bölümü
  görünür. Üstte gerçek vektör logo beyaz zemindedir.

  Mobilde aynı görsel tam boy gösterilir — dikey çekim olduğu için kırpılmadan
  oturuyor. CTA şimdilik yoktur.

  01.12.2026 — iki düzen ayrı görsel kullanıyordu (/hero-final.jpg yatay,
  /hero-tursu.jpg dikey). İşletme isteğiyle ikisi de tek dikey görsele geçti;
  masaüstünde bandın hangi bölümü görüneceğini `object-position` ayarlıyor.

  10.08.2026 — iki düzen eskiden de DOM'da birlikte duruyordu, görünmeyeni
  CSS ile gizleniyordu. Gizli <img> de indirildiği için her ziyaretçi iki
  hero görselini birden çekiyordu; artık yalnızca eşleşen dal render ediliyor
  (bkz. src/lib/useMedya.js). CSS'teki media query'ler yedek olarak duruyor.
*/

export default function Hero() {
  const mobil = useMedya('(max-width: 700px)')

  return (
    <section className="editorial-hero grain" aria-label="Shoku Sandwich Bar giriş">
      <style>{`
        .editorial-hero {
          --eh-final-y: clamp(22px, 2.5vh, 32px);
          position: relative;
          height: 100svh;
          min-height: 600px;
          overflow: hidden;
          isolation: isolate;
          background: var(--brand-kagit);
        }

        /* ── MASAÜSTÜ · ayrı marka alanı + değişmeyen alt fotoğraf ── */
        .eh-final-desktop {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          /* 50% değil 60%: görsel dikey, bant ise ekranın alt %54'ü. Ortadan
             kesince bardağın dibi bandın üstünde yarım kalıyordu; 60'ta
             kompozisyon sandviç–sos–lokma üçlüsüne oturuyor. */
          object-position: 50% 60%;
          transform: translateY(var(--eh-final-y));
          clip-path: inset(46% 0 0 0);
        }
        .eh-desktop-marka {
          position: absolute;
          z-index: 1;
          top: 0;
          left: 0;
          right: 0;
          height: calc(46% + var(--eh-final-y));
          display: flex;
          align-items: center;
          justify-content: center;
          padding: clamp(92px, 11vh, 128px) 2rem clamp(18px, 3vh, 34px);
          background: #fff;
          color: var(--brand-bordo);
        }
        .eh-desktop-logo {
          width: min(52vw, 850px);
        }
        /* Müşterinin istediği düz geçiş çizgisi, görseldeki birleşime oturur. */
        .eh-final-gecis {
          position: absolute;
          z-index: 2;
          top: calc(46% + var(--eh-final-y));
          left: 0;
          right: 0;
          height: clamp(10px, .75vw, 14px);
          transform: translateY(-50%);
          background: var(--brand-bordo);
          pointer-events: none;
        }

        /* ── MOBİL · gerçek logo + özgün dikey fotoğraf ─────────── */
        .eh-mobile {
          display: none;
          width: 100%;
          height: 100%;
          flex-direction: column;
        }
        .eh-mobile-marka {
          flex: 0 0 36svh;
          min-height: 250px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 82px 1.25rem .75rem;
          background: var(--brand-kagit);
          color: var(--brand-bordo);
        }
        .eh-mobile-title {
          width: min(88vw, 540px);
          margin: 0;
        }
        .eh-mobile-logo { width: 100%; }
        .eh-mobile-gecis {
          flex: 0 0 10px;
          background: var(--brand-bordo);
        }
        .eh-mobile-foto-alan {
          flex: 1 1 auto;
          min-height: 0;
          overflow: hidden;
          background: #110f0e;
        }
        .eh-mobile-foto {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 46%;
        }

        @media (max-width: 700px) {
          .eh-final-desktop,
          .eh-final-gecis,
          .eh-desktop-marka { display: none; }
          .eh-mobile { display: flex; }
        }
      `}</style>

      <h1 className="sr-only">The Sho-ku</h1>

      {!mobil && (
        <>
          <div className="eh-desktop-marka" aria-hidden="true">
            <span className="brand-logo eh-desktop-logo" />
          </div>

          {/* fetchpriority küçük harf: React 18 camelCase yazımı tanımıyor,
              niteliği DOM'a hiç basmıyordu — LCP ipucu boşa gidiyordu. */}
          <img
            className="eh-final-desktop"
            src="/hero-karbon.webp"
            alt="Aktif karbonlu ekmekle hazırlanan tavuklu sandviç, yanında ranch soslu kızarmış lokmalar ve Shoku bardağında içecek"
            width="1366"
            height="1707"
            fetchpriority="high"
            decoding="async"
          />
          <div className="eh-final-gecis" aria-hidden="true" />
        </>
      )}

      {mobil && (
        <div className="eh-mobile">
          <div className="eh-mobile-marka">
            <div className="eh-mobile-title" aria-hidden="true">
              <span className="brand-logo eh-mobile-logo" />
            </div>
          </div>
          <div className="eh-mobile-gecis" aria-hidden="true" />
          <div className="eh-mobile-foto-alan">
            <img
              className="eh-mobile-foto"
              src="/hero-karbon.webp"
              alt="Aktif karbonlu ekmekle hazırlanan tavuklu sandviç, yanında ranch soslu kızarmış lokmalar ve Shoku bardağında içecek"
              width="1366"
              height="1707"
              fetchpriority="high"
              decoding="async"
            />
          </div>
        </div>
      )}
    </section>
  )
}
