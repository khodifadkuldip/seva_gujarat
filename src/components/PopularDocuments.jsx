import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FileText, FileSpreadsheet, ScrollText, BadgePercent, Stethoscope, Heart, Landmark, Building2 } from 'lucide-react'

const documents = [
  { icon: FileText, title: 'આવકનો દાખલો', link: '/service/aavakno-dakhalo' },
  { icon: FileSpreadsheet, title: 'જાતિનો દાખલો', link: '/service/jatin-dakhalo' },
  { icon: BadgePercent, title: 'EWS પ્રમાણપત્ર', link: '/service/ews' },
  { icon: ScrollText, title: 'NCL પ્રમાણપત્ર', link: '/service/non-creamy-layer' },
  { icon: Stethoscope, title: 'જન્મ પ્રમાણપત્ર', link: '/service/janm-pramaanpatra' },
  { icon: Heart, title: 'લગ્ન પ્રમાણપત્ર', link: '/service/lagna-pramaanpatra' },
  { icon: Landmark, title: '7/12 ઉતારો', link: '/service/7-12-utaro' },
  { icon: Building2, title: 'પ્રોપર્ટી કાર્ડ', link: '/service/property-card' }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
}

export default function PopularDocuments() {
  return (
    <section className="bg-gray-50 py-8 md:py-12">
      <div className="container-gov">
        <h2 className="text-2xl md:text-3xl font-bold text-gov-blue text-center mb-2">
          લોકપ્રિય દસ્તાવેજો
        </h2>
        <p className="text-center text-text-muted mb-8 max-w-2xl mx-auto">
          સૌથી વધુ માંગવામાં આવતા દસ્તાવેજો વિશે માહિતી મેળવો
        </p>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {documents.map((doc, i) => {
            const DocIcon = doc.icon
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <Link
                  to={doc.link}
                  className="block bg-white rounded-xl border border-gray-border p-6 hover:shadow-xl transition-shadow duration-200 h-full"
                >
                  <div className="w-12 h-12 rounded-lg bg-gov-blue/10 flex items-center justify-center mb-4">
                    <DocIcon className="w-6 h-6 text-gov-blue" />
                  </div>
                  <h3 className="font-bold text-text-primary text-sm md:text-base mb-2">
                    {doc.title}
                  </h3>
                  <p className="text-sm text-text-muted">
                    આ દસ્તાવેજ વિશે માહિતી મેળવો
                  </p>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
