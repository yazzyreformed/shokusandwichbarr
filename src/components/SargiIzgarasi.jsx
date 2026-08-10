import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'

/*
  SargiIzgarasi — "Bu ekmek sıradan değil" bölümünün altındaki sargı deseni.

  ── YERLEŞİM ────────────────────────────────────────────────────────────────
  Referans mockup'ın (medya/ChatGPT ...17_16_52.png) beyaz maskesinin 2B
  OTOKORELASYONUNDAN ölçülen gerçek kafes vektörleri:

      A1 = (526, -203)   → "satır" ekseni   (referans #5'teki ok bunun ters yönü)
      A2 = (421,  259)   → "sütun" ekseni   (referans #4'teki ok bu yönde)

  Her sargının yeri  p = i·A1 + j·A2  (i,j ∈ Z). Kafesin eğimi bu vektörlerin
  içinde; ayrıca bir rotate uygulanmıyor, sargılar referanstaki gibi dik duruyor.
  Ekranı hangi (i,j) aralığının kapladığı, ekran köşelerinin kafes koordinatına
  çevrilmesiyle bulunuyor (afin dönüşüm + konvekslik ⇒ kapsama garantili).

  ── HAREKET ─────────────────────────────────────────────────────────────────
  Kafesin AÇISI hiç değişmez; değişen, hangi eksenin aktığı:
      aşağı kaydırırken → SATIRLAR akar (A1 ekseni, -A1 yönünde)
      yukarı kaydırırken → SÜTUNLAR akar (A2 ekseni, +A2 yönünde)
  Komşu hatlar daima zıt yönde: satır akışında yön (-1)^j, sütun akışında (-1)^i.

  KRİTİK KURAL — aynı anda YALNIZCA BİR eksen akar. İki eksen birden kesirli
  ofset taşırsa satırlarla sütunlar iç içe giriyor (dizilim dağılıyor). Bu yüzden:
    1. Eksen değiştirmek isteyen bir scroll geldiğinde, mevcut eksen önce
       ileri yöndeki TAM adıma kadar kendi başına akar (kafes yeniden düzgün).
    2. Tam adıma oturunca ofset kafes indekslerine EMİLİR (baseI/baseJ güncellenir,
       ofset sıfırlanır) — böylece yeni eksen daima sıfırdan, temiz kafeste başlar.
    3. Scroll durduğunda da aktif eksen aynı şekilde ileri tam adıma tamamlanır.
  Bu yüzden desen her duruşta referanstaki düzgün yerleşimde olur.
*/

const SARGI = '/sargi.webp'
const DOKU  = '/bordo-doku.jpg'

/* Afiş satırları — referans kompozisyondaki dizilim. Ölçüler trim'lenmiş PNG'lerin
   doğal boyutları; k = yükseklik / 186 (BEST'in yüksekliği birim kabul edildi),
   böylece tek bir --u değişkeniyle tüm blok orantılı ölçekleniyor. */
const SATIRLAR = [
  [{ ad: 'THE',  k: 1.306, en: 443 }],
  [{ ad: 'BEST', k: 1,     en: 556 }, { ad: 'BAD', k: 1,     en: 465 }],
  [{ ad: 'FOOD', k: 0.973, en: 620 }, { ad: 'IN',  k: 0.973, en: 275 }],
  [{ ad: 'TOWN', k: 1.145, en: 725 }],
]

const PIN_VH     = 220    // section yüksekliği (vh) — 100vh sabit kalır, kalanı reveal mesafesi
const SATIR_GEC  = 0.17   // satırlar arası gecikme (ilerleme cinsinden)
const SATIR_SURE = 0.46   // bir satırın açılma penceresi
const P_LERP     = 0.22   // reveal ilerlemesinin yumuşatması

/* referans ölçüleri — referans görselin 1491px genişliğindeki piksel değerleri */
const REF_W   = 1491
const REF_H   = 1055
const A1      = { x: 526, y: -203 }   // satır ekseni
const A2      = { x: 421, y:  259 }   // sütun ekseni
const SARGI_W = 335

const HIZ = 0.0010    // 1px scroll → kaç kafes adımı
const DUR = 55        // ms — bu kadar scroll gelmezse "durdu" say

/* Takip: kritik sönümlü yay (lerp'ten daha yumuşak, overshoot yok, gecikme az).
   K yükseldikçe hareket parmağa daha sıkı yapışır, C = 2√K sönümü kritik tutar. */
const K = 130
const C = 2 * Math.sqrt(K)

/* Tamamlama: bir anda oturmaz — kaymanın O ANKİ HIZIYLA ileri yöndeki tam adıma
   kadar akmaya devam eder. Scroll çok yavaş bittiyse MIN, fırlatıldıysa MAX sınırlar. */
const MIN_HIZ = 1.6    // kafes adımı / saniye — duruş tamamlaması sürüncemede kalmasın
const MAX_HIZ = 5
const YAKIN   = 0.02   // tam adıma bu kadar kalmışsa bir tur daha atmasın
const FREN    = 0.16   // varışın son bu kadarlık kısmında hafif yavaşlama

/* Eksen değişiminde mevcut ekseni kapatma hızı (kafes adımı/sn). Mesafe en fazla
   yarım adım olduğu için geçiş ~50ms sürer — kullanıcı bunu gecikme olarak değil,
   yeni akışla eşzamanlı algılar. */
const GECIS_HIZ = 11

/* Geçişin "vardı" sayıldığı yakınlık (kafes adımı). Yay asimptotik yaklaştığı için
   sıfır beklenemez; bu değer ~5px'lik bir farka denk gelir, gözle fark edilmez. */
const VARIS = 0.012

export default function SargiIzgarasi() {
  const sectionRef = useRef(null)
  const ogeRefs    = useRef([])
  const satirRefs  = useRef([])
  const perdeRef   = useRef(null)

  /* Ölçek + kapsanacak (i,j) aralığı. Resize'da yeniden kurulur. */
  const [surum, kafes] = useKafes()

  useEffect(() => {
    const { s, u, imin, jmin, Ni, Nj } = kafes
    const a1x = A1.x * s, a1y = A1.y * s
    const a2x = A2.x * s, a2y = A2.y * s
    const mod = (v, m) => ((v % m) + m) % m

    /* öge başına kafes indeksi — tam adıma oturan ofsetler buraya emilir */
    const baseI = [], baseJ = []
    for (let j = 0; j < Nj; j++) {
      for (let i = 0; i < Ni; i++) { baseI.push(imin + i); baseJ.push(jmin + j) }
    }

    let aktif  = 'satir'   // o an akan eksen
    let ofset  = 0         // aktif eksenin kesirli ofseti (kafes adımı cinsinden)
    let hedef  = 0         // takip fazında scroll'un dayattığı ofset
    let v      = 0         // anlık hız (kafes adımı / saniye)
    let faz    = 'takip'   // 'takip' → scroll'u izler · 'tamamla' → sabit hızla tam adıma akar
    let tHedef = 0         // tamamlama fazının varış adımı
    let tHiz   = 0
    let tYon   = 1
    let p      = 0         // afiş reveal ilerlemesi (yumuşatılmış)
    let pHedef = 0
    let bekleyen = null    // eksen değişimi bekliyorsa: {eksen, delta}
    let sonY   = window.scrollY
    let gorunur = false
    let durmaId = 0

    const yonI = (j) => (mod(j, 2) ? -1 : 1)
    const yonJ = (i) => (mod(i, 2) ? -1 : 1)

    const uygula = () => {
      for (let k = 0; k < baseI.length; k++) {
        const el = ogeRefs.current[k]
        if (!el) continue
        const i0 = baseI[k], j0 = baseJ[k]
        const iE = aktif === 'satir' ? i0 + ofset * yonI(j0) : i0
        const jE = aktif === 'sutun' ? j0 + ofset * yonJ(i0) : j0
        const iw = imin + mod(iE - imin, Ni)
        const jw = jmin + mod(jE - jmin, Nj)
        el.style.transform =
          `translate3d(${iw * a1x + jw * a2x}px, ${iw * a1y + jw * a2y}px, 0)`
      }
    }

    /* Tamamlama fazını başlat: mevcut kayma hızını koruyarak ileri yöndeki
       ilk tam adıma kadar akmaya devam et (tak diye oturma yok). */
    const tamAdima = () => {
      if (faz === 'tamamla') return
      tYon = v !== 0 ? Math.sign(v) : Math.sign(hedef - ofset) || (ofset < 0 ? -1 : 1)
      tHedef = tYon > 0 ? Math.ceil(ofset - YAKIN) : Math.floor(ofset + YAKIN)
      tHiz = Math.min(MAX_HIZ, Math.max(MIN_HIZ, Math.abs(v)))
      faz = 'tamamla'
    }

    /* tam adıma oturan ofseti kafes indekslerine emer, ofseti sıfırlar */
    const emil = () => {
      const k = Math.round(ofset)
      if (k !== 0) {
        for (let n = 0; n < baseI.length; n++) {
          if (aktif === 'satir') {
            baseI[n] = imin + mod(baseI[n] + k * yonI(baseJ[n]) - imin, Ni)
          } else {
            baseJ[n] = jmin + mod(baseJ[n] + k * yonJ(baseI[n]) - jmin, Nj)
          }
        }
      }
      ofset = 0; hedef = 0; v = 0
    }

    uygula()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // hareket kapalıysa afiş animasyonsuz, doğrudan görünür dursun
      satirRefs.current.forEach((el) => { if (el) { el.style.opacity = 1; el.style.transform = 'none' } })
      if (perdeRef.current) perdeRef.current.style.opacity = 0.9
      return
    }

    const onScroll = () => {
      const y = window.scrollY
      const delta = y - sonY
      sonY = y
      if (delta === 0) return

      const istenen = delta > 0 ? 'satir' : 'sutun'

      if (istenen !== aktif) {
        /* Kafes zaten tam adıma oturmuşsa (her duruştan sonra öyledir) tamamlanacak
           bir şey yok: eksen ANINDA değişir, hareket ilk karede başlar.
           Bu dal olmazsa kalan mesafe sıfır olduğu için geçiş fazı hiç bitmiyor. */
        if (!bekleyen && Math.abs(ofset - Math.round(ofset)) < VARIS) {
          ofset = Math.round(ofset)
          emil()
          aktif = istenen
          faz = 'takip'
          bekleyen = null
        } else {
          /* Akışın ortasında yön değişti. İki eksen birden akamayacağı için mevcut
             eksenin tam adıma varması şart — ama bunu scroll'un sürüklemesine
             bırakmıyoruz (öyle yapınca tamamlama boşta kalıp akış duruyordu).
             EN YAKIN adıma YÜKSEK SABİT HIZLA gidiyoruz: mesafe en fazla yarım
             adım, yani ~50ms. Bu arada gelen scroll birikiyor ve varışta yeni
             eksene aktarılıyor — kullanıcı iki hareketi eşzamanlı algılıyor. */
          if (!bekleyen) {
            tHedef = Math.round(ofset)
            tYon   = Math.sign(tHedef - ofset) || 1
            tHiz   = Math.max(GECIS_HIZ, Math.abs(v))
            hedef  = tHedef
            faz    = 'tamamla'
            bekleyen = { eksen: istenen, artan: 0 }
          }
          bekleyen.eksen = istenen
          bekleyen.artan += Math.abs(delta) * HIZ    // yeni eksende harcanacak scroll
          clearTimeout(durmaId)
          durmaId = setTimeout(tamAdima, DUR)
          return
        }
      }

      /* aşağı (delta>0) satır modunda → hedef negatife gider → -A1 yönü (referans #5)
         yukarı (delta<0) sütun modunda → hedef pozitife gider → +A2 yönü (referans #4) */
      if (faz === 'tamamla') {
        // tamamlamayı kes, scroll'u izle (kullanıcı eski yöne döndüyse geçiş de iptal)
        hedef = ofset
        faz = 'takip'
      }
      bekleyen = null
      hedef -= delta * HIZ
      clearTimeout(durmaId)
      durmaId = setTimeout(tamAdima, DUR)
    }

    /* ── Afiş reveal ─────────────────────────────────────────────────────────
       İlerleme tamamen scroll konumundan türüyor (pin mesafesi boyunca 0→1),
       bu yüzden yukarı kaydırınca kendiliğinden geri sarıyor. */
    const revealUygula = () => {
      const el = sectionRef.current
      if (!el) return
      const pinMesafe = el.offsetHeight - window.innerHeight
      const ham = pinMesafe > 0 ? (window.scrollY - el.offsetTop) / pinMesafe : 0
      pHedef = Math.max(0, Math.min(1, ham))
      p += (pHedef - p) * P_LERP

      let enIleri = 0
      for (let r = 0; r < satirRefs.current.length; r++) {
        const sat = satirRefs.current[r]
        if (!sat) continue
        const t = Math.max(0, Math.min(1, (p - r * SATIR_GEC) / SATIR_SURE))
        const e = 1 - Math.pow(1 - t, 4)          // ease-out-quart
        enIleri = Math.max(enIleri, e)
        sat.style.opacity = e
        sat.style.transform =
          `translate3d(0, ${(1 - e) * u * 0.42}px, 0) scale(${0.86 + 0.14 * e})`
      }
      if (perdeRef.current) perdeRef.current.style.opacity = enIleri * 0.9
    }

    const tick = (_t, deltaMs) => {
      if (!gorunur) return
      revealUygula()
      const dt = Math.min(deltaMs, 50) / 1000

      /* Emniyet: bekleyen eksen devri hiçbir koşulda takılı kalmasın.
         (Geçiş bitmiş ama devir yapılmamışsa akış hiç başlamaz.) */
      if (bekleyen && faz === 'takip') { aktif = bekleyen.eksen; bekleyen = null }

      /* varış adımına oturduk: ofseti kafese emip bekleyen ekseni devral */
      const vardi = () => {
        const b = bekleyen
        ofset = tHedef
        emil()                                   // hedef/ofset/v sıfırlanır
        faz = 'takip'
        bekleyen = null
        if (b) {
          aktif = b.eksen
          // geçişe harcanmayan scroll payı kaybolmasın, yeni eksende devam etsin
          if (b.artan) hedef = (b.eksen === 'sutun' ? 1 : -1) * b.artan
        }
        uygula()
      }

      if (faz === 'takip') {
        const d = hedef - ofset
        if (Math.abs(d) < 1e-5 && Math.abs(v) < 1e-4) return
        // kritik sönümlü yay — yumuşak ama gecikmesiz takip
        v += (K * d - C * v) * dt
        ofset += v * dt
        uygula()
        return
      }

      /* tamamlama: varış adımına kadar sabit hızda ak.
         Duruş tamamlamasında son anda hafif fren var; eksen geçişinde (bekleyen)
         fren YOK — orada amaç mümkün olan en kısa sürede bitirip devretmek. */
      if (Math.abs(tHedef - ofset) < VARIS) { vardi(); return }
      const kalan = Math.abs(tHedef - ofset)
      const fren = !bekleyen && kalan < FREN ? 0.42 + 0.58 * (kalan / FREN) : 1
      ofset += tYon * tHiz * fren * dt
      v = tYon * tHiz * fren
      if (tYon > 0 ? ofset >= tHedef : ofset <= tHedef) { vardi(); return }
      uygula()
    }

    const io = new IntersectionObserver(([e]) => { gorunur = e.isIntersecting }, { rootMargin: '25%' })
    if (sectionRef.current) io.observe(sectionRef.current)

    gsap.ticker.add(tick)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      gsap.ticker.remove(tick)
      window.removeEventListener('scroll', onScroll)
      clearTimeout(durmaId)
      io.disconnect()
    }
  }, [surum])

  const { s, u, Ni, Nj } = kafes
  ogeRefs.current = []

  return (
    <section ref={sectionRef} className="sgi-wrap" aria-hidden="true">
      <style>{`
        /* Scroll kilidi = sticky pin: iç katman ekrana yapışık kalırken sayfa
           kayar, o mesafe afiş reveal'ının ilerlemesini sürer. */
        .sgi-wrap { position: relative; height: ${PIN_VH}vh; }
        .sgi-sabit {
          position: sticky;
          top: 0;
          height: 100vh;
          min-height: 520px;
          overflow: hidden;
          background: var(--brand-bordo) url(${DOKU}) center / cover no-repeat;
        }
        .sgi-kafes { position: absolute; inset: 0; }
        .sgi-oge {
          position: absolute;
          top: 0; left: 0;
          will-change: transform;
        }
        .sgi-oge img {
          display: block;
          width: 100%;
          height: auto;
          transform: translate(-50%, -50%);   /* öge konumu = sargının merkezi */
          user-select: none;
          -webkit-user-drag: none;
        }

        /* afişin altındaki yumuşak koyulaşma — sargı deseninin üstünde okunurluk */
        .sgi-perde {
          position: absolute;
          inset: 0;
          opacity: 0;
          pointer-events: none;
          background: radial-gradient(58% 52% at 50% 50%,
                      rgba(60,14,20,0.86) 0%, rgba(60,14,20,0.62) 45%, rgba(60,14,20,0) 78%);
        }
        .sgi-yazi {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          pointer-events: none;
        }
        .sgi-satir {
          display: flex;
          align-items: flex-end;
          justify-content: center;
          opacity: 0;
          will-change: transform, opacity;
        }
        .sgi-satir img { display: block; width: auto; }
      `}</style>

      <div className="sgi-sabit">
        <div className="sgi-kafes">
          {Array.from({ length: Ni * Nj }).map((_, k) => (
            <div
              key={k}
              className="sgi-oge"
              ref={(el) => { ogeRefs.current[k] = el }}
              style={{ width: SARGI_W * s }}
            >
              <img src={SARGI} alt="" />
            </div>
          ))}
        </div>

        <div className="sgi-perde" ref={perdeRef} />

        <div className="sgi-yazi">
          {SATIRLAR.map((satir, r) => (
            <div
              key={r}
              className="sgi-satir"
              ref={(el) => { satirRefs.current[r] = el }}
              style={{ gap: u * 0.055, marginTop: r === 0 ? 0 : -u * 0.03 }}
            >
              {satir.map((kel) => (
                <img key={kel.ad} src={`/yazi/${kel.ad}.png`} alt="" style={{ height: u * kel.k }} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Kafes kurulumu ─────────────────────────────────────────────────────────
   Ekranın dört köşesini kafes koordinatına çevirip hangi (i,j) aralığının
   ekranı kapladığını bulur. Afin dönüşüm + dikdörtgenin konveksliği sayesinde
   köşelerin min/max'ı tüm ekranı kapsar; bir hücrelik marj eklenir. */
function useKafes() {
  const [surum, setSurum] = useState(0)
  useEffect(() => {
    let id = 0
    const onResize = () => { clearTimeout(id); id = setTimeout(() => setSurum((v) => v + 1), 150) }
    window.addEventListener('resize', onResize)
    return () => { window.removeEventListener('resize', onResize); clearTimeout(id) }
  }, [])

  const kafes = useMemo(() => hesapla(), [surum])
  return [surum, kafes]
}

function hesapla() {
  const W = typeof window === 'undefined' ? 1440 : window.innerWidth
  const H = typeof window === 'undefined' ? 900  : window.innerHeight

  /* Ölçek ALAN bazlı: ekranda referanstaki kadar sargı görünsün. Sadece genişliğe
     bakılırsa geniş/kısa ekranlarda kafes büyüyüp seyrekleşiyor, sadece yüksekliğe
     bakılırsa sargılar küçülüyor. */
  const s = Math.sqrt((W * H) / (REF_W * REF_H))

  const det = A1.x * A2.y - A1.y * A2.x
  const ij = (x, y) => ({
    i: (A2.y * x - A2.x * y) / det,
    j: (-A1.y * x + A1.x * y) / det,
  })

  const w = W / s, h = H / s
  const kose = [ij(0, 0), ij(w, 0), ij(0, h), ij(w, h)]
  const imin = Math.floor(Math.min(...kose.map((k) => k.i))) - 1
  const imax = Math.ceil(Math.max(...kose.map((k) => k.i))) + 1
  const jmin = Math.floor(Math.min(...kose.map((k) => k.j))) - 1
  const jmax = Math.ceil(Math.max(...kose.map((k) => k.j))) + 1

  /* Afiş birim yüksekliği: blok ne genişlikte ne yükseklikte taşsın.
     En geniş satır ≈ 5.55u (BEST+BAD+gap), toplam yükseklik ≈ 4.33u. */
  const u = Math.min((0.74 * W) / 5.55, (0.80 * H) / 4.33)

  return { s, u, imin, jmin, Ni: imax - imin + 1, Nj: jmax - jmin + 1 }
}
