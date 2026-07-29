import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronDown, ArrowRight, Baby, GraduationCap, BookOpen,
  HeartHandshake, Sprout, Building2, UserCheck, Briefcase, Car
} from 'lucide-react'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import { lifeEvents } from '../data/lifeEvents'
import { servicesList } from '../data/services'

const iconMap = {
  Baby, GraduationCap, BookOpen, HeartHandshake,
  Sprout, Building2, UserCheck, Briefcase, Car
}

const gradientMap = [
  'from-blue-600 to-indigo-700',
  'from-green-600 to-emerald-700',
  'from-purple-600 to-violet-700',
  'from-pink-600 to-rose-700',
  'from-emerald-600 to-teal-700',
  'from-orange-600 to-amber-700',
  'from-teal-600 to-cyan-700',
  'from-indigo-600 to-blue-700',
  'from-red-600 to-pink-700'
]

const serviceMap = {}
servicesList.forEach(s => { serviceMap[s.id] = s })

export default function LifeEventsPage() {
  const [expandedId, setExpandedId] = useState(null)

  const toggleExpand = (id) => {
    setExpandedId(prev => prev === id ? null : id)
  }

  return (
    <>
      <SEO title="જીવન ઘટનાઓ" description="તમારી જીવનની મહત્વપૂર્ણ ઘટનાઓ માટે જરૂરી સરકારી સેવાઓ એક જ જગ્યાએ" />
      <PageHeader
        title="જીવનની મહત્વપૂર્ણ ઘટનાઓ"
        subtitle="તમારી જીવનની મહત્વપૂર્ણ ઘટનાઓ માટે જરૂરી સેવાઓ"
      />
      <section className="container-gov py-6 md:py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lifeEvents.map((event, index) => {
            const IconComp = iconMap[event.icon] || Building2
            const isExpanded = expandedId === event.id
            const relatedServices = event.services
              .map(id => serviceMap[id])
              .filter(Boolean)

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-xl border border-gray-border overflow-hidden hover:shadow-lg transition-all duration-200"
              >
                <div className={`relative h-40 bg-gradient-to-br ${gradientMap[index % gradientMap.length]} overflow-hidden`}>
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover opacity-30"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex items-center p-5">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <IconComp className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{event.title}</h3>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm text-text-secondary leading-relaxed line-clamp-3 mb-4">
                    {event.description}
                  </p>
                  <button
                    onClick={() => toggleExpand(event.id)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-gov-blue hover:underline"
                  >
                    જરૂરી સેવાઓ જુઓ
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-gray-border space-y-2">
                          {relatedServices.length > 0 ? (
                            relatedServices.map(service => (
                              <Link
                                key={service.id}
                                to={`/service/${service.id}`}
                                className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group"
                              >
                                <div className="w-8 h-8 rounded-lg bg-gov-blue/10 flex items-center justify-center shrink-0">
                                  <span className="text-xs font-bold text-gov-blue">
                                    {service.title.charAt(0)}
                                  </span>
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-text-primary group-hover:text-gov-blue transition-colors truncate">
                                    {service.title}
                                  </p>
                                </div>
                                <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-gov-blue transition-colors shrink-0" />
                              </Link>
                            ))
                          ) : (
                            <p className="text-sm text-text-muted">કોઈ સેવાઓ ઉપલબ્ધ નથી</p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>
    </>
  )
}
