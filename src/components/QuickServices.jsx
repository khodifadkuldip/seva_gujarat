import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Fingerprint, CreditCard, FileText, FileSpreadsheet, Heart, Car,
  BookOpen, HeartHandshake, Baby, UserCheck, ShieldCheck, Users
} from 'lucide-react'
import categoryImages from '../data/categoryImages.js'

const quickServiceCategory = {
  'aadhar-card': 'olaakhpatro',
  'pan-card': 'olaakhpatro',
  '7-12-utaro': 'jamin-ane-kheti',
  'aavakno-dakhalo': 'kanuni-dastavejo',
  'ayushman-card': 'aarogya',
  'driving-licence': 'vahan-ane-transport',
  'passport': 'olaakhpatro',
  'lagna-pramaanpatra': 'janm-ane-parivar',
  'janm-pramaanpatra': 'janm-ane-parivar',
  'mrutyu-pramaanpatra': 'janm-ane-parivar',
  'ews': 'kanuni-dastavejo',
  'non-creamy-layer': 'kanuni-dastavejo'
}

const getImage = (id) => {
  const cat = quickServiceCategory[id]
  return categoryImages[cat] || '/images/categories/identity.svg'
}

const quickServices = [
  { id: 'aadhar-card', title: 'આધાર કાર્ડ', icon: Fingerprint, color: 'blue' },
  { id: 'pan-card', title: 'PAN કાર્ડ', icon: CreditCard, color: 'blue' },
  { id: '7-12-utaro', title: '7/12 ઉતારો', icon: FileText, color: 'green' },
  { id: 'aavakno-dakhalo', title: 'આવકનો દાખલો', icon: FileSpreadsheet, color: 'purple' },
  { id: 'ayushman-card', title: 'આયુષ્માન કાર્ડ', icon: Heart, color: 'red' },
  { id: 'driving-licence', title: 'ડ્રાઇવિંગ લાઇસન્સ', icon: Car, color: 'orange' },
  { id: 'passport', title: 'પાસપોર્ટ', icon: BookOpen, color: 'blue' },
  { id: 'lagna-pramaanpatra', title: 'લગ્ન પ્રમાણપત્ર', icon: HeartHandshake, color: 'teal' },
  { id: 'janm-pramaanpatra', title: 'જન્મ પ્રમાણપત્ર', icon: Baby, color: 'teal' },
  { id: 'mrutyu-pramaanpatra', title: 'મૃત્યુ પ્રમાણપત્ર', icon: UserCheck, color: 'teal' },
  { id: 'ews', title: 'EWS', icon: ShieldCheck, color: 'purple' },
  { id: 'non-creamy-layer', title: 'NCL', icon: Users, color: 'purple' }
]

const accentColors = {
  blue: 'border-t-blue-500',
  green: 'border-t-green-500',
  purple: 'border-t-purple-500',
  red: 'border-t-red-500',
  teal: 'border-t-teal-500',
  orange: 'border-t-orange-500'
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } }
}

export default function QuickServices() {
  return (
    <section className="container-gov py-8 md:py-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gov-blue text-center mb-8">
        ઝડપી સેવાઓ
      </h2>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-30px' }}
        className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4"
      >
        {quickServices.map(s => {
          const IconComp = s.icon
          const accentClass = accentColors[s.color] || 'border-t-blue-500'
          return (
            <motion.div key={s.id} variants={cardVariants}>
              <Link
                to={`/service/${s.id}`}
                className={`block group bg-white rounded-xl border border-gray-border border-t-4 ${accentClass} overflow-hidden hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5`}
              >
                <div className="relative h-16 md:h-20 overflow-hidden">
                  <img
                    src={getImage(s.id)}
                    alt={s.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <IconComp className="w-5 h-5 text-white drop-shadow-sm" />
                    </div>
                  </div>
                </div>
                <div className="p-2.5 text-center">
                  <h3 className="text-xs sm:text-sm font-medium text-text-primary group-hover:text-gov-blue transition-colors leading-tight">
                    {s.title}
                  </h3>
                </div>
              </Link>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
