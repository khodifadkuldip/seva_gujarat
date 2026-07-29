import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

const slides = [
  {
    image: '/images/hero/hero-farmer.jpg',
    title: 'જમીન અને ખેતી સેવાઓ',
    subtitle: '7/12 ઉતારો, ખેતી લોન, પાક વીમો અને ખેડૂત સેવાઓ માટેની સંપૂર્ણ માર્ગદર્શિકા',
    link: '/services/jamin-ane-kheti'
  },
  {
    image: '/images/hero/hero-student.jpg',
    title: 'વિદ્યાર્થી સેવાઓ',
    subtitle: 'શિષ્યવૃત્તિ, બોનાફાઈડ પ્રમાણપત્ર અને અન્ય શૈક્ષણિક સેવાઓની સંપૂર્ણ માહિતી',
    link: '/services/vidyarthi-sevao'
  },
  {
    image: '/images/hero/hero-health.jpg',
    title: 'આયુષ્માન કાર્ડ',
    subtitle: 'આયુષ્માન ભારત, ABHA કાર્ડ અને આરોગ્ય સેવાઓ વિશે સંપૂર્ણ માહિતી',
    link: '/services/aarogya'
  },
  {
    image: '/images/hero/hero-family.jpg',
    title: 'સરકારી યોજનાઓ',
    subtitle: 'PM કિસાન, અટલ પેન્શન, સુકન્યા સમૃદ્ધિ અને અન્ય સરકારી યોજનાઓ વિશે માહિતી',
    link: '/schemes'
  },
  {
    image: '/images/hero/hero-senior.jpg',
    title: 'પેન્શન સેવાઓ',
    subtitle: 'વૃદ્ધાવસ્થા પેન્શન, વિધવા પેન્શન અને અટલ પેન્શન યોજના વિશે માહિતી',
    link: '/services/pension'
  }
]

const fadeVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 }
}

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const goTo = useCallback((index) => {
    setDirection(index > current ? 1 : -1)
    setCurrent(index)
  }, [current])

  const prev = useCallback(() => {
    setDirection(-1)
    setCurrent(c => (c === 0 ? slides.length - 1 : c - 1))
  }, [])

  const next = useCallback(() => {
    setDirection(1)
    setCurrent(c => (c === slides.length - 1 ? 0 : c + 1))
  }, [])

  useEffect(() => {
    const id = setInterval(next, 5000)
    return () => clearInterval(id)
  }, [next])

  const [progress, setProgress] = useState(0)

  useEffect(() => {
    setProgress(0)
    const duration = 5000
    const step = 50
    let elapsed = 0
    const id = setInterval(() => {
      elapsed += step
      setProgress((elapsed / duration) * 100)
      if (elapsed >= duration) clearInterval(id)
    }, step)
    return () => clearInterval(id)
  }, [current])

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 pt-16 md:pt-20" style={{ height: 'clamp(350px, 65vh, 650px)' }}>
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={fadeVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
          <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(255,255,255,0.02) 40px, rgba(255,255,255,0.02) 41px)' }} />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full flex items-center">
        <div className="container-gov w-full py-8">
          <div className="max-w-3xl relative">
            <div className="md:hidden absolute -inset-4 bg-black/30 backdrop-blur-sm rounded-2xl" />
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={`title-${current}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 leading-tight drop-shadow-lg"
                >
                  {slides[current].title}
                </motion.h1>
              </AnimatePresence>
              <AnimatePresence mode="wait">
                <motion.p
                  key={`sub-${current}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-sm sm:text-base md:text-lg lg:text-xl text-white/80 mb-6 max-w-2xl leading-relaxed drop-shadow-md"
                >
                  {slides[current].subtitle}
                </motion.p>
              </AnimatePresence>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`btns-${current}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex flex-wrap gap-3"
                >
                  <Link
                    to={slides[current].link}
                    className="inline-flex items-center gap-2 bg-saffron hover:bg-saffron-dark text-white px-6 py-3 md:px-8 md:py-3.5 rounded-lg font-medium transition-all duration-200 hover:shadow-lg hover:shadow-saffron/25 group"
                  >
                    <span>વધુ જાણો</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 border-2 border-white/40 hover:bg-white hover:text-gov-blue text-white px-6 py-3 md:px-8 md:py-3.5 rounded-lg font-medium transition-all duration-200"
                  >
                    સેવાઓ જુઓ
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={prev}
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-200"
        aria-label="પાછળની સ્લાઇડ"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>
      <button
        onClick={next}
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-200"
        aria-label="આગળની સ્લાઇડ"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20 h-1 bg-white/10">
        <div className="h-full bg-saffron transition-all duration-75 ease-linear" style={{ width: `${progress}%` }} />
      </div>

      <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 md:gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all duration-500 rounded-full ${
              i === current
                ? 'bg-saffron w-8 md:w-10 h-2.5 md:h-3 shadow-lg shadow-saffron/30'
                : 'bg-white/30 hover:bg-white/50 w-2 h-2 md:w-2.5 md:h-2.5'
            }`}
            aria-label={`સ્લાઇડ ${i + 1} પર જાઓ`}
          />
        ))}
      </div>

      <div className="absolute bottom-4 md:bottom-6 right-4 md:right-8 z-20 flex items-center gap-2">
        <span className="text-white/50 text-xs md:text-sm font-mono font-medium tracking-wider">
          {String(current + 1).padStart(2, '0')}
        </span>
        <span className="w-4 h-px bg-white/30" />
        <span className="text-white/30 text-xs md:text-sm font-mono tracking-wider">
          {String(slides.length).padStart(2, '0')}
        </span>
      </div>
    </section>
  )
}
