import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

export default function PageHeader({ title, subtitle, breadcrumbs = [] }) {
  return (
    <section className="bg-gradient-to-r from-gov-blue to-gov-blue-dark text-white py-10 md:py-12">
      <div className="container-gov">
        {breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1.5 text-sm text-white/70 mb-4" aria-label="બ્રેડક્રમ્બ્સ">
            <Link to="/" className="hover:text-white transition-colors flex items-center gap-1">
              <Home className="w-3.5 h-3.5" />
              હોમ
            </Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight className="w-3 h-3" />
                {crumb.path ? (
                  <Link to={crumb.path} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white/90">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">{title}</h1>
        {subtitle && (
          <p className="text-white/80 mt-2 max-w-2xl text-base md:text-lg">{subtitle}</p>
        )}
      </div>
    </section>
  )
}
