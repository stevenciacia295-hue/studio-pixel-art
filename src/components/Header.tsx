import { Link, NavLink } from 'react-router'
import { siteConfig } from '../config/site'

const navItems = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/portofolio', label: 'Portofolio', end: false },
  { to: '/paket-aset', label: 'Paket Aset', end: false },
  { to: '/tentang', label: 'Tentang', end: false },
] as const

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-pixel-500 bg-ink-950/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <Link
          to="/"
          className="inline-flex max-w-full min-w-0 items-center gap-3 text-base font-bold text-pixel-300 no-underline sm:text-lg"
        >
          <span aria-hidden="true" className="grid shrink-0 grid-cols-2 gap-0.5">
            <span className="h-2 w-2 bg-pixel-400" />
            <span className="h-2 w-2 bg-accent-400" />
            <span className="h-2 w-2 bg-accent-400" />
            <span className="h-2 w-2 bg-pixel-400" />
          </span>
          <span className="min-w-0 break-words">{siteConfig.studioName}</span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive
                  ? 'font-bold text-accent-400 underline decoration-2 underline-offset-4'
                  : 'font-medium text-slate-200 hover:text-pixel-300'
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/pesan-aset-khusus"
            className="pixel-button pixel-button--primary px-3 py-2 text-xs sm:text-sm"
          >
            Pesan Aset Khusus
          </Link>
        </nav>
      </div>
    </header>
  )
}
