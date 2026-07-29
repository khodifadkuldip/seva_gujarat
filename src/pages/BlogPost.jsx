import { useParams, Link } from 'react-router-dom'
import { Calendar, User, ChevronLeft } from 'lucide-react'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'

const blogPosts = [
  {
    id: 'aadhar-card-update-guide',
    title: 'આધાર કાર્ડ અપડેટ કેવી રીતે કરવું? સંપૂર્ણ માર્ગદર્શિકા',
    excerpt: 'આધાર કાર્ડમાં નામ, સરનામું, મોબાઇલ નંબર અને અન્ય માહિતી અપડેટ કરવાની સરળ પ્રક્રિયા.',
    content: [
      'આધાર કાર્ડ એ ભારતના નાગરિકો માટે સૌથી મહત્વપૂર્ણ દસ્તાવેજ છે. તેમાં કોઈપણ પ્રકારની ભૂલ હોય તો તેને તાત્કાલિક સુધારવી જરૂરી છે. આ માર્ગદર્શિકામાં આપણે આધાર કાર્ડ અપડેટ કરવાની સંપૂર્ણ પ્રક્રિયા જાણીશું.',
      'આધાર કાર્ડમાં મુખ્યત્વે નામ, સરનામું, જન્મ તારીખ, મોબાઇલ નંબર, ઈમેઇલ અને લિંગ જેવી માહિતી અપડેટ કરી શકાય છે. આ માટે તમારે UIDAIની સત્તાવાર વેબસાઇટનો ઉપયોગ કરવો પડશે.',
      'ઓનલાઇન અપડેટ માટે સૌથી પહેલા uidai.gov.in પર જાવ. ત્યાં "Update Your Aadhaar" વિકલ્પ પસંદ કરો. તમારો આધાર નંબર દાખલ કરો અને રજિસ્ટર્ડ મોબાઇલ નંબર પર OTP આવશે. OTP દાખલ કર્યા બાદ તમે જે માહિતી અપડેટ કરવા માંગો છો તે પસંદ કરો અને જરૂરી દસ્તાવેજો અપલોડ કરો.',
      'જો તમારી પાસે રજિસ્ટર્ડ મોબાઇલ નંબર ન હોય, તો તમારે નજીકના આધાર સેવા કેન્દ્ર પર જઈને ઓફલાઇન અપડેટ કરાવવું પડશે. આ માટે તમારી પાસે મૂળ દસ્તાવેજો હોવા જરૂરી છે.',
      'આધાર અપડેટની ફી માત્ર 25 રૂપિયા છે (જો ઓનલાઇન કરો તો) અને 50 રૂપિયા (ઓફલાઇન). અપડેટ સામાન્ય રીતે 5 થી 7 કામકાજના દિવસોમાં પ્રોસેસ થાય છે. અપડેટની સ્થિતિ તમે uidai.gov.in પર "Check Aadhaar Update Status" વિકલ્પથી ચકાસી શકો છો.',
      'મહત્વપૂર્ણ: આધારમાં કોઈપણ ખોટી માહિતી આપવી એ ગંભીર ગુનો છે. હંમેશા સાચા અને સત્તાવાર દસ્તાવેજોના આધારે જ અપડેટ કરાવો.'
    ],
    category: 'ઓળખપત્રો',
    date: '2025-06-10',
    author: 'સેવા ગુજરાત',
    tags: ['આધાર', 'અપડેટ', 'UIDAI']
  },
  {
    id: 'pm-kisan-registration',
    title: 'PM કિસાન સન્માન નિધિ: નોંધણી અને લાભ મેળવવાની સંપૂર્ણ માર્ગદર્શિકા',
    excerpt: 'PM કિસાન યોજના હેઠળ ખેડૂતોને વાર્ષિક 6000 રૂપિયા કેવી રીતે મળે છે?',
    content: [
      'PM કિસાન સન્માન નિધિ યોજના એ ભારત સરકારની એક મહત્વપૂર્ણ યોજના છે જે ખેડૂતોને નાણાકીય સહાય પૂરી પાડે છે. આ યોજના હેઠળ લાયક ખેડૂતોને વર્ષના 6000 રૂપિયા સીધા બેંક ખાતામાં મોકલાય છે.',
      'આ યોજનાનો લાભ લેવા માટે સૌથી પહેલા pmkisan.gov.in પર નોંધણી કરાવવી જરૂરી છે. નોંધણી માટે તમારી પાસે આધાર કાર્ડ, જમીનના દસ્તાવેજો અને બેંક ખાતાની માહિતી હોવી જોઈએ.',
      'નોંધણી બાદ તમારી માહિતી તાલુકા કચેરી દ્વારા ચકાસવામાં આવે છે. મંજૂરી બાદ તમારા બેંક ખાતામાં દર ચાર મહિને 2000 રૂપિયાનો હપ્તો જમા થાય છે.',
      'જો તમારી નોંધણી થઈ ગઈ હોય તો તમે પોર્ટલ પર "Farmer Corner" માં જઈને તમારી સ્થિતિ ચકાસી શકો છો. ત્યાં તમને હપ્તાની વિગતો અને સ્થિતિ મળશે.',
      'યાદ રાખો: PM કિસાન નોંધણી મફત છે. કોઈપણ તૃતીય પક્ષને પૈસા ન આપો. બધી પ્રક્રિયા સત્તાવાર પોર્ટલ પર મફત છે.'
    ],
    category: 'ખેતી',
    date: '2025-06-08',
    author: 'સેવા ગુજરાત',
    tags: ['PM કિસાન', 'ખેડૂત', 'યોજના']
  },
  {
    id: 'driving-licence-online',
    title: 'ડ્રાઇવિંગ લાઇસન્સ ઓનલાઇન બનાવવાની સંપૂર્ણ પ્રક્રિયા',
    excerpt: 'ઘરબેઠા ડ્રાઇવિંગ લાઇસન્સ માટે અરજી કેવી રીતે કરવી?',
    content: [
      'ડ્રાઇવિંગ લાઇસન્સ બનાવવાની પ્રક્રિયા હવે સંપૂર્ણપણે ઓનલાઇન થઈ ગઈ છે. તમે ઘરબેઠા લર્નિંગ લાઇસન્સ માટે અરજી કરી શકો છો અને પછી કાયમી લાઇસન્સ મેળવી શકો છો.',
      'સૌથી પહેલા parivahan.gov.in પર જાવ. "Driving Licence" વિભાગમાં જઈને "Apply for Learner Licence" પસંદ કરો. તમારું રાજ્ય અને RTO પસંદ કરો.',
      'ફોર્મ ભર્યા બાદ તમારે ઓનલાઇન ટેસ્ટ આપવો પડશે. આ ટેસ્ટમાં ટ્રાફિક નિયમો અને સંકેતો વિશે પ્રશ્નો પૂછાય છે. ટેસ્ટ પાસ કર્યા બાદ તમને લર્નિંગ લાઇસન્સ મળશે.',
      'લર્નિંગ લાઇસન્સ મળ્યાના 30 દિવસ બાદ તમે કાયમી લાઇસન્સ માટે અરજી કરી શકો છો. આ માટે તમારે RTOમાં જઈને ડ્રાઇવિંગ ટ્રાયલ આપવી પડશે.',
      'સફળતાપૂર્વક ટ્રાયલ આપ્યા બાદ તમારું કાયમી ડ્રાઇવિંગ લાઇસન્સ બની જાય છે અને તે તમારા ઘરે મોકલાય છે.'
    ],
    category: 'પરિવહન',
    date: '2025-06-05',
    author: 'સેવા ગુજરાત',
    tags: ['ડ્રાઇવિંગ લાઇસન્સ', 'RTO', 'પરિવહન']
  },
  {
    id: 'ayushman-card-benefits',
    title: 'આયુષ્માન કાર્ડ: 5 લાખ સુધીની મફત સારવાર કેવી રીતે મેળવવી?',
    excerpt: 'આયુષ્માન ભારત યોજના હેઠળ મફત સારવાર મેળવવાની સંપૂર્ણ માહિતી.',
    content: [
      'આયુષ્માન ભારત યોજના (PM-JAY) એ દેશની સૌથી મોટી આરોગ્ય વીમા યોજના છે. આ યોજના હેઠળ લાભાર્થીઓને 5 લાખ રૂપિયા સુધીનું વાર્ષિક આરોગ્ય કવરેજ મળે છે.',
      'આ યોજનાનો લાભ લેવા માટે તમારે સૌથી પહેલા pmjay.gov.in પર જઈને તમારી પાત્રતા ચકાસવી પડશે. તમારા મોબાઇલ નંબર અથવા રાશન કાર્ડ નંબરથી લોગિન કરીને તમે પાત્રતા ચકાસી શકો છો.',
      'પાત્ર હોવાનું ચકાસ્યા બાદ તમે તમારું આયુષ્માન કાર્ડ ડાઉનલોડ કરી શકો છો. આ કાર્ડ તમારા મોબાઇલમાં પણ સાચવી શકો છો.',
      'આ કાર્ડ ધરાવતા લોકો દેશભરની એમ્પેનલ્ડ સરકારી અને ખાનગી હોસ્પિટલોમાં કેશલેસ સારવાર મેળવી શકે છે. સારવાર માટે કોઈપણ પ્રકારની રોકડ ચૂકવણી કરવી પડતી નથી.',
      'આ યોજના વિશે વધુ માહિતી માટે તમારા નજીકના CSC સેન્ટર અથવા સરકારી હોસ્પિટલનો સંપર્ક કરો.'
    ],
    category: 'આરોગ્ય',
    date: '2025-06-03',
    author: 'સેવા ગુજરાત',
    tags: ['આયુષ્માન', 'આરોગ્ય', 'વીમો']
  },
  {
    id: '7-12-utaro-online',
    title: '7/12 ઉતારો ઓનલાઇન કેવી રીતે ડાઉનલોડ કરવો?',
    excerpt: 'anyror.gujarat.gov.in પરથી 7/12 ઉતારો ડાઉનલોડ કરવાની સરળ પ્રક્રિયા.',
    content: [
      '7/12 ઉતારો એ જમીનનો સૌથી મહત્વપૂર્ણ દસ્તાવેજ છે. તેમાં જમીનના માલિક, ક્ષેત્રફળ, પાક અને અન્ય માહિતી હોય છે. ગુજરાતમાં તમે આ દસ્તાવેજ ઓનલાઇન ડાઉનલોડ કરી શકો છો.',
      'anyror.gujarat.gov.in પર જાઓ. "7/12 Utility" વિકલ્પ પસંદ કરો. તમારું જિલ્લો, તાલુકો, ગામ અને સર્વે નંબર દાખલ કરો.',
      'ઓટીપી વેરિફિકેશન કરો (તમારા રજિસ્ટર્ડ મોબાઇલ નંબર પર). ત્યારબાદ 7/12 ઉતારો તમારી સ્ક્રીન પર ખુલશે. તમે તેને PDF ફોર્મેટમાં ડાઉનલોડ કરી શકો છો.',
      'આ સેવા સંપૂર્ણપણે મફત છે. તમારે કોઈપણ ફી ચૂકવવાની જરૂર નથી. 7/12 ઉતારા પર QR કોડ અને ડિજિટલ સહી હોય છે જે તેને સત્તાવાર બનાવે છે.'
    ],
    category: 'જમીન',
    date: '2025-05-28',
    author: 'સેવા ગુજરાત',
    tags: ['7/12', 'જમીન', 'એનીરોર']
  },
  {
    id: 'pan-card-apply',
    title: 'PAN કાર્ડ ઓનલાઇન અરજી અને e-PAN ડાઉનલોડ કરવાની સંપૂર્ણ માર્ગદર્શિકા',
    excerpt: 'નવું PAN કાર્ડ બનાવવું હોય કે જૂનું અપડેટ કરવું હોય, સંપૂર્ણ માહિતી.',
    content: [
      'PAN કાર્ડ એ આવકવેરા વિભાગ દ્વારા જારી 10 અંકનો આલ્ફાન્યુમેરિક નંબર છે જે નાણાકીય વ્યવહારો માટે જરૂરી છે. હવે તમે ઓનલાઇન સંપૂર્ણપણે મફત e-PAN મેળવી શકો છો.',
      'e-PAN મેળવવા માટે incometax.gov.in પર જાઓ. "Instant e-PAN" વિકલ્પ પસંદ કરો. તમારો આધાર નંબર દાખલ કરો અને OTP વેરિફિકેશન કરો.',
      'તમારી માહિતી આધારમાંથી ઓટો-ફેચ થશે. તેને ચકાસો અને સબમિટ કરો. તમારું e-PAN તાત્કાલિક જનરેટ થઈ જશે જે તમે ડાઉનલોડ કરી શકો છો.',
      'જો તમારી પાસે આધાર ન હોય અથવા તમે ફિઝિકલ PAN કાર્ડ ઇચ્છો તો ફોર્મ 49A ભરીને PAN સેવા કેન્દ્ર પર જઈ શકો છો.',
      'PAN કાર્ડમાં કોઈપણ ભૂલ હોય તો તેને તાત્કાલિક સુધારવું જરૂરી છે. PAN સાથે આધાર લિંક કરવો ફરજિયાત છે, નહીં કરવામાં આવે તો PAN અમાન્ય થઈ શકે છે.'
    ],
    category: 'ઓળખપત્રો',
    date: '2025-05-25',
    author: 'સેવા ગુજરાત',
    tags: ['PAN', 'આવકવેરો', 'e-PAN']
  },
  {
    id: 'gujarat-sarkari-yojana',
    title: 'ગુજરાત સરકારની ટોપ 10 યોજનાઓ જે તમારા માટે ઉપયોગી છે',
    excerpt: 'ગુજરાત સરકાર દ્વારા ચલાવવામાં આવતી સૌથી મહત્વપૂર્ણ યોજનાઓની યાદી.',
    content: [
      'ગુજરાત સરકાર નાગરિકોના કલ્યાણ માટે અનેક યોજનાઓ ચલાવે છે. અહીં અમે તમારા માટે સૌથી ઉપયોગી 10 યોજનાઓની માહિતી આપી રહ્યા છીએ.',
      '1. ડિજિટલ ગુજરાત સ્કોલરશીપ - વિદ્યાર્થીઓ માટે શિષ્યવૃત્તિ યોજના\n2. ગુજરાત વૃદ્ધાવસ્થા પેન્શન - 60 વર્ષથી ઉપરના નાગરિકો માટે\n3. ગુજરાત વિધવા પેન્શન - વિધવા મહિલાઓ માટે\n4. ગુજરાત અપંગ પેન્શન - અપંગ વ્યક્તિઓ માટે\n5. PM આવાસ યોજના (ગુજરાત) - મકાન માટે સબસિડી\n6. ગુજરાત ખેડૂત સહાય યોજના - ખેડૂતો માટે\n7. ગુજરાત આરોગ્ય વીમા યોજના\n8. ગુજરાત સ્ટાર્ટઅપ યોજના - ઉદ્યોગ સાહસિકો માટે\n9. ગુજરાત મહિલા સશક્તિકરણ યોજના\n10. ગુજરાત શિક્ષણ લોન યોજના',
      'આ યોજનાઓનો લાભ લેવા માટે તમારે સંબંધિત સત્તાવાર પોર્ટલ પર જઈને અરજી કરવી પડશે. દરેક યોજનાની પોતાની પાત્રતા શરતો હોય છે જે તમારે પૂર્ણ કરવી જરૂરી છે.',
      'વધુ માહિતી માટે અમારી વેબસાઇટ પરની "સરકારી યોજનાઓ" પેજ જુઓ અથવા digitalgujarat.gov.in ની મુલાકાત લો.'
    ],
    category: 'યોજનાઓ',
    date: '2025-05-20',
    author: 'સેવા ગુજરાત',
    tags: ['યોજના', 'ગુજરાત સરકાર', 'લાભ']
  },
  {
    id: 'matdar-yadi-check',
    title: 'મતદાર યાદીમાં નામ કેવી રીતે ચકાસવું અને સુધારવું?',
    excerpt: 'મતદાર યાદીમાં તમારું નામ છે કે નહીં તે કેવી રીતે ચકાસવું?',
    content: [
      'મતદાર યાદીમાં નામ હોવું એ દરેક નાગરિક માટે જરૂરી છે. તેના વિના તમે મત આપી શકતા નથી. ચાલો જાણીએ કે તમે કેવી રીતે તમારું નામ ચકાસી શકો છો.',
      'eci.gov.in પર જાઓ. "Search in Voter List" વિકલ્પ પસંદ કરો. તમારા રાજ્ય, જિલ્લો, વિધાનસભા મતક્ષેત્ર અને તમારું નામ દાખલ કરો.',
      'તમારું નામ મતદાર યાદીમાં હશે તો તે તમારી સ્ક્રીન પર દેખાશે. જો નામ ન હોય તો તમારે ફોર્મ 6 ભરીને નવી નોંધણી કરાવવી પડશે.',
      'જો તમારા નામમાં કોઈ ભૂલ હોય તો ફોર્મ 8 ભરીને સુધારો કરાવી શકો છો. આ બંને ફોર્મ ઓનલાઇન અથવા તાલુકા કચેરીમાં જઈને સબમિટ કરી શકાય છે.',
      'મતદાર યાદીમાં નામ હોવું એ ફક્ત મત આપવા માટે જ નહીં, પરંતુ ઓળખપત્ર તરીકે પણ મહત્વપૂર્ણ છે.'
    ],
    category: 'ઓળખપત્રો',
    date: '2025-05-15',
    author: 'સેવા ગુજરાત',
    tags: ['મતદાર', 'ચૂંટણી', 'E-સેવા']
  }
]

function getRelatedPosts(currentId) {
  const current = blogPosts.find(p => p.id === currentId)
  if (!current) return []
  return blogPosts.filter(p => p.id !== currentId && p.category === current.category).slice(0, 3)
}

export default function BlogPost() {
  const { postId } = useParams()
  const post = blogPosts.find(p => p.id === postId)

  if (!post) {
    return (
      <>
        <SEO title="બ્લોગ પોસ્ટ મળી નથી" description="આ બ્લોગ પોસ્ટ અસ્તિત્વમાં નથી" />
        <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4">
          <h1 className="text-2xl font-bold text-text-primary">બ્લોગ પોસ્ટ મળી નથી</h1>
          <Link to="/blog" className="text-gov-blue hover:underline">બ્લોગ પર પાછા જાઓ</Link>
        </div>
      </>
    )
  }

  const relatedPosts = getRelatedPosts(postId)

  return (
    <>
      <SEO title={post.title} description={post.excerpt} />
      <PageHeader
        title={post.title}
        breadcrumbs={[
          { label: 'બ્લોગ', path: '/blog' },
          { label: post.title }
        ]}
      />
      <article className="container-gov py-6 md:py-8">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 text-xs text-text-muted mb-4">
            <span className="px-2 py-0.5 bg-blue-50 text-gov-blue rounded-full font-medium">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(post.date).toLocaleDateString('gu-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              {post.author}
            </span>
          </div>

          <div className="h-52 md:h-72 bg-gradient-to-br from-gov-blue/10 to-gov-blue/5 rounded-xl flex items-center justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-gov-blue/10 flex items-center justify-center">
              <span className="text-3xl font-bold text-gov-blue/30">{post.title[0]}</span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-border p-5 md:p-8">
            <div className="prose prose-sm md:prose-base max-w-none">
              {post.content.map((para, i) => (
                <p key={i} className="text-text-secondary leading-relaxed mb-4 last:mb-0">
                  {para}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-gray-border/50">
              {post.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-gray-100 text-text-secondary text-xs rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gov-blue hover:underline"
            >
              <ChevronLeft className="w-4 h-4" />
              બ્લોગ પર પાછા જાઓ
            </Link>
          </div>

          {relatedPosts.length > 0 && (
            <div className="mt-10">
              <h3 className="text-xl font-bold text-text-primary mb-6">સંબંધિત પોસ્ટ્સ</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedPosts.map(rp => (
                  <Link
                    key={rp.id}
                    to={`/blog/${rp.id}`}
                    className="bg-white rounded-xl border border-gray-border p-4 hover:shadow-md transition-all"
                  >
                    <span className="text-xs text-gov-blue font-medium">{rp.category}</span>
                    <h4 className="font-semibold text-text-primary text-sm mt-1 line-clamp-2">{rp.title}</h4>
                    <p className="text-xs text-text-muted mt-1 line-clamp-2">{rp.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  )
}
