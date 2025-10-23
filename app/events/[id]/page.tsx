"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { mockEvents } from "@/lib/mock-data"
import { Calendar, MapPin, Heart, Share2, Bell } from "lucide-react"
import { MapEmbed } from "@/components/map-embed"

export default function EventDetailPage({ params }: { params: { id: string } }) {
  const [event, setEvent] = useState<any | null>(null)
  const [isFavorite, setIsFavorite] = useState(false)
  const [isNotified, setIsNotified] = useState(false)

  useEffect(() => {
    try {
      const approved = JSON.parse(localStorage.getItem("approvedEvents") || "[]")
      const foundApproved = approved.find((e: any) => e.id === params.id)
      if (foundApproved) {
        setEvent(foundApproved)
        return
      }
    } catch {}
    const foundMock = mockEvents.find((e) => e.id === params.id) || null
    setEvent(foundMock)
  }, [params.id])

  if (!event) {
    return (
      <main className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-lg text-muted-foreground">Event not found</p>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        {event.image && (
          <div className="w-full h-96 overflow-hidden">
            <img src={event.image || "/placeholder.svg"} alt={event.title} className="w-full h-full object-cover" />
          </div>
        )}

        <section className="py-12">
          <div className="container-custom">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-primary bg-blue-50 px-3 py-1 rounded-full">
                    {event.category}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsFavorite(!isFavorite)}
                      className={`p-2 rounded-lg border transition ${
                        isFavorite ? "bg-red-50 border-red-200 text-red-600" : "border-border hover:bg-neutral-50"
                      }`}
                    >
                      <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
                    </button>
                    <button className="p-2 rounded-lg border border-border hover:bg-neutral-50">
                      <Share2 size={20} />
                    </button>
                  </div>
                </div>

                <h1 className="text-4xl font-bold mb-4">{event.title}</h1>

                <div className="space-y-4 mb-8 text-lg">
                  <div className="flex items-center gap-3">
                    <Calendar className="text-primary" size={24} />
                    <div>
                      <p className="font-semibold">
                        {new Date(event.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                      <p className="text-muted-foreground">{event.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="text-primary" size={24} />
                    <div>
                      <p className="font-semibold">{event.location}</p>
                      <p className="text-muted-foreground">
                        Coordinates: {event.latitude}, {event.longitude}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Map Embed */}
                <div className="mb-8">
                  <MapEmbed
                    title={event.title}
                    location={event.location}
                    latitude={typeof event.latitude === "number" ? event.latitude : undefined}
                    longitude={typeof event.longitude === "number" ? event.longitude : undefined}
                  />
                  <div className="mt-3">
                    <a
                      href={`https://www.google.com/maps?q=${encodeURIComponent(
                        typeof event.latitude === "number" && typeof event.longitude === "number"
                          ? `${event.latitude},${event.longitude}`
                          : event.location
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-border rounded-lg hover:bg-neutral-100"
                    >
                      <MapPin size={18} />
                      Open in Google Maps
                    </a>
                  </div>
                </div>

                <div className="prose prose-sm max-w-none mb-8">
                  <h2 className="text-2xl font-bold mb-4">About This Event</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">{event.description}</p>
                </div>

                {event.vipGuests && event.vipGuests.length > 0 && (
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">VIP Guests</h2>
                    <div className="flex flex-wrap gap-3">
                      {event.vipGuests.map((guest, index) => (
                        <div key={index} className="px-4 py-2 bg-accent text-white rounded-lg font-semibold">
                          {guest}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-neutral-50 rounded-lg p-6 border border-border sticky top-20">
                  <button
                    onClick={() => setIsNotified(!isNotified)}
                    className={`w-full px-6 py-3 rounded-lg font-semibold transition mb-4 flex items-center justify-center gap-2 ${
                      isNotified
                        ? "bg-green-600 text-white hover:bg-green-700"
                        : "bg-primary text-white hover:bg-primary-dark"
                    }`}
                  >
                    <Bell size={20} />
                    {isNotified ? "Notification Enabled" : "Enable Notifications"}
                  </button>

                  <button className="w-full px-6 py-3 bg-white border border-border rounded-lg font-semibold hover:bg-neutral-100 transition">
                    Add to Calendar
                  </button>

                  <div className="mt-6 pt-6 border-t border-border">
                    <h3 className="font-bold mb-4">Event Details</h3>
                    <div className="space-y-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Event ID</p>
                        <p className="font-mono text-xs">{event.id}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Created</p>
                        <p>{new Date(event.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
