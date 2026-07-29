import { useParams, Link } from 'react-router-dom'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import ServiceCard from '../components/ServiceCard'
import categories from '../data/categories'
import { getCategoryById, getServicesByCategory } from '../utils/helpers'

const iconMap = {
  Baby: '👶', GraduationCap: '🎓', IdCard: '🆔', Sprout: '🌱',
  Heart: '❤️', Landmark: '🏛️', Building2: '🏢', UserCheck: '✅',
  Briefcase: '💼', Scale: '⚖️', Car: '🚗', FileText: '📄'
}

export default function CategoryPage() {
  const { categoryId } = useParams()
  const category = getCategoryById(categoryId)
  const services = getServicesByCategory(categoryId)

  if (!category) {
    return (
      <>
        <SEO title="શ્રેણી મળી નથી" description="આ શ્રેણી અસ્તિત્વમાં નથી" />
        <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4">
          <h1 className="text-2xl font-bold text-text-primary">શ્રેણી મળી નથી</h1>
          <Link to="/services" className="text-gov-blue hover:underline">બધી સેવાઓ જુઓ</Link>
        </div>
      </>
    )
  }

  const otherCategories = categories.filter(c => c.id !== categoryId)

  return (
    <>
      <SEO title={category.title} description={category.description} />
      <PageHeader
        title={category.title}
        subtitle={category.description}
        breadcrumbs={[{ label: category.title }]}
      />
      <section className="container-gov py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            {services.length === 0 ? (
              <div className="text-center py-16">
                <span className="text-4xl mb-4 block">{iconMap[category.icon] || '📋'}</span>
                <p className="text-text-muted text-lg">આ શ્રેણીમાં કોઈ સેવા ઉપલબ્ધ નથી</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
                {services.map(service => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            )}
          </div>

          <aside className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-border p-5 sticky top-24">
              <h3 className="font-bold text-text-primary mb-4">અન્ય શ્રેણીઓ</h3>
              <div className="space-y-2">
                {otherCategories.map(cat => (
                  <Link
                    key={cat.id}
                    to={`/services/${cat.id}`}
                    className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors text-sm"
                  >
                    <span className="text-lg">{iconMap[cat.icon] || '📋'}</span>
                    <span className="font-medium text-text-primary">{cat.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
