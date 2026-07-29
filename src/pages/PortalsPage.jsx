import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ExternalLink, Search, Globe, Map, Sprout, Fingerprint, BookOpen, Car, FileText, Heart, Building2, Award, Users } from 'lucide-react'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import portals from '../data/portals'
import { servicesList } from '../data/services'
import portalImages from '../data/portalImages'

const iconMap = {
  Globe, Map, Sprout, Fingerprint, BookOpen, Car, FileText, Heart, Building2, Award, Users
}

const colorMap = [
  'bg-blue-100 text-blue-600',
  'bg-green-100 text-green-600',
  'bg-emerald-100 text-emerald-600',
  'bg-purple-100 text-purple-600',
  'bg-orange-100 text-orange-600',
  'bg-red-100 text-red-600',
  'bg-indigo-100 text-indigo-600',
  'bg-pink-100 text-pink-600',
  'bg-teal-100 text-teal-600',
  'bg-cyan-100 text-cyan-600',
  'bg-amber-100 text-amber-600',
  'bg-rose-100 text-rose-600'
]

const allCategories = ['બધા', 'જમીન', 'આરોગ્ય', 'શિક્ષણ', 'નાણાં', 'સરકાર', 'વાહન', 'વ્યવસાય']

export default function PortalsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('બધા')

  const filteredPortals = useMemo(() => {
    return portals.filter(portal => {
      const matchesSearch = !searchQuery || 
        portal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        portal.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        portal.serviceTypes.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))

      const categoryMap = {
        'જમીન': ['anyror', 'ikhedut', 'mgnrega', 'gujarat-rera'],
        'આરોગ્ય': ['pmjay', 'abha'],
        'શિક્ષણ': ['national-scholarship', 'passport-seva'],
        'નાણાં': ['gst', 'uidai'],
        'સરકાર': ['digital-gujarat', 'edistrict', 'egov'],
        'વાહન': ['parivahan'],
        'વ્યવસાય': ['gst', 'udyam-registration', 'shop-act'].filter(Boolean)
      }

      const categoryIds = categoryMap[activeCategory] || []
      const matchesCategory = activeCategory === 'બધા' || categoryIds.includes(portal.id)

      return matchesSearch && matchesCategory
    })
  }, [searchQuery, activeCategory])

  return (
    <>
      <SEO title="સરકારી પોર્ટલ્સ" description="ગુજરાત અને ભારત સરકારના તમામ સત્તાવાર પોર્ટલ્સની સંપૂર્ણ માહિતી એક જ જગ્યાએ" />
      <PageHeader
        title="સત્તાવાર સરકારી પોર્ટલ્સ"
        subtitle="ગુજરાત અને ભારત સરકારના તમામ મહત્વપૂર્ણ સત્તાવાર પોર્ટલ્સની માહિતી"
      />
      <section className="container-gov py-6 md:py-8">
        <div className="mb-6 space-y-4">
          <div className="relative max-w-xl">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="પોર્ટલ શોધો..."
              className="w-full pl-11 pr-4 py-3 border border-gray-border dark:border-dark-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/20 focus:border-gov-blue bg-white dark:bg-dark-card dark:text-white"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {allCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-gov-blue text-white'
                    : 'bg-gray-100 dark:bg-white/10 text-text-secondary hover:bg-gray-200 dark:hover:bg-white/15'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredPortals.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-text-muted text-lg">કોઈ પોર્ટલ મળ્યા નથી</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPortals.map((portal, index) => {
              const IconComp = iconMap[portal.icon] || Globe
              const colorClass = colorMap[index % colorMap.length]
              const imgSrc = portalImages[portal.id] || '/images/categories/identity.svg'

              const relatedServices = servicesList.filter(s =>
                portal.serviceTypes.some(t => s.title.includes(t.replace(/ .*/, '').substring(0, 4)))
              ).slice(0, 4)

              return (
                <motion.div
                  key={portal.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
                  className="bg-white rounded-xl border border-gray-border overflow-hidden hover:shadow-lg transition-all duration-200 flex flex-col"
                >
                  <div className="h-36 overflow-hidden relative">
                    <img
                      src={imgSrc}
                      alt={portal.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg ${colorClass} flex items-center justify-center shrink-0 shadow-lg`}>
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div className="text-white">
                          <h3 className="font-bold text-base leading-tight">{portal.name}</h3>
                          <span className="text-xs text-white/70 break-all">{portal.url.replace('https://', '')}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-3">
                      {portal.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {(portal.serviceTypes || []).slice(0, 6).map((type, i) => (
                        <span key={i} className="px-2 py-0.5 bg-gray-100 dark:bg-white/10 text-text-secondary text-xs rounded-full">
                          {type}
                        </span>
                      ))}
                    </div>
                    {relatedServices.length > 0 && (
                      <div className="mt-auto">
                        <p className="text-xs font-semibold text-text-primary mb-2">સંબંધિત સેવાઓ:</p>
                        <div className="flex flex-wrap gap-x-3 gap-y-1">
                          {relatedServices.map(s => (
                            <Link
                              key={s.id}
                              to={`/service/${s.id}`}
                              className="text-xs text-gov-blue hover:underline"
                            >
                              {s.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="mt-4">
                      <a
                        href={portal.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gov-blue text-white rounded-lg text-sm font-medium hover:bg-gov-blue-dark transition-colors w-full"
                      >
                        <ExternalLink className="w-4 h-4" />
                        વેબસાઇટ પર જાઓ
                      </a>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </section>
    </>
  )
}
