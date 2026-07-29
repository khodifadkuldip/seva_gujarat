import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  GraduationCap, Sprout, Heart, UserCheck, Layers, BadgeCheck
} from 'lucide-react'
import schemes from '../data/schemes.js'

const schemeImages = {
  'pm-kisan': '/images/schemes/pm-kisan.svg',
  'ayushman-bharat': '/images/schemes/ayushman.svg',
  'atal-pension': '/images/schemes/atal-pension.svg',
  'sukanya-samriddhi': '/images/schemes/sukanya.svg',
  'pm-awas': '/images/schemes/pm-awas.svg',
  'pm-jan-dhan': '/images/schemes/pm-jan-dhan.svg',
  'pm-mudra': '/images/schemes/pm-mudra.svg',
  'pm-fasal-bima': '/images/schemes/pm-fasal-bima.svg',
  'pm-svanidhi': '/images/schemes/pm-svanidhi.svg',
  'digital-gujarat-scholarship': '/images/schemes/scholarship.svg',
}

const tabIcons = {
  all: Layers,
  students: GraduationCap,
  farmers: Sprout,
  women: Heart,
  seniorCitizens: UserCheck
}

function categorizeSchemes(schemes) {
  const students = []
  const farmers = []
  const women = []
  const senior = []
  const others = []

  for (const s of schemes) {
    const t = (s.title + ' ' + s.description).toLowerCase()
    const isStudent = t.includes('વિદ્યાર્થી') || t.includes('શિષ્યવૃત્તિ') || t.includes('scholar') || t.includes('study')
    const isFarmer = t.includes('ખેડૂત') || t.includes('kisan') || t.includes('fasal') || t.includes('ફસલ') || t.includes('crop') || t.includes('farmer')
    const isWomen = t.includes('મહિલા') || t.includes('sukanya') || t.includes('બેટી') || t.includes('woman') || t.includes('girl')
    const isSenior = t.includes('વરિષ્ઠ') || t.includes('atal') || t.includes('pension') || t.includes('અટલ') || t.includes('old age') || t.includes('વૃદ્ધ')

    if (isStudent) students.push(s)
    else if (isFarmer) farmers.push(s)
    else if (isWomen) women.push(s)
    else if (isSenior) senior.push(s)
    else others.push(s)
  }

  return { students, farmers, women, seniorCitizens: senior, others }
}

const tabs = [
  { key: 'all', label: 'બધી યોજનાઓ' },
  { key: 'students', label: 'વિદ્યાર્થી' },
  { key: 'farmers', label: 'ખેડૂત' },
  { key: 'women', label: 'મહિલા' },
  { key: 'seniorCitizens', label: 'વરિષ્ઠ નાગરિક' }
]

const displaySchemes = Array.isArray(schemes) ? schemes : Object.values(schemes)

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
}

export default function SchemesSection() {
  const [activeTab, setActiveTab] = useState('all')
  const categorized = useMemo(() => categorizeSchemes(displaySchemes), [])

  const filtered = activeTab === 'all'
    ? displaySchemes
    : categorized[activeTab] || []

  return (
    <section className="py-8 md:py-12">
      <div className="container-gov">
        <h2 className="text-2xl md:text-3xl font-bold text-gov-blue text-center mb-2">
          સરકારી યોજનાઓ
        </h2>
        <p className="text-center text-text-muted mb-6 max-w-2xl mx-auto">
          ગુજરાત અને ભારત સરકારની મહત્વપૂર્ણ યોજનાઓ
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {tabs.map(tab => {
            const TabIcon = tabIcons[tab.key] || Layers
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.key
                    ? 'bg-gov-blue text-white shadow-md'
                    : 'bg-white text-text-secondary hover:bg-gray-100 border border-gray-border'
                }`}
              >
                <TabIcon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>

        <motion.div
          key={activeTab}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.length === 0 && (
            <p className="col-span-full text-center text-text-muted py-8">
              આ શ્રેણીમાં હાલ કોઈ યોજના ઉપલબ્ધ નથી.
            </p>
          )}
          {filtered.map(scheme => {
            const imgSrc = schemeImages[scheme.id] || '/images/schemes/pm-kisan.svg'
            return (
              <motion.div
                key={scheme.id}
                variants={cardVariants}
                className="group relative overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-28 md:h-28 overflow-hidden">
                  <img
                    src={imgSrc}
                    alt={scheme.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-2 left-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium bg-white/90 backdrop-blur-sm text-green-800 px-2 py-0.5 rounded-full shadow-sm">
                      <BadgeCheck className="w-3 h-3" />
                      {activeTab === 'all' ? 'સરકારી યોજના' : `${tabs.find(t => t.key === activeTab)?.label} યોજના`}
                    </span>
                  </div>
                  <div className="absolute bottom-2 left-3 right-3">
                    <h3 className="font-bold text-white text-sm md:text-base leading-tight drop-shadow-sm">
                      {scheme.title}
                    </h3>
                  </div>
                </div>
                <div className="p-4 space-y-3">
                  <div>
                    <h4 className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-1.5">
                      મુખ્ય લાભો
                    </h4>
                    <ul className="space-y-1">
                      {(Array.isArray(scheme.benefits) ? scheme.benefits.slice(0, 2) : []).map((b, i) => (
                        <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-1">
                      પાત્રતા
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {(Array.isArray(scheme.eligibility) ? scheme.eligibility.slice(0, 2) : []).map((e, i) => (
                        <span
                          key={i}
                          className="text-xs bg-green-50 text-green-800 px-2 py-0.5 rounded-full border border-green-200"
                        >
                          {e}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-gray-100">
                    <Link
                      to={`/schemes`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-green-700 hover:text-green-800 transition-colors"
                    >
                      વધુ માહિતી
                      <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        <div className="text-center mt-8">
          <Link
            to="/schemes"
            className="inline-flex items-center gap-2 bg-gov-blue text-white px-8 py-3 rounded-lg font-medium hover:bg-gov-blue-dark transition-colors hover:shadow-lg"
          >
            બધી યોજનાઓ જુઓ
            <span>&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
