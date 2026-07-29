import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Ruler, Calendar, Calculator, Landmark,
  RefreshCw, IndianRupee
} from 'lucide-react'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'

const tabs = [
  { id: 'area', label: 'ક્ષેત્રફળ કન્વર્ટર', icon: Ruler },
  { id: 'age', label: 'ઉંમર ગણતરી', icon: Calendar },
  { id: 'emi', label: 'EMI કેલ્ક્યુલેટર', icon: Calculator },
  { id: 'stamp', label: 'સ્ટેમ્પ ડ્યુટી', icon: Landmark }
]

const areaUnits = [
  { label: 'ચોરસ મીટર (m²)', value: 'sqm', toSqm: (v) => v, fromSqm: (v) => v },
  { label: 'ચોરસ ફૂટ (ft²)', value: 'sqft', toSqm: (v) => v / 10.7639, fromSqm: (v) => v * 10.7639 },
  { label: 'એકર', value: 'acre', toSqm: (v) => v * 4046.86, fromSqm: (v) => v / 4046.86 },
  { label: 'હેક્ટર', value: 'ha', toSqm: (v) => v * 10000, fromSqm: (v) => v / 10000 },
  { label: 'ગુંઠા', value: 'guntha', toSqm: (v) => v * 101.171, fromSqm: (v) => v / 101.171 },
  { label: 'ચોરસ યાર્ડ (yd²)', value: 'sqyd', toSqm: (v) => v / 1.19599, fromSqm: (v) => v * 1.19599 }
]

const cityTypes = [
  { id: 'municipal-corp', label: 'મ્યુનિસિપલ કોર્પોરેશન', stampDuty: 4.9 },
  { id: 'municipality', label: 'નગરપાલિકા', stampDuty: 4.9 },
  { id: 'gram-panchayat', label: 'ગ્રામ પંચાયત', stampDuty: 4.0 }
]

function AreaConverter() {
  const [inputValue, setInputValue] = useState('')
  const [inputUnit, setInputUnit] = useState('sqm')
  const [showAll, setShowAll] = useState(false)

  const sqmValue = inputValue ? areaUnits.find(u => u.value === inputUnit).toSqm(parseFloat(inputValue) || 0) : 0

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <label className="block text-sm font-medium text-text-primary mb-1">મૂલ્ય દાખલ કરો</label>
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="ઉદા. 100"
            className="w-full px-4 py-2.5 border border-gray-border dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/20 focus:border-gov-blue text-text-primary dark:text-white dark:bg-dark-card"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">એકમ પસંદ કરો</label>
          <select
            value={inputUnit}
            onChange={(e) => setInputUnit(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-border dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/20 focus:border-gov-blue bg-white dark:bg-dark-card text-text-primary dark:text-white"
          >
            {areaUnits.map(u => (
              <option key={u.value} value={u.value}>{u.label}</option>
            ))}
          </select>
        </div>
      </div>
      {inputValue && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
        >
          {areaUnits.map((unit) => {
            if (unit.value === inputUnit) return null
            const converted = unit.fromSqm(sqmValue)
            return (
              <div key={unit.value} className="bg-gray-50 dark:bg-dark-card rounded-lg p-3 border border-gray-border dark:border-dark-border">
                <p className="text-xs text-text-muted mb-0.5">{unit.label}</p>
                <p className="text-lg font-bold text-text-primary dark:text-white">
                  {converted.toLocaleString('gu-IN', { maximumFractionDigits: 4 })}
                </p>
              </div>
            )
          })}
        </motion.div>
      )}
    </div>
  )
}

function AgeCalculator() {
  const [dob, setDob] = useState('')
  const [age, setAge] = useState(null)

  const calculateAge = () => {
    if (!dob) return
    const birth = new Date(dob)
    const today = new Date()
    let years = today.getFullYear() - birth.getFullYear()
    let months = today.getMonth() - birth.getMonth()
    let days = today.getDate() - birth.getDate()
    if (days < 0) {
      months--
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0)
      days += prevMonth.getDate()
    }
    if (months < 0) {
      years--
      months += 12
    }
    setAge({ years, months, days })
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-text-primary mb-1">જન્મ તારીખ પસંદ કરો</label>
        <input
          type="date"
          value={dob}
          onChange={(e) => { setDob(e.target.value); setAge(null) }}
          className="w-full max-w-xs px-4 py-2.5 border border-gray-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/20 focus:border-gov-blue"
        />
      </div>
      {dob && !age && (
        <button
          onClick={calculateAge}
          className="px-5 py-2.5 bg-gov-blue text-white rounded-lg text-sm font-medium hover:bg-gov-blue-dark transition-colors"
        >
          ઉંમર ગણો
        </button>
      )}
      {age && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-3 gap-4"
        >
          <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-200">
            <p className="text-3xl font-bold text-gov-blue">{age.years}</p>
            <p className="text-xs text-text-muted mt-1">વર્ષ</p>
          </div>
          <div className="bg-green-50 rounded-xl p-4 text-center border border-green-200">
            <p className="text-3xl font-bold text-green-600">{age.months}</p>
            <p className="text-xs text-text-muted mt-1">મહિના</p>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 text-center border border-purple-200">
            <p className="text-3xl font-bold text-purple-600">{age.days}</p>
            <p className="text-xs text-text-muted mt-1">દિવસ</p>
          </div>
        </motion.div>
      )}
    </div>
  )
}

function EMICalculator() {
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('')
  const [tenure, setTenure] = useState('')
  const [result, setResult] = useState(null)

  const calculateEMI = () => {
    const P = parseFloat(amount) || 0
    const r = (parseFloat(rate) || 0) / 12 / 100
    const n = parseInt(tenure) || 0
    if (!P || !r || !n) return
    const emi = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1)
    const totalPay = emi * n
    const totalInterest = totalPay - P
    setResult({ emi, totalInterest, totalPay })
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">લોન રકમ (₹)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="ઉદા. 500000"
            className="w-full px-4 py-2.5 border border-gray-border dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/20 focus:border-gov-blue text-text-primary dark:text-white dark:bg-dark-card"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">વ્યાજ દર (% વાર્ષિક)</label>
          <input
            type="number"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="ઉદા. 8.5"
            className="w-full px-4 py-2.5 border border-gray-border dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/20 focus:border-gov-blue text-text-primary dark:text-white dark:bg-dark-card"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">સમયગાળો (મહિના)</label>
          <input
            type="number"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
            placeholder="ઉદા. 60"
            className="w-full px-4 py-2.5 border border-gray-border dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/20 focus:border-gov-blue text-text-primary dark:text-white dark:bg-dark-card"
          />
        </div>
      </div>
      <button
        onClick={calculateEMI}
        className="px-5 py-2.5 bg-gov-blue text-white rounded-lg text-sm font-medium hover:bg-gov-blue-dark transition-colors"
      >
        EMI ગણો
      </button>
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <p className="text-xs text-text-muted mb-1">માસિક EMI</p>
            <p className="text-xl font-bold text-gov-blue">₹{result.emi.toLocaleString('gu-IN', { maximumFractionDigits: 2 })}</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
            <p className="text-xs text-text-muted mb-1">કુલ વ્યાજ</p>
            <p className="text-xl font-bold text-orange-600">₹{result.totalInterest.toLocaleString('gu-IN', { maximumFractionDigits: 2 })}</p>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border border-green-200">
            <p className="text-xs text-text-muted mb-1">કુલ ચુકવણી</p>
            <p className="text-xl font-bold text-green-600">₹{result.totalPay.toLocaleString('gu-IN', { maximumFractionDigits: 2 })}</p>
          </div>
        </motion.div>
      )}
    </div>
  )
}

function StampDutyCalculator() {
  const [propertyValue, setPropertyValue] = useState('')
  const [cityType, setCityType] = useState('municipal-corp')
  const [result, setResult] = useState(null)

  const calculate = () => {
    const value = parseFloat(propertyValue) || 0
    if (!value) return
    const city = cityTypes.find(c => c.id === cityType)
    const stampDuty = value * city.stampDuty / 100
    const registration = value * 1 / 100
    const total = stampDuty + registration
    setResult({ stampDuty, registration, total })
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">મિલકતનું મૂલ્ય (₹)</label>
          <input
            type="number"
            value={propertyValue}
            onChange={(e) => setPropertyValue(e.target.value)}
            placeholder="ઉદા. 5000000"
            className="w-full px-4 py-2.5 border border-gray-border dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/20 focus:border-gov-blue text-text-primary dark:text-white dark:bg-dark-card"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">સ્થાન પ્રકાર</label>
          <select
            value={cityType}
            onChange={(e) => setCityType(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-border dark:border-dark-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gov-blue/20 focus:border-gov-blue bg-white dark:bg-dark-card text-text-primary dark:text-white"
          >
            {cityTypes.map(c => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>
      <button
        onClick={calculate}
        className="px-5 py-2.5 bg-gov-blue text-white rounded-lg text-sm font-medium hover:bg-gov-blue-dark transition-colors"
      >
        ગણતરી કરો
      </button>
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 flex justify-between items-center">
            <span className="text-sm text-text-primary font-medium">સ્ટેમ્પ ડ્યુટી</span>
            <span className="text-lg font-bold text-gov-blue">₹{result.stampDuty.toLocaleString('gu-IN', { maximumFractionDigits: 2 })}</span>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 border border-purple-200 flex justify-between items-center">
            <span className="text-sm text-text-primary font-medium">રજિસ્ટ્રેશન ફી (1%)</span>
            <span className="text-lg font-bold text-purple-600">₹{result.registration.toLocaleString('gu-IN', { maximumFractionDigits: 2 })}</span>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border border-green-200 flex justify-between items-center">
            <span className="text-sm text-text-primary font-bold">કુલ</span>
            <span className="text-xl font-bold text-green-600">₹{result.total.toLocaleString('gu-IN', { maximumFractionDigits: 2 })}</span>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default function CalculatorPage() {
  const [activeTab, setActiveTab] = useState('area')

  const ActiveComponent = {
    area: AreaConverter,
    age: AgeCalculator,
    emi: EMICalculator,
    stamp: StampDutyCalculator
  }[activeTab]

  return (
    <>
      <SEO title="કેલ્ક્યુલેટર" description="ગુજરાતની ઉપયોગી ગણતરીઓ - ક્ષેત્રફળ કન્વર્ટર, ઉંમર ગણતરી, EMI કેલ્ક્યુલેટર અને સ્ટેમ્પ ડ્યુટી કેલ્ક્યુલેટર" />
      <PageHeader
        title="કેલ્ક્યુલેટર"
        subtitle="ગુજરાતની ઉપયોગી ગણતરીઓ"
      />
      <section className="container-gov py-6 md:py-8">
        <div className="bg-white rounded-xl border border-gray-border overflow-hidden">
          <div className="border-b border-gray-border">
            <div className="flex overflow-x-auto">
              {tabs.map(tab => {
                const Icon = tab.icon
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                      isActive
                        ? 'border-gov-blue text-gov-blue bg-gov-blue/5'
                        : 'border-transparent text-text-muted hover:text-text-primary hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>
          <div className="p-5 md:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <ActiveComponent />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  )
}
