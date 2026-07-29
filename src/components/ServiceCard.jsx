import { Link } from 'react-router-dom'
import { categories } from '../data/categories.js'
import categoryImages from '../data/categoryImages.js'

const categoryMap = {}
categories.forEach(c => { categoryMap[c.id] = c.title })

export default function ServiceCard({ service }) {
  if (!service) return null
  const categoryName = categoryMap[service.category] || ''
  const imgSrc = categoryImages[service.category] || '/images/categories/identity.svg'

  return (
    <Link
      to={`/service/${service.id}`}
      className="group bg-white rounded-xl border border-gray-border overflow-hidden hover:shadow-lg transition-all duration-200 flex flex-col"
    >
      <div className="h-32 overflow-hidden">
        <img
          src={imgSrc}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary text-sm md:text-base line-clamp-2 mb-1">{service.title}</h3>
          {categoryName && (
            <span className="text-[11px] font-medium bg-blue-50 text-gov-blue px-2 py-0.5 rounded-full inline-block mb-2">
              {categoryName}
            </span>
          )}
          <p className="text-xs text-text-muted line-clamp-2">{service.shortDescription}</p>
        </div>
        <span className="text-sm font-medium text-gov-blue mt-3 inline-flex items-center gap-1 group-hover:underline">
          વધુ જાણો
          <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
        </span>
      </div>
    </Link>
  )
}
