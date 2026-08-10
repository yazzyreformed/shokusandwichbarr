/*
  BAŞVURU GÖNDERİMİ — tek çıkış noktası.

  Şu an backend YOK. Form verisi kullanıcının kendi mail istemcisine bir
  mailto: taslağı olarak açılıyor; gönder tuşuna ziyaretçi basıyor.
  Bu geçici çözümün iki bilinen sınırı var:
    · Mail istemcisi kurulu değilse (çoğu masaüstü Chrome profili) hiçbir şey açılmaz.
    · Uzun gövdeleri bazı istemciler kırpar — o yüzden mesaj alanı 600 karakterle sınırlı.

  ENTEGRASYON (backend/servis gelince): tek yapılacak şey projenin köküne
  .env dosyası koyup endpoint'i vermek —

      VITE_FORM_ENDPOINT=https://.../franchise
      VITE_FRANCHISE_EPOSTA=franchise@ornek.com   # mailto yedeği ve sayfada görünen adres

  Endpoint tanımlıysa bu modül otomatik olarak JSON POST'a geçer, mailto'ya
  hiç düşmez. Formun kendisinde (Franchise.jsx) değişiklik gerekmez.
  Formspree / Web3Forms / Netlify Forms gibi servisler de aynı imzayla çalışır:
  hepsi JSON POST kabul ediyor.
*/

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || ''

/* Müşteriden gerçek adres gelince .env'ye yaz — burası yalnız yedek. */
export const ALICI_EPOSTA =
  import.meta.env.VITE_FRANCHISE_EPOSTA || 'franchise@shokusandwichbar.com'

/* Mail gövdesi: "Etiket: değer" satırları. Boş alanlar düşer. */
function duzMetin(alanlar, veri) {
  return alanlar
    .filter(({ ad }) => String(veri[ad] ?? '').trim() !== '')
    .map(({ ad, etiket }) => `${etiket}: ${veri[ad]}`)
    .join('\n')
}

/**
 * @param {object} veri     form state'i (alan adı → değer)
 * @param {Array}  alanlar  [{ ad, etiket }] — mail gövdesindeki sıra ve başlıklar
 * @returns {Promise<{yol: 'endpoint'|'mailto'}>}
 */
export async function basvuruGonder(veri, alanlar) {
  const konu = `Franchise başvurusu — ${veri.adSoyad || 'isimsiz'}${veri.sehir ? ` / ${veri.sehir}` : ''}`

  if (ENDPOINT) {
    const cevap = await fetch(ENDPOINT, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body:    JSON.stringify({ konu, gonderim: new Date().toISOString(), ...veri }),
    })
    if (!cevap.ok) throw new Error(`Gönderim başarısız (${cevap.status})`)
    return { yol: 'endpoint' }
  }

  const govde = `${duzMetin(alanlar, veri)}\n\n—\nshokusandwichbar.com · franchise formu`
  window.location.href =
    `mailto:${ALICI_EPOSTA}?subject=${encodeURIComponent(konu)}&body=${encodeURIComponent(govde)}`
  return { yol: 'mailto' }
}
