"use client"

import { useMemo } from "react"
import { MapPin } from "lucide-react"

interface MapEmbedProps {
  latitude?: number
  longitude?: number
  title: string
  location?: string
}

export function MapEmbed({ latitude, longitude, title, location }: MapEmbedProps) {
  const query = useMemo(() => {
    if (typeof latitude === "number" && typeof longitude === "number") {
      return `${latitude},${longitude}`
    }
    return encodeURIComponent(location || title)
  }, [latitude, longitude, location, title])

  const mapsLink = `https://www.google.com/maps?q=${query}`
  const embedSrc = `https://www.google.com/maps?q=${query}&z=15&output=embed`

  return (
    <div className="w-full rounded-lg overflow-hidden border border-border">
      <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
        <iframe
          title={`Map - ${title}`}
          src={embedSrc}
          className="absolute inset-0 w-full h-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <a
          href={mapsLink}
          target="_blank"
          rel="noreferrer"
          className="absolute top-2 right-2 bg-white/90 backdrop-blur px-3 py-1 rounded shadow text-sm flex items-center gap-1"
        >
          <MapPin size={16} /> Open in Maps
        </a>
      </div>
    </div>
  )
}
