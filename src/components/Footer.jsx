import { Link } from 'react-router-dom'

import { motion } from 'framer-motion'
import { categories } from '../data/categories'
import { services } from '../data/services'
import { portals } from '../data/portals'

const popularServices = Object.values(services)
  .sort((a, b) => b.popularity - a.popularity)
  .slice(0, 6)

const portalLinks = portals.slice(0, 6)

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.4 },
}

export default function Footer() {
  return (
    <footer className="bg-gov-blue-dark text-white/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <motion.div {...fadeUp}>
            <div className="flex flex-col mb-4">
              <span className="text-base font-bold text-white leading-tight">
                સેવા ગુજરાત
              </span>
              <span className="text-[10px] text-white/60 leading-tight">
                Seva Gujarat
              </span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              ગુજરાતની સરકારી સેવાઓ, દસ્તાવેજો, યોજનાઓ અને અધિકૃત પોર્ટલ્સ માટેની સરળ માર્ગદર્શિકા.
            </p>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.4, delay: 0.1 }}>
            <h3 className="text-sm font-semibold text-white mb-4">સેવાઓની શ્રેણીઓ</h3>
            <ul className="space-y-2.5">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={cat.path}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.4, delay: 0.2 }}>
            <h3 className="text-sm font-semibold text-white mb-4">લોકપ્રિય સેવાઓ</h3>
            <ul className="space-y-2.5">
              {popularServices.map((svc) => (
                <li key={svc.id}>
                  <Link
                    to={`/service/${svc.id}`}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...fadeUp} transition={{ duration: 0.4, delay: 0.3 }}>
            <h3 className="text-sm font-semibold text-white mb-4">સત્તાવાર પોર્ટલ્સ</h3>
            <ul className="space-y-2.5">
              {portalLinks.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/50">
            &copy; {new Date().getFullYear()} સેવા ગુજરાત. સર્વ અધિકાર સુરક્ષિત.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/disclaimer" className="text-xs text-white/50 hover:text-white/70 transition-colors">
              ડિસ્ક્લેમર
            </Link>
            <Link to="/privacy" className="text-xs text-white/50 hover:text-white/70 transition-colors">
              ગોપનીયતા નીતિ
            </Link>
            <Link to="/terms" className="text-xs text-white/50 hover:text-white/70 transition-colors">
              નિયમો અને શરતો
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
