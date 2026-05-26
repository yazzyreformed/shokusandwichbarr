import { Link, useLocation } from 'react-router-dom'

const links = [
  { label: 'Anasayfa',   href: '/'           },
  { label: 'Menu',       href: '/menu'       },
  { label: 'Hakkımızda', href: '/hakkimizda' },
  { label: 'İletişim',   href: '/iletisim'   },
]

export default function Navbar() {
  const { pathname } = useLocation()

  const isActive = (href) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-30 flex justify-center mt-8 md:mt-10 px-4">
      <div
        className="flex items-center gap-6 sm:gap-8 md:gap-12 px-8 md:px-12 py-3.5 rounded-full"
        style={{
          background:           'rgba(20, 16, 12, 0.32)',
          backdropFilter:       'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border:               '1px solid rgba(245,245,245,0.1)',
        }}
      >
        {links.map(({ label, href }) => {
          const active = isActive(href)
          return (
            <Link
              key={label}
              to={href}
              onClick={() => { if (active) window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              className="font-bungee text-xs sm:text-sm tracking-widest uppercase inline-block transition-colors duration-300"
              style={{
                transform: 'scaleX(1.05)',
                color: active
                  ? '#f5f5f5'                        /* aktif → beyaz */
                  : 'rgba(245,245,245,0.38)',          /* pasif → soluk */
              }}
              onMouseEnter={(e) => { if (!active) e.currentTarget.style.color = '#f5f5f5' }}
              onMouseLeave={(e) => { if (!active) e.currentTarget.style.color = 'rgba(245,245,245,0.38)' }}
            >
              {label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
