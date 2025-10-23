"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Bell, Trash2, Archive, AlertCircle, Zap, Heart, Info } from "lucide-react"

const mockNotifications = [
  {
    id: 1,
    title: "Christmas Festival Starting Soon",
    message: "The Christmas Festival 2025 starts in 3 days at Central Park. Don't miss it!",
    type: "event",
    read: false,
    timestamp: "2 hours ago",
    icon: Heart,
  },
  {
    id: 2,
    title: "Traffic Alert: Main Street Closure",
    message: "Main Street will be closed for maintenance today from 6 AM to 6 PM.",
    type: "alert",
    read: false,
    timestamp: "4 hours ago",
    icon: AlertCircle,
  },
  {
    id: 3,
    title: "VIP Visit Announcement",
    message: "The Mayor will be visiting the Community Center tomorrow at 2 PM.",
    type: "vip",
    read: true,
    timestamp: "1 day ago",
    icon: Zap,
  },
  {
    id: 4,
    title: "Health Camp Registration Open",
    message: "Register now for the upcoming Health & Wellness Camp on November 15.",
    type: "event",
    read: true,
    timestamp: "2 days ago",
    icon: Info,
  },
  {
    id: 5,
    title: "Emergency Preparedness Drill",
    message: "City-wide emergency response exercise scheduled for November 12 at 10 AM.",
    type: "alert",
    read: true,
    timestamp: "3 days ago",
    icon: AlertCircle,
  },
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [filter, setFilter] = useState<"all" | "unread" | "event" | "alert" | "vip">("all")

  const filteredNotifications = notifications.filter((notif) => {
    if (filter === "all") return true
    if (filter === "unread") return !notif.read
    return notif.type === filter
  })

  const markAsRead = (id: number) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  const archiveNotification = (id: number) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-12">
          <div className="container-custom">
            <div className="flex items-center gap-3 mb-2">
              <Bell size={32} />
              <h1 className="text-4xl font-bold">Notifications</h1>
            </div>
            <p className="text-blue-100">
              {unreadCount > 0
                ? `You have ${unreadCount} unread notification${unreadCount !== 1 ? "s" : ""}`
                : "All caught up!"}
            </p>
          </div>
        </section>

        <section className="py-8 bg-neutral-50">
          <div className="container-custom">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 rounded-full transition ${
                  filter === "all" ? "bg-primary text-white" : "bg-white border border-border hover:bg-neutral-100"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter("unread")}
                className={`px-4 py-2 rounded-full transition relative ${
                  filter === "unread" ? "bg-primary text-white" : "bg-white border border-border hover:bg-neutral-100"
                }`}
              >
                Unread
                {unreadCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-danger text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setFilter("event")}
                className={`px-4 py-2 rounded-full transition ${
                  filter === "event" ? "bg-primary text-white" : "bg-white border border-border hover:bg-neutral-100"
                }`}
              >
                Events
              </button>
              <button
                onClick={() => setFilter("alert")}
                className={`px-4 py-2 rounded-full transition ${
                  filter === "alert" ? "bg-danger text-white" : "bg-white border border-border hover:bg-neutral-100"
                }`}
              >
                Alerts
              </button>
              <button
                onClick={() => setFilter("vip")}
                className={`px-4 py-2 rounded-full transition ${
                  filter === "vip" ? "bg-accent text-white" : "bg-white border border-border hover:bg-neutral-100"
                }`}
              >
                VIP
              </button>
            </div>

            {filteredNotifications.length === 0 ? (
              <div className="text-center py-12">
                <Bell size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
                <p className="text-lg text-muted-foreground">No notifications to display</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredNotifications.map((notif) => {
                  const Icon = notif.icon
                  const bgColor =
                    notif.type === "alert"
                      ? "bg-red-50 border-red-200"
                      : notif.type === "vip"
                        ? "bg-orange-50 border-orange-200"
                        : "bg-blue-50 border-blue-200"
                  const iconColor =
                    notif.type === "alert" ? "text-danger" : notif.type === "vip" ? "text-accent" : "text-primary"

                  return (
                    <div
                      key={notif.id}
                      onClick={() => markAsRead(notif.id)}
                      className={`p-4 rounded-lg border cursor-pointer transition ${
                        notif.read ? "bg-white border-border" : `${bgColor} border`
                      } hover:shadow-md`}
                    >
                      <div className="flex gap-4">
                        <Icon className={`${iconColor} flex-shrink-0 mt-1`} size={24} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className={`font-bold ${notif.read ? "text-foreground" : "text-foreground font-bold"}`}>
                              {notif.title}
                            </h3>
                            {!notif.read && <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2" />}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{notif.message}</p>
                          <p className="text-xs text-muted-foreground mt-2">{notif.timestamp}</p>
                        </div>
                        <div className="flex gap-2 flex-shrink-0">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              archiveNotification(notif.id)
                            }}
                            className="p-2 hover:bg-neutral-100 rounded-lg transition"
                            title="Archive"
                          >
                            <Archive size={18} />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              deleteNotification(notif.id)
                            }}
                            className="p-2 hover:bg-red-50 text-danger rounded-lg transition"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
