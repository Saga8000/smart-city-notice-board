import type { Event } from "./types"

export interface SearchFilters {
  query: string
  categories: string[]
  dateRange: "all" | "today" | "week" | "month"
  sortBy: "date" | "relevance" | "popularity"
}

export function searchEvents(events: Event[], filters: SearchFilters): Event[] {
  let results = events

  // Text search
  if (filters.query) {
    const query = filters.query.toLowerCase()
    results = results.filter(
      (event) =>
        event.title.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query),
    )
  }

  // Category filter
  if (filters.categories.length > 0) {
    results = results.filter((event) => filters.categories.includes(event.category))
  }

  // Date range filter
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  if (filters.dateRange !== "all") {
    results = results.filter((event) => {
      const eventDate = new Date(event.date)
      eventDate.setHours(0, 0, 0, 0)

      if (filters.dateRange === "today") {
        return eventDate.getTime() === today.getTime()
      } else if (filters.dateRange === "week") {
        const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
        return eventDate >= today && eventDate <= weekFromNow
      } else if (filters.dateRange === "month") {
        const monthFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000)
        return eventDate >= today && eventDate <= monthFromNow
      }
      return true
    })
  }

  // Sorting
  if (filters.sortBy === "date") {
    results.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  } else if (filters.sortBy === "relevance" && filters.query) {
    results.sort((a, b) => {
      const aScore = (a.title.toLowerCase().match(new RegExp(filters.query.toLowerCase(), "g")) || []).length
      const bScore = (b.title.toLowerCase().match(new RegExp(filters.query.toLowerCase(), "g")) || []).length
      return bScore - aScore
    })
  }

  return results
}

export function getSearchSuggestions(events: Event[], query: string): string[] {
  if (!query) return []

  const suggestions = new Set<string>()
  const lowerQuery = query.toLowerCase()

  events.forEach((event) => {
    if (event.title.toLowerCase().includes(lowerQuery)) {
      suggestions.add(event.title)
    }
    if (event.location.toLowerCase().includes(lowerQuery)) {
      suggestions.add(event.location)
    }
    if (event.category.toLowerCase().includes(lowerQuery)) {
      suggestions.add(event.category)
    }
  })

  return Array.from(suggestions).slice(0, 5)
}
