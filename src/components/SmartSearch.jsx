import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Clock, X, Sparkles, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import searchAliases from '../data/searchAliases.js'
import { services, servicesList } from '../data/services.js'

const aliasMap = {}
searchAliases.forEach(item => {
  item.aliases.forEach(alias => {
    const key = alias.toLowerCase().trim()
    if (!aliasMap[key]) aliasMap[key] = item.id
  })
})

const popularTags = ['7/12', 'income certificate', 'આયુષ્માન', 'driving licence', 'aadhar', 'પાસપોર્ટ', 'આવકનો દાખલો', 'voter id']

export default function SmartSearch() {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [highlightIdx, setHighlightIdx] = useState(-1)
  const navigate = useNavigate()
  const wrapperRef = useRef(null)
  const inputRef = useRef(null)

  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      const stored = localStorage.getItem('recentSearches')
      return stored ? JSON.parse(stored) : []
    } catch { return [] }
  })

  const RECENT_MAX = 5

  const addRecentSearch = useCallback((serviceId, title) => {
    setRecentSearches(prev => {
      const filtered = prev.filter(s => s.id !== serviceId)
      const updated = [{ id: serviceId, title }, ...filtered].slice(0, RECENT_MAX)
      try { localStorage.setItem('recentSearches', JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  const removeRecentSearch = useCallback((serviceId) => {
    setRecentSearches(prev => {
      const updated = prev.filter(s => s.id !== serviceId)
      try { localStorage.setItem('recentSearches', JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  function fuzzyMatch(text, query) {
    if (!query) return false
    const t = text.toLowerCase()
    const q = query.toLowerCase().trim()
    let qi = 0
    for (let i = 0; i < t.length && qi < q.length; i++) {
      if (t[i] === q[qi]) qi++
    }
    return qi === q.length
  }

  function searchServices(query) {
    if (!query || query.trim().length < 2) return []
    const q = query.toLowerCase().trim()
    const results = []
    const seen = new Set()

    for (const [alias, serviceId] of Object.entries(aliasMap)) {
      if (fuzzyMatch(alias, q) || alias.includes(q)) {
        if (!seen.has(serviceId)) {
          seen.add(serviceId)
          const service = services[serviceId]
          if (service) results.push({ service, matchedAlias: alias })
        }
      }
    }

    servicesList.forEach(s => {
      if (!seen.has(s.id) && (fuzzyMatch(s.title, q) || s.title.toLowerCase().includes(q))) {
        seen.add(s.id)
        results.push({ service: s, matchedAlias: s.title })
      }
    })

    return results.slice(0, 8)
  }

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleInput(e) {
    const value = e.target.value
    setQuery(value)
    setHighlightIdx(-1)
    if (value.trim().length < 2) {
      setSuggestions([])
      setShowDropdown(false)
      return
    }
    const results = searchServices(value)
    setSuggestions(results)
    setShowDropdown(results.length > 0)
  }

  function selectService(serviceId, serviceTitle) {
    addRecentSearch(serviceId, serviceTitle)
    navigate(`/service/${serviceId}`)
    setShowDropdown(false)
    setQuery('')
    setHighlightIdx(-1)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return
    if (highlightIdx >= 0 && suggestions[highlightIdx]) {
      const s = suggestions[highlightIdx]
      selectService(s.service.id, s.service.title)
      return
    }
    if (suggestions.length > 0) {
      selectService(suggestions[0].service.id, suggestions[0].service.title)
      return
    }
    navigate(`/search?q=${encodeURIComponent(trimmed)}`)
    setQuery('')
    setShowDropdown(false)
  }

  function handleTagClick(tag) {
    const lower = tag.toLowerCase().trim()
    const serviceId = aliasMap[lower]
    if (serviceId) {
      addRecentSearch(serviceId, tag)
      navigate(`/service/${serviceId}`)
      setQuery('')
      return
    }
    for (const s of servicesList) {
      if (s.title.toLowerCase() === lower) {
        addRecentSearch(s.id, s.title)
        navigate(`/service/${s.id}`)
        setQuery('')
        return
      }
    }
  }

  function handleKeyDown(e) {
    if (!showDropdown) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlightIdx(i => Math.min(i + 1, suggestions.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlightIdx(i => Math.max(i - 1, 0))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setHighlightIdx(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setHighlightIdx(suggestions.length - 1)
    } else if (e.key === 'Escape') {
      setShowDropdown(false)
      inputRef.current?.blur()
    }
  }

  function highlightText(text, query) {
    if (!query) return text
    const q = query.toLowerCase().trim()
    const lower = text.toLowerCase()
    const idx = lower.indexOf(q)
    if (idx === -1) return text
    return (
      <>
        {text.slice(0, idx)}
        <span className="text-gov-blue font-semibold">{text.slice(idx, idx + q.length)}</span>
        {text.slice(idx + q.length)}
      </>
    )
  }

  function getServiceIcon(iconName) {
    const iconMap = {
      Baby: '👶', FileText: '📄', Users: '👨‍👩‍👧‍👦', Heart: '💚',
      HeartHandshake: '💝', Award: '🏆', Fingerprint: '🔐', CreditCard: '💳',
      Car: '🚗', Shield: '🛡️', Building: '🏢', Zap: '⚡', Droplets: '💧',
      ScrollText: '📜', Stamp: '🔏', Landmark: '🏛️', TreePine: '🌲',
      Stethoscope: '🩺', IdCard: '🪪', Map: '🗺️', Globe: '🌐'
    }
    return iconMap[iconName] || '📋'
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50/50 dark:from-dark-card dark:via-dark-bg dark:to-dark-card py-10 md:py-16">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(59,130,246,0.08) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(139,92,246,0.06) 0%, transparent 50%)' }} />
      <div className="container-gov relative z-10">
        <div className="max-w-2xl mx-auto" ref={wrapperRef}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gov-blue text-center mb-2">
              સેવા શોધો
            </h2>
            <p className="text-center text-text-muted mb-6 text-sm md:text-base">
              તમારે કઈ સરકારી સેવા વિશે માહિતી જોઈએ છે તે શોધો
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="relative">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted group-focus-within:text-gov-blue transition-colors" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onInput={handleInput}
                onKeyDown={handleKeyDown}
                onFocus={() => {
                  if (!query.trim() && recentSearches.length > 0) {
                    setShowDropdown(true)
                  } else if (query.trim().length >= 2) {
                    setShowDropdown(true)
                  }
                }}
                placeholder="સેવા શોધો... (ગુજરાતી / English / Hinglish)"
                className="w-full pl-12 pr-12 py-4 bg-white/90 dark:bg-dark-card/90 backdrop-blur-sm border-2 border-gray-border/60 dark:border-dark-border/60 focus:border-gov-blue rounded-2xl shadow-lg shadow-gov-blue/5 focus:shadow-xl focus:shadow-gov-blue/10 outline-none text-base md:text-lg transition-all duration-200"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => { setQuery(''); setSuggestions([]); setShowDropdown(false); inputRef.current?.focus() }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary dark:hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <AnimatePresence>
              {showDropdown && !query.trim() && recentSearches.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-dark-card border border-gray-border/60 dark:border-dark-border/60 rounded-xl shadow-xl z-50 overflow-hidden"
                >
                  <div className="px-4 py-2.5 flex items-center gap-2 text-xs font-semibold text-text-muted uppercase tracking-wider border-b border-gray-border/30 dark:border-dark-border/30">
                    <Clock className="w-3.5 h-3.5" />
                    તાજેતરની શોધ
                  </div>
                  {recentSearches.map(s => (
                      <div key={s.id} className="flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group/item">
                      <button
                        type="button"
                        onClick={() => { selectService(s.id, s.title) }}
                        className="flex items-center gap-3 flex-1 text-left"
                      >
                        <Clock className="w-3.5 h-3.5 text-text-muted shrink-0" />
                        <span className="text-sm text-text-primary font-medium">{s.title}</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); removeRecentSearch(s.id) }}
                        className="opacity-0 group-hover/item:opacity-100 text-text-muted hover:text-red-500 transition-all p-1"
                        aria-label={`${s.title} દૂર કરો`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showDropdown && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-dark-card border border-gray-border/60 dark:border-dark-border/60 rounded-xl shadow-xl z-50 overflow-hidden"
                >
                  <ul className="max-h-80 overflow-y-auto">
                    {suggestions.map((s, i) => (
                      <li key={s.service.id}>
                        <button
                          type="button"
                          onClick={() => selectService(s.service.id, s.service.title)}
                          onMouseEnter={() => setHighlightIdx(i)}
                           className={`w-full text-left px-4 py-3 transition-colors flex items-start gap-3 group ${
                            i === highlightIdx ? 'bg-gov-blue/5' : 'hover:bg-gray-50 dark:hover:bg-white/5'
                          } ${i !== suggestions.length - 1 ? 'border-b border-gray-border/30 dark:border-dark-border/30' : ''}`}
                        >
                          <span className="text-lg shrink-0 mt-0.5">{getServiceIcon(s.service.icon)}</span>
                          <div className="min-w-0 flex-1">
                            <span className="font-medium text-text-primary text-sm md:text-base block truncate">
                              {highlightText(s.service.title, query)}
                            </span>
                            <span className="text-xs text-text-muted mt-0.5 flex items-center gap-1.5">
                              <span className="inline-block bg-gray-100 rounded px-1.5 py-0.5 max-w-[200px] truncate">
                                {highlightText(s.matchedAlias, query)}
                              </span>
                              <span className="truncate">{s.service.shortDescription}</span>
                            </span>
                          </div>
                          <ArrowRight className="w-4 h-4 text-text-muted shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="px-4 py-2 border-t border-gray-border/30 dark:border-dark-border/30 bg-gray-50/50 dark:bg-dark-card text-xs text-text-muted flex items-center justify-between">
                    <span>{suggestions.length} પરિણામો</span>
                    <span className="text-gray-400">↑↓ નેવિગેટ · Enter પસંદ</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>

          <div className="flex flex-wrap justify-center gap-2 mt-5">
            <span className="flex items-center gap-1 text-xs text-text-muted px-2">
              <Sparkles className="w-3 h-3" />
              લોકપ્રિય:
            </span>
            {popularTags.map(tag => (
              <button
                key={tag}
                onClick={() => handleTagClick(tag)}
                className="px-3 py-1.5 bg-white/80 dark:bg-dark-card/80 hover:bg-white dark:hover:bg-dark-card hover:shadow-md border border-gray-border/40 dark:border-dark-border/40 text-text-secondary rounded-full text-xs md:text-sm transition-all duration-200 hover:text-gov-blue dark:hover:text-white hover:border-gov-blue/30"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
