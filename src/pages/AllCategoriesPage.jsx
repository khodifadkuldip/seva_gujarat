import { Link } from 'react-router-dom'
import {
  Baby, GraduationCap, IdCard, Sprout, Heart, Landmark,
  Building2, UserCheck, Briefcase, Scale, Car, FileText
} from 'lucide-react'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import categories from '../data/categories'
import { getServicesByCategory } from '../utils/helpers'

const iconMap = {
  Baby, GraduationCap, IdCard, Sprout, Heart, Landmark,
  Building2, UserCheck, Briefcase, Scale, Car, FileText
}

const bgColors = [
  'bg-blue-50 text-blue-600',
  'bg-green-50 text-green-600',
  'bg-purple-50 text-purple-600',
  'bg-emerald-50 text-emerald-600',
  'bg-red-50 text-red-600',
  'bg-indigo-50 text-indigo-600',
  'bg-orange-50 text-orange-600',
  'bg-teal-50 text-teal-600',
  'bg-cyan-50 text-cyan-600',
  'bg-amber-50 text-amber-600',
  'bg-pink-50 text-pink-600',
  'bg-rose-50 text-rose-600'
]

export default function AllCategoriesPage() {
  return (
    <>
      <SEO title="સેવાઓની શ્રેણીઓ" description="ગુજરાત સરકારની સેવાઓની બધી શ્રેણીઓ - જન્મ અને પરિવાર, વિદ્યાર્થી સેવાઓ, ઓળખપત્રો, જમીન અને ખેતી અને વધુ" />
      <PageHeader
        title="સેવાઓની શ્રેણીઓ"
        subtitle="ગુજરાત સરકારની બધી સેવાઓની શ્રેણીઓ એક નજરમાં"
      />
      <section className="container-gov py-6 md:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const IconComp = iconMap[category.icon] || FileText
            const colorClass = bgColors[index % bgColors.length]
            const serviceCount = getServicesByCategory(category.id).length

            return (
              <Link
                key={category.id}
                to={`/services/${category.id}`}
                className="group bg-white rounded-xl border border-gray-border p-5 hover:shadow-lg transition-all duration-200 flex flex-col"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-xl ${colorClass} flex items-center justify-center shrink-0 transition-transform group-hover:scale-110`}>
                    <IconComp className="w-7 h-7" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-text-primary text-base md:text-lg">{category.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="inline-flex items-center justify-center px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-text-secondary">
                        {serviceCount} સેવાઓ
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed flex-1">
                  {category.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-gov-blue mt-4 group-hover:underline">
                  જુઓ
                  <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
                </span>
              </Link>
            )
          })}
        </div>
      </section>
    </>
  )
}
