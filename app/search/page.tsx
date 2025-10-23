"use client"

import { useState, useMemo } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { mockEvents } from "@/lib/mock-data"
import { Search, Calendar, MapPin, Filter, X } from "lucide-react"

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState({
    category: [] as string[],
    dateRange: "all" as "all" | "today" | "week" | "month",
    sortBy: "date" as "date" | "relevance" | "popularity",
  })
  const [showFilters, setShowFilters] = useState(false)

  const categories = ["Cultural", "Official", "Festivals", "Health Camp", "Emergency Alerts", "Natural Disasters"]

  const filteredResults = useMemo(() => {
    let results = mockEvents

    // Text search
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      results = results.filter(
        (event) =>
          event.title.toLowerCase().includes(query) ||
          event.description.toLowerCase().includes(query) ||
          event.location.toLowerCase().includes(query),
      )
    }

    // Category filter
    if (filters.category.length > 0) {
      results = results.filter((event) => filters.category.includes(event.category))
    }

    // Date range filter
    const today = new Date()
    const eventDate = (event: (typeof mockEvents)[0]) => new Date(event.date)

    if (filters.dateRange === "today") {
      results = results.filter((event) => {
        const date = eventDate(event)
        return date.toDateString() === today.toDateString()
      })
    } else if (filters.dateRange === "week") {
      const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
      results = results.filter((event) => {
        const date = eventDate(event)
        return date >= today && date <= weekFromNow
      })
    } else if (filters.dateRange === "month") {
      const monthFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000)
      results = results.filter((event) => {
        const date = eventDate(event)
        return date >= today && date <= monthFromNow
      })
    }

    // Sorting
    if (filters.sortBy === "date") {
      results.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    } else if (filters.sortBy === "relevance" && searchQuery) {
      results.sort((a, b) => {
        const aScore = (a.title.toLowerCase().match(new RegExp(searchQuery.toLowerCase(), "g")) || []).length
        const bScore = (b.title.toLowerCase().match(new RegExp(searchQuery.toLowerCase(), "g")) || []).length
        return bScore - aScore
      })
    }

    return results
  }, [searchQuery, filters])

  const toggleCategory = (category: string) => {
    setFilters((prev) => ({
      ...prev,
      category: prev.category.includes(category)
        ? prev.category.filter((c) => c !== category)
        : [...prev.category, category],
    }))
  }

  const clearFilters = () => {
    setFilters({
      category: [],
      dateRange: "all",
      sortBy: "date",
    })
    setSearchQuery("")
  }

  const hasActiveFilters = searchQuery || filters.category.length > 0 || filters.dateRange !== "all"

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-12">
          <div className="container-custom">
            <h1 className="text-4xl font-bold mb-4">Search Events</h1>
            <div className="relative max-w-2xl">
              <Search className="absolute left-4 top-3 text-blue-200" size={24} />
              <input
                type="text"
                placeholder="Search by event name, location, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>
        </section>

        <section className="py-8 bg-neutral-50">
          <div className="container-custom">
            <div className="flex flex-col lg:grid lg:grid-cols-4 gap-6">
              {/* Filters Sidebar */}
              <div className="lg:col-span-1">
                <div className="flex items-center justify-between mb-4 lg:hidden">
                  <h3 className="font-bold">Filters</h3>
                  <button onClick={() => setShowFilters(!showFilters)} className="p-2 hover:bg-neutral-200 rounded-lg">
                    {showFilters ? <X size={20} /> : <Filter size={20} />}
                  </button>
                </div>

                {(showFilters || window.innerWidth >= 1024) && (
                  <div className="space-y-6 bg-white rounded-lg p-4 border border-border lg:sticky lg:top-20">
                    {/* Category Filter */}
                    <div>
                      <h4 className="font-bold mb-3">Category</h4>
                      <div className="space-y-2">
                        {categories.map((category) => (
                          <label key={category} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={filters.category.includes(category)}
                              onChange={() => toggleCategory(category)}
                              className="rounded border-border"
                            />
                            <span className="text-sm">{category}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Date Range Filter */}
                    <div>
                      <h4 className="font-bold mb-3">Date Range</h4>
                      <div className="space-y-2">
                        {[
                          { value: "all", label: "All Events" },
                          { value: "today", label: "Today" },
                          { value: "week", label: "This Week" },
                          { value: "month", label: "This Month" },
                        ].map((option) => (
                          <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="dateRange"
                              value={option.value}
                              checked={filters.dateRange === option.value}
                              onChange={(e) =>
                                setFilters((prev) => ({
                                  ...prev,
                                  dateRange: e.target.value as typeof filters.dateRange,
                                }))
                              }
                              className="rounded-full border-border"
                            />
                            <span className="text-sm">{option.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Sort By */}
                    <div>
                      <h4 className="font-bold mb-3">Sort By</h4>
                      <select
                        value={filters.sortBy}
                        onChange={(e) =>
                          setFilters((prev) => ({
                            ...prev,
                            sortBy: e.target.value as typeof filters.sortBy,
                          }))
                        }
                        className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                      >
                        <option value="date">Date (Earliest First)</option>
                        <option value="relevance">Relevance</option>
                        <option value="popularity">Popularity</option>
                      </select>
                    </div>

                    {/* Clear Filters */}
                    {hasActiveFilters && (
                      <button
                        onClick={clearFilters}
                        className="w-full px-4 py-2 bg-neutral-200 text-foreground rounded-lg hover:bg-neutral-300 transition text-sm font-semibold"
                      >
                        Clear All Filters
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Results */}
              <div className="lg:col-span-3">
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground">
                    Found <span className="font-bold text-foreground">{filteredResults.length}</span> result
                    {filteredResults.length !== 1 ? "s" : ""}
                    {hasActiveFilters && " matching your search"}
                  </p>
                </div>

                {filteredResults.length === 0 ? (
                  <div className="bg-white rounded-lg border border-border p-12 text-center">
                    <Search className="mx-auto text-muted-foreground mb-4 opacity-50" size={48} />
                    <h3 className="text-lg font-bold mb-2">No events found</h3>
                    <p className="text-muted-foreground mb-4">
                      Try adjusting your search terms or filters to find what you're looking for.
                    </p>
                    <button
                      onClick={clearFilters}
                      className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredResults.map((event) => (
                      <div
                        key={event.id}
                        className="bg-white rounded-lg border border-border p-4 hover:shadow-lg transition"
                      >
                        <div className="flex flex-col sm:flex-row gap-4">
                          {event.image && (
                            <img
                              src={event.image || "/placeholder.svg"}
                              alt={event.title}
                              className="w-full sm:w-32 h-32 object-cover rounded-lg"
                            />
                          )}
                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <h3 className="text-lg font-bold">{event.title}</h3>
                              <span className="text-xs font-semibold text-primary bg-blue-50 px-2 py-1 rounded whitespace-nowrap">
                                {event.category}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{event.description}</p>
                            <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground mb-3">
                              <div className="flex items-center gap-2">
                                <Calendar size={16} />
                                {new Date(event.date).toLocaleDateString()} at {event.time}
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin size={16} />
                                {event.location}
                              </div>
                            </div>
                            <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition text-sm font-semibold">
                              View Details
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
