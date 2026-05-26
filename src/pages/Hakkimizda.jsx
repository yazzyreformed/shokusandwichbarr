import { useEffect, useRef } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Frame() {
  return (
    <div aria-hidden="true" style={{
      position: 'fixed', inset: 0,
      borderTop: '25px solid #8B1A1A',
      borderLeft: '25px solid #8B1A1A',
      borderRight: '25px solid #8B1A1A',
      zIndex: 9999, pointerEvents: 'none',
    }} />
  )
}

function useFadeIn(direction = 'left') {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const tx = direction === 'left' ? '-50px' : direction === 'right' ? '50px' : '0'
    const ty = direction === 'up' ? '50px' : '0'
    el.style.opacity = '0'
    el.style.transform = `translate(${tx}, ${ty})`
    el.style.transition = 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)'
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      el.style.opacity = '1'
      el.style.transform = 'translate(0,0)'
      obs.disconnect()
    }, { threshold: 0.2 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [direction])
  return ref
}

export default function Hakkimizda() {
  const s1Text  = useFadeIn('left')
  const s1Img   = useFadeIn('right')
  const s2Img   = useFadeIn('left')
  const s2Text  = useFadeIn('right')

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--color-primary)' }}>
      <Frame />
      <Navbar />

      {/* ── Sayfa başlığı ──────────────────────────────────────────── */}
      <div className="text-center pt-40 pb-20 px-6">
        <p
          className="font-manrope text-xs tracking-[0.45em] uppercase mb-5"
          style={{ color: 'var(--color-accent)' }}
        >
          ✦&nbsp;&nbsp;HİKAYEMİZ&nbsp;&nbsp;✦
        </p>
        <h1
          className="font-bungee uppercase leading-none"
          style={{
            fontSize:      'clamp(3rem, 9vw, 7rem)',
            color:         'var(--color-light)',
            letterSpacing: '-0.02em',
          }}
        >
          Hakkımızda
        </h1>
      </div>

      {/* ── Bölüm 1: Şef + felsefe ────────────────────────────────── */}
      <section className="px-10 sm:px-14 md:px-20 lg:px-28 py-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-14 md:gap-20">

          {/* Metin */}
          <div ref={s1Text} className="flex-1 flex flex-col gap-6">
            <span className="font-manrope text-xs tracking-[0.4em] uppercase" style={{ color: 'var(--color-accent)' }}>
              ✦ 01 — Felsefemiz
            </span>
            <h2
              className="font-bungee uppercase leading-tight"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.8rem)', color: 'var(--color-light)', letterSpacing: '-0.01em' }}
            >
              Kurallara göre değil,<br />lezzete göre.
            </h2>
            <p className="font-manrope text-base sm:text-lg leading-relaxed" style={{ color: 'rgba(245,245,245,0.6)', maxWidth: '520px' }}>
              Shoku, Ankara'nın kalbinde sıradanlığa meydan okuyan bir sandwich barı. Biz menüyü kurallar
              değil, tutku belirliyor. Her bir sandwich; el yapımı soslar, özenle seçilmiş malzemeler ve
              sokağın asi ruhuyla yoğrulan bir zanaatın sonucu.
            </p>
            <p className="font-manrope text-base sm:text-lg leading-relaxed" style={{ color: 'rgba(245,245,245,0.6)', maxWidth: '520px' }}>
              150 gramlık smash köftelerimizden sekiz saat pişen dana döşümüze kadar her şey burada,
              günü gününe hazırlanıyor. Yüksek ateş, yüksek ses, fazlasıyla karakter.
            </p>
            <div className="w-12 h-px mt-2" style={{ background: 'var(--color-accent)' }} />
            <p className="font-manrope italic text-sm" style={{ color: 'rgba(245,245,245,0.35)' }}>
              best bad food in the town
            </p>
          </div>

          {/* Görsel */}
          <div ref={s1Img} className="flex-1 w-full">
            <div
              className="relative w-full overflow-hidden"
              style={{ borderRadius: '14px', aspectRatio: '4/5', boxShadow: '0 32px 80px rgba(0,0,0,0.55)' }}
            >
              <img src="/images/sef-mutfak.jpg" alt="Shoku şef" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Bölüm 2: Ekmek + Shokupan ─────────────────────────────── */}
      <section className="px-10 sm:px-14 md:px-20 lg:px-28 py-16 mb-10">
        <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-14 md:gap-20">

          {/* Görsel */}
          <div ref={s2Img} className="flex-1 w-full">
            <div
              className="relative w-full overflow-hidden"
              style={{ borderRadius: '14px', aspectRatio: '4/5', boxShadow: '0 32px 80px rgba(0,0,0,0.55)' }}
            >
              <img src="/images/ekmek.jpg" alt="Japanese Milk Bread — Shokupan" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Metin */}
          <div ref={s2Text} className="flex-1 flex flex-col gap-6">
            <span className="font-manrope text-xs tracking-[0.4em] uppercase" style={{ color: 'var(--color-accent)' }}>
              ✦ 02 — Ekmeğimiz
            </span>
            <h2
              className="font-bungee uppercase leading-tight"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.8rem)', color: 'var(--color-light)', letterSpacing: '-0.01em' }}
            >
              Japanese Milk Bread<br />ile yapıyoruz.
            </h2>
            <p className="font-manrope text-base sm:text-lg leading-relaxed" style={{ color: 'rgba(245,245,245,0.6)', maxWidth: '520px' }}>
              Sandwichlerimizin sırrı, Japon mutfağının efsanevi ekmeği <strong style={{ color: 'var(--color-light)' }}>Shokupan</strong>'da
              gizli. Tangzhong tekniğiyle hazırlanan bu süt ekmeği; bulut gibi yumuşak, ipeksi dokulu
              ve hafifçe tatlı.
            </p>
            <p className="font-manrope text-base sm:text-lg leading-relaxed" style={{ color: 'rgba(245,245,245,0.6)', maxWidth: '520px' }}>
              Her dilim, içindeki sulu köfteyi ve elde edilen sosları kusursuzca taşıyacak şekilde
              tasarlandı. Çıtır dışı, yumuşacık içiyle Shokupan, bizim için sadece bir ekmek değil —
              imzamız.
            </p>
            <div className="w-12 h-px mt-2" style={{ background: 'var(--color-accent)' }} />
            <p className="font-manrope italic text-sm" style={{ color: 'rgba(245,245,245,0.35)' }}>
              crafted hot · served loud · built different
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
