import { useMemo, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  Globe, Map, Sprout, Fingerprint, BookOpen, Car,
  FileText, Heart, Building2, Award, Users
} from 'lucide-react'
import portals from '../data/portals.js'
import { services } from '../data/services.js'
import portalImages from '../data/portalImages.js'

const portalIcons = {
  'digital-gujarat': Globe,
  'anyror': Map,
  'ikhedut': Sprout,
  'uidai': Fingerprint,
  'passport-seva': BookOpen,
  'parivahan': Car,
  'gst': FileText,
  'pmjay': Heart,
  'abha': Fingerprint,
  'edistrict': Building2,
  'national-scholarship': Award,
  'mgnrega': Users,
  'gujarat-rera': Building2,
  'egov': Globe
}

const portalServiceMap = {
  'digital-gujarat': ['janm-pramaanpatra', 'mrutyu-pramaanpatra', 'lagna-pramaanpatra', 'parivar-nondhni', 'aavakno-dakhalo', 'jatin-dakhalo', 'non-creamy-layer', 'ews'],
  'anyror': ['7-12-utaro', '8a', 'property-card', 'jantri-rate', 'vf6'],
  'ikhedut': ['pm-kisan', 'kcc', 'crop-insurance'],
  'uidai': ['aadhar-card'],
  'passport-seva': ['passport'],
  'parivahan': ['driving-licence', 'rc-book', 'transfer-ownership', 'vehicle-insurance'],
  'gst': ['gst-registration'],
  'pmjay': ['ayushman-card'],
  'abha': ['abha-card'],
  'edistrict': ['aavakno-dakhalo', 'jatin-dakhalo', 'non-creamy-layer', 'ews', 'parivar-nondhni'],
  'national-scholarship': ['scholarship'],
  'mgnrega': [],
  'gujarat-rera': ['building-permission', 'property-tax'],
  'egov': []
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' }
  }
}

export default function PortalsSection() {
  const scrollRef = useRef(null)
  const servicesById = useMemo(() => {
    const map = {}
    for (const s of Object.values(services)) {
      map[s.id] = s
    }
    return map
  }, [])

  return (
    <section className="py-8 md:py-12">
      <div className="container-gov">
        <h2 className="text-2xl md:text-3xl font-bold text-gov-blue text-center mb-2">
          સત્તાવાર સરકારી પોર્ટલ્સ
        </h2>
        <p className="text-center text-text-muted mb-8 max-w-2xl mx-auto">
          ગુજરાત અને ભારત સરકારના મહત્વપૂર્ણ સત્તાવાર પોર્ટલ્સ
        </p>

        <div className="relative mb-8 overflow-hidden">
          <div
            ref={scrollRef}
            className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide"
          >
            {portals.map(p => {
              const PortalIcon = portalIcons[p.id] || Globe
              return (
                <div
                  key={p.id}
                  className="flex-shrink-0 flex items-center gap-2 bg-white border border-gray-border rounded-full px-4 py-2 shadow-sm hover:shadow-md transition-shadow cursor-default"
                >
                  <div className="w-8 h-8 rounded-full bg-gov-blue/10 flex items-center justify-center">
                    <PortalIcon className="w-4 h-4 text-gov-blue" />
                  </div>
                  <span className="text-sm font-medium text-text-primary whitespace-nowrap">{p.name}</span>
                </div>
              )
            })}
          </div>
          <div className="absolute right-0 top-0 bottom-2 w-12 bg-gradient-to-l from-white to-transparent pointer-events-none" />
        </div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {portals.map(p => {
            const imgSrc = portalImages[p.id] || '/images/categories/identity.svg'
            const PortalIcon = portalIcons[p.id] || Globe
            const relatedServiceIds = portalServiceMap[p.id] || []
            const relatedServices = relatedServiceIds.map(id => servicesById[id]).filter(Boolean)

            return (
              <motion.div
                key={p.id}
                variants={cardVariants}
                className="group bg-white rounded-xl border border-gray-border overflow-hidden hover:shadow-xl transition-all duration-200 flex flex-col hover:-translate-y-0.5"
              >
                <div className="h-20 overflow-hidden relative">
                  <img
                    src={imgSrc}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-2 left-3 flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm">
                      <PortalIcon className="w-3.5 h-3.5 text-gov-blue" />
                    </div>
                    <span className="text-xs font-semibold text-white drop-shadow-sm">{p.name}</span>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <p className="text-xs text-text-muted line-clamp-2 mb-2">{p.description}</p>

                  {relatedServices.length > 0 && (
                    <div className="mb-3">
                      <p className="text-[10px] font-semibold text-gov-blue uppercase tracking-wider mb-1">
                        સંબંધિત સેવાઓ
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {relatedServices.slice(0, 4).map(s => (
                          <span
                            key={s.id}
                            className="text-[10px] bg-gov-blue/5 text-gov-blue px-1.5 py-0.5 rounded"
                          >
                            {s.title}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-auto">
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 bg-gov-blue text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gov-blue-dark transition-colors text-center w-full"
                    >
                      વેબસાઇટ પર જાઓ
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
