import { useEffect } from 'react'

export default function SEO({ title, description, keywords }) {
  useEffect(() => {
    document.title = title
      ? `${title} | સેવા ગુજરાત`
      : 'સેવા ગુજરાત | Seva Gujarat - સરકારી સેવાઓ અને દસ્તાવેજોની માર્ગદર્શિકા'

    const metaDesc = document.querySelector('meta[name="description"]')
    const metaKeywords = document.querySelector('meta[name="keywords"]')

    if (metaDesc && description) {
      metaDesc.setAttribute('content', description)
    } else if (!metaDesc && description) {
      const el = document.createElement('meta')
      el.name = 'description'
      el.content = description
      document.head.appendChild(el)
    }

    if (metaKeywords && keywords) {
      metaKeywords.setAttribute('content', keywords)
    } else if (!metaKeywords && keywords) {
      const el = document.createElement('meta')
      el.name = 'keywords'
      el.content = keywords
      document.head.appendChild(el)
    }
  }, [title, description, keywords])

  return null
}
