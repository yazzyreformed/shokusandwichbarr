import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/*
  SAYFA META — tek sayfa uygulamasında rota değişince <title>, açıklama ve
  canonical güncellenmiyordu; beş sayfanın beşi de index.html'deki anasayfa
  başlığıyla görünüyordu. Arama sonuçlarında ve paylaşım kartlarında hepsi
  aynı satır çıkıyordu.

  Kütüphane (react-helmet vb.) eklemek yerine doğrudan document'a yazıyoruz —
  tek iş bu, bağımlılık taşımaya değmez.

  NOT: Bu istemci tarafında çalışıyor. Google JavaScript'i çalıştırıp güncel
  başlığı görür, ama WhatsApp/Twitter/Facebook'un paylaşım robotları JS
  çalıştırmaz; onlar HER ZAMAN index.html'deki sabit etiketleri okur. Yani
  paylaşım kartı tüm sayfalarda anasayfanınki olur. Sayfa başına farklı
  paylaşım kartı gerekirse tek çözüm ön-render (vite-plugin-ssg / prerender)
  ya da her rota için ayrı statik HTML.
*/

/* YAYINDAN ÖNCE: gerçek alan adını yaz. Ortam değişkeniyle de verilebilir —
   .env dosyasına VITE_SITE_URL=https://... koymak yeterli. */
const SITE = (import.meta.env.VITE_SITE_URL || 'https://www.shokusandwichbar.com').replace(/\/$/, '')

const META = {
  '/': {
    baslik: 'THE SHO-KU · Modern Sandwich Bar · Ankara',
    aciklama:
      'Japon mutfağının ikonik ekmeği Shokupan, sokak lezzetleriyle buluştu. El yapımı soslar, 150 gr smash köfte, Ankara Çayyolu. Best bad food in town.',
  },
  '/menu': {
    baslik: 'Menü · THE SHO-KU Sandwich Bar',
    aciklama:
      'Smash köfteli ve kızarmış tavuklu shokupan sandviçler, yancılar, tatlılar ve içecekler. THE SHO-KU menüsü ve güncel fiyatları.',
  },
  '/hakkimizda': {
    baslik: 'Hakkımızda · THE SHO-KU Sandwich Bar',
    aciklama:
      'Shokupan ekmeğinin sokak kültürüyle buluştuğu yer. THE SHO-KU’nun çıkış noktası, mutfak yaklaşımı ve farkı.',
  },
  '/iletisim': {
    baslik: 'İletişim · THE SHO-KU Sandwich Bar',
    aciklama:
      'Adres, çalışma saatleri ve yol tarifi. Prof. Dr. Ahmet Taner Kışlalı, Çankaya / Ankara. Hafta içi 12.00—22.00, hafta sonu 12.00—23.00.',
  },
  '/franchise': {
    baslik: 'Franchise · THE SHO-KU Sandwich Bar',
    aciklama:
      'THE SHO-KU bayilik başvurusu. Konsept, destek modeli ve başvuru formu.',
  },
}

const VARSAYILAN = META['/']

/* Aynı ada sahip etiket varsa günceller, yoksa oluşturur. */
function etiketYaz(secici, olustur, deger) {
  let el = document.head.querySelector(secici)
  if (!el) {
    el = olustur()
    document.head.appendChild(el)
  }
  el.setAttribute(...deger)
  return el
}

export default function SayfaMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const m = META[pathname] ?? VARSAYILAN

    document.title = m.baslik

    etiketYaz(
      'meta[name="description"]',
      () => Object.assign(document.createElement('meta'), { name: 'description' }),
      ['content', m.aciklama]
    )

    etiketYaz(
      'link[rel="canonical"]',
      () => Object.assign(document.createElement('link'), { rel: 'canonical' }),
      ['href', SITE + (pathname === '/' ? '/' : pathname)]
    )

    /* Sunum/deneme sayfaları aramaya girmesin — robots.txt'yi görmeyen
       tarayıcı tabanlı indeksleyiciler için ikinci bir kapı. */
    const gizli = pathname === '/kategori-alternatif' || pathname === '/deneme-component'
    etiketYaz(
      'meta[name="robots"]',
      () => Object.assign(document.createElement('meta'), { name: 'robots' }),
      ['content', gizli ? 'noindex, nofollow' : 'index, follow, max-image-preview:large']
    )
  }, [pathname])

  return null
}
