import { AlertCircle, Zap } from "lucide-react"

const upcomingEvents = [
  {
    id: 1,
    title: "Traffic Alert: Road Closure",
    type: "alert",
    date: "Today",
    description: "Main Street will be closed for maintenance",
  },
  {
    id: 2,
    title: "Cultural Festival Registration",
    type: "event",
    date: "Nov 10",
    description: "Register now for the annual cultural festival",
  },
  {
    id: 3,
    title: "Emergency Preparedness Drill",
    type: "alert",
    date: "Nov 12",
    description: "City-wide emergency response exercise",
  },
]

export default function UpcomingEvents() {
  return (
    <section className="py-16">
      <div className="container-custom">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Latest Updates</h2>
          <p className="text-muted-foreground">Stay informed with recent announcements</p>
        </div>

        <div className="space-y-4">
          {upcomingEvents.map((item) => (
            <div
              key={item.id}
              className={`p-4 rounded-lg border flex items-start gap-4 ${
                item.type === "alert" ? "bg-red-50 border-danger" : "bg-blue-50 border-primary"
              }`}
            >
              <div className="mt-1">
                {item.type === "alert" ? (
                  <AlertCircle className="text-danger" size={24} />
                ) : (
                  <Zap className="text-primary" size={24} />
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className="text-muted-foreground text-sm mb-2">{item.description}</p>
                <span className="text-xs font-semibold text-muted-foreground">{item.date}</span>
              </div>
              <button className="px-4 py-2 text-sm font-semibold text-primary hover:bg-white rounded transition">
                View
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
