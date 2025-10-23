"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { AlertCircle, AlertTriangle, Zap, MapPin, Clock } from "lucide-react"

const alerts = [
  {
    id: 1,
    title: "Traffic Alert: Road Closure",
    description: "Main Street will be closed for maintenance from 6 AM to 6 PM.",
    type: "warning",
    severity: "high",
    location: "Main Street",
    time: "Today, 6:00 AM",
    icon: AlertTriangle,
  },
  {
    id: 2,
    title: "Weather Alert: Heavy Rain Expected",
    description: "Heavy rainfall expected throughout the day. Please stay safe and avoid unnecessary travel.",
    type: "alert",
    severity: "medium",
    location: "City-wide",
    time: "Today, 2:00 PM",
    icon: AlertCircle,
  },
  {
    id: 3,
    title: "Emergency Preparedness Drill",
    description: "City-wide emergency response exercise. Sirens will be tested at 10 AM.",
    type: "info",
    severity: "low",
    location: "City-wide",
    time: "Nov 12, 10:00 AM",
    icon: Zap,
  },
]

export default function AlertsPage() {
  const [selectedSeverity, setSelectedSeverity] = useState<string | null>(null)

  const filteredAlerts = selectedSeverity ? alerts.filter((alert) => alert.severity === selectedSeverity) : alerts

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <section className="bg-gradient-to-br from-danger to-red-700 text-white py-12">
          <div className="container-custom">
            <h1 className="text-4xl font-bold mb-2">Alerts & Announcements</h1>
            <p className="text-red-100">Stay informed about important city alerts and announcements</p>
          </div>
        </section>

        <section className="py-8 bg-neutral-50">
          <div className="container-custom">
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setSelectedSeverity(null)}
                className={`px-4 py-2 rounded-full transition ${
                  selectedSeverity === null
                    ? "bg-primary text-white"
                    : "bg-white border border-border hover:bg-neutral-100"
                }`}
              >
                All Alerts
              </button>
              <button
                onClick={() => setSelectedSeverity("high")}
                className={`px-4 py-2 rounded-full transition ${
                  selectedSeverity === "high"
                    ? "bg-danger text-white"
                    : "bg-white border border-border hover:bg-neutral-100"
                }`}
              >
                High Priority
              </button>
              <button
                onClick={() => setSelectedSeverity("medium")}
                className={`px-4 py-2 rounded-full transition ${
                  selectedSeverity === "medium"
                    ? "bg-warning text-white"
                    : "bg-white border border-border hover:bg-neutral-100"
                }`}
              >
                Medium Priority
              </button>
              <button
                onClick={() => setSelectedSeverity("low")}
                className={`px-4 py-2 rounded-full transition ${
                  selectedSeverity === "low"
                    ? "bg-success text-white"
                    : "bg-white border border-border hover:bg-neutral-100"
                }`}
              >
                Low Priority
              </button>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container-custom">
            <div className="space-y-4">
              {filteredAlerts.map((alert) => {
                const Icon = alert.icon
                const bgColor =
                  alert.severity === "high"
                    ? "bg-red-50 border-danger"
                    : alert.severity === "medium"
                      ? "bg-yellow-50 border-warning"
                      : "bg-green-50 border-success"
                const iconColor =
                  alert.severity === "high"
                    ? "text-danger"
                    : alert.severity === "medium"
                      ? "text-warning"
                      : "text-success"

                return (
                  <div key={alert.id} className={`p-6 rounded-lg border ${bgColor}`}>
                    <div className="flex gap-4">
                      <Icon className={`${iconColor} flex-shrink-0`} size={32} />
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2">{alert.title}</h3>
                        <p className="text-muted-foreground mb-4">{alert.description}</p>
                        <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <MapPin size={16} />
                            {alert.location}
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock size={16} />
                            {alert.time}
                          </div>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-white border border-border rounded-lg hover:bg-neutral-50 transition h-fit">
                        Details
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
