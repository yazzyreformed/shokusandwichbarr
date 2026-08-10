import { useRef, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { basvuruGonder, ALICI_EPOSTA } from '../lib/basvuruGonder'

/*
  FRANCHISE — /franchise

  Sayfa TEK BÖLÜM: kağıt zeminde başvuru formu. Başka hiçbir şey yok, olması
  da istenmiyor — franchise'a bakan zaten ne aradığını biliyor, sayfa onu
  doğrudan formla buluşturuyor. Bu sadeleşme üç turda oldu:
    · 31.07.2026 — tanıtım hero'su ve "ortaklık paketi" kartları kaldırıldı
    · 03.08.2026 — "Formdan açılışa beş adım" süreç bloğu kaldırıldı
  Yeni bir tanıtım bölümü eklemeden önce bu geçmişi hatırla.

  Form neden kağıtta: koyu zeminde uzun form doldurmak yoruyor, menü
  sayfasının kağıt zemini zaten markanın "okunacak yer" tonu.

  ── METİNLER ────────────────────────────────────────────────────────────
  Ton kurumsal kimlik STRATEJİ bölümünden: kısa cümle, iddiayı kanıtla
  destekleme, hafif sırıtan özgüven. Rakam VERİLMEDİ — franchise bedeli,
  ciro, yatırım tutarı gibi sayılar uydurulamaz; müşteriden gelince
  eklenecek. Formdaki bütçe aralıkları da müşteri onayı bekliyor
  (aşağıda BUTCE dizisi — tek yerden değişir).

  ── GÖNDERİM ────────────────────────────────────────────────────────────
  src/lib/basvuruGonder.js: backend yokken mailto taslağı açıyor, .env'ye
  VITE_FORM_ENDPOINT yazıldığı an JSON POST'a geçiyor. Bu dosyada değişiklik
  gerekmez.
*/

/* Mail gövdesindeki sıra ve başlıklar — form state'i ile aynı anahtarlar.

   Şehir ve ilçe/bölge TEK ALAN (işletme isteği, 03.08.2026): başvuran zaten
   "Ankara / Çayyolu" diye tek nefeste yazıyor, iki input formu uzatıyordu. */
const ALANLAR = [
  { ad: 'adSoyad',   etiket: 'Ad Soyad' },
  { ad: 'telefon',   etiket: 'Telefon' },
  { ad: 'eposta',    etiket: 'E-posta' },
  { ad: 'sehir',     etiket: 'Şehir / ilçe / bölge' },
  { ad: 'butce',     etiket: 'Yatırım bütçesi' },
  { ad: 'lokasyon',  etiket: 'Lokasyon durumu' },
  { ad: 'deneyim',   etiket: 'Sektör deneyimi' },
  { ad: 'zaman',     etiket: 'Başlama zamanı' },
  { ad: 'mesaj',     etiket: 'Mesaj' },
]

const BOS = Object.fromEntries(ALANLAR.map(({ ad }) => [ad, '']))

/* Müşteri onayı bekleyen tek liste — rakamlar buradan değişir. */
const BUTCE = [
  'Belirtmek istemiyorum',
  '1 – 2 milyon ₺',
  '2 – 4 milyon ₺',
  '4 milyon ₺ ve üzeri',
]
const LOKASYON = [
  'Hazır lokasyonum var',
  'Lokasyon arıyorum',
  'Henüz bakmadım',
]
const DENEYIM = [
  'Restoran / kafe işlettim',
  'Sektörde çalıştım',
  'Yatırımcıyım, işletme deneyimim yok',
]
const ZAMAN = [
  '3 ay içinde',
  '6 ay içinde',
  '1 yıl içinde',
  'Esnek',
]

const MESAJ_SINIR = 600

function Cerceve() {
  return (
    <div aria-hidden="true" style={{
      position: 'fixed', inset: 0,
      borderTop:   '25px solid var(--brand-bordo)',
      borderLeft:  '25px solid var(--brand-bordo)',
      borderRight: '25px solid var(--brand-bordo)',
      zIndex: 9999, pointerEvents: 'none',
    }} />
  )
}

/* ── doğrulama ───────────────────────────────────────────────────────────
   Gevşek ama işe yarar: telefonu formata değil rakam sayısına bakarak
   kabul ediyoruz (0532…, +90 532…, boşluklu/tireli hepsi geçsin).        */
const EPOSTA_KALIP = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/* Alan sarmalayıcı: etiket + zorunluluk yıldızı + hata tek yerden.
   DOSYA SEVİYESİNDE tanımlı olması şart — Franchise() içinde tanımlansaydı
   her tuş vuruşunda yeni bir component tipi doğar, React input'u unmount
   edip yeniden kurar ve focus her harfte kaçardı. */
function Alan({ ad, etiket, zorunlu, hata, children }) {
  return (
    <label className={`fr-alan${hata ? ' hatali' : ''}`} data-hatali={hata ? 'evet' : 'hayir'}>
      <span className="fr-etiket">
        {etiket}{zorunlu && <i aria-hidden="true">*</i>}
      </span>
      {children}
      {hata && <span className="fr-hata" role="alert">{hata}</span>}
    </label>
  )
}

function dogrula(veri, onay) {
  const h = {}
  if (veri.adSoyad.trim().length < 3)        h.adSoyad = 'Adınızı ve soyadınızı yazın.'
  const rakam = veri.telefon.replace(/\D/g, '')
  if (rakam.length < 10 || rakam.length > 13) h.telefon = 'Geçerli bir telefon numarası girin.'
  if (!EPOSTA_KALIP.test(veri.eposta.trim())) h.eposta  = 'Geçerli bir e-posta adresi girin.'
  if (veri.sehir.trim().length < 2)           h.sehir   = 'Hangi şehir ya da bölge için başvuruyorsunuz?'
  if (!onay)                                  h.onay    = 'Devam etmek için onaylamanız gerekiyor.'
  return h
}

export default function Franchise() {
  const [veri, setVeri]     = useState(BOS)
  const [onay, setOnay]     = useState(false)
  const [hata, setHata]     = useState({})
  const [durum, setDurum]   = useState('bos')   // bos | gonderiliyor | tamam | patladi
  const [yol, setYol]       = useState(null)    // 'endpoint' | 'mailto'
  const formRef             = useRef(null)

  const yaz = (ad) => (e) => {
    const deger = e.target.value
    setVeri((o) => ({ ...o, [ad]: deger }))
    /* hatayı yazmaya başlar başlamaz kaldır — kırmızı yazı yazarken bağırmasın */
    setHata((o) => (o[ad] ? { ...o, [ad]: undefined } : o))
  }

  const gonder = async (e) => {
    e.preventDefault()
    const h = dogrula(veri, onay)
    setHata(h)
    if (Object.keys(h).length) {
      /* ilk hatalı alana götür — uzun formda kullanıcı hatayı arıyor */
      const ilk = formRef.current?.querySelector('[data-hatali="evet"]')
      ilk?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      ilk?.querySelector('input, select, textarea')?.focus({ preventScroll: true })
      return
    }
    setDurum('gonderiliyor')
    try {
      const sonuc = await basvuruGonder(veri, ALANLAR)
      setYol(sonuc.yol)
      setDurum('tamam')
      window.scrollTo({ top: formRef.current.offsetTop - 120, behavior: 'smooth' })
    } catch {
      setDurum('patladi')
    }
  }

  return (
    <div className="bg-brand-ink overflow-x-clip">
      <Cerceve />
      {/* Süreç bloğu kalkınca navbar'ın altındaki ilk zemin kağıt oldu —
          koyu tonun soluk beyaz linkleri orada kayboluyordu. */}
      <Navbar ton="acik" />

      <style>{`
        .fr-pad { padding-left: clamp(2.5rem, 5.8vw, 84px); padding-right: clamp(2.5rem, 5.8vw, 84px); }
        .fr-eyebrow {
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-weight: 600; font-size: 11px; letter-spacing: .45em;
          text-transform: uppercase; color: var(--brand-bordo);
        }

        /* ── form: kağıt zemin, sayfanın tamamı ───────────────────
           Üst padding fixed navbar'ın altından çıkacak kadar cömert —
           bu değer kaldırılan süreç bloğundan devralındı, sayfanın ilk
           bölümü artık burası. */
        .fr-form-bolum {
          background: var(--brand-kagit); color: var(--brand-ink);
          padding: clamp(150px, 19vh, 205px) 0 clamp(64px, 10vh, 120px);
        }
        .fr-form-ust { max-width: 62ch; }
        .fr-form-bolum .fr-eyebrow { color: var(--brand-bordo); }
        .fr-form-baslik {
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          text-transform: uppercase; color: var(--brand-ink);
          font-size: clamp(28px, 4.2vw, 52px); line-height: 1; letter-spacing: -.015em; margin: 14px 0 0;
        }
        .fr-form-not {
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: 14.5px; line-height: 1.75; color: rgba(21,12,12,.62); margin-top: 18px;
        }

        .fr-form { margin-top: clamp(34px, 5vh, 54px); max-width: 980px; }
        .fr-satir { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(20px, 2.4vw, 34px); }
        .fr-satir + .fr-satir { margin-top: clamp(20px, 2.4vw, 34px); }
        .fr-satir.tek { grid-template-columns: 1fr; }

        .fr-alan { display: block; }
        .fr-etiket {
          display: block; margin-bottom: 10px;
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-weight: 600; font-size: 11px; letter-spacing: .22em;
          text-transform: uppercase; color: rgba(21,12,12,.55);
        }
        .fr-etiket i { font-style: normal; color: var(--brand-bordo); margin-left: 4px; }

        /* Kutu değil çizgi: kağıt zeminde kutu kalabalık yapıyor, alt çizgi
           markanın tipografik diline daha yakın duruyor. */
        .fr-alan input, .fr-alan select, .fr-alan textarea {
          width: 100%; background: transparent; color: var(--brand-ink);
          border: 0; border-bottom: 2px solid rgba(21,12,12,.18);
          border-radius: 0; padding: 10px 2px 12px;
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: 16px; line-height: 1.5; outline: none;
          transition: border-color 250ms ease-out;
          -webkit-appearance: none; appearance: none;
        }
        .fr-alan textarea { resize: vertical; min-height: 130px; }
        .fr-alan input::placeholder, .fr-alan textarea::placeholder { color: rgba(21,12,12,.3); }
        .fr-alan input:focus, .fr-alan select:focus, .fr-alan textarea:focus {
          border-bottom-color: var(--brand-bordo);
        }
        .fr-alan.hatali input, .fr-alan.hatali select, .fr-alan.hatali textarea {
          border-bottom-color: #B3382F;
        }
        /* select oku — appearance:none sonrası kaybolan çubuk geri geliyor */
        .fr-alan select {
          background-image: linear-gradient(45deg, transparent 50%, rgba(21,12,12,.5) 50%),
                            linear-gradient(135deg, rgba(21,12,12,.5) 50%, transparent 50%);
          background-position: right 12px center, right 6px center;
          background-size: 6px 6px, 6px 6px;
          background-repeat: no-repeat;
          padding-right: 30px; cursor: pointer;
        }
        .fr-alan select:invalid { color: rgba(21,12,12,.38); }
        .fr-hata {
          display: block; margin-top: 8px;
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: 12.5px; color: #B3382F;
        }
        .fr-sayac {
          display: block; margin-top: 8px; text-align: right;
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: 12px; color: rgba(21,12,12,.4);
        }

        .fr-onay {
          display: flex; gap: 14px; align-items: flex-start;
          margin-top: clamp(26px, 3vh, 38px); cursor: pointer;
        }
        .fr-onay input {
          appearance: none; -webkit-appearance: none;
          width: 20px; height: 20px; flex: 0 0 20px; margin-top: 2px;
          border: 2px solid rgba(21,12,12,.3); border-radius: 3px;
          background: transparent; cursor: pointer;
          transition: background 200ms ease-out, border-color 200ms ease-out;
        }
        .fr-onay input:checked { background: var(--brand-bordo); border-color: var(--brand-bordo); }
        .fr-onay input:checked::after {
          content: '✓'; display: block; color: var(--brand-kagit); font-size: 13px;
          line-height: 16px; text-align: center;
        }
        .fr-onay.hatali input { border-color: #B3382F; }
        .fr-onay-metin {
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: 13.5px; line-height: 1.65; color: rgba(21,12,12,.62);
        }

        .fr-gonder-satir {
          display: flex; align-items: center; gap: clamp(16px, 2vw, 28px);
          flex-wrap: wrap; margin-top: clamp(30px, 4vh, 46px);
        }
        .fr-gonder {
          display: inline-flex; align-items: center; gap: 12px;
          padding: 17px 36px; border: 0; border-radius: 4px; cursor: pointer;
          background: var(--brand-bordo); color: var(--brand-white);
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-weight: 600; font-size: .8rem; letter-spacing: .24em; text-transform: uppercase;
          box-shadow: 0 12px 30px rgb(var(--brand-bordo-rgb) / .28);
          transition: transform 300ms cubic-bezier(.22,1,.36,1), filter 300ms ease-out;
        }
        .fr-gonder:hover:not(:disabled) { transform: translateY(-2px); filter: brightness(1.12); }
        .fr-gonder:disabled { opacity: .55; cursor: default; }
        .fr-gonder-not {
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: 12.5px; line-height: 1.6; color: rgba(21,12,12,.45); max-width: 34ch;
        }
        .fr-patladi {
          margin-top: 22px; font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: 13.5px; color: #B3382F;
        }

        /* ── teşekkür ─────────────────────────────────────────── */
        .fr-tamam { max-width: 62ch; padding: clamp(30px, 5vh, 56px) 0; }
        .fr-tamam h3 {
          font-family: 'Cy Grotesk Grand', 'Archivo Black', sans-serif;
          text-transform: uppercase; color: var(--brand-ink);
          font-size: clamp(30px, 5vw, 62px); line-height: .98; letter-spacing: -.02em;
        }
        .fr-tamam p {
          font-family: 'ITC Avant Garde Gothic Pro', 'Poppins', sans-serif;
          font-size: 15px; line-height: 1.8; color: rgba(21,12,12,.65); margin-top: 20px;
        }
        .fr-tamam a { color: var(--brand-bordo); text-decoration: underline; }

        /* ── dar ekran ────────────────────────────────────────── */
        @media (max-width: 767px) {
          .fr-form-bolum { padding-top: 130px; }
          .fr-satir { grid-template-columns: 1fr; }
        }

        @media (prefers-reduced-motion: reduce) {
          .fr-gonder { transition: none; }
        }
      `}</style>

      {/* ── FORM — sayfanın tamamı ───────────────────────────── */}
      <section className="fr-form-bolum" id="basvuru" ref={formRef}>
        <div className="fr-pad">

          {durum === 'tamam' ? (
            <div className="fr-tamam">
              <h3>Aldık.</h3>
              {yol === 'mailto' ? (
                <p>
                  Başvurunuz mail taslağı olarak açıldı — <strong>göndermeyi unutmayın</strong>.
                  Taslak açılmadıysa bilgilerinizi doğrudan{' '}
                  <a href={`mailto:${ALICI_EPOSTA}`}>{ALICI_EPOSTA}</a> adresine yazabilirsiniz.
                  Başvuruları sırayla okuyup uygun olanları aynı hafta içinde arıyoruz.
                </p>
              ) : (
                <p>
                  Başvurunuz bize ulaştı. Sırayla okuyoruz; uygun bulursak aynı hafta içinde
                  telefonla arıyoruz. Acelesi olan bir şey aklınıza gelirse{' '}
                  <a href={`mailto:${ALICI_EPOSTA}`}>{ALICI_EPOSTA}</a> her zaman açık.
                </p>
              )}
            </div>
          ) : (
            <>
              <div className="fr-form-ust">
                <div className="fr-eyebrow">✦&nbsp;&nbsp;Başvuru&nbsp;&nbsp;✦</div>
                {/* Başlık işletme isteğiyle değişti (03.08.2026): "Anlatın,
                    dinliyoruz." fazla samimi bulundu, yerine düz ve genel
                    bir franchise başlığı kondu. */}
                {/* lang="en" yalnız "Franchise" kelimesinde: başlık uppercase'e
                    çevriliyor, Türkçe kuralla "FRANCHİSE" oluyordu. Gerisi
                    Türkçe kalmalı — "BAŞVURU"nun ş/ğ'si doğru dönsün. */}
                <h2 className="fr-form-baslik">
                  <span lang="en">Franchise</span> başvuru formu
                </h2>
                <p className="fr-form-not">
                  Yıldızlı alanlar zorunlu; gerisi bize zaman kazandırıyor. Verdiğiniz bilgiler
                  yalnız franchise değerlendirmesi için kullanılır, üçüncü kişilerle paylaşılmaz.
                </p>
              </div>

              <form className="fr-form" onSubmit={gonder} noValidate>
                <div className="fr-satir">
                  <Alan ad="adSoyad" etiket="Ad Soyad" zorunlu hata={hata.adSoyad}>
                    <input type="text" name="adSoyad" value={veri.adSoyad} onChange={yaz('adSoyad')}
                      placeholder="Adınız ve soyadınız" autoComplete="name" />
                  </Alan>
                  <Alan ad="telefon" etiket="Telefon" zorunlu hata={hata.telefon}>
                    <input type="tel" name="telefon" value={veri.telefon} onChange={yaz('telefon')}
                      placeholder="05XX XXX XX XX" autoComplete="tel" inputMode="tel" />
                  </Alan>
                </div>

                <div className="fr-satir">
                  <Alan ad="eposta" etiket="E-posta" zorunlu hata={hata.eposta}>
                    <input type="email" name="eposta" value={veri.eposta} onChange={yaz('eposta')}
                      placeholder="ad@ornek.com" autoComplete="email" inputMode="email" />
                  </Alan>
                  {/* Şehir + ilçe/bölge tek alanda — bkz. ALANLAR notu */}
                  <Alan ad="sehir" etiket="Şehir / ilçe / bölge" zorunlu hata={hata.sehir}>
                    <input type="text" name="sehir" value={veri.sehir} onChange={yaz('sehir')}
                      placeholder="Örn. Ankara / Çayyolu" autoComplete="address-level2" />
                  </Alan>
                </div>

                <div className="fr-satir">
                  <Alan ad="butce" etiket="Yatırım bütçesi" hata={hata.butce}>
                    <select name="butce" value={veri.butce} onChange={yaz('butce')} required>
                      <option value="" disabled>Seçiniz</option>
                      {BUTCE.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </Alan>
                  <Alan ad="lokasyon" etiket="Lokasyon durumu" hata={hata.lokasyon}>
                    <select name="lokasyon" value={veri.lokasyon} onChange={yaz('lokasyon')} required>
                      <option value="" disabled>Seçiniz</option>
                      {LOKASYON.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </Alan>
                </div>

                <div className="fr-satir">
                  <Alan ad="deneyim" etiket="Sektör deneyimi" hata={hata.deneyim}>
                    <select name="deneyim" value={veri.deneyim} onChange={yaz('deneyim')} required>
                      <option value="" disabled>Seçiniz</option>
                      {DENEYIM.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </Alan>
                  <Alan ad="zaman" etiket="Ne zaman başlamak istiyorsunuz" hata={hata.zaman}>
                    <select name="zaman" value={veri.zaman} onChange={yaz('zaman')} required>
                      <option value="" disabled>Seçiniz</option>
                      {ZAMAN.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </Alan>
                </div>

                <div className="fr-satir tek" style={{ marginTop: 'clamp(20px, 2.4vw, 34px)' }}>
                  <Alan ad="mesaj" etiket="Eklemek istedikleriniz" hata={hata.mesaj}>
                    <textarea name="mesaj" value={veri.mesaj} maxLength={MESAJ_SINIR}
                      onChange={yaz('mesaj')}
                      placeholder="Kendinizden, aklınızdaki lokasyondan ya da merak ettiklerinizden bahsedin." />
                    <span className="fr-sayac">{veri.mesaj.length} / {MESAJ_SINIR}</span>
                  </Alan>
                </div>

                <label className={`fr-onay${hata.onay ? ' hatali' : ''}`} data-hatali={hata.onay ? 'evet' : 'hayir'}>
                  <input
                    type="checkbox"
                    checked={onay}
                    onChange={(e) => {
                      setOnay(e.target.checked)
                      setHata((o) => (o.onay ? { ...o, onay: undefined } : o))
                    }}
                  />
                  <span className="fr-onay-metin">
                    Paylaştığım bilgilerin franchise başvurumun değerlendirilmesi amacıyla
                    işlenmesini ve bu kapsamda benimle iletişime geçilmesini kabul ediyorum.
                    {hata.onay && <span className="fr-hata" role="alert">{hata.onay}</span>}
                  </span>
                </label>

                <div className="fr-gonder-satir">
                  <button className="fr-gonder" type="submit" disabled={durum === 'gonderiliyor'}>
                    {durum === 'gonderiliyor' ? 'Gönderiliyor…' : 'Başvuruyu gönder'}
                    <span aria-hidden="true">→</span>
                  </button>
                  <p className="fr-gonder-not">
                    Başvurular sırayla okunur. Uygun bulunanlar aynı hafta içinde telefonla aranır.
                  </p>
                </div>

                {durum === 'patladi' && (
                  <p className="fr-patladi" role="alert">
                    Gönderilemedi. Lütfen tekrar deneyin ya da bilgilerinizi{' '}
                    <a href={`mailto:${ALICI_EPOSTA}`} style={{ color: 'inherit' }}>{ALICI_EPOSTA}</a>{' '}
                    adresine yazın.
                  </p>
                )}
              </form>
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
