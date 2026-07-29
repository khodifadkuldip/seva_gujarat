import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { servicesList } from '../data/services.js'
import { categories } from '../data/categories.js'
import categoryImages from '../data/categoryImages.js'

const categoryMap = {}
categories.forEach(c => { categoryMap[c.id] = c.title })

const servicesArray = Object.values(servicesList)
  .sort((a, b) => b.popularity - a.popularity)
  .slice(0, 8)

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

export default function PopularServices() {
  return (
    <section className="container-gov py-8 md:py-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gov-blue text-center mb-2">
        લોકપ્રિય સેવાઓ
      </h2>
      <p className="text-center text-text-muted mb-8 max-w-2xl mx-auto">
        નાગરિકો દ્વારા સૌથી વધુ ઉપયોગમાં લેવાતી સેવાઓ
      </p>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
      >
        {servicesArray.map(s => {
          const categoryName = categoryMap[s.category] || ''
          const imgSrc = categoryImages[s.category] || '/images/categories/identity.svg'
          return (
            <motion.div key={s.id} variants={cardVariants}>
              <Link
                to={`/service/${s.id}`}
                className="group bg-white rounded-xl border border-gray-border overflow-hidden hover:shadow-xl transition-all duration-200 flex flex-col hover:-translate-y-0.5"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={imgSrc}
                    alt={s.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute bottom-2 left-3 text-[11px] font-medium bg-white/90 backdrop-blur-sm text-gov-blue px-2 py-0.5 rounded-full shadow-sm">
                    {categoryName}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-semibold text-text-primary text-sm md:text-base mb-1 line-clamp-2">
                    {s.title}
                  </h3>
                  <p className="text-xs text-text-muted line-clamp-2 flex-1">
                    {s.shortDescription}
                  </p>
                  <span className="text-sm font-medium text-gov-blue mt-3 inline-flex items-center gap-1 group-hover:underline">
                    વધુ જાણો
                    <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
                  </span>
                </div>
              </Link>
            </motion.div>
          )
        })}
      </motion.div>
      <div className="text-center mt-8">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 bg-gov-blue text-white px-8 py-3 rounded-lg font-medium hover:bg-gov-blue-dark transition-colors hover:shadow-lg"
        >
          બધી સેવાઓ જુઓ
          <span>&rarr;</span>
        </Link>
      </div>
    </section>
  )
}
