import { services, servicesList } from '../data/services'
import { categories } from '../data/categories'

export function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '')
}

export function getServiceById(id) {
  return services[id] || null
}

export function getServicesByCategory(categoryId) {
  return servicesList.filter(s => s.category === categoryId)
}

export function getCategoryById(id) {
  return categories.find(c => c.id === id) || null
}

export function formatDate(date) {
  if (!date) return ''
  const d = new Date(date)
  return d.toLocaleDateString('gu-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}
