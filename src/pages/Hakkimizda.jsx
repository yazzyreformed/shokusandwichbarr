import { useEffect, useRef } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import DamaSeridi from '../components/DamaSeridi'

/*
  HAKKIMIZDA

  Kaynak: kurumsal kimlik kılavuzu, STRATEJİ bölümü (s.4-8).
  Ama METİN kılavuzdan alıntı DEĞİL. Kılavuzdaki "Yaramaz / Cesur / Meraklı"
  gibi sıfatlar markanın kendine ayna tuttuğu iç notlardır; ziyaretçiye
  "biz cesuruz" diye söylemek o enerjiyi taşımaz, sadece iddia eder.
  Burada aynı enerji tutum olarak yazıldı: kısa cümle, iddiasını kanıtla
  destekleyen ton, hafif sırıtan bir özgüven.

  Kılavuzdan kök alan başlıklar:
    01  gelenek → yeni nesil yorumu              (Marka Fikri)
    ——  sıradanı tekrar etmeme                    (Değer: Yenilikçilik)
    02  Shokupan × street food füzyonu            (Çıkış Noktası / Cesaret)
    03  kendi sosları, malzeme kalitesi           (Değer: Kalite)
    04  hızlı tüketilen değil, keşfedilen marka   (Premium yaklaşım)

  Görsel çerçeveler kemer formunda — kılavuz s.78'deki cephe kapısının silueti.
*/

function Frame() {
  return (
    <div aria-hidden="true" style={{
      position: 'fixed', inset: 0,
      borderTop: '25px solid #773636',
      borderLeft: '25px solid #773636',
      borderRight: '25px solid #773636',
      zIndex: 9999, pointerEvents: 'none',
    }} />
  )
}

function useFadeIn(direction = 'left') {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tx = direction === 'left' ? '-50px' : direction === 'right' ? '50px' : '0'
    el.style.opacity = '0'
    el.style.transform = `translateX(${tx})`
    el.style.transition = 'opacity .9s cubic-bezier(.16,1,.3,1), transform .9s cubic-bezier(.16,1,.3,1)'
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      el.style.opacity = '1'
      el.style.transform = 'translateX(0)'
      obs.disconnect()
    }, { threshold: 0.2 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [direction])
  return ref
}

function Bolum({ no, etiket, baslik, gorsel, alt, ters = false, children }) {
  const metinRef  = useFadeIn(ters ? 'right' : 'left')
  const gorselRef = useFadeIn(ters ? 'left' : 'right')

  return (
    <section className="px-10 sm:px-14 md:px-20 lg:px-28 py-16">
      <div
        className={`max-w-7xl mx-auto flex flex-col items-center gap-14 md:gap-20 ${
          ters ? 'md:flex-row-reverse' : 'md:flex-row'
        }`}
      >
        <div ref={metinRef} className="flex-1 flex flex-col gap-6">
          <span className="hk-eyebrow">✦ {no} — {etiket}</span>
          <h2 className="hk-h2">{baslik}</h2>
          {children}
          <div className="w-12 h-px mt-1" style={{ background: 'var(--brand-bordo)' }} />
        </div>

        <div ref={gorselRef} className="flex-1 w-full">
          <div className="hk-kemer kemer">
            <img src={gorsel} alt={alt} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Hakkimizda() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-clip" style={{ background: 'var(--brand-ink)' }}>
      <Frame />
      <Navbar />

      <style>{`
        .hk-eyebrow{
          font-family: 'ITC Avant Garde Gothic Pro','Poppins',sans-serif;
          font-size: .7rem; letter-spacing: .4em; text-transform: uppercase;
          color: var(--brand-bordo);
        }
        .hk-h2{
          font-family: 'Cy Grotesk Grand','Archivo Black',sans-serif;
          font-size: clamp(2rem, 4.6vw, 3.9rem); line-height: 1.04;
          letter-spacing: -.015em; color: var(--brand-white); margin: 0;
        }
        .hk-p{
          font-family: 'ITC Avant Garde Gothic Pro','Poppins',sans-serif;
          font-size: clamp(.95rem, 1.2vw, 1.08rem); line-height: 1.78;
          color: rgba(255,255,255,.62); max-width: 540px; margin: 0;
        }
        .hk-p strong{ color: var(--brand-white); font-weight: 600; }

        /* Kemer formunun kendisi index.css'teki .kemer sınıfında;
           burada yalnız bu sayfaya özel oran ve gölge. */
        .hk-kemer{
          position: relative;
          width: 100%;
          aspect-ratio: 4/5;
          box-shadow: 0 32px 80px rgba(0,0,0,.55);
        }

        /* Tutum bandı — tam genişlik bordo, tek cümle */
        .hk-bant{
          background: var(--brand-bordo);
          padding: clamp(2.6rem, 8vw, 5.5rem) clamp(1.9rem, 6vw, 4rem);
          text-align: center;
        }
        .hk-bant p{
          font-family: 'Cy Grotesk Grand','Archivo Black',sans-serif;
          font-size: clamp(1.5rem, 4.2vw, 3.2rem); line-height: 1.12;
          letter-spacing: -.01em; color: var(--brand-white);
          max-width: 20ch; margin: 0 auto;
        }

        @media (prefers-reduced-motion: reduce){
          .hk-kemer{ transition-duration: 1ms !important; }
        }
      `}</style>

      {/* ── Başlık ────────────────────────────────────────────────── */}
      <header className="text-center pt-40 pb-14 px-6">
        <p className="hk-eyebrow mb-5">✦&nbsp;&nbsp;Hikayemiz&nbsp;&nbsp;✦</p>
        <h1
          className="font-display uppercase leading-none"
          style={{ fontSize: 'clamp(3rem, 9vw, 7rem)', color: 'var(--brand-white)', letterSpacing: '-0.02em' }}
        >
          Hakkımızda
        </h1>
        <p className="font-hand mt-5" style={{ fontSize: 'clamp(1.1rem,2.4vw,1.7rem)', color: 'rgba(255,255,255,.5)' }}>
          best bad food in town
        </p>
      </header>

      <DamaSeridi yukseklik={36} />

      {/* ── 01 ────────────────────────────────────────────────────── */}
      <Bolum
        no="01"
        etiket="Nereden geldik"
        baslik={<>Aile tarifi,<br />yeni nesil kafası.</>}
        gorsel="/images/sef-mutfak.jpg"
        alt="THE SHO-KU mutfağında hazırlık"
      >
        <p className="hk-p">
          Bu iş yıllar önce bir mutfakta başladı. Elimize geçen tarifleri aynen tekrarlayabilirdik;
          kolayı oydu. Onun yerine tecrübeyi aldık, gerisini kendimize göre kurduk.
        </p>
        <p className="hk-p">
          Ortaya çıkan şey ne tam eskisi ne de bambaşka bir şey. <strong>Tanıdık geliyor —
          ama daha önce böylesini yemediniz.</strong>
        </p>
      </Bolum>

      {/* ── Tutum bandı ───────────────────────────────────────────── */}
      <div className="hk-bant">
        <p>Sıradanı tekrar etmek en kolayı. Biz her seferinde zorunu seçiyoruz.</p>
      </div>

      {/* ── 02 ────────────────────────────────────────────────────── */}
      <Bolum
        no="02"
        etiket="Ekmeğimiz"
        baslik={<>Japonya'dan aldık,<br />sokağa indirdik.</>}
        gorsel="/images/ekmek.jpg"
        alt="Shokupan — Japon süt ekmeği"
        ters
      >
        <p className="hk-p">
          <strong>Shokupan</strong>, Japon mutfağının en sabırlı ekmeği. Sütlü, ipeksi, acele
          kaldırmayan bir şey. Biz onu alıp bambaşka bir yere götürdük.
        </p>
        <p className="hk-p">
          İçine 150 gramlık köfte, kendi tezgâhımızda çıkan sos ve fazlasıyla ateş koyduk.
          Kimse ekmeği böyle kullanmıyordu. Zaten tam o yüzden denedik.
        </p>
      </Bolum>

      {/* ── 03 ────────────────────────────────────────────────────── */}
      <Bolum
        no="03"
        etiket="Sosumuz"
        baslik={<>Sosu satın<br />almıyoruz.</>}
        gorsel="/images/1.jpg"
        alt="El yapımı soslar"
      >
        <p className="hk-p">
          Aioli, sriracha, chili confit, ballı hardal — hepsi burada, sıfırdan çıkıyor.
        </p>
        <p className="hk-p">
          Vasat malzemeyi bol sosla kapatmak eski bir numaradır. Biz tersini yapıyoruz:
          <strong> iyi malzemenin üstüne ona layık bir sos.</strong> O kadar.
        </p>
      </Bolum>

      {/* ── 04 ────────────────────────────────────────────────────── */}
      <Bolum
        no="04"
        etiket="Duruşumuz"
        baslik={<>Hızlı,<br />ama aceleye gelmez.</>}
        gorsel="/images/2.jpg"
        alt="Tepside servis"
        ters
      >
        <p className="hk-p">
          Street food deyince ayaküstü atıştırılan bir şey akla gelir. Bizde öyle olmuyor.
          Tepsi geliyor, dama kağıdı yerinde, her parça düşünülmüş.
        </p>
        <p className="hk-p">
          Karnınızı doyurup çıkmanız için değil; <strong>bir daha gelmek için sebep bulmanız
          için</strong> uğraşıyoruz.
        </p>
      </Bolum>

      <Footer />
    </div>
  )
}
