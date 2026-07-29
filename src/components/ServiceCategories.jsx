import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Baby, GraduationCap, IdCard, Sprout, Heart, Landmark,
  Building2, UserCheck, Briefcase, Scale, Car
} from 'lucide-react'
import { categories } from '../data/categories.js'
import { servicesList } from '../data/services.js'
import categoryImages from '../data/categoryImages.js'

const iconMap = {
  Baby, GraduationCap, IdCard, Sprout, Heart, Landmark,
  Building2, UserCheck, Briefcase, Scale, Car
}

const servicesArray = Array.isArray(servicesList) ? servicesList : Object.values(servicesList)

function countServicesByCategory(categoryId) {
  return servicesArray.filter(s => s.category === categoryId).length
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
}

export default function ServiceCategories() {
  return (
    <section className="py-8 md:py-12">
      <div className="container-gov">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
        >
          {categories.map(cat => {
            const serviceCount = countServicesByCategory(cat.id)
            const imgSrc = categoryImages[cat.id] || '/images/categories/identity.svg'
            const CatIcon = iconMap[cat.icon] || Building2
            return (
              <motion.div key={cat.id} variants={cardVariants}>
                <Link
                  to={`/services/${cat.id}`}
                  className="group relative overflow-hidden rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 block"
                >
                  <div className="absolute inset-0">
                    <img
                      src={imgSrc}
                      alt={cat.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-115"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/20" />
                  </div>
                  <div className="relative z-10 p-5 md:p-6 min-h-[220px] md:min-h-[260px] flex flex-col justify-end">
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                      <CatIcon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-bold text-white text-lg md:text-xl mb-1.5 drop-shadow-sm">
                      {cat.title}
                    </h3>
                    <p className="text-sm text-white/80 line-clamp-2 mb-3 drop-shadow-sm">
                      {cat.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-white bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full">
                        {serviceCount} સેવાઓ
                      </span>
                      <span className="text-sm font-medium text-amber-300 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1">
                        બધી સેવાઓ જુઓ
                        <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
