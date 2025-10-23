"use client"

import { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { mockEvents } from "@/lib/mock-data"
import { Calendar, MapPin, Search, Filter } from "lucide-react"

export default function EventsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [approved, setApproved] = useState<any[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [dateOn, setDateOn] = useState<string>("")
  const [locationTerm, setLocationTerm] = useState<string>("")

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("approvedEvents") || "[]")
      setApproved(stored)
    } catch {}
  }, [])

  const categories = [
    "All",
    "Cultural",
    "Official",
    "Festivals",
    "Health Camp",
    "Emergency Alerts",
    "Natural Disasters",
  ]

  const filteredEvents = useMemo(() => {
    const all = [...approved, ...mockEvents]
    return all.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase())
      const catOk =
        selectedCategories.length === 0 || selectedCategories.includes("All") || selectedCategories.includes(event.category)
      const locOk = !locationTerm || event.location.toLowerCase().includes(locationTerm.toLowerCase())
      const dateOk = (() => {
        if (!dateOn) return true
        const d = new Date(event.date)
        const on = new Date(dateOn)
        return d.toDateString() === on.toDateString()
      })()
      const singleCatOk = !selectedCategory || selectedCategory === "All" || event.category === selectedCategory
      // Back-compat: honor old single select if used; otherwise use multi-select
      const categoryOk = selectedCategories.length > 0 ? catOk : singleCatOk
      return matchesSearch && categoryOk && locOk && dateOk
    })
  }, [searchTerm, selectedCategory, selectedCategories, locationTerm, dateOn, approved])

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-12">
          <div className="container-custom">
            <h1 className="text-4xl font-bold mb-2">All Events</h1>
            <p className="text-blue-100">Browse and discover upcoming events in your city</p>
          </div>
        </section>

        <section className="py-8 bg-neutral-50">
          <div className="container-custom">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
                  <input
                    type="text"
                    placeholder="Search events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full sm:w-auto">
                  <input
                    type="date"
                    value={dateOn}
                    onChange={(e) => setDateOn(e.target.value)}
                    className="px-3 py-2 border border-border rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="Filter by location"
                    value={locationTerm}
                    onChange={(e) => setLocationTerm(e.target.value)}
                    className="px-3 py-2 border border-border rounded-lg"
                  />
                </div>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-2">
                {categories.map((category) => {
                  const active = selectedCategories.includes(category) || (selectedCategories.length === 0 && category === "All")
                  return (
                    <button
                      key={category}
                      onClick={() => {
                        if (category === "All") {
                          setSelectedCategories(["All"]) // reset
                          return
                        }
                        setSelectedCategories((prev) => {
                          const withoutAll = prev.filter((c) => c !== "All")
                          return withoutAll.includes(category)
                            ? withoutAll.filter((c) => c !== category)
                            : [...withoutAll, category]
                        })
                      }}
                      className={`px-4 py-2 rounded-full whitespace-nowrap transition ${
                        active ? "bg-primary text-white" : "bg-white border border-border text-foreground hover:bg-neutral-100"
                      }`}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>

              <div className="flex justify-between items-center">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredEvents.length} event{filteredEvents.length !== 1 ? "s" : ""}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`px-3 py-2 rounded ${
                      viewMode === "grid" ? "bg-primary text-white" : "bg-white border border-border"
                    }`}
                  >
                    Grid
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`px-3 py-2 rounded ${
                      viewMode === "list" ? "bg-primary text-white" : "bg-white border border-border"
                    }`}
                  >
                    List
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container-custom">
            {filteredEvents.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">No events found matching your criteria.</p>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map((event) => (
                  <div
                    key={event.id}
                    className="bg-white rounded-lg overflow-hidden border border-border hover:shadow-lg transition"
                  >
                    {event.image && (
                      <img
                        src={event.image || "/placeholder.svg"}
                        alt={event.title}
                        className="w-full h-48 object-cover"
                      />
                    )}
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-primary bg-blue-50 px-2 py-1 rounded">
                          {event.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold mb-2">{event.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{event.description}</p>
                      <div className="space-y-2 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} />
                          {new Date(event.date).toLocaleDateString()} at {event.time}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={16} />
                          {event.location}
                        </div>
                      </div>
                      <Link
                        href={`/events/${event.id}`}
                        className="block text-center w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredEvents.map((event) => (
                  <div
                    key={event.id}
                    className="bg-white rounded-lg border border-border p-4 hover:shadow-lg transition flex gap-4"
                  >
                    {event.image && (
                      <img
                        src={event.image || "/placeholder.svg"}
                        alt={event.title}
                        className="w-32 h-32 object-cover rounded-lg hidden sm:block"
                      />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-bold">{event.title}</h3>
                        <span className="text-xs font-semibold text-primary bg-blue-50 px-2 py-1 rounded">
                          {event.category}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{event.description}</p>
                      <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} />
                          {new Date(event.date).toLocaleDateString()} at {event.time}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={16} />
                          {event.location}
                        </div>
                      </div>
                    </div>
                    <Link
                      href={`/events/${event.id}`}
                      className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition h-fit"
                    >
                      View
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
