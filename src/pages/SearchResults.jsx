import { useMemo, useState, useEffect } from 'react'
import { useSearchParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Search, ExternalLink, FileText, Globe, TrendingUp,
  AlertCircle, ArrowRight, Star
} from 'lucide-react'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import Loading from '../components/Loading'
import { useSearch } from '../hooks/useSearch'
import searchAliases from '../data/searchAliases'
import { categories } from '../data/categories'

const categoryColors = {
  'janm-ane-parivar': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  'vidyarthi-sevao': { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
  'olaakhpatro': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  'jamin-ane-kheti': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  'aarogya': { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
  'banking': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  'makan-ane-malakiyat': { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
  'pension': { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200' },
  'vyavsay': { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
  'kanuni-dastavejo': { bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-200' },
  'vahan-ane-transport': { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' }
}

const categoryNameMap = {}
categories.forEach(c => { categoryNameMap[c.id] = c.title })

const popularSuggestions = [
  'જન્મ પ્રમાણપત્ર', 'આવકનો દાખલો', 'જાતિનો દાખલો', 'આધાર કાર્ડ',
  'પાસપોર્ટ', 'ડ્રાઇવિંગ લાઇસન્સ', '7/12 ઉતારો', 'PM કિસાન'
]

function buildAliasMap() {
  const map = {}
  searchAliases.forEach(entry => {
    entry.aliases.forEach(alias => {
      const key = alias.toLowerCase()
      if (!map[key]) map[key] = []
      map[key].push(entry.id)
    })
  })
  return map
}

const aliasMap = buildAliasMap()

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-30px' },
  transition: { duration: 0.4 }
}

const staggerContainer = {
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: '-30px' },
  transition: { staggerChildren: 0.06 }
}

export default function SearchResults() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const { results, isSearching } = useSearch(query)

  const totalResults = results.services.length + results.portals.length

  const aliasMatchIds = useMemo(() => {
    if (!query) return []
    const q = query.toLowerCase()
    const ids = new Set()
    Object.keys(aliasMap).forEach(key => {
      if (key.includes(q) || q.includes(key)) {
        aliasMap[key].forEach(id => ids.add(id))
      }
    })
    Object.entries(aliasMap).forEach(([key, idsArr]) => {
      const queryWords = q.split(/\s+/)
      const keyWords = key.split(/\s+/)
      if (queryWords.some(w => keyWords.some(kw => kw.includes(w) || w.includes(kw)))) {
        idsArr.forEach(id => ids.add(id))
      }
    })
    return [...ids]
  }, [query])

  const matchedAliasServiceIds = useMemo(() => {
    if (!query || aliasMatchIds.length === 0) return []
    return aliasMatchIds
  }, [aliasMatchIds, query])

  const [searchInput, setSearchInput] = useState(query)
  const navigate = useNavigate()

  useEffect(() => {
    setSearchInput(query)
  }, [query])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchInput.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchInput.trim())}`)
    }
  }

  return (
    <>
      <SEO title={`શોધ: ${query || ''}`} description={`"${query}" માટે શોધ પરિણામો`} />
      <PageHeader
        title="શોધ પરિણામો"
        subtitle={query ? `"${query}" માટે શોધ પરિણામો` : 'કૃપા કરીને શોધ માટે ક્વેરી દાખલ કરો'}
      />
      <section className="container-gov py-6 md:py-8">
        <div className="max-w-2xl mx-auto mb-8">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="સેવા શોધો... (ગુજરાતી / English / Hinglish)"
              className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-dark-card border-2 border-gray-border/60 dark:border-dark-border/60 focus:border-gov-blue rounded-xl shadow-sm focus:shadow-md outline-none text-base transition-all duration-200"
            />
          </form>
        </div>
        {!query ? (
          <motion.div
            className="text-center py-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-sm text-text-muted mt-1">ઉદાહરણ: જન્મ પ્રમાણપત્ર, આવકનો દાખલો, પાસપોર્ટ</p>
          </motion.div>
        ) : isSearching ? (
          <Loading />
        ) : totalResults === 0 ? (
          <motion.div
            className="text-center py-12 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-20 h-20 rounded-2xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center mx-auto mb-5">
              <AlertCircle className="w-10 h-10 text-orange-400" />
            </div>
            <h2 className="text-xl font-bold text-text-primary mb-2">કોઈ પરિણામ મળ્યાં નથી</h2>
            <p className="text-text-muted mb-2">
              "<strong className="text-text-primary">{query}</strong>" માટે કોઈ સેવા અથવા પોર્ટલ મળ્યાં નથી.
            </p>
            <p className="text-sm text-text-muted mb-6">
              કૃપા કરીને અલગ કીવર્ડ વડે શોધ કરો અથવા બધી સેવાઓ જુઓ.
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {popularSuggestions.map((s, i) => (
                <Link
                  key={i}
                  to={`/search?q=${encodeURIComponent(s)}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-gray-100 dark:bg-white/10 text-text-secondary rounded-full text-sm hover:bg-gov-blue/10 dark:hover:bg-gov-blue/20 hover:text-gov-blue dark:hover:text-white transition-colors border border-gray-border dark:border-dark-border"
                >
                  <TrendingUp className="w-3 h-3" />
                  {s}
                </Link>
              ))}
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gov-blue text-white rounded-lg font-medium hover:bg-gov-blue-dark transition-colors"
            >
              બધી સેવાઓ જુઓ
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
          >
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gov-blue/10 flex items-center justify-center">
                <Search className="w-5 h-5 text-gov-blue" />
              </div>
              <div>
                <p className="text-sm text-text-muted">
                  <span className="font-semibold text-text-primary text-lg">{query}</span>
                </p>
                <p className="text-sm text-text-muted">
                  કુલ <span className="font-semibold text-text-primary">{totalResults}</span> પરિણામો મળ્યાં
                </p>
              </div>
            </motion.div>

            {results.services.length > 0 && (
              <motion.div variants={fadeUp} className="mb-10">
                <h2 className="text-xl font-bold text-text-primary mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gov-blue" />
                  સેવાઓ
                  <span className="text-sm font-normal text-text-muted">({results.services.length})</span>
                </h2>
                <div className="space-y-3">
                  {results.services.map((service) => {
                    const catColor = categoryColors[service.category] || { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200' }
                    const isAliasMatch = matchedAliasServiceIds.includes(service.id)
                    const matchedAliases = isAliasMatch ? searchAliases.find(a => a.id === service.id)?.aliases || [] : []
                    const matchedKeyword = matchedAliases.find(a => {
                      const q = query.toLowerCase()
                      return a.toLowerCase().includes(q) || q.includes(a.toLowerCase())
                    })

                    return (
                      <motion.div
                        key={service.id}
                        variants={fadeUp}
                      >
                        <Link
                          to={`/service/${service.id}`}
                          className="block bg-white rounded-xl border border-gray-border p-4 hover:shadow-md hover:border-gov-blue/30 transition-all group"
                        >
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gov-blue/10 flex items-center justify-center shrink-0 group-hover:bg-gov-blue/15 transition-colors">
                              <FileText className="w-6 h-6 text-gov-blue" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="font-semibold text-text-primary group-hover:text-gov-blue transition-colors">
                                  {service.title}
                                </h3>
                                {isAliasMatch && matchedKeyword && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 text-[11px] font-medium rounded-md border border-green-200 dark:border-green-500/20">
                                    <Star className="w-2.5 h-2.5" />
                                    {matchedKeyword}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-text-muted mt-1 line-clamp-2">{service.shortDescription}</p>
                              <div className="flex items-center gap-2 mt-2.5">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium ${catColor.bg} ${catColor.text} border ${catColor.border}`}>
                                  {categoryNameMap[service.category] || service.category}
                                </span>
                                <span className="text-xs text-text-muted flex items-center gap-1 group-hover:text-gov-blue transition-colors">
                                  વધુ જાણો
                                  <ArrowRight className="w-3 h-3" />
                                </span>
                              </div>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {results.portals.length > 0 && (
              <motion.div variants={fadeUp}>
                <h2 className="text-xl font-bold text-text-primary mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-green-600" />
                  પોર્ટલ્સ
                  <span className="text-sm font-normal text-text-muted">({results.portals.length})</span>
                </h2>
                <div className="space-y-3">
                  {results.portals.map((portal) => (
                    <motion.div
                      key={portal.id}
                      variants={fadeUp}
                      className="bg-white rounded-xl border border-gray-border p-4 hover:shadow-md hover:border-green-300/30 transition-all"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
                            <Globe className="w-6 h-6 text-green-600" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-semibold text-text-primary">{portal.name}</h3>
                            <p className="text-sm text-text-muted mt-1 line-clamp-2">{portal.description}</p>
                            {portal.serviceTypes?.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 mt-2">
                                {portal.serviceTypes.slice(0, 4).map((type, ti) => (
                                  <span key={ti} className="px-2 py-0.5 bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 text-[11px] rounded-md border border-green-200 dark:border-green-500/20">
                                    {type}
                                  </span>
                                ))}
                                {portal.serviceTypes.length > 4 && (
                                  <span className="px-2 py-0.5 bg-gray-50 text-text-muted text-[11px] rounded-md border border-gray-border">
                                    +{portal.serviceTypes.length - 4}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                        <a
                          href={portal.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 flex items-center gap-1.5 px-3.5 py-2 bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 rounded-lg text-sm font-medium hover:bg-green-100 dark:hover:bg-green-500/20 transition-colors border border-green-200 dark:border-green-500/20"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          ખોલો
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {totalResults > 0 && (
              <motion.div variants={fadeUp} className="mt-8 text-center">
                <Link
                  to="/services"
                  className="btn-outline text-sm"
                >
                  બધી સેવાઓ જુઓ
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            )}
          </motion.div>
        )}
      </section>
    </>
  )
}
