import { Calendar, MapPin, Users } from "lucide-react"

const featuredEvents = [
  {
    id: 1,
    title: "Christmas Festival 2025",
    category: "Festival",
    date: "Dec 25, 2025",
    location: "Central Park",
    attendees: 5000,
    image: "/christmas-festival-celebration.jpg",
    countdown: "63 days",
  },
  {
    id: 2,
    title: "New Year Celebration",
    category: "Festival",
    date: "Jan 1, 2026",
    location: "City Square",
    attendees: 8000,
    image: "/new-year-fireworks.png",
    countdown: "71 days",
  },
  {
    id: 3,
    title: "Health & Wellness Camp",
    category: "Health Camp",
    date: "Nov 15, 2025",
    location: "Community Center",
    attendees: 500,
    image: "/health-wellness-medical-camp.jpg",
    countdown: "24 days",
  },
]

export default function FeaturedEvents() {
  return (
    <section className="py-16 bg-neutral-50">
      <div className="container-custom">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Featured Events</h2>
          <p className="text-muted-foreground">Don't miss these upcoming highlights</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featuredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-lg overflow-hidden border border-border hover:shadow-lg transition"
            >
              <img src={event.image || "/placeholder.svg"} alt={event.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-primary bg-blue-50 px-2 py-1 rounded">
                    {event.category}
                  </span>
                  <span className="text-xs font-semibold text-accent">{event.countdown}</span>
                </div>
                <h3 className="text-lg font-bold mb-3">{event.title}</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    {event.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={16} />
                    {event.attendees.toLocaleString()} expected
                  </div>
                </div>
                <button className="w-full mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
