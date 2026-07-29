import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, FileText } from 'lucide-react'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import ServiceCard from '../components/ServiceCard'
import { servicesList } from '../data/services'

const documentCategories = ['બધા', 'ઓળખપત્રો', 'પ્રમાણપત્રો', 'જમીન દસ્તાવેજો', 'કાનૂની દસ્તાવેજો']

const docCategoryFilter = {
  'ઓળખપત્રો': ['olaakhpatro'],
  'પ્રમાણપત્રો': ['janm-ane-parivar', 'vidyarthi-sevao'],
  'જમીન દસ્તાવેજો': ['jamin-ane-kheti'],
  'કાનૂની દસ્તાવેજો': ['kanuni-dastavejo']
}

export default function DocumentsPage() {
  const [activeCategory, setActiveCategory] = useState('બધા')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = useMemo(() => {
    let docs = servicesList
    if (activeCategory !== 'બધા') {
      const cats = docCategoryFilter[activeCategory] || []
      docs = docs.filter(s => cats.includes(s.category))
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      docs = docs.filter(s => s.title.toLowerCase().includes(q) || s.shortDescription.toLowerCase().includes(q))
    }
    return docs
  }, [activeCategory, searchQuery])

  return (
    <>
      <SEO title="દસ્તાવેજો" description="ગુજરાત સરકારના તમામ મહત્વપૂર્ણ દસ્તાવેજો અને પ્રમાણપત્રોની સંપૂર્ણ માહિતી" />
      <PageHeader title="દસ્તાવેજો અને પ્રમાણપત્રો" subtitle="તમામ પ્રકારના સરકારી દસ્તાવેજો અને પ્રમાણપત્રોની સંપૂર્ણ માહિતી" />
      <section className="container-gov py-6 md:py-8">
        <div className="mb-6">
          <div className="relative max-w-md mx-auto mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="દસ્તાવેજ શોધો..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-border dark:border-dark-border bg-white dark:bg-dark-card dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/30 focus:border-gov-blue"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0">
            {documentCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-gov-blue text-white shadow-md'
                    : 'bg-gray-100 dark:bg-white/10 text-text-secondary hover:bg-gray-200 dark:hover:bg-white/15'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <FileText className="w-12 h-12 text-text-muted/50 mx-auto mb-3" />
            <p className="text-text-muted">કોઈ દસ્તાવેજ મળ્યો નથી</p>
          </div>
        ) : (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
          >
            {filtered.map(service => (
              <motion.div
                key={service.id}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              >
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>
    </>
  )
}
