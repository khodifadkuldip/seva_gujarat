import { ExternalLink } from 'lucide-react'

const quickLinks = [
  { label: 'ડિજિટલ ગુજરાત', url: 'https://digitalgujarat.gov.in' },
  { label: 'એનીરોર', url: 'https://anyror.gujarat.gov.in' },
  { label: 'UIDAI', url: 'https://uidai.gov.in' },
  { label: 'iKhedut', url: 'https://ikhedut.gujarat.gov.in' },
]

export default function TopBar() {
  return (
    <div className="hidden md:block bg-gov-blue-dark text-white/90 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-9">
        <span className="flex items-center gap-1.5 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-saffron shrink-0" />
          ગુજરાતી નાગરિક સેવા માર્ગદર્શિકા
        </span>
        <div className="flex items-center">
          {quickLinks.map((link, index) => (
            <span key={link.label} className="flex items-center">
              {index > 0 && (
                <span className="w-px h-3 bg-white/20 mx-3" />
              )}
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white/80 hover:text-white font-medium transition-colors"
              >
                {link.label}
                <ExternalLink className="w-3 h-3" />
              </a>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
