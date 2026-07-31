import { useEffect, useRef, useState } from 'react'

/*
  GoogleYorumlari — Kaynak: component-havuzu-main-2 / components/MusteriYorumlari.tsx
  Yapı birebir: özet kart (yıldız pop-in + puan/sayı count-up) → 2 yönlü kayan yorum
  satırları → CTA. GSAP yerine IntersectionObserver + CSS animasyon (projede gsap yok).
  Renk/tipografi sitenin diline uyarlandı: koyu bordo zemin, display başlık, gövde fontu.
*/

const GOOGLE_PUAN     = 4.2
const YORUM_SAYISI    = 1100
const GOOGLE_YORUM_URL = 'https://www.google.com/maps/search/?api=1&query=Shoku+Sandwichbar'

const YORUMLAR = [
  {
    isim: 'ecem tuğçe özbek', sure: '2 hafta önce', puan: 5,
    yorum: 'Tiramisu çok çok iyi 😌 Alkollü denedik, baskın bir alkol tadı almıyorsunuz, daha çok aromatik olarak damağınızda hissediyorsunuz. Onun dışında yediğimiz her şey çok lezzetliydi. Aynı hafta içinde üst üste 2 kere gittiğimi düşünürsek çok beğenmişimdir 🥳',
  },
  {
    isim: 'Emre Kartal', sure: '4 hafta önce', puan: 5,
    yorum: 'İyi ki gitmişiz dedik. No 2 ile Corn tempura yedik ve tek kelimeyle bayıldık. Burgerdeki sos çok ayrı bi hava katmıştı. Sonrasında söylediğimiz tiramisu ise çok eşsiz, çok bambaşkaydı.',
  },
  {
    isim: 'Elif Bulut', sure: '1 ay önce', puan: 5,
    yorum: 'Her şey çok lezzetli ve doyurucuydu. No:3 ve No:2 deneyimledik, corn tempura ile trüflü parmesanlı patates de söyledik, mükemmeldi. Ekmeklerin yumuşaklığı, etin lezzeti… üzerine diyecek başka söz yok.',
  },
  {
    isim: 'Tuncay KÖSEOĞLU', sure: '3 ay önce', puan: 5,
    yorum: 'Menü klasik sandviç anlayışından farklı; her ürün özenle hazırlanmış ve malzeme kalitesi net şekilde hissediliyor. No 2 baya başarılıydı: malzeme dengesi, sosların uyumu ve ekmeğin tazeliği çok iyi ayarlanmış.',
  },
  {
    isim: 'yesim bek', sure: '4 ay önce', puan: 5,
    yorum: 'Ozan şefin önerisiyle No 5 benim seçimimdi ve efsane lezzetliydi. Yumuşaklık, etin kıvamı, o özel sosları… Yemeklerden önce gelen Corn tempura ise uzun zamandır yediğim en lezzetli şeydi.',
  },
  {
    isim: 'Burak Ünal', sure: '5 ay önce', puan: 5,
    yorum: 'Açıkçası hayatımda bu kadar lezzetli bir ekmek ve et kombinasyonu çok az yedim. Patatesler inanılmazdı; tiramisu ise hem romlu hem alkolsüz seçeneğiyle tam kıvamındaydı.',
  },
  {
    isim: 'Esra Cengiz', sure: '2 ay önce', puan: 5,
    yorum: 'Sosyal medya abartması olabileceğini düşünerek gittik fakat lezzetlerini gerçekten çok beğendik, hepsi mükemmeldi. Özellikle No:5 sandviç favorim oldu.',
  },
  {
    isim: 'Gez Keşfet Eğlen', sure: '5 ay önce', puan: 5,
    yorum: "Kendi yapımları olan sütlü Japon ekmeği Shokupan'la hazırladıkları sandviçler yumuşacık ve çok lezzetli. İtalya'da yediğim tiramisulardan sonra Ankara'da beni bu kadar mutlu eden bir tiramisu olmamıştı.",
  },
  {
    isim: 'Zeynep Nur', sure: '6 ay önce', puan: 5,
    yorum: 'Arkadaşımla No 2 paylaşarak yedik ve tadını çok beğendik. Sos oranı gerçekten çok iyiydi, aioli sos çok başarılıydı. Ankara’da böyle özgün, başarılı ve yenilikçi mekanları görmek çok hoşuma gidiyor.',
  },
  {
    isim: 'Gezgiç', sure: '2 ay önce', puan: 5,
    yorum: 'Kendilerine ait lezzetler yapmışlar. Menüleri No 1, No 2 diye isimlendirmişler; burger demiyorlar, sandviç diyorlar. Buranın ismi Japonca’da yemek demekmiş. Gayet lezzetliydi.',
  },
  {
    isim: 'eylul ada akkaya', sure: '1 ay önce', puan: 5,
    yorum: 'Az önce keşfettiğimiz bu mekâna resmen bayıldık! 😍 Yemekleri birbirinden lezzetliydi ama tiramisu bambaşka bir seviyedeydi. Atmosferi çok sıcak ve keyifliydi.',
  },
  {
    isim: 'Nazlıcan Taş', sure: '5 ay önce', puan: 5,
    yorum: 'Son zamanların en iyi tiramisularından birini yedik kesinlikle. Sandviçlerden trüflü olan No:3’ü denedik; doyurucu, fazla ağır da değildi. Ekmeği hafif, soslar dengeli.',
  },
  {
    isim: 'Gizem G.', sure: '5 ay önce', puan: 5,
    yorum: 'No:2 ve No:3 yedik, ikisini de beğendik; içindeki soslar dengeli ve güzeldi. Trüflü parmesanlı patates de güzeldi ve çok büyüktü. Tiramisu gerçekten çok güzel, bence buranın yıldızı ❣️',
  },
  {
    isim: 'Arlene Leido', sure: '2 ay önce', puan: 5,
    yorum: 'As an Asian staying in Ankara for many years, I can say the CHEF never lied to us for saying they have the best tiramisu here 🥳 And the sandwiches are truly amazing.',
  },
]

const SATIR_1 = YORUMLAR.slice(0, 7)
const SATIR_2 = YORUMLAR.slice(7)

/* ─── SVG ikonlar ─── */
function StarIcon({ size = 13 }) {
  return (
    /* Yıldızlar marka paletinde: altın sarısı yerine beyaz. Koyu bordo zeminde
       net okunuyor ve palet dışına çıkmıyor. */
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#FFFFFF">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

function GoogleIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  )
}

/* ─── Avatar — isim baş harfleri ─── */
function Avatar({ isim }) {
  const initials = isim.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
  /* Hepsi bordo ailesinden ve beyaz baş harfleri taşıyacak kadar koyu.
     Marka grisi (#A7A8AA) burada kullanılmıyor — üstüne beyaz yazı okunmuyor. */
  const palette  = ['#773636', '#4A2020', '#2E1B1B', '#9A4A4A', '#5C2828']
  const renk     = palette[isim.charCodeAt(0) % palette.length]
  return (
    <div
      className="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0 font-body"
      style={{ background: renk, color: 'var(--color-light)' }}
    >
      {initials}
    </div>
  )
}

/* ─── Özet kart — görününce yıldızlar pop-in, puan/sayı count-up ─── */
function OzetKart() {
  const ref                 = useRef(null)
  const [gorundu, setGorundu] = useState(false)
  const [puan, setPuan]     = useState(0)
  const [sayi, setSayi]     = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGorundu(true)
          io.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  /* count-up — 1.5s ease-out */
  useEffect(() => {
    if (!gorundu) return
    const SURE = 1500
    const t0   = performance.now()
    let raf    = 0
    const tick = (t) => {
      const p    = Math.min((t - t0) / SURE, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      setPuan(GOOGLE_PUAN * ease)
      setSayi(Math.round(YORUM_SAYISI * ease))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [gorundu])

  return (
    <div ref={ref} className={`gy-ozet ${gorundu ? 'gy-in' : ''}`}>
      {/* Yıldızlar — sırayla pop-in */}
      <div className="flex items-center gap-1.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className="gy-star"
            style={{ animationDelay: `${0.25 + i * 0.1}s` }}
          >
            <StarIcon size={22} />
          </span>
        ))}
      </div>

      {/* Puan */}
      <p
        className="font-display leading-none m-0"
        style={{ fontSize: 'clamp(3rem, 7vw, 4.5rem)', color: 'var(--color-light)' }}
      >
        {puan.toFixed(1)}
        <span style={{ fontSize: '0.32em', opacity: 0.4, marginLeft: '0.35em' }}>/ 5</span>
      </p>

      {/* Yorum sayısı */}
      <p className="font-body text-sm m-0" style={{ color: 'rgba(255, 255, 255,0.5)' }}>
        {sayi}+ Google yorumu
      </p>

      {/* Google etiketi */}
      <div className="flex items-center gap-2" style={{ opacity: 0.55 }}>
        <GoogleIcon />
        <span
          className="font-body font-semibold uppercase"
          style={{ fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--color-light)' }}
        >
          Google Yorumları
        </span>
      </div>
    </div>
  )
}

/* ─── Tek yorum kartı ─── */
function YorumKarti({ yorum }) {
  return (
    <div className="gy-kart">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar isim={yorum.isim} />
          <div>
            <p
              className="font-body font-semibold text-[13px] leading-none mb-1"
              style={{ color: 'var(--color-light)' }}
            >
              {yorum.isim}
            </p>
            <p className="font-body text-[11px]" style={{ color: 'rgba(255, 255, 255,0.4)' }}>
              {yorum.sure}
            </p>
          </div>
        </div>
        <GoogleIcon />
      </div>

      <div className="flex gap-0.5">
        {Array.from({ length: yorum.puan }).map((_, i) => <StarIcon key={i} />)}
      </div>

      <p
        className="font-body text-[13px] leading-relaxed line-clamp-6"
        style={{ color: 'rgba(255, 255, 255,0.62)' }}
      >
        {yorum.yorum}
      </p>
    </div>
  )
}

export default function GoogleYorumlari() {
  const satir1 = [...SATIR_1, ...SATIR_1]
  const satir2 = [...SATIR_2, ...SATIR_2]

  return (
    <section className="w-full py-24 md:py-32 overflow-hidden relative" style={{ background: 'var(--color-primary)' }}>
      <style>{`
        @keyframes gy-scroll-left  { 0% { transform: translateX(0); }      100% { transform: translateX(-50%); } }
        @keyframes gy-scroll-right { 0% { transform: translateX(-50%); }   100% { transform: translateX(0); } }
        @keyframes gy-pop {
          0%   { transform: scale(0.3) rotate(-35deg); opacity: 0; }
          70%  { transform: scale(1.12) rotate(4deg);  opacity: 1; }
          100% { transform: scale(1) rotate(0);        opacity: 1; }
        }

        .gy-ozet {
          max-width: 420px;
          width: 100%;
          background: rgba(255, 255, 255,0.04);
          border: 1px solid rgba(255, 255, 255,0.1);
          border-radius: 1.5rem;
          padding: clamp(2rem, 4vw, 2.75rem);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          text-align: center;
          box-shadow: 0 8px 40px rgba(0,0,0,0.35);
          opacity: 0;
          transform: translateY(28px);
        }
        .gy-ozet.gy-in {
          opacity: 1;
          transform: translateY(0);
          transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1);
        }
        .gy-star { display: inline-flex; opacity: 0; }
        .gy-in .gy-star { animation: gy-pop 0.42s cubic-bezier(0.34,1.56,0.64,1) forwards; }

        .gy-satir {
          display: flex;
          gap: 1rem;
          width: max-content;
        }
        .gy-satir-1 { animation: gy-scroll-left  46s linear infinite; }
        .gy-satir-2 { animation: gy-scroll-right 52s linear infinite; }
        .gy-marquee:hover .gy-satir { animation-play-state: paused; }

        .gy-kart {
          flex-shrink: 0;
          width: 320px;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          padding: 1.25rem;
          border-radius: 1rem;
          background: rgba(255, 255, 255,0.035);
          border: 1px solid rgba(255, 255, 255,0.08);
          transition: background 0.3s ease, border-color 0.3s ease;
        }
        .gy-kart:hover {
          background: rgba(255, 255, 255,0.06);
          border-color: rgba(119,54,54,0.55);
        }

        @media (prefers-reduced-motion: reduce) {
          .gy-satir-1, .gy-satir-2 { animation: none; }
          .gy-star { opacity: 1; }
          .gy-ozet { opacity: 1; transform: none; }
        }
      `}</style>

      {/* Başlık */}
      <div className="text-center mb-12 px-6">
        <p
          className="font-body text-xs tracking-[0.45em] uppercase mb-5"
          style={{ color: 'var(--color-accent)' }}
        >
          ✦&nbsp;&nbsp;GOOGLE YORUMLARI&nbsp;&nbsp;✦
        </p>

        <h2
          className="font-display uppercase leading-none"
          style={{
            fontSize:      'clamp(2rem, 5.5vw, 5rem)',
            color:         'var(--color-light)',
            letterSpacing: '-0.01em',
          }}
        >
          Bizi Gelenler Anlatsın
        </h2>
      </div>

      {/* Özet kart */}
      <div className="flex justify-center px-6 mb-16">
        <OzetKart />
      </div>

      {/* Kayan yorum satırları */}
      <div className="gy-marquee">
        <div className="mb-4 overflow-hidden">
          <div className="gy-satir gy-satir-1">
            {satir1.map((y, i) => <YorumKarti key={`a${i}`} yorum={y} />)}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="gy-satir gy-satir-2">
            {satir2.map((y, i) => <YorumKarti key={`b${i}`} yorum={y} />)}
          </div>
        </div>
      </div>

      {/* Kenar soluklaştırma */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-28 z-10"
        style={{ background: 'linear-gradient(to right, var(--color-primary), transparent)' }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-28 z-10"
        style={{ background: 'linear-gradient(to left, var(--color-primary), transparent)' }}
      />

      {/* CTA */}
      <div className="mt-16 md:mt-20 flex flex-col items-center px-6">
        <h3
          className="font-display uppercase leading-none mb-6 text-center"
          style={{ fontSize: 'clamp(1.3rem, 3vw, 2.4rem)', color: 'var(--color-light)' }}
        >
          Sen de anlat
        </h3>

        <a
          href={GOOGLE_YORUM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 font-body font-semibold text-sm tracking-[0.2em] uppercase
                     px-8 py-4 rounded-md shadow-lg transition-all duration-300 hover:scale-105 hover:brightness-110 active:scale-95"
          style={{ background: 'var(--color-accent)', color: 'var(--color-light)' }}
        >
          <GoogleIcon size={16} />
          Google&apos;da Yorum Yaz
        </a>
      </div>
    </section>
  )
}
