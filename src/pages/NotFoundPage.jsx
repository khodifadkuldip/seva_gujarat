import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import SEO from '../components/SEO'

export default function NotFoundPage() {
  return (
    <>
      <SEO title="પેજ મળ્યું નથી" description="આ પેજ અસ્તિત્વમાં નથી" />
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <span className="text-8xl md:text-9xl font-bold text-gray-200 dark:text-gray-600">404</span>
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-white mt-4 mb-2">
          પેજ મળ્યું નથી
        </h1>
        <p className="text-text-muted dark:text-gray-400 text-center mb-8 max-w-md">
          તમે જે પેજ શોધી રહ્યા છો તે અસ્તિત્વમાં નથી અથવા ખસેડવામાં આવ્યું છે.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gov-blue text-white rounded-lg font-medium hover:bg-gov-blue-dark transition-colors"
        >
          <Home className="w-5 h-5" />
          હોમપેજ પર પાછા જાઓ
        </Link>
      </div>
    </>
  )
}
