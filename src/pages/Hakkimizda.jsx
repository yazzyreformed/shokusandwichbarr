import { useEffect, useRef } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

/*
  HAKKIMIZDA

  06.08.2026 — Sayfa BAŞTAN yazıldı. Tek kaynak: işletmenin gönderdiği marka
  metni (dört paragraf: aile geleneği · "Yaramaz Çocuk" arketipi · Shokupan
  füzyonu · premium yaklaşım). Önceki sürüm kurumsal kimlik kılavuzundan
  yorumlanmış serbest bir metindi; artık hiçbir cümle uydurulmuyor, hepsi o
  metnin kendi ifadeleri — yalnızca bölümlere dağıtıldı ve akış için kısaltıldı.

  Bölüm sayısı işletme isteğiyle DÖRTTEN ÜÇE indirildi. Dördüncü başlığın
  konusu (marka karakteri) ayrı bir bölüm olmaktan çıkıp 01'in ikinci
  paragrafına ve ortadaki bordo banda taşındı:

    01  aile geleneği → yeni neslin bakışı + "Yaramaz Çocuk" karakteri
    ——  bant: mevcutla yetinmeme / sokak lezzetlerine imza
    02  Shokupan × modern street food füzyonu
    03  sos, kalite, sunum → keşfedilen marka

  Görsel çerçeveler kemer formunda — kılavuz s.78'deki cephe kapısının silueti.
  (Çıkan bölümün görseli /images/2.jpg kullanılmıyor artık; dosya duruyor.)
*/

function Frame() {
  return (
    <div aria-hidden="true" style={{
      position: 'fixed', inset: 0,
      borderTop: '25px solid var(--brand-bordo)',
      borderLeft: '25px solid var(--brand-bordo)',
      borderRight: '25px solid var(--brand-bordo)',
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
    /* Zemin 06.08.2026'da KOYU'dan beyaza döndü (işletme kararı: site geneli
       krem yerine düz beyaz). Zemin dönünce sayfadaki bütün metin renkleri de
       ters çevrildi: başlıklar bordo, gövde metni koyu mürekkep tonu. Navbar da
       "koyu" tondan "acik" tona geçti, yoksa soluk beyaz linkleri beyaz zeminde
       kayboluyordu. Bordo tutum bandı ve koyu footer olduğu gibi duruyor —
       sayfanın nefes noktaları onlar. */
    <div className="min-h-screen flex flex-col overflow-x-clip" style={{ background: 'var(--brand-kagit)' }}>
      <Frame />
      <Navbar ton="acik" />

      <style>{`
        .hk-eyebrow{
          font-family: 'ITC Avant Garde Gothic Pro','Poppins',sans-serif;
          font-size: .7rem; letter-spacing: .4em; text-transform: uppercase;
          color: var(--brand-bordo);
        }
        .hk-h2{
          font-family: 'Cy Grotesk Grand','Archivo Black',sans-serif;
          font-size: clamp(2rem, 4.6vw, 3.9rem); line-height: 1.04;
          letter-spacing: -.015em; color: var(--brand-bordo); margin: 0;
        }
        .hk-p{
          font-family: 'ITC Avant Garde Gothic Pro','Poppins',sans-serif;
          font-size: clamp(.95rem, 1.2vw, 1.08rem); line-height: 1.78;
          color: rgba(21,12,12,.68); max-width: 540px; margin: 0;
        }
        .hk-p strong{ color: var(--brand-ink); font-weight: 600; }

        /* Kemer formunun kendisi index.css'teki .kemer sınıfında;
           burada yalnız bu sayfaya özel oran ve gölge. */
        .hk-kemer{
          position: relative;
          width: 100%;
          aspect-ratio: 4/5;
          box-shadow: 0 32px 80px rgb(var(--brand-bordo-rgb) / .3);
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
          style={{ fontSize: 'clamp(3rem, 9vw, 7rem)', color: 'var(--brand-bordo)', letterSpacing: '-0.02em' }}
        >
          Hakkımızda
        </h1>
        {/* lang="en": belge lang="tr", uppercase küçük "i"yi "İ" yapıyor */}
        <p className="font-body uppercase mt-5" lang="en" style={{ fontSize: 'clamp(.7rem,1.2vw,.85rem)', letterSpacing: '.28em', color: 'rgba(21,12,12,.45)' }}>
          best bad food in town
        </p>
      </header>

      {/* ── 01 ────────────────────────────────────────────────────── */}
      <Bolum
        no="01"
        etiket="Nereden geldik"
        baslik={<>Aile geleneği,<br />yeni neslin bakışıyla.</>}
        gorsel="/images/sef-mutfak.jpg"
        alt="THE SHO-KU mutfağında hazırlık"
      >
        <p className="hk-p">
          <strong>THE SHO-KU</strong>, kökleri yıllara dayanan bir aile geleneğini yeni neslin
          bakış açısıyla yeniden yorumlayan bir street food markası. Gelenekten aldığı tecrübeyi
          yenilikçi yaklaşımıyla birleştirerek <strong>sıradanın ötesinde</strong> bir yeme-içme
          deneyimi sunmayı hedefliyor.
        </p>
        <p className="hk-p">
          Markanın merkezinde <strong>“Yaramaz Çocuk” arketipi</strong> var: sürekli araştıran,
          deneyen, kuralları sorgulayan ve daha iyisini arayan bir yapı. Cesur fikirleri benimser,
          alışılmış kalıpları kırar.
        </p>
      </Bolum>

      {/* ── Tutum bandı ───────────────────────────────────────────── */}
      <div className="hk-bant">
        <p>Hiçbir zaman mevcutla yetinmez, sokak lezzetlerine kendi imzasını atar.</p>
      </div>

      {/* ── 02 ────────────────────────────────────────────────────── */}
      <Bolum
        no="02"
        etiket="Çıkış noktamız"
        baslik={<>Shokupan,<br />sokakla buluştu.</>}
        gorsel="/images/ekmek.jpg"
        alt="Shokupan — Japon süt ekmeği"
        ters
      >
        <p className="hk-p">
          THE SHO-KU'nun çıkış noktası, Japon mutfağının ikonik ekmeği olan{' '}
          <strong>Shokupan</strong>'ı modern street food kültürüyle buluşturmak.
        </p>
        <p className="hk-p">
          Bu özgün füzyon yaklaşımı sayesinde ortaya <strong>hem tanıdık hem de sıra dışı</strong>{' '}
          bir lezzet deneyimi çıkıyor.
        </p>
      </Bolum>

      {/* ── 03 ────────────────────────────────────────────────────── */}
      <Bolum
        no="03"
        etiket="Farkımız"
        baslik={<>Hızlı tüketilen değil,<br />keşfedilen.</>}
        gorsel="/images/1.jpg"
        alt="Tepside servis edilen sandviç ve el yapımı soslar"
      >
        <p className="hk-p">
          Markayı diğer street food markalarından ayıran en önemli unsur yalnızca ekmeği değil:
          kendine özel geliştirilen sosları, yüksek ürün kalitesi, özenli sunumu ve her detayında
          hissedilen <strong>premium yaklaşımı</strong>.
        </p>
        <p className="hk-p">
          Hedef, hızlı tüketilen bir ürün olmak değil; <strong>keşfedilen ve tekrar tekrar
          deneyimlenmek istenen</strong> bir marka olmak.
        </p>
      </Bolum>

      <Footer />
    </div>
  )
}
