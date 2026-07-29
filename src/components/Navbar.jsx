import { NavLink, useLocation } from 'react-router-dom'
import { Home, LayoutGrid, FileText, BadgePercent, Globe, Calculator, Sparkles } from 'lucide-react'

const navItems = [
  { label: 'હોમ', path: '/', icon: Home },
  { label: 'સેવાઓ', path: '/services', icon: LayoutGrid },
  { label: 'દસ્તાવેજો', path: '/documents', icon: FileText },
  { label: 'યોજનાઓ', path: '/schemes', icon: BadgePercent },
  { label: 'પોર્ટલ્સ', path: '/portals', icon: Globe },
  { label: 'કેલ્ક્યુલેટર', path: '/calculators', icon: Calculator },
  { label: 'જીવનની ઘટનાઓ', path: '/life-events', icon: Sparkles },

]

export default function Navbar({ isScrolled, isHomepage, mobile, onItemClick }) {
  const location = useLocation()
  const transparent = isHomepage && !isScrolled

  const isActivePath = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  if (mobile) {
    return (
      <div className="flex flex-col">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = isActivePath(item.path)
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={onItemClick}
              className={`flex items-center gap-3 px-4 py-3 text-sm rounded-lg transition-colors ${
                active
                  ? 'bg-white/20 text-white font-medium'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {item.label}
            </NavLink>
          )
        })}
      </div>
    )
  }

  return (
    <nav className="hidden md:flex items-center gap-0.5">
      {navItems.map((item) => {
        const Icon = item.icon
        const active = isActivePath(item.path)
        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={`relative px-3 py-2 text-sm font-medium inline-flex items-center gap-1.5 transition-colors ${
              active
                ? 'text-gov-blue dark:text-white'
                : transparent
                  ? 'text-text-secondary dark:text-white/80 hover:text-gov-blue dark:hover:text-white'
                  : 'text-text-secondary dark:text-gray-300 hover:text-gov-blue dark:hover:text-white'
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            {item.label}
            {active && (
              <span
                className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-gov-blue dark:bg-white"
              />
            )}
          </NavLink>
        )
      })}
    </nav>
  )
}
