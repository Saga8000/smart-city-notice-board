"use client"

import { useEffect, useMemo, useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { mockEvents } from "@/lib/mock-data"
import { MapPin, AlertCircle, X } from "lucide-react"
import Link from "next/link"
import "leaflet/dist/leaflet.css"
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
import L from "leaflet"

interface MapMarker {
  id: string
  title: string
  category: string
  location: string
  latitude: number
  longitude: number
  type: "event" | "alert"
}

export default function MapPage() {
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null)
  const [filterCategory, setFilterCategory] = useState<string | null>(null)
  const [mapCenter, setMapCenter] = useState({ lat: 40.7489, lng: -73.968 })

  // Prepare Leaflet marker icons
  const blueIcon = useMemo(
    () =>
      new L.Icon({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41],
      }),
    []
  )
  const redIcon = useMemo(
    () =>
      new L.Icon({
        iconUrl:
          "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41],
      }),
    []
  )

  const markers: MapMarker[] = mockEvents.map((event) => ({
    id: event.id,
    title: event.title,
    category: event.category,
    location: event.location,
    latitude: event.latitude,
    longitude: event.longitude,
    type: event.category === "Emergency Alerts" || event.category === "Natural Disasters" ? "alert" : "event",
  }))

  const filteredMarkers = filterCategory ? markers.filter((m) => m.category === filterCategory) : markers

  const categories = Array.from(new Set(markers.map((m) => m.category)))

  // Adjust center when selecting a marker
  function SetViewOnSelect({ marker }: { marker: MapMarker | null }) {
    const map = useMap()
    useEffect(() => {
      if (marker) map.setView([marker.latitude, marker.longitude], 14, { animate: true })
    }, [marker, map])
    return null
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-8">
          <div className="container-custom">
            <h1 className="text-3xl font-bold mb-2">Event Map</h1>
            <p className="text-blue-100">View all events and alerts on the city map</p>
          </div>
        </section>

        <section className="py-8">
          <div className="container-custom">
            <div className="grid lg:grid-cols-4 gap-6">
              <div className="lg:col-span-1 space-y-4">
                <div>
                  <h3 className="font-bold mb-3">Filter by Category</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setFilterCategory(null)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition ${
                        filterCategory === null ? "bg-primary text-white" : "bg-neutral-100 hover:bg-neutral-200"
                      }`}
                    >
                      All Events
                    </button>
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setFilterCategory(category)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition ${
                          filterCategory === category ? "bg-primary text-white" : "bg-neutral-100 hover:bg-neutral-200"
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-neutral-50 rounded-lg p-4 border border-border">
                  <h3 className="font-bold mb-3">Markers ({filteredMarkers.length})</h3>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {filteredMarkers.map((marker) => (
                      <button
                        key={marker.id}
                        onClick={() => setSelectedMarker(marker)}
                        className={`w-full text-left p-2 rounded-lg transition text-sm ${
                          selectedMarker?.id === marker.id
                            ? "bg-primary text-white"
                            : "bg-white border border-border hover:bg-neutral-50"
                        }`}
                      >
                        <p className="font-semibold line-clamp-1">{marker.title}</p>
                        <p className="text-xs opacity-75">{marker.location}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="bg-white rounded-lg border border-border overflow-hidden">
                  <MapContainer
                    center={[mapCenter.lat, mapCenter.lng]}
                    zoom={12}
                    className="w-full h-96"
                    style={{ height: "24rem" }}
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    {filteredMarkers.map((marker) => (
                      <Marker
                        key={marker.id}
                        position={[marker.latitude, marker.longitude]}
                        icon={marker.type === "alert" ? redIcon : blueIcon}
                        eventHandlers={{
                          click: () => setSelectedMarker(marker),
                        }}
                      >
                        <Popup>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              {marker.type === "alert" ? (
                                <AlertCircle className="text-danger" size={16} />
                              ) : (
                                <MapPin className="text-primary" size={16} />
                              )}
                              <span className="text-xs font-semibold bg-blue-50 text-primary px-2 py-0.5 rounded">
                                {marker.category}
                              </span>
                            </div>
                            <p className="font-semibold text-sm">{marker.title}</p>
                            <p className="text-xs text-muted-foreground">{marker.location}</p>
                            <Link
                              href={`/events/${marker.id}`}
                              className="inline-flex mt-1 px-2 py-1 bg-primary text-white text-xs rounded hover:bg-primary-dark"
                            >
                              View Details
                            </Link>
                          </div>
                        </Popup>
                      </Marker>
                    ))}
                    <SetViewOnSelect marker={selectedMarker} />
                  </MapContainer>
                </div>

                <div className="mt-4 p-4 bg-neutral-50 rounded-lg border border-border text-sm text-muted-foreground">
                  <p>
                    <strong>Map Legend:</strong> Blue markers = Events, Red markers = Alerts. Click on any marker to
                    view details.
                  </p>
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
