import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, User } from 'lucide-react'

const blogPostImages = {
  'aadhar-card-update-guide': '/images/categories/identity.svg',
  'pm-kisan-registration': '/images/schemes/pm-kisan.svg',
  'driving-licence-online': '/images/categories/transport.svg',
  'ayushman-card-benefits': '/images/schemes/ayushman.svg',
  '7-12-utaro-online': '/images/categories/agriculture.svg',
  'pan-card-apply': '/images/categories/identity.svg',
  'gujarat-sarkari-yojana': '/images/categories/identity.svg',
  'matdar-yadi-check': '/images/categories/identity.svg'
}

const blogPosts = [
  {
    id: 'aadhar-card-update-guide',
    title: 'આધાર કાર્ડ અપડેટ કેવી રીતે કરવું? સંપૂર્ણ માર્ગદર્શિકા',
    excerpt: 'આધાર કાર્ડમાં નામ, સરનામું, મોબાઇલ નંબર અને અન્ય માહિતી અપડેટ કરવાની સરળ પ્રક્રિયા. ઓનલાઇન અને ઓફલાઇન બંને રીતે આધાર અપડેટ કરવાની સંપૂર્ણ માહિતી.',
    category: 'ઓળખપત્રો',
    date: '2025-06-10',
    author: 'સેવા ગુજરાત'
  },
  {
    id: 'pm-kisan-registration',
    title: 'PM કિસાન સન્માન નિધિ: નોંધણી અને લાભ મેળવવાની સંપૂર્ણ માર્ગદર્શિકા',
    excerpt: 'PM કિસાન યોજના હેઠળ ખેડૂતોને વાર્ષિક 6000 રૂપિયા કેવી રીતે મળે છે? નોંધણી પ્રક્રિયા, જરૂરી દસ્તાવેજો અને લાભ મેળવવાની સંપૂર્ણ માહિતી.',
    category: 'ખેતી',
    date: '2025-06-08',
    author: 'સેવા ગુજરાત'
  },
  {
    id: 'driving-licence-online',
    title: 'ડ્રાઇવિંગ લાઇસન્સ ઓનલાઇન બનાવવાની સંપૂર્ણ પ્રક્રિયા',
    excerpt: 'ઘરબેઠા ડ્રાઇવિંગ લાઇસન્સ માટે અરજી કેવી રીતે કરવી? લર્નિંગ લાઇસન્સથી કાયમી લાઇસન્સ સુધીની સંપૂર્ણ પ્રક્રિયાની સ્ટેપ-બાય-સ્ટેપ માહિતી.',
    category: 'પરિવહન',
    date: '2025-06-05',
    author: 'સેવા ગુજરાત'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
}

export default function BlogPreview() {
  return (
    <section className="container-gov py-8 md:py-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gov-blue text-center mb-2">
        તાજેતરના બ્લોગ પોસ્ટ્સ
      </h2>
      <p className="text-center text-text-muted mb-8 max-w-2xl mx-auto">
        સરકારી સેવાઓ અને યોજનાઓ વિશે ઉપયોગી માહિતી
      </p>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {blogPosts.map(post => (
          <motion.div
            key={post.id}
            variants={cardVariants}
            className="group bg-white rounded-xl border border-gray-border overflow-hidden hover:shadow-xl transition-all duration-200 hover:-translate-y-1"
          >
            <Link to={`/blog/${post.id}`} className="block">
              <div className="h-44 overflow-hidden">
                <img
                  src={blogPostImages[post.id] || '/images/categories/identity.svg'}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="p-5 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-text-muted mb-2">
                  <span className="px-2 py-0.5 bg-blue-50 text-gov-blue rounded-full">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(post.date).toLocaleDateString('gu-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>
                <h3 className="font-bold text-text-primary text-sm md:text-base mb-2 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-xs text-text-muted line-clamp-2 flex-1 mb-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-gray-border/50">
                  <div className="flex items-center gap-1.5 text-xs text-text-muted">
                    <User className="w-3 h-3" />
                    {post.author}
                  </div>
                  <span className="text-sm font-medium text-gov-blue group-hover:underline inline-flex items-center gap-1">
                    વધુ વાંચો
                    <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
      <div className="text-center mt-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 bg-gov-blue text-white px-8 py-3 rounded-lg font-medium hover:bg-gov-blue-dark transition-colors hover:shadow-lg"
        >
          બધા બ્લોગ પોસ્ટ જુઓ
          <span>&rarr;</span>
        </Link>
      </div>
    </section>
  )
}
