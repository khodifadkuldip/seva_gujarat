import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Baby, GraduationCap, BookOpen, HeartHandshake, Sprout,
  Building2, UserCheck, Briefcase, Car
} from 'lucide-react'
import { lifeEvents } from '../data/lifeEvents.js'

const iconMap = {
  Baby, GraduationCap, BookOpen, HeartHandshake, Sprout,
  Building2, UserCheck, Briefcase, Car
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
}

export default function LifeEventsSection() {
  return (
    <section className="container-gov py-8 md:py-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gov-blue text-center mb-2">
        જીવનની મહત્વપૂર્ણ ઘટનાઓ
      </h2>
      <p className="text-center text-text-muted mb-8 max-w-2xl mx-auto">
        તમારા જીવનની મહત્વપૂર્ણ ઘટનાઓ પ્રમાણે જરૂરી સરકારી સેવાઓ શોધો
      </p>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {lifeEvents.map(event => {
          const EventIcon = iconMap[event.icon] || Baby
          return (
            <motion.div
              key={event.id}
              variants={cardVariants}
              className="group relative bg-white rounded-xl border border-gray-border overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={event.image || '/images/categories/identity.svg'}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md">
                    <EventIcon className="w-5 h-5 text-gov-blue" />
                  </div>
                  <h3 className="font-bold text-white text-sm md:text-base leading-tight drop-shadow-sm">
                    {event.title}
                  </h3>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-text-muted line-clamp-2 leading-relaxed mb-3">
                  {event.description}
                </p>
                <Link
                  to="/life-events"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-gov-blue hover:text-gov-blue-dark transition-colors group/link"
                >
                  સેવાઓ જુઓ
                  <span className="inline-block transition-transform group-hover/link:translate-x-1">&rarr;</span>
                </Link>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
