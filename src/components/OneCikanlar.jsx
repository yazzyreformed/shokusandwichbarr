import { useEffect, useRef, useState } from 'react'

/*
  MENÜ TABELASI — spec: anlatilar/menu-tabelasi_anlati.md
  Dört kolon; aktif olan genişler, diğer üçü SIKIŞIR (bindirme yok — kullanıcı kararı, v2).
  Sürücü jeste bağlı: hover'lı geniş ekranda hover, kalan her durumda scroll. Timer YOK.
*/

/* Fiyat ve içerikler basılı menünün 23.06.2026 tarihli sürümüyle eşitlendi
   (MenuSayfasi.jsx ile aynı kaynak). Önceki sürümde eski fiyatlar duruyordu. */
const URUNLER = [
  {
    no: 'NO 9', ad: 'Çıtır Tavuk', fiyat: '550', rozet: 'Yanında turşu',
    malzeme: '150 gr Moğol usulü kızarmış tavuk · mor coleslaw · sriracha mayonez · Yedikule marulu',
    gorsel: '/images/1.jpg', poz: '50% 58%',
  },
  {
    no: 'NO 6', ad: 'Dana Bonfile', fiyat: '810', rozet: 'En çok sipariş edilen',
    malzeme: '130 gr dana bonfile · demi-glace sos · chimichurri sos · mozzarella peyniri · aioli sos',
    gorsel: '/images/2.jpg', poz: '50% 55%',
  },
  {
    no: 'NO 3', ad: 'Trüflü Smash', fiyat: '660', rozet: 'Trüflü',
    malzeme: '150 gr smash köfte · el yapımı trüf mayonez · çıtır soğan · kremalı mantar sos · stracciatella peyniri',
    gorsel: '/images/3.jpg', poz: '50% 52%',
  },
  {
    /* Menüde numarası olmayan tek kalem — yıldız o yüzden duruyor.
       GÖRSEL EKSİK: /images/4.jpg tavuklu sandviç, tiramisu değil.
       Gerçek tiramisu çekimi gelince burası değişmeli. */
    no: '★', ad: 'Tiramisu', fiyat: '450', rozet: 'Alkollü / Alkolsüz',
    malzeme: 'alkollü ve alkolsüz olarak servis edilir',
    gorsel: '/images/4.jpg', poz: '50% 48%',
  },
]

const N       = URUNLER.length            // 4
const AKTIF_W = 50                        // aktif kolon genişliği (%)
const PASIF_W = (100 - AKTIF_W) / (N - 1) // sıkışan kolonlar: 16.667%

export default function OneCikanlar() {
  const [aktif, setAktif]       = useState(2)     // mount: soldan üçüncü — NO 3
  const [genis, setGenis]       = useState(true)  // LAYOUT: kolon mu satır mı
  const [hoverVar, setHoverVar] = useState(true)  // SÜRÜCÜ: hover mı scroll mu
  const boardRef = useRef(null)

  /* layout ve sürücü ayrı sorular — geniş dokunmatik ekranda ikisi ayrışır */
  useEffect(() => {
    const mqGenis = window.matchMedia('(min-width: 768px)')
    const mqHover = window.matchMedia('(pointer: fine)')
    const uygula = () => { setGenis(mqGenis.matches); setHoverVar(mqHover.matches) }
    uygula()
    mqGenis.addEventListener('change', uygula)
    mqHover.addEventListener('change', uygula)
    return () => {
      mqGenis.removeEventListener('change', uygula)
      mqHover.removeEventListener('change', uygula)
    }
  }, [])

  /* hover'lı geniş ekran dışındaki HER durumda sürücü scroll */
  useEffect(() => {
    if (genis && hoverVar) return
    const board = boardRef.current
    if (!board) return

    let raf = 0
    const olc = () => {
      raf = 0
      const r  = board.getBoundingClientRect()
      const vh = window.innerHeight
      /* Yalnız board'un ÜST kenarı: aktif satır açılınca yükseklik değişiyor,
         formüle height girerse index kendini geri besleyip titriyor. */
      const prog = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.70)))
      const idx  = Math.max(0, Math.min(N - 1, Math.floor(prog * N)))
      setAktif((o) => (o === idx ? o : idx))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(olc) }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    olc()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [genis, hoverVar])

  return (
    <section id="menu" className="mt-section">
      <style>{`
        .mt-section{position:relative;width:100%;background:var(--color-primary);padding:96px 0 0}
        .mt-pad{padding-left:clamp(2.5rem,5.8vw,84px);padding-right:clamp(2.5rem,5.8vw,84px)}

        .mt-ust{display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:30px}
        .mt-eyebrow{font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;font-weight:600;font-size:11px;
          letter-spacing:.45em;text-transform:uppercase;color:var(--color-accent)}
        .mt-baslik{font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;text-transform:uppercase;color:var(--color-light);
          font-size:clamp(28px,4vw,46px);line-height:1;letter-spacing:-.01em;margin-top:16px}
        .mt-sayac{font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;font-size:13px;letter-spacing:.2em;
          color:rgba(255, 255, 255,.22);white-space:nowrap}

        /* ── board: kolonlar itişir, bindirme yok ─────────────── */
        .mt-board{position:relative;width:100%;height:clamp(460px,60vh,660px);background:#150C0C;
          border-top:1px solid rgba(119,54,54,.55);border-bottom:1px solid rgba(119,54,54,.55);
          display:flex;overflow:clip}

        .mt-panel{position:relative;overflow:hidden;flex:0 0 auto;cursor:pointer;
          border-right:1px solid rgba(119,54,54,.55);
          transition:flex-basis 550ms cubic-bezier(.22,1,.36,1)}
        .mt-panel:last-child{border-right:none}

        .mt-foto{position:absolute;inset:0;background-size:cover;
          transition:filter 400ms ease-out, opacity 400ms ease-out}
        .mt-panel.pasif .mt-foto{filter:grayscale(1) brightness(.5);opacity:.32}
        .mt-panel.aktif .mt-foto{filter:none;opacity:1}
        .mt-panel.aktif::after{content:'';position:absolute;inset:0;z-index:2;
          background:linear-gradient(to top,rgba(10,8,6,.92) 0%,rgba(10,8,6,.45) 26%,transparent 52%)}

        .mt-centik{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:0 26px 34px}
        /* uçtaki kolonlar sayfayı saran 25px kırmızı çerçevenin altında kalmasın */
        .mt-panel:first-child .mt-centik{padding-left:44px}
        .mt-panel:last-child  .mt-centik{padding-right:44px}
        .mt-no{font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;text-transform:uppercase;line-height:.9;letter-spacing:-.01em;
          font-size:clamp(26px,3.2vw,52px);color:rgba(255, 255, 255,.42);white-space:nowrap;
          transition:font-size 300ms ease-out,color 300ms ease-out}
        .mt-centik.aktif .mt-no{font-size:clamp(38px,4.4vw,64px);color:var(--color-light);
          text-shadow:0 3px 18px rgba(0,0,0,.6)}

        .mt-ad{font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;text-transform:uppercase;font-size:14px;margin-top:8px;
          color:rgba(255, 255, 255,.32);line-height:1.25;
          transition:font-size 300ms ease-out,color 300ms ease-out}
        .mt-centik.aktif .mt-ad{font-size:19px;color:var(--color-light)}

        /* pasif kolonda bilgi bloğu YER KAPLAMAZ — dar kolonda taşıp kırpılıyor */
        .mt-bilgi{display:none}
        .mt-centik.aktif .mt-bilgi{display:block;animation:mt-gir 320ms cubic-bezier(.22,1,.36,1) 120ms both}
        @keyframes mt-gir{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}

        .mt-malzeme{font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;font-size:13.5px;line-height:1.65;
          color:rgba(255, 255, 255,.62);margin-top:12px;max-width:430px}
        .mt-fiyat-satir{display:flex;align-items:center;gap:12px;margin-top:16px;flex-wrap:wrap}
        .mt-fiyat{font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;font-size:26px;color:var(--color-light)}
        .mt-fiyat i{font-style:normal;font-size:14px;opacity:.5;margin-left:3px}
        .mt-rozet{font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;font-weight:800;font-size:10px;letter-spacing:.22em;
          text-transform:uppercase;background:var(--color-accent);color:var(--color-light);padding:6px 11px}

        .mt-taban{display:flex;justify-content:space-between;align-items:center;
          padding-top:22px;padding-bottom:96px}
        .mt-link{font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;font-weight:600;font-size:12px;letter-spacing:.28em;
          text-transform:uppercase;color:rgba(255, 255, 255,.45);transition:color 300ms ease-out}
        .mt-link:hover{color:var(--color-light)}

        /* ── dar ekran: eksen x→y, satırlar itişir ─────────────── */
        @media (max-width:767px){
          .mt-section{padding-top:72px}
          .mt-ust{flex-direction:column;align-items:flex-start;gap:10px}
          .mt-board{height:auto;flex-direction:column}
          .mt-panel{flex:0 0 auto;height:86px;border-right:none;
            border-top:1px solid rgba(119,54,54,.55);
            transition:height 550ms cubic-bezier(.22,1,.36,1)}
          .mt-panel:first-child{border-top:none}
          .mt-panel.aktif{height:52vh}
          /* sayfayı saran 25px kırmızı çerçevenin altında kalmasın */
          .mt-centik{padding:0 38px 16px 42px}
          .mt-no{font-size:34px}
          .mt-centik.aktif .mt-no{font-size:40px}
          .mt-malzeme{font-size:12.5px;max-width:none;margin-top:8px}
          .mt-fiyat-satir{margin-top:12px}
          .mt-taban{padding-bottom:72px}
        }

        @media (prefers-reduced-motion: reduce){
          .mt-panel,.mt-foto,.mt-no,.mt-ad{transition-duration:1ms !important}
          .mt-centik.aktif .mt-bilgi{animation:none}
        }
      `}</style>

      {/* ── üst blok ── */}
      <div className="mt-pad mt-ust">
        <div>
          <div className="mt-eyebrow">✦&nbsp;&nbsp;Menüden seçmeler&nbsp;&nbsp;✦</div>
          <h2 className="mt-baslik" data-spec-role="baslik">Herkesin bir numarası var.</h2>
        </div>
        <div className="mt-sayac" data-spec-role="sayac">
          {String(aktif + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
        </div>
      </div>

      {/* ── tabela ── */}
      <div className="mt-board" ref={boardRef} data-spec-role="tabela">
        {URUNLER.map((u, i) => {
          const aktifMi = i === aktif
          return (
            <div
              key={u.no}
              data-spec-role={`panel-${i}`}
              className={`mt-panel ${aktifMi ? 'aktif' : 'pasif'}`}
              /* Dar ekranda board flex-direction:column → flex-basis ANA EKSEN yani YÜKSEKLİK olur.
                 Yüzde vermek satırı çökertiyor; yüksekliği CSS'e (86px / 52vh) bırakıyoruz. */
              style={{ flexBasis: genis ? `${aktifMi ? AKTIF_W : PASIF_W}%` : 'auto' }}
              onMouseEnter={genis && hoverVar ? () => setAktif(i) : undefined}
            >
              <div className="mt-foto" style={{ backgroundImage: `url('${u.gorsel}')`, backgroundPosition: u.poz }} />

              <div className={`mt-centik ${aktifMi ? 'aktif' : ''}`} data-spec-role={`centik-${i}`}>
                <div className="mt-no">{u.no}</div>
                {/* lang="en": ürün adları İngilizce; lang="tr" altında
                    uppercase "i" harfini "İ" yapıyor (SPECİAL). */}
                <div className="mt-ad" lang="en">{u.ad}</div>
                <div className="mt-bilgi" {...(aktifMi ? { 'data-spec-role': 'aktif-bilgi' } : {})}>
                  <p className="mt-malzeme">{u.malzeme}</p>
                  <div className="mt-fiyat-satir">
                    <span className="mt-fiyat">{u.fiyat}<i>₺</i></span>
                    <span className="mt-rozet">{u.rozet}</span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* ── taban ── */}
      <div className="mt-pad mt-taban">
        <a className="mt-link" href="/menu" data-spec-role="menu-link">Tüm menüyü gör →</a>
        <span />
      </div>
    </section>
  )
}
