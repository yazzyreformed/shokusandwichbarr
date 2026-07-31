import { Link, useLocation } from 'react-router-dom'

const links = [
  { label: 'Anasayfa',   href: '/'           },
  { label: 'Menu',       href: '/menu'       },
  { label: 'Hakkımızda', href: '/hakkimizda' },
  { label: 'İletişim',   href: '/iletisim'   },
]

/* Navbar iki zemin üstünde yaşıyor: sitenin koyu sayfaları ve menü sayfasının
   kağıt zemini. Tek ton ikisinde birden okunmuyor — koyu varyantın soluk beyaz
   pasif linkleri açık kağıtta kayboluyordu. */
const TONLAR = {
  koyu: {
    zemin:  'rgba(21, 12, 12, 0.32)',
    kenar:  '1px solid rgba(255, 255, 255, 0.10)',
    aktif:  '#FFFFFF',
    pasif:  'rgba(255, 255, 255, 0.38)',
  },
  acik: {
    zemin:  'rgba(247, 228, 221, 0.62)',
    kenar:  '1px solid rgba(119, 54, 54, 0.22)',
    aktif:  '#773636',
    pasif:  'rgba(119, 54, 54, 0.42)',
  },
}

export default function Navbar({ ton = 'koyu' }) {
  const { pathname } = useLocation()
  const t = TONLAR[ton] ?? TONLAR.koyu

  const isActive = (href) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-30 flex justify-center mt-8 md:mt-10 px-4">
      <div
        /* Dar ekranda dört etiket 375px'e sığmıyordu; taban ölçüler küçültüldü.
           Diğer sayfalarda overflow-x-clip bunu saklıyordu, hata görünmüyordu. */
        className="flex items-center gap-3 sm:gap-8 md:gap-12 px-4 sm:px-8 md:px-12 py-3 sm:py-3.5 rounded-full"
        style={{
          background:           t.zemin,
          backdropFilter:       'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border:               t.kenar,
        }}
      >
        {links.map(({ label, href }) => {
          const active = isActive(href)
          return (
            <Link
              key={label}
              to={href}
              onClick={() => { if (active) window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              className="font-display text-[10px] sm:text-xs md:text-sm tracking-wider sm:tracking-widest uppercase inline-block transition-colors duration-300 whitespace-nowrap"
              style={{
                transform: 'scaleX(1.05)',
                color:     active ? t.aktif : t.pasif,
              }}
              onMouseEnter={(e) => { if (!active) e.currentTarget.style.color = t.aktif }}
              onMouseLeave={(e) => { if (!active) e.currentTarget.style.color = t.pasif }}
            >
              {label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
