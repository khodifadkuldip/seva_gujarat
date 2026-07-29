import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'

export default function DisclaimerPage() {
  return (
    <>
      <SEO title="ડિસ્ક્લેમર" description="સેવા ગુજરાત - ડિસ્ક્લેમર અને કાનૂની માહિતી" />
      <PageHeader
        title="ડિસ્ક્લેમર"
        subtitle="કૃપા કરીને આ વેબસાઇટનો ઉપયોગ કરતા પહેલા ડિસ્ક્લેમર ધ્યાનથી વાંચો"
      />
      <section className="container-gov py-6 md:py-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl border border-gray-border p-5 md:p-8">
            <h2 className="text-xl font-bold text-text-primary mb-4">ડિસ્ક્લેમર</h2>
            <div className="space-y-4 text-sm text-text-secondary leading-relaxed">
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="font-semibold text-amber-800">મહત્વપૂર્ણ: આ વેબસાઇટ સરકારી વેબસાઇટ નથી.</p>
              </div>

              <p>
                સેવા ગુજરાત (sevagujarat.com) એ એક માહિતી અને માર્ગદર્શન પ્લેટફોર્મ છે. સેવા ગુજરાત કોઈ સરકારી વેબસાઇટ નથી. આ વેબસાઇટ કોઈપણ સરકારી સંસ્થા, વિભાગ અથવા સત્તાવાર એજન્સી દ્વારા સંચાલિત નથી.
              </p>

              <p>
                અહીં આપેલી માહિતી વિવિધ સરકારી સ્ત્રોતો પરથી એકત્રિત કરવામાં આવી છે. અમે માહિતીને સચોટ અને અદ્યતન રાખવાનો પ્રયાસ કરીએ છીએ, પરંતુ માહિતીની સંપૂર્ણ સચોટતા માટે કોઈ ગેરેંટી આપતા નથી.
              </p>

              <h3 className="font-bold text-text-primary text-base mt-6">માહિતીનો ઉપયોગ</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gov-blue mt-2 shrink-0" />
                  આ વેબસાઇટ પર આપેલી માહિતી ફક્ત માર્ગદર્શન હેતુ માટે છે
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gov-blue mt-2 shrink-0" />
                  કોઈપણ સરકારી અરજી કરતા પહેલા સંબંધિત સત્તાવાર પોર્ટલની મુલાકાત લેવી ફરજિયાત છે
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gov-blue mt-2 shrink-0" />
                  અમે માહિતીની સચોટતા અને સંપૂર્ણતા માટે પ્રયત્નશીલ છીએ પરંતુ કોઈ વોરંટી અથવા ગેરેંટી આપતા નથી
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gov-blue mt-2 shrink-0" />
                  વપરાશકર્તાઓ પોતાની જવાબદારી પર આ માહિતીનો ઉપયોગ કરે છે
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gov-blue mt-2 shrink-0" />
                  અમે આ વેબસાઇટના ઉપયોગથી થતા કોઈપણ નુકસાન માટે જવાબદાર નથી
                </li>
              </ul>

              <h3 className="font-bold text-text-primary text-base mt-6">સત્તાવાર સ્ત્રોતો</h3>
              <p>
                કોઈપણ સરકારી સેવા અથવા યોજનાનો લાભ લેવા માટે કૃપા કરીને સંબંધિત સત્તાવાર પોર્ટલની મુલાકાત લો. મહત્વપૂર્ણ સત્તાવાર પોર્ટલોમાં digitalgujarat.gov.in, anyror.gujarat.gov.in, pmkisan.gov.in, parivahan.gov.in, અને uidai.gov.in નો સમાવેશ થાય છે.
              </p>

              <h3 className="font-bold text-text-primary text-base mt-6">સંપર્ક</h3>
              <p>
                જો તમને અહીં આપેલી કોઈપણ માહિતીમાં ભૂલ લાગતી હોય, તો કૃપા કરીને અમારો સંપર્ક કરો જેથી અમે તેને સુધારી શકીએ.
              </p>

              <div className="bg-gray-50 rounded-lg p-4 mt-6">
                <p className="text-xs text-text-muted">
                  છેલ્લો અપડેટ: જૂન 2025
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
