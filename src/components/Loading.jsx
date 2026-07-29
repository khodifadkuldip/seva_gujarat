import { Loader2 } from 'lucide-react'

export default function Loading({ fullPage }) {
  const content = (
    <div className="flex flex-col items-center justify-center gap-3">
      <Loader2 className="w-8 h-8 text-gov-blue dark:text-white animate-spin" />
      <p className="text-sm text-text-muted dark:text-gray-400">લોડ થઈ રહ્યું છે...</p>
    </div>
  )

  if (fullPage) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        {content}
      </div>
    )
  }

  return content
}
