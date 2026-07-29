import { motion } from 'framer-motion'
import { Globe, ExternalLink, ListChecks, FileText, BadgeInfo, Smartphone } from 'lucide-react'

const trustPoints = [
  {
    icon: Globe,
    title: 'ગુજરાતી ભાષામાં માહિતી',
    desc: 'બધી સરકારી સેવાઓની માહિતી સરળ ગુજરાતી ભાષામાં'
  },
  {
    icon: ExternalLink,
    title: 'સત્તાવાર પોર્ટલ લિંક્સ',
    desc: 'દરેક સેવા માટે સીધી સત્તાવાર વેબસાઇટની લિંક'
  },
  {
    icon: ListChecks,
    title: 'પગલું-દર-પગલું માર્ગદર્શન',
    desc: 'અરજી પ્રક્રિયાની સ્ટેપ-બાય-સ્ટેપ સમજૂતી'
  },
  {
    icon: FileText,
    title: 'જરૂરી દસ્તાવેજોની યાદી',
    desc: 'કયા દસ્તાવેજો જરૂરી છે તેની સંપૂર્ણ યાદી'
  },
  {
    icon: BadgeInfo,
    title: 'સરકારી યોજનાઓની માહિતી',
    desc: 'તમારા માટે ઉપયોગી સરકારી યોજનાઓની વિગત'
  },
  {
    icon: Smartphone,
    title: 'મોબાઇલ ફ્રેન્ડલી',
    desc: 'કોઈપણ ઉપકરણ પર સરળતાથી જોવા માટે ડિઝાઇન'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
}

export default function TrustSection() {
  return (
    <section className="bg-gray-50 py-8 md:py-12">
      <div className="container-gov">
        <h2 className="text-2xl md:text-3xl font-bold text-gov-blue text-center mb-2">
          શા માટે સેવા ગુજરાત?
        </h2>
        <p className="text-center text-text-muted mb-8 max-w-2xl mx-auto">
          અમારો ઉદ્દેશ્ય તમને સરકારી સેવાઓની સરળ અને સચોટ માહિતી પૂરી પાડવાનો છે
        </p>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {trustPoints.map((point, i) => {
            const IconComponent = point.icon
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                className="bg-white rounded-xl p-6 border border-gray-border hover:shadow-lg transition-shadow duration-200"
              >
                <div className="w-12 h-12 rounded-full bg-gov-blue/10 flex items-center justify-center mb-4">
                  <IconComponent className="w-6 h-6 text-gov-blue" />
                </div>
                <h3 className="font-bold text-text-primary text-sm md:text-base mb-2">
                  {point.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {point.desc}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
