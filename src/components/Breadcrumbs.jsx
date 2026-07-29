import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

const labelMap = {
  services: 'સેવાઓ',
  schemes: 'સરકારી યોજનાઓ',
  portals: 'સત્તાવાર પોર્ટલ્સ',
  blog: 'બ્લોગ',
  search: 'શોધ',
  disclaimer: 'ડિસ્ક્લેમર',
  privacy: 'ગોપનીયતા નીતિ',
  terms: 'નિયમો અને શરતો'
}

export default function Breadcrumbs({ items }) {
  const breadcrumbItems = items || []

  if (breadcrumbItems.length === 0) return null

  return (
    <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
      <ol className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 flex-wrap">
        <li>
          <Link to="/" className="hover:text-gov-blue dark:hover:text-white transition-colors">
            હોમ
          </Link>
        </li>
        {breadcrumbItems.map((item, index) => (
          <li key={index} className="flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5" />
            {index === breadcrumbItems.length - 1 ? (
              <span className="text-text-primary dark:text-gray-200 font-medium">
                {item.label}
              </span>
            ) : (
              <Link
                to={item.path}
                className="hover:text-gov-blue dark:hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function generateBreadcrumbs(pathname) {
  const segments = pathname.split('/').filter(Boolean)
  const items = []
  let accumulated = ''

  for (const segment of segments) {
    accumulated += `/${segment}`
    const label = labelMap[segment] || segment
    items.push({ label, path: accumulated })
  }

  return items
}
