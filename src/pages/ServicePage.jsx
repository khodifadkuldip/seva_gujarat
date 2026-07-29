import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ExternalLink, CheckCircle, ClipboardList, ListChecks, AlertTriangle,
  Info, ChevronDown, ArrowRight, Clock, IndianRupee, Star,
  FileText, Globe, Share2, ChevronUp, Check, Users,
  ShieldCheck, Home, HelpCircle, Building2
} from 'lucide-react'
import SEO from '../components/SEO'
import ServiceCard from '../components/ServiceCard'
import { getServiceById, getCategoryById } from '../utils/helpers'
import categoryImages from '../data/categoryImages.js'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5 }
}

const staggerContainer = {
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: '-50px' },
  transition: { staggerChildren: 0.08 }
}

export default function ServicePage() {
  const { serviceId } = useParams()
  const service = getServiceById(serviceId)
  const [activeSection, setActiveSection] = useState('')
  const [showShareMenu, setShowShareMenu] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showMobileNav, setShowMobileNav] = useState(false)
  const shareRef = useRef(null)
  const observerRef = useRef(null)

  const sectionLabels = [
    { id: 'service-about', label: 'સેવા વિશે' },
    { id: 'service-benefits', label: 'લાભો' },
    { id: 'service-eligibility', label: 'પાત્રતા' },
    { id: 'service-documents', label: 'દસ્તાવેજો' },
    { id: 'service-online-process', label: 'ઓનલાઈન પ્રક્રિયા' },
    { id: 'service-offline-process', label: 'ઓફલાઈન પ્રક્રિયા' },
    { id: 'service-fees', label: 'ફી' },
    { id: 'service-processing-time', label: 'પ્રક્રિયા સમય' },
    { id: 'service-mistakes', label: 'સામાન્ય ભૂલો' },
    { id: 'service-notes', label: 'મહત્વપૂર્ણ નોંધ' },
    { id: 'service-faq', label: 'FAQ' },
    { id: 'service-portal', label: 'સત્તાવાર પોર્ટલ' }
  ]

  const handleObserver = useCallback((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveSection(entry.target.id)
      }
    })
  }, [])

  useEffect(() => {
    const options = { rootMargin: '-100px 0px -60% 0px', threshold: 0 }
    observerRef.current = new IntersectionObserver(handleObserver, options)
    const sectionEls = document.querySelectorAll('[data-section]')
    sectionEls.forEach((el) => observerRef.current.observe(el))
    return () => {
      if (observerRef.current) observerRef.current.disconnect()
    }
  }, [handleObserver, service])

  useEffect(() => {
    function handleClickOutside(e) {
      if (shareRef.current && !shareRef.current.contains(e.target)) {
        setShowShareMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  if (!service) {
    return (
      <>
        <SEO title="સેવા મળી નથી" description="આ સેવા અસ્તિત્વમાં નથી" />
        <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4">
          <h1 className="text-2xl font-bold text-text-primary">સેવા મળી નથી</h1>
          <Link to="/services" className="text-gov-blue hover:underline">બધી સેવાઓ જુઓ</Link>
        </div>
      </>
    )
  }

  const category = getCategoryById(service.category)
  const categoryTitle = category ? category.title : ''
  const bgImage = categoryImages[service.category] || '/images/categories/identity.svg'

  const relatedServices = (service.relatedServices || [])
    .map(id => getServiceById(id))
    .filter(Boolean)

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleShare = (platform) => {
    const url = window.location.href
    const text = `ગુજરાત સરકારની સેવા: ${service.title}`
    if (platform === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank')
    } else if (platform === 'facebook') {
      window.open(`https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank')
    } else if (platform === 'copy') {
      navigator.clipboard.writeText(url).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      })
    }
    setShowShareMenu(false)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <SEO title={service.title} description={service.description?.substring(0, 160)} />

      <section className="relative min-h-[45vh] md:min-h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={bgImage}
            alt=""
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
        </div>

        <div className="relative z-10 container-gov w-full py-10 md:py-16">
          <nav className="flex items-center gap-2 text-sm text-white/50 mb-4 flex-wrap">
            <Link to="/" className="hover:text-white transition-colors flex items-center gap-1.5">
              <Home className="w-3.5 h-3.5" />
              હોમ
            </Link>
            {category && (
              <>
                <ChevronDown className="w-3 h-3 -rotate-90 text-white/40" />
                <Link to={`/services/${service.category}`} className="hover:text-white transition-colors">
                  {categoryTitle}
                </Link>
              </>
            )}
            <ChevronDown className="w-3 h-3 -rotate-90 text-white/40" />
            <span className="text-white/90 font-medium">{service.title}</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white max-w-4xl leading-tight">
              {service.title}
            </h1>
          </motion.div>

          {service.shortDescription && (
            <motion.p
              className="text-white/80 mt-3 max-w-2xl text-base md:text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {service.shortDescription}
            </motion.p>
          )}

          <motion.div
            className="mt-5 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {category && (
              <span className="px-4 py-1.5 bg-white/15 backdrop-blur-sm text-white text-sm font-medium rounded-full border border-white/25 inline-flex items-center gap-1.5">
                <ListChecks className="w-3.5 h-3.5 text-white/70" />
                {categoryTitle}
              </span>
            )}
            {service.popularity && (
              <span className="px-4 py-1.5 bg-saffron/20 backdrop-blur-sm text-saffron text-sm font-medium rounded-full border border-saffron/30 flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 fill-saffron" />
                {service.popularity}% લોકપ્રિય
              </span>
            )}
          </motion.div>

          <motion.div
            className="mt-6 flex flex-wrap gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {service.onlineProcess?.length > 0 && (
              <a
                href="#service-online-process"
                onClick={(e) => { e.preventDefault(); scrollToSection('service-online-process') }}
                className="px-5 py-2.5 bg-white text-gov-blue rounded-lg text-sm font-medium hover:bg-white/90 transition-colors inline-flex items-center gap-2 shadow-lg"
              >
                <Globe className="w-4 h-4" />
                ઓનલાઈન અરજી કરો
              </a>
            )}
            <a
              href={service.officialPortal?.url || '#'}
              target={service.officialPortal ? '_blank' : undefined}
              rel={service.officialPortal ? 'noopener noreferrer' : undefined}
              className="px-5 py-2.5 bg-white/15 backdrop-blur-sm text-white border border-white/30 rounded-lg text-sm font-medium hover:bg-white/25 transition-colors inline-flex items-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              સત્તાવાર પોર્ટલ
            </a>
          </motion.div>
        </div>
      </section>

      <div className="container-gov py-6">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 -mt-10 relative z-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          {category && (
            <div className="bg-white rounded-xl border border-gray-border p-4 shadow-sm text-center hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-2">
                <div className="w-10 h-10 rounded-full bg-gov-blue/10 flex items-center justify-center">
                  <ListChecks className="w-5 h-5 text-gov-blue" />
                </div>
              </div>
              <p className="text-[11px] text-text-muted uppercase tracking-wider font-medium">શ્રેણી</p>
              <p className="text-sm font-semibold text-text-primary mt-0.5 truncate">{categoryTitle}</p>
            </div>
          )}
          {service.processingTime && (
            <div className="bg-white rounded-xl border border-gray-border p-4 shadow-sm text-center hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-2">
                <div className="w-10 h-10 rounded-full bg-cyan-50 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-cyan-600" />
                </div>
              </div>
              <p className="text-[11px] text-text-muted uppercase tracking-wider font-medium">પ્રક્રિયા સમય</p>
              <p className="text-sm font-semibold text-text-primary mt-0.5">{service.processingTime}</p>
            </div>
          )}
          {service.fees && (
            <div className="bg-white rounded-xl border border-gray-border p-4 shadow-sm text-center hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-2">
                <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center">
                  <IndianRupee className="w-5 h-5 text-teal-600" />
                </div>
              </div>
              <p className="text-[11px] text-text-muted uppercase tracking-wider font-medium">ફી</p>
              <p className="text-sm font-semibold text-text-primary mt-0.5 truncate">{service.fees}</p>
            </div>
          )}
          {service.documents?.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-border p-4 shadow-sm text-center hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-2">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <p className="text-[11px] text-text-muted uppercase tracking-wider font-medium">દસ્તાવેજો</p>
              <p className="text-sm font-semibold text-text-primary mt-0.5">{service.documents.length} દસ્તાવેજો</p>
            </div>
          )}
          {service.officialPortal && (
            <div className="bg-white rounded-xl border border-gray-border p-4 shadow-sm text-center hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-2">
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <p className="text-[11px] text-text-muted uppercase tracking-wider font-medium">પોર્ટલ</p>
              <p className="text-sm font-semibold text-text-primary mt-0.5 truncate">{service.officialPortal.name}</p>
            </div>
          )}
        </motion.div>
      </div>

      <div className="lg:hidden sticky top-0 z-30 bg-white dark:bg-dark-card border-b border-gray-border dark:border-dark-border">
        <button
          onClick={() => setShowMobileNav(!showMobileNav)}
          className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-text-primary dark:text-white"
        >
          <span className="flex items-center gap-2">
            <ListChecks className="w-4 h-4 text-gov-blue dark:text-white" />
            વિભાગો
          </span>
          <ChevronDown className={`w-4 h-4 text-text-muted transition-transform ${showMobileNav ? 'rotate-180' : ''}`} />
        </button>
        {showMobileNav && (
          <div className="border-t border-gray-border dark:border-dark-border bg-white dark:bg-dark-card max-h-60 overflow-y-auto">
            {sectionLabels.map((s) => (
              <button
                key={s.id}
                onClick={() => { scrollToSection(s.id); setShowMobileNav(false) }}
                className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${
                  activeSection === s.id ? 'bg-gov-blue/5 text-gov-blue dark:text-white font-medium border-l-2 border-gov-blue dark:border-white' : 'text-text-secondary hover:bg-gray-50 dark:hover:bg-white/5'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <motion.section
        className="container-gov py-8 md:py-10"
        variants={staggerContainer}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true, margin: '-50px' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="hidden lg:block lg:col-span-2">
            <div className="sticky top-24 space-y-1 bg-white dark:bg-dark-card rounded-xl border border-gray-border dark:border-dark-border p-3">
              <p className="text-xs font-semibold text-text-muted uppercase tracking-wider px-2 pb-2 border-b border-gray-border dark:border-dark-border mb-1">
                વિભાગો
              </p>
              {sectionLabels.map((s) => (
                <button
                  key={s.id}
                  onClick={() => scrollToSection(s.id)}
                  className={`block w-full text-left px-2 py-2 text-xs rounded-lg transition-all ${
                    activeSection === s.id
                      ? 'bg-gov-blue text-white font-medium shadow-sm'
                      : 'text-text-secondary hover:bg-gray-50 dark:hover:bg-white/5 hover:text-text-primary dark:hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </aside>

          <div className="lg:col-span-7 space-y-8">
            <motion.div variants={fadeUp} className="bg-white rounded-xl border border-gray-border overflow-hidden" data-section id="service-about">
              <div className="px-6 py-4 bg-gradient-to-r from-gov-blue/5 to-transparent border-b border-gray-border">
                <h2 className="font-bold text-text-primary text-xl">સેવા વિશે</h2>
              </div>
              <div className="px-6 py-5">
                <p className="text-sm text-text-secondary leading-relaxed tracking-wide">{service.description}</p>
              </div>
            </motion.div>

            {service.whyNeeded && (
              <motion.div variants={fadeUp} className="bg-white rounded-xl border border-gray-border overflow-hidden" data-section id="service-benefits">
                <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-transparent border-b border-gray-border">
                  <h2 className="font-bold text-text-primary text-xl flex items-center gap-2">
                    <Star className="w-5 h-5 text-blue-600" />
                    લાભો
                  </h2>
                </div>
                <div className="px-6 py-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {service.whyNeeded.split('. ').filter(Boolean).map((benefit, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-blue-50/60 rounded-lg border border-blue-100/50">
                        <CheckCircle className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
                        <p className="text-sm text-text-secondary">{benefit}{!benefit.endsWith('.') ? '.' : ''}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {service.eligibility?.length > 0 && (
              <motion.div variants={fadeUp} className="bg-white rounded-xl border border-gray-border overflow-hidden" data-section id="service-eligibility">
                <div className="px-6 py-4 bg-gradient-to-r from-green-50 to-transparent border-b border-gray-border">
                  <h2 className="font-bold text-text-primary text-xl flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    પાત્રતા
                  </h2>
                </div>
                <div className="px-6 py-5">
                  <ul className="space-y-3">
                    {service.eligibility.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-text-secondary p-2 -mx-2 rounded-lg hover:bg-green-50/40 transition-colors">
                        <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-green-600" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {service.documents?.length > 0 && (
              <motion.div variants={fadeUp} className="bg-white rounded-xl border border-gray-border overflow-hidden" data-section id="service-documents">
                <div className="px-6 py-4 bg-gradient-to-r from-purple-50 to-transparent border-b border-gray-border">
                  <h2 className="font-bold text-text-primary text-xl flex items-center gap-2">
                    <ClipboardList className="w-5 h-5 text-purple-600" />
                    જરૂરી દસ્તાવેજો
                  </h2>
                </div>
                <div className="px-6 py-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.documents.map((doc, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 px-3.5 py-3 bg-purple-50/70 text-purple-800 rounded-lg text-sm border border-purple-200/60 hover:border-purple-300 transition-colors"
                      >
                        <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center shrink-0">
                          <FileText className="w-4 h-4 text-purple-600" />
                        </div>
                        <span className="font-medium leading-snug">{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {service.onlineProcess?.length > 0 && (
              <motion.div variants={fadeUp} className="bg-white rounded-xl border border-gray-border overflow-hidden" data-section id="service-online-process">
                <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-transparent border-b border-gray-border">
                  <h2 className="font-bold text-text-primary text-xl flex items-center gap-2">
                    <Globe className="w-5 h-5 text-blue-600" />
                    ઓનલાઈન પ્રક્રિયા
                  </h2>
                </div>
                <div className="px-6 py-5">
                  <div className="flex flex-col md:flex-row md:items-start gap-0 md:gap-0 relative">
                    {service.onlineProcess.map((step, i) => (
                      <div key={i} className="flex-1 relative flex md:flex-col items-start md:items-center gap-3 md:gap-2 pb-6 md:pb-0">
                        <div className="flex items-center gap-3 md:flex-col md:items-center">
                          <div className="relative z-10 w-10 h-10 rounded-full bg-gov-blue text-white text-sm font-bold flex items-center justify-center shrink-0 shadow-md">
                            {i + 1}
                          </div>
                          {i < service.onlineProcess.length - 1 && (
                            <>
                              <div className="hidden md:block absolute top-5 left-[calc(50%+20px)] w-[calc(100%-40px)] h-0.5 bg-blue-200" />
                              <div className="md:hidden w-0.5 h-full bg-blue-200 absolute top-10 left-5 -z-10" />
                            </>
                          )}
                        </div>
                        <div className="flex-1 md:text-center md:mt-2">
                          <p className="text-sm text-text-secondary leading-relaxed md:px-2">{step}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {service.offlineProcess?.length > 0 && (
              <motion.div variants={fadeUp} className="bg-white rounded-xl border border-gray-border overflow-hidden" data-section id="service-offline-process">
                <div className="px-6 py-4 bg-gradient-to-r from-orange-50 to-transparent border-b border-gray-border">
                  <h2 className="font-bold text-text-primary text-xl flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-orange-600" />
                    ઓફલાઈન પ્રક્રિયા
                  </h2>
                </div>
                <div className="px-6 py-5">
                  <div className="flex flex-col md:flex-row md:items-start gap-0 md:gap-0 relative">
                    {service.offlineProcess.map((step, i) => (
                      <div key={i} className="flex-1 relative flex md:flex-col items-start md:items-center gap-3 md:gap-2 pb-6 md:pb-0">
                        <div className="flex items-center gap-3 md:flex-col md:items-center">
                          <div className="relative z-10 w-10 h-10 rounded-full bg-orange-500 text-white text-sm font-bold flex items-center justify-center shrink-0 shadow-md">
                            {i + 1}
                          </div>
                          {i < service.offlineProcess.length - 1 && (
                            <>
                              <div className="hidden md:block absolute top-5 left-[calc(50%+20px)] w-[calc(100%-40px)] h-0.5 bg-orange-200" />
                              <div className="md:hidden w-0.5 h-full bg-orange-200 absolute top-10 left-5 -z-10" />
                            </>
                          )}
                        </div>
                        <div className="flex-1 md:text-center md:mt-2">
                          <p className="text-sm text-text-secondary leading-relaxed md:px-2">{step}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {service.fees && (
              <motion.div variants={fadeUp} className="bg-white rounded-xl border border-gray-border overflow-hidden" data-section id="service-fees">
                <div className="px-6 py-4 bg-gradient-to-r from-teal-50 to-transparent border-b border-gray-border">
                  <h2 className="font-bold text-text-primary text-xl flex items-center gap-2">
                    <IndianRupee className="w-5 h-5 text-teal-600" />
                    ફી
                  </h2>
                </div>
                <div className="px-6 py-5">
                  <div className="flex items-start gap-3 p-4 bg-teal-50/60 rounded-lg border border-teal-100/50">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
                      <IndianRupee className="w-5 h-5 text-teal-600" />
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">{service.fees}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {service.processingTime && (
              <motion.div variants={fadeUp} className="bg-white rounded-xl border border-gray-border overflow-hidden" data-section id="service-processing-time">
                <div className="px-6 py-4 bg-gradient-to-r from-cyan-50 to-transparent border-b border-gray-border">
                  <h2 className="font-bold text-text-primary text-xl flex items-center gap-2">
                    <Clock className="w-5 h-5 text-cyan-600" />
                    પ્રક્રિયા સમય
                  </h2>
                </div>
                <div className="px-6 py-5">
                  <div className="flex items-start gap-3 p-4 bg-cyan-50/60 rounded-lg border border-cyan-100/50">
                    <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-cyan-600" />
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">{service.processingTime}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {service.commonMistakes?.length > 0 && (
              <motion.div variants={fadeUp} className="bg-white rounded-xl border border-gray-border overflow-hidden" data-section id="service-mistakes">
                <div className="px-6 py-4 bg-gradient-to-r from-red-50 to-transparent border-b border-gray-border">
                  <h2 className="font-bold text-text-primary text-xl flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    સામાન્ય ભૂલો
                  </h2>
                </div>
                <div className="px-6 py-5">
                  <div className="space-y-2.5">
                    {service.commonMistakes.map((mistake, i) => (
                      <div key={i} className="flex items-start gap-3 p-3.5 bg-red-50/60 rounded-lg border border-red-200/60">
                        <div className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                          <AlertTriangle className="w-4 h-4 text-red-500" />
                        </div>
                        <p className="text-sm text-text-secondary">{mistake}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {service.importantNote && (
              <motion.div variants={fadeUp} data-section id="service-notes">
                <div className="bg-amber-50 border-l-4 border-amber-400 rounded-xl overflow-hidden shadow-sm">
                  <div className="px-6 py-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                      <Info className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-text-primary text-base mb-1.5 flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-amber-600" />
                        મહત્વપૂર્ણ નોંધ
                      </h3>
                      <p className="text-sm text-text-secondary leading-relaxed">{service.importantNote}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {service.faq?.length > 0 && (
              <motion.div variants={fadeUp} className="bg-white rounded-xl border border-gray-border overflow-hidden" data-section id="service-faq">
                <div className="px-6 py-4 bg-gradient-to-r from-indigo-50 to-transparent border-b border-gray-border">
                  <h2 className="font-bold text-text-primary text-xl flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-indigo-600" />
                    FAQ - વારંવાર પૂછાતા પ્રશ્નો
                  </h2>
                </div>
                <div className="px-6 py-5">
                  <div className="space-y-3">
                    {service.faq.map((item, i) => (
                      <details key={i} className="group border border-gray-border dark:border-dark-border rounded-xl overflow-hidden transition-all hover:border-gray-300 dark:hover:border-dark-border">
                          <summary className="flex items-center justify-between px-5 py-4 cursor-pointer text-sm font-medium text-text-primary hover:bg-gray-50/80 dark:hover:bg-white/5 transition-colors list-none">
                          <span className="pr-4">{item.q}</span>
                          <div className="w-7 h-7 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center shrink-0 group-open:bg-indigo-100 dark:group-open:bg-indigo-500/20 transition-colors">
                            <ChevronDown className="w-4 h-4 text-text-muted group-open:rotate-180 transition-transform group-open:text-indigo-600" />
                          </div>
                        </summary>
                        <div className="px-5 pb-4 text-sm text-text-secondary border-t border-gray-border dark:border-dark-border pt-3.5 bg-gray-50/40 dark:bg-dark-card/40">
                          {item.a}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {service.officialPortal && (
              <motion.div variants={fadeUp} className="bg-white rounded-xl border border-gray-border overflow-hidden" data-section id="service-portal">
                <div className="px-6 py-4 bg-gradient-to-r from-gov-blue/5 to-transparent border-b border-gray-border">
                  <h2 className="font-bold text-text-primary text-xl flex items-center gap-2">
                    <Globe className="w-5 h-5 text-gov-blue" />
                    સત્તાવાર પોર્ટલ
                  </h2>
                </div>
                <div className="px-6 py-5">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-gradient-to-br from-gov-blue/[0.03] to-transparent rounded-lg border border-gov-blue/10">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gov-blue/10 flex items-center justify-center shrink-0">
                        <Globe className="w-6 h-6 text-gov-blue" />
                      </div>
                      <div>
                        <p className="font-semibold text-text-primary text-base">{service.officialPortal.name}</p>
                        <p className="text-xs text-text-muted mt-0.5 break-all">{service.officialPortal.url}</p>
                        <span className="inline-flex items-center gap-1 mt-1.5 text-[11px] text-green-600 font-medium">
                          <ShieldCheck className="w-3 h-3" />
                          સત્તાવાર વેબસાઇટ
                        </span>
                      </div>
                    </div>
                    <a
                      href={service.officialPortal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-gov-blue text-white rounded-lg text-sm font-medium hover:bg-gov-blue-dark transition-colors shrink-0 shadow-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                      વેબસાઇટ પર જાઓ
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          <aside className="hidden lg:block lg:col-span-3 space-y-6">
            <motion.div
              className="bg-white rounded-xl border border-gray-border p-5 sticky top-24"
              variants={fadeUp}
            >
              <h3 className="font-bold text-text-primary mb-4 text-sm">સેવાની માહિતી</h3>
              <div className="space-y-3 text-sm">
                {category && (
                  <div className="flex justify-between items-center pb-3 border-b border-gray-border/60">
                    <span className="text-text-muted">શ્રેણી</span>
                    <Link to={`/services/${service.category}`} className="text-gov-blue font-medium hover:underline text-right">
                      {categoryTitle}
                    </Link>
                  </div>
                )}
                {service.popularity && (
                  <div className="flex justify-between pb-3 border-b border-gray-border/60">
                    <span className="text-text-muted">લોકપ્રિયતા</span>
                    <span className="font-medium text-text-primary flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-saffron text-saffron" />
                      {service.popularity}%
                    </span>
                  </div>
                )}
                {service.fees && (
                  <div className="flex justify-between pb-3 border-b border-gray-border/60">
                    <span className="text-text-muted">ફી</span>
                    <span className="font-medium text-text-primary text-xs text-right max-w-[200px]">{service.fees}</span>
                  </div>
                )}
                {service.processingTime && (
                  <div className="flex justify-between pb-3 border-b border-gray-border/60">
                    <span className="text-text-muted">પ્રક્રિયા સમય</span>
                    <span className="font-medium text-text-primary text-xs text-right max-w-[200px]">{service.processingTime}</span>
                  </div>
                )}
                {service.documents && (
                  <div className="flex justify-between">
                    <span className="text-text-muted">દસ્તાવેજો</span>
                    <span className="font-medium text-text-primary">{service.documents.length}</span>
                  </div>
                )}
              </div>
            </motion.div>

            <motion.div
              className="bg-white rounded-xl border border-gray-border p-5"
              variants={fadeUp}
            >
              <h3 className="font-bold text-text-primary mb-3 text-sm flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-gov-blue" />
                ઝડપી લિંક્સ
              </h3>
              <div className="space-y-1.5">
                {sectionLabels.filter(s => {
                  if (s.id === 'service-benefits') return !!service.whyNeeded
                  if (s.id === 'service-eligibility') return service.eligibility?.length > 0
                  if (s.id === 'service-documents') return service.documents?.length > 0
                  if (s.id === 'service-online-process') return service.onlineProcess?.length > 0
                  if (s.id === 'service-offline-process') return service.offlineProcess?.length > 0
                  if (s.id === 'service-fees') return !!service.fees
                  if (s.id === 'service-processing-time') return !!service.processingTime
                  if (s.id === 'service-mistakes') return service.commonMistakes?.length > 0
                  if (s.id === 'service-notes') return !!service.importantNote
                  if (s.id === 'service-faq') return service.faq?.length > 0
                  if (s.id === 'service-portal') return !!service.officialPortal
                  if (s.id === 'service-about') return true
                  return false
                }).map((s) => (
                  <button
                    key={s.id}
                    onClick={() => scrollToSection(s.id)}
                    className={`w-full flex items-center gap-2 px-2 py-2 text-sm rounded-lg transition-all ${
                       activeSection === s.id
                        ? 'text-gov-blue dark:text-white bg-gov-blue/5 dark:bg-white/10 font-medium'
                        : 'text-text-secondary hover:text-gov-blue dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/5'
                    }`}
                  >
                    <ArrowRight className={`w-3 h-3 transition-transform ${
                      activeSection === s.id ? 'translate-x-0.5' : ''
                    }`} />
                    {s.label}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="bg-white rounded-xl border border-gray-border p-5"
              variants={fadeUp}
            >
              <h3 className="font-bold text-text-primary mb-3 text-sm flex items-center gap-2">
                <Share2 className="w-4 h-4 text-gov-blue" />
                શેર કરો
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={() => handleShare('whatsapp')}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-green-500 text-white rounded-lg text-xs font-medium hover:bg-green-600 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  WhatsApp
                </button>
                <button
                  onClick={() => handleShare('facebook')}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Facebook
                </button>
              </div>
              <button
                onClick={() => handleShare('copy')}
                className="w-full mt-2 flex items-center justify-center gap-1.5 px-3 py-2 bg-gray-100 dark:bg-white/10 text-text-secondary rounded-lg text-xs font-medium hover:bg-gray-200 dark:hover:bg-white/15 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-600" />
                    કૉપિ થયું!
                  </>
                ) : (
                  <>
                    <ClipboardList className="w-3.5 h-3.5" />
                    લિંક કૉપિ કરો
                  </>
                )}
              </button>
            </motion.div>
          </aside>
        </div>

        {relatedServices.length > 0 && (
          <motion.div className="mt-12" variants={fadeUp}>
            <h3 className="text-xl md:text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
              <Users className="w-5 h-5 text-gov-blue" />
              સંબંધિત સેવાઓ
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {relatedServices.map(s => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          </motion.div>
        )}

        <div className="mt-8 text-center">
          <Link
            to="/services"
            className="btn-outline text-sm"
          >
            બધી સેવાઓ જુઓ
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.section>

      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-gov-blue text-white shadow-lg flex items-center justify-center hover:bg-gov-blue-dark transition-all hover:scale-105"
        aria-label="ઉપર જાઓ"
      >
        <ChevronUp className="w-5 h-5" />
      </button>

      <div className="hidden lg:block fixed right-6 top-1/2 -translate-y-1/2 z-40" ref={shareRef}>
        <button
          onClick={() => setShowShareMenu(!showShareMenu)}
          className="w-11 h-11 rounded-full bg-gov-blue text-white shadow-lg flex items-center justify-center hover:bg-gov-blue-dark transition-all hover:scale-105"
          aria-label="શેર કરો"
        >
          <Share2 className="w-5 h-5" />
        </button>
          {showShareMenu && (
          <div className="absolute right-0 mt-2 bg-white dark:bg-dark-card rounded-xl shadow-xl border border-gray-border dark:border-dark-border p-2 min-w-[180px]">
            <p className="text-xs font-semibold text-text-muted uppercase tracking-wider px-2 py-1.5">શેર કરો</p>
            <button
              onClick={() => handleShare('whatsapp')}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-text-primary hover:bg-green-50 dark:hover:bg-green-500/10 rounded-lg transition-colors"
            >
              <span className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center">
                <Share2 className="w-3.5 h-3.5 text-green-600" />
              </span>
              WhatsApp
            </button>
            <button
              onClick={() => handleShare('facebook')}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-text-primary hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-lg transition-colors"
            >
              <span className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center">
                <Share2 className="w-3.5 h-3.5 text-blue-600" />
              </span>
              Facebook
            </button>
            <button
              onClick={() => handleShare('copy')}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-text-primary hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg transition-colors"
            >
              <span className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <ClipboardList className="w-3.5 h-3.5 text-text-muted" />}
              </span>
              {copied ? 'કૉપિ થયું!' : 'લિંક કૉપિ કરો'}
            </button>
          </div>
        )}
      </div>
    </>
  )
}
