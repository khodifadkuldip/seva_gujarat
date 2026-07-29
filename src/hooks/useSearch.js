import { useState, useMemo } from 'react'
import { servicesList } from '../data/services'
import { portals } from '../data/portals'

export function useSearch(query) {
  const results = useMemo(() => {
    if (!query || query.trim().length < 2) return { services: [], portals: [] }
    const q = query.toLowerCase()

    const filteredServices = servicesList.filter(
      s =>
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
    )

    const filteredPortals = portals.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    )

    return { services: filteredServices, portals: filteredPortals }
  }, [query])

  return { results, isSearching: query.trim().length >= 2 }
}
