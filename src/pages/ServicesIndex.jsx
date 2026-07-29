import { useState } from 'react'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import ServiceCard from '../components/ServiceCard'
import { servicesList } from '../data/services'
import categories from '../data/categories'

export default function ServicesIndex() {
  const [activeCategory, setActiveCategory] = useState('બધી')
  const filtered = activeCategory === 'બધી'
    ? servicesList
    : servicesList.filter(s => {
        const cat = categories.find(c => c.title === activeCategory)
        return cat ? s.category === cat.id : false
      })

  return (
    <>
      <SEO title="બધી સરકારી સેવાઓ" description="ગુજરાત સરકારની તમામ મહત્વપૂર્ણ સેવાઓની માહિતી એક જ જગ્યાએ - જન્મ પ્રમાણપત્ર, આધાર, PAN, 7/12 ઉતારો અને વધુ" />
      <PageHeader
        title="બધી સરકારી સેવાઓ"
        subtitle="ગુજરાત સરકારની તમામ મહત્વપૂર્ણ સેવાઓની માહિતી એક જ જગ્યાએ"
      />
      <section className="container-gov py-6 md:py-8">
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
          <button
            onClick={() => setActiveCategory('બધી')}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === 'બધી'
                ? 'bg-gov-blue text-white shadow-md'
                : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
            }`}
          >
            બધી
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.title)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                activeCategory === cat.title
                  ? 'bg-gov-blue text-white shadow-md'
                : 'bg-gray-100 dark:bg-white/10 text-text-secondary hover:bg-gray-200 dark:hover:bg-white/15'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-text-muted text-lg">આ શ્રેણીમાં કોઈ સેવા ઉપલબ્ધ નથી</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {filtered.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}
