import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Search, Moon, Sun, Menu, X, Globe, ChevronDown, LayoutGrid,
  BookOpen, Heart, Sprout, Wallet, Scale, Bus,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDarkMode } from '../hooks/useDarkMode'
import Navbar from './Navbar'

const serviceCategories = [
  { label: 'શિક્ષણ', path: '/services/education', icon: BookOpen },
  { label: 'આરોગ્ય', path: '/services/health', icon: Heart },
  { label: 'કૃષિ', path: '/services/agriculture', icon: Sprout },
  { label: 'નાણાં', path: '/services/finance', icon: Wallet },
  { label: 'કાયદો અને વહીવટ', path: '/services/legal', icon: Scale },
  { label: 'પરિવહન', path: '/services/transport', icon: Bus },
]

export default function Header() {
  const { isDark, toggleDark } = useDarkMode()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const location = useLocation()
  const navigate = useNavigate()

  const isHomepage = location.pathname === '/'
  const transparent = isHomepage && !scrolled

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
    setServicesOpen(false)
  }, [location.pathname])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setMobileMenuOpen(false)
    }
  }

  const textColor = 'text-gov-blue dark:text-white'
  const textMuted = transparent ? 'text-text-muted dark:text-white/60' : 'text-text-muted'
  const hoverBg = 'hover:bg-gray-100 dark:hover:bg-white/10'

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        transparent
          ? 'bg-transparent shadow-none'
          : 'bg-white dark:bg-dark-card shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div className={`w-9 h-9 md:w-10 md:h-10 rounded-lg flex items-center justify-center transition-colors ${
              transparent ? 'bg-gov-blue dark:bg-white/20' : 'bg-gov-blue'
            }`}>
              <Globe className="w-5 h-5 md:w-5.5 md:h-5.5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-base md:text-lg font-bold leading-tight transition-colors text-gov-blue dark:text-white">
                સેવા ગુજરાત
              </span>
              <span className={`text-[10px] md:text-[11px] leading-tight transition-colors ${transparent ? 'text-text-muted dark:text-white/60' : 'text-text-muted'}`}>
                Seva Gujarat
              </span>
            </div>
          </Link>

          <Navbar isScrolled={scrolled} isHomepage={isHomepage} />

          <div className="flex items-center gap-2">
            <Link
              to="/search"
              className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
                transparent
                  ? 'text-gov-blue dark:text-white hover:bg-gray-100 dark:hover:bg-white/10'
                  : 'text-white bg-gov-blue hover:bg-gov-blue-dark'
              }`}
              aria-label="શોધો"
            >
              <Search className="w-5 h-5" />
            </Link>

            <button
              onClick={toggleDark}
              className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${hoverBg} ${textColor}`}
              aria-label="ડાર્ક મોડ"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(true)}
              className={`md:hidden w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${hoverBg} ${textColor}`}
              aria-label="મેનુ"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/60 z-40 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
              className="fixed top-0 right-0 bottom-0 w-72 max-w-[85vw] bg-gov-blue-dark z-50 md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-4 h-16 border-b border-white/10 shrink-0">
                <span className="text-white font-semibold text-sm">મેનુ</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors"
                  aria-label="બંધ કરો"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-4 py-4 shrink-0">
                <form onSubmit={handleSearch}>
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="સેવા શોધો..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white text-sm placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                  </div>
                </form>
              </div>

              <div className="flex-1 overflow-y-auto px-4 pb-4">
                <div className="px-2 pt-2 pb-1">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-white/40">
                    મુખ્ય મેનુ
                  </span>
                </div>
                <Navbar mobile onItemClick={() => setMobileMenuOpen(false)} />

                <div className="mt-2 mb-1 border-t border-white/10 mx-2" />

                <div>
                  <button
                    onClick={() => setServicesOpen(!servicesOpen)}
                    className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <LayoutGrid className="w-4 h-4" />
                      બધી સેવાઓ
                    </span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {servicesOpen && (
                      <motion.div
                        key="all-services"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="ml-4 mt-1 space-y-0.5 pb-2">
                          {serviceCategories.map((cat) => {
                            const CatIcon = cat.icon
                            return (
                              <Link
                                key={cat.path}
                                to={cat.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                              >
                                <CatIcon className="w-4 h-4" />
                                {cat.label}
                              </Link>
                            )
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-2 mb-1 border-t border-white/10 mx-2" />

                <div className="px-2 pt-2 pb-1">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-white/40">
                    અન્ય લિંક્સ
                  </span>
                </div>
                <div className="space-y-0.5">

                  <Link
                    to="/disclaimer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                  >
                    ડિસ્ક્લેમર
                  </Link>
                  <Link
                    to="/privacy"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                  >
                    ગોપનીયતા નીતિ
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
