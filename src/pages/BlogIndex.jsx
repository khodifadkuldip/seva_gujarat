import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, User, ChevronLeft, ChevronRight } from 'lucide-react'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'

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
    author: 'સેવા ગુજરાત',
    tags: ['આધાર', 'અપડેટ', 'UIDAI']
  },
  {
    id: 'pm-kisan-registration',
    title: 'PM કિસાન સન્માન નિધિ: નોંધણી અને લાભ મેળવવાની સંપૂર્ણ માર્ગદર્શિકા',
    excerpt: 'PM કિસાન યોજના હેઠળ ખેડૂતોને વાર્ષિક 6000 રૂપિયા કેવી રીતે મળે છે? નોંધણી પ્રક્રિયા, જરૂરી દસ્તાવેજો અને લાભ મેળવવાની સંપૂર્ણ માહિતી.',
    category: 'ખેતી',
    date: '2025-06-08',
    author: 'સેવા ગુજરાત',
    tags: ['PM કિસાન', 'ખેડૂત', 'યોજના']
  },
  {
    id: 'driving-licence-online',
    title: 'ડ્રાઇવિંગ લાઇસન્સ ઓનલાઇન બનાવવાની સંપૂર્ણ પ્રક્રિયા',
    excerpt: 'ઘરબેઠા ડ્રાઇવિંગ લાઇસન્સ માટે અરજી કેવી રીતે કરવી? લર્નિંગ લાઇસન્સથી કાયમી લાઇસન્સ સુધીની સંપૂર્ણ પ્રક્રિયાની સ્ટેપ-બાય-સ્ટેપ માહિતી.',
    category: 'પરિવહન',
    date: '2025-06-05',
    author: 'સેવા ગુજરાત',
    tags: ['ડ્રાઇવિંગ લાઇસન્સ', 'RTO', 'પરિવહન']
  },
  {
    id: 'ayushman-card-benefits',
    title: 'આયુષ્માન કાર્ડ: 5 લાખ સુધીની મફત સારવાર કેવી રીતે મેળવવી?',
    excerpt: 'આયુષ્માન ભારત યોજના હેઠળ મફત સારવાર મેળવવાની સંપૂર્ણ માહિતી. પાત્રતા, કાર્ડ ડાઉનલોડ કરવાની રીત અને એમ્પેનલ્ડ હોસ્પિટલોની યાદી.',
    category: 'આરોગ્ય',
    date: '2025-06-03',
    author: 'સેવા ગુજરાત',
    tags: ['આયુષ્માન', 'આરોગ્ય', 'વીમો']
  },
  {
    id: '7-12-utaro-online',
    title: '7/12 ઉતારો ઓનલાઇન કેવી રીતે ડાઉનલોડ કરવો?',
    excerpt: 'anyror.gujarat.gov.in પરથી 7/12 ઉતારો, 8A નકશો અને પ્રોપર્ટી કાર્ડ ડાઉનલોડ કરવાની સરળ પ્રક્રિયા. જમીન રેકોર્ડ ચકાસવાની સંપૂર્ણ માર્ગદર્શિકા.',
    category: 'જમીન',
    date: '2025-05-28',
    author: 'સેવા ગુજરાત',
    tags: ['7/12', 'જમીન', 'એનીરોર']
  },
  {
    id: 'pan-card-apply',
    title: 'PAN કાર્ડ ઓનલાઇન અરજી અને e-PAN ડાઉનલોડ કરવાની સંપૂર્ણ માર્ગદર્શિકા',
    excerpt: 'નવું PAN કાર્ડ બનાવવું હોય કે જૂનું અપડેટ કરવું હોય, આ માર્ગદર્શિકામાં તમને ઓનલાઇન અરજીની સંપૂર્ણ પ્રક્રિયા મળશે. e-PAN મફતમાં મેળવો.',
    category: 'ઓળખપત્રો',
    date: '2025-05-25',
    author: 'સેવા ગુજરાત',
    tags: ['PAN', 'આવકવેરો', 'e-PAN']
  },
  {
    id: 'gujarat-sarkari-yojana',
    title: 'ગુજરાત સરકારની ટોપ 10 યોજનાઓ જે તમારા માટે ઉપયોગી છે',
    excerpt: 'ગુજરાત સરકાર દ્વારા ચલાવવામાં આવતી સૌથી મહત્વપૂર્ણ યોજનાઓની યાદી અને તેના લાભો. શિક્ષણ, આરોગ્ય, ખેતી અને સામાજિક કલ્યાણની યોજનાઓ.',
    category: 'યોજનાઓ',
    date: '2025-05-20',
    author: 'સેવા ગુજરાત',
    tags: ['યોજના', 'ગુજરાત સરકાર', 'લાભ']
  },
  {
    id: 'matdar-yadi-check',
    title: 'મતદાર યાદીમાં નામ કેવી રીતે ચકાસવું અને સુધારવું?',
    excerpt: 'મતદાર યાદીમાં તમારું નામ છે કે નહીં તે કેવી રીતે ચકાસવું? નામ ઉમેરવા, સુધારવા અથવા દૂર કરવાની સંપૂર્ણ પ્રક્રિયા.',
    category: 'ઓળખપત્રો',
    date: '2025-05-15',
    author: 'સેવા ગુજરાત',
    tags: ['મતદાર', 'ચૂંટણી', 'E-સેવા']
  }
]

const categories = [...new Set(blogPosts.map(p => p.category))]

const POSTS_PER_PAGE = 6

export default function BlogIndex() {
  const [activeCategory, setActiveCategory] = useState('બધા')
  const [currentPage, setCurrentPage] = useState(1)

  const filtered = activeCategory === 'બધા'
    ? blogPosts
    : blogPosts.filter(p => p.category === activeCategory)

  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE)
  const paginated = filtered.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE)

  function handleCategoryChange(cat) {
    setActiveCategory(cat)
    setCurrentPage(1)
  }

  return (
    <>
      <SEO title="બ્લોગ" description="ગુજરાત સરકારની સેવાઓ, યોજનાઓ અને પ્રક્રિયાઓ વિશે ઉપયોગી માહિતી અને માર્ગદર્શિકા" />
      <PageHeader
        title="બ્લોગ"
        subtitle="ગુજરાત સરકારની સેવાઓ અને યોજનાઓ વિશે ઉપયોગી માહિતી અને માર્ગદર્શિકા"
      />
      <section className="container-gov py-6 md:py-8">
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
          <button
            onClick={() => handleCategoryChange('બધા')}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === 'બધા'
                ? 'bg-gov-blue text-white shadow-md'
                : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
            }`}
          >
            બધા
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-gov-blue text-white shadow-md'
                  : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginated.map(post => (
            <Link
              key={post.id}
              to={`/blog/${post.id}`}
              className="bg-white rounded-xl border border-gray-border overflow-hidden hover:shadow-lg transition-all duration-200 flex flex-col"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src={blogPostImages[post.id] || '/images/categories/identity.svg'}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-text-muted mb-2">
                  <span className="px-2 py-0.5 bg-blue-50 text-gov-blue rounded-full">{post.category}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(post.date).toLocaleDateString('gu-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>
                <h3 className="font-bold text-text-primary text-sm md:text-base mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-xs text-text-muted line-clamp-3 flex-1">{post.excerpt}</p>
                <div className="flex items-center gap-1.5 text-xs text-text-muted mt-3 pt-3 border-t border-gray-border/50">
                  <User className="w-3 h-3" />
                  {post.author}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium bg-white border border-gray-border hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              પાછળ
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => setCurrentPage(p)}
                className={`w-9 h-9 rounded-lg text-sm font-medium ${
                  currentPage === p
                    ? 'bg-gov-blue text-white'
                    : 'bg-white border border-gray-border text-text-secondary hover:bg-gray-50'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium bg-white border border-gray-border hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              આગળ
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>
    </>
  )
}
