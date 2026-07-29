import { ExternalLink, Sprout, Heart, Landmark, Gift, Home, Briefcase, Shield, Store, GraduationCap } from 'lucide-react'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import schemes from '../data/schemes'

const iconMap = {
  Sprout, Heart, Landmark, Gift, Home, Briefcase, Shield, Store, GraduationCap
}

const colorMap = [
  'bg-green-100 text-green-600',
  'bg-red-100 text-red-600',
  'bg-blue-100 text-blue-600',
  'bg-purple-100 text-purple-600',
  'bg-orange-100 text-orange-600',
  'bg-indigo-100 text-indigo-600',
  'bg-teal-100 text-teal-600',
  'bg-pink-100 text-pink-600',
  'bg-cyan-100 text-cyan-600'
]

export default function SchemesPage() {
  return (
    <>
      <SEO title="સરકારી યોજનાઓ" description="ગુજરાત અને ભારત સરકારની મહત્વપૂર્ણ યોજનાઓની સંપૂર્ણ માહિતી - PM કિસાન, આયુષ્માન ભારત, PM આવાસ અને વધુ" />
      <PageHeader
        title="સરકારી યોજનાઓ"
        subtitle="ગુજરાત અને ભારત સરકારની મહત્વપૂર્ણ યોજનાઓની સંપૂર્ણ માહિતી અને અરજી પ્રક્રિયા"
      />
      <section className="container-gov py-6 md:py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schemes.map((scheme, index) => {
            const IconComp = iconMap[scheme.icon] || Landmark
            const colorClass = colorMap[index % colorMap.length]
            return (
              <div
                key={scheme.id}
                className="bg-white rounded-xl border border-gray-border overflow-hidden hover:shadow-lg transition-all duration-200 flex flex-col"
              >
                <div className="p-5 md:p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl ${colorClass} flex items-center justify-center shrink-0`}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-text-primary text-base md:text-lg">{scheme.title}</h3>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-4">
                    {scheme.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {(scheme.eligibility || []).slice(0, 3).map((item, i) => (
                      <span key={i} className="px-2 py-0.5 bg-blue-50 dark:bg-blue-500/10 text-gov-blue dark:text-blue-300 text-xs rounded-full">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="space-y-1.5 mb-4">
                    <p className="text-xs font-semibold text-text-primary uppercase tracking-wide">લાભો:</p>
                    {(scheme.benefits || []).map((b, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" />
                        {b}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="px-5 pb-5 md:px-6 md:pb-6 mt-auto">
                  <a
                    href={scheme.officialPortal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-gov-blue text-white rounded-lg text-sm font-medium hover:bg-gov-blue-dark transition-colors w-full justify-center"
                  >
                    <ExternalLink className="w-4 h-4" />
                    સત્તાવાર પોર્ટલ પર જાઓ
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
