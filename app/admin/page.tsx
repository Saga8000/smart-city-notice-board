"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Plus, Edit2, Trash2, Send, TrendingUp, Users, Calendar, AlertCircle } from "lucide-react"

const analyticsData = [
  { month: "Jan", events: 12, participants: 450, alerts: 8 },
  { month: "Feb", events: 19, participants: 521, alerts: 12 },
  { month: "Mar", events: 15, participants: 380, alerts: 5 },
  { month: "Apr", events: 22, participants: 890, alerts: 15 },
  { month: "May", events: 18, participants: 670, alerts: 10 },
  { month: "Jun", events: 25, participants: 1200, alerts: 18 },
]

const categoryData = [
  { name: "Festivals", value: 35 },
  { name: "Cultural", value: 25 },
  { name: "Health Camp", value: 20 },
  { name: "Official", value: 15 },
  { name: "Alerts", value: 5 },
]

const COLORS = ["#0066cc", "#ff6b35", "#10b981", "#f59e0b", "#ef4444"]

const recentEvents = [
  { id: 1, title: "Christmas Festival", status: "published", participants: 5000 },
  { id: 2, title: "Health Camp", status: "draft", participants: 0 },
  { id: 3, title: "New Year Celebration", status: "published", participants: 8000 },
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"overview" | "events" | "notifications">("overview")
  const [showEventForm, setShowEventForm] = useState(false)
  const router = useRouter()

  useEffect(() => {
    try {
      const role = localStorage.getItem("role")
      const loggedIn = localStorage.getItem("isLoggedIn") === "true"
      if (!loggedIn || role !== "admin") {
        router.push("/admin/login")
      }
    } catch {}
  }, [router])

  // Pending event moderation state (client-only demo storage)
  const [pendingEvents, setPendingEvents] = useState<any[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<any>({})
  const [approvedEvents, setApprovedEvents] = useState<any[]>([])

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("pendingEvents") || "[]")
      setPendingEvents(stored)
    } catch {}
  }, [])

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("approvedEvents") || "[]")
      setApprovedEvents(stored)
    } catch {}
  }, [])

  const updatePending = (next: any[]) => {
    setPendingEvents(next)
    try {
      localStorage.setItem("pendingEvents", JSON.stringify(next))
    } catch {}
  }

  const approveEvent = (id: string) => {
    const evt = pendingEvents.find((e) => e.id === id)
    if (!evt) return
    const remaining = pendingEvents.filter((e) => e.id !== id)
    updatePending(remaining)
    try {
      const approved = JSON.parse(localStorage.getItem("approvedEvents") || "[]")
      localStorage.setItem("approvedEvents", JSON.stringify([{ ...evt, status: "approved" }, ...approved]))
    } catch {}
  }

  const rejectEvent = (id: string) => {
    const remaining = pendingEvents.filter((e) => e.id !== id)
    updatePending(remaining)
  }

  const startEdit = (evt: any) => {
    setEditingId(evt.id)
    setEditForm({
      title: evt.title || "",
      description: evt.description || "",
      category: evt.category || "Cultural",
      date: evt.date || "",
      time: evt.time || "",
      location: evt.location || "",
    })
  }

  const saveEdit = (id: string) => {
    const next = pendingEvents.map((e) => (e.id === id ? { ...e, ...editForm, updatedAt: new Date().toISOString() } : e))
    updatePending(next)
    setEditingId(null)
  }

  const onEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value })
  }

  // Approved events editing/deleting
  const [editingApprovedId, setEditingApprovedId] = useState<string | null>(null)
  const [approvedEditForm, setApprovedEditForm] = useState<any>({})
  const startEditApproved = (evt: any) => {
    setEditingApprovedId(evt.id)
    setApprovedEditForm({
      title: evt.title || "",
      description: evt.description || "",
      category: evt.category || "Cultural",
      date: evt.date || "",
      time: evt.time || "",
      location: evt.location || "",
    })
  }
  const saveEditApproved = (id: string) => {
    const next = approvedEvents.map((e) => (e.id === id ? { ...e, ...approvedEditForm, updatedAt: new Date().toISOString() } : e))
    setApprovedEvents(next)
    try {
      localStorage.setItem("approvedEvents", JSON.stringify(next))
    } catch {}
    setEditingApprovedId(null)
  }
  const cancelEditApproved = () => setEditingApprovedId(null)
  const onApprovedEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setApprovedEditForm({ ...approvedEditForm, [e.target.name]: e.target.value })
  }
  const deleteApproved = (id: string) => {
    const next = approvedEvents.filter((e) => e.id !== id)
    setApprovedEvents(next)
    try {
      localStorage.setItem("approvedEvents", JSON.stringify(next))
    } catch {}
  }

  // Notifications form state
  const [recipientGroup, setRecipientGroup] = useState<string>("All Users")
  const [notifTitle, setNotifTitle] = useState<string>("")
  const [notifMessage, setNotifMessage] = useState<string>("")
  const [isSending, setIsSending] = useState(false)
  const [notifStatus, setNotifStatus] = useState<{ email: string; sms: string } | null>(null)
  const [demoEmail, setDemoEmail] = useState("")
  const [demoPhone, setDemoPhone] = useState("")

  useEffect(() => {
    // Load server-side notification status
    fetch("/api/notify")
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.status) setNotifStatus(d.status)
      })
      .catch(() => {})
  }, [])

  const collectRecipients = () => {
    // Unique emails/phones from approvedEvents owners
    const emails = new Set<string>()
    const phones = new Set<string>()
    approvedEvents.forEach((e: any) => {
      if (e.ownerEmail) emails.add(String(e.ownerEmail))
      if (e.ownerPhone) phones.add(String(e.ownerPhone))
    })
    return {
      emails: Array.from(emails).filter(Boolean),
      phones: Array.from(phones).filter(Boolean),
    }
  }

  const onSendNotification = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSending(true)
    try {
      let res: Response
      if (recipientGroup === "All Users") {
        // Send to every user in the database (server decides recipients)
        res = await fetch("/api/notify/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: notifTitle,
            message: notifMessage,
          }),
        })
      } else {
        // Fallback to local approved event owners
        const { emails, phones } = collectRecipients()
        res = await fetch("/api/notify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            recipientGroup,
            title: notifTitle,
            message: notifMessage,
            emails,
            phones,
          }),
        })
      }
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data?.error || "Failed to send")
      alert(data?.info || "Notifications dispatched")
      setNotifTitle("")
      setNotifMessage("")
    } catch (err: any) {
      alert(err?.message || "Failed to send notification")
    } finally {
      setIsSending(false)
    }
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-8">
          <div className="container-custom">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-blue-100">Manage events, notifications, and analytics</p>
          </div>
        </section>

        <section className="py-8 bg-neutral-50">
          <div className="container-custom">
            <div className="flex gap-4 mb-8 border-b border-border">
              <button
                onClick={() => setActiveTab("overview")}
                className={`px-4 py-2 font-semibold border-b-2 transition ${
                  activeTab === "overview"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab("events")}
                className={`px-4 py-2 font-semibold border-b-2 transition ${
                  activeTab === "events"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Events
              </button>
              <button
                onClick={() => setActiveTab("notifications")}
                className={`px-4 py-2 font-semibold border-b-2 transition ${
                  activeTab === "notifications"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Notifications
              </button>
            </div>

            {activeTab === "overview" && (
              <div className="space-y-8">
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="bg-white rounded-lg border border-border p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-muted-foreground text-sm">Total Events</p>
                        <p className="text-3xl font-bold">156</p>
                      </div>
                      <Calendar className="text-primary" size={32} />
                    </div>
                  </div>
                  <div className="bg-white rounded-lg border border-border p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-muted-foreground text-sm">Total Participants</p>
                        <p className="text-3xl font-bold">24.5K</p>
                      </div>
                      <Users className="text-success" size={32} />
                    </div>
                  </div>
                  <div className="bg-white rounded-lg border border-border p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-muted-foreground text-sm">Active Alerts</p>
                        <p className="text-3xl font-bold">12</p>
                      </div>
                      <AlertCircle className="text-danger" size={32} />
                    </div>
                  </div>
                  <div className="bg-white rounded-lg border border-border p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-muted-foreground text-sm">Engagement Rate</p>
                        <p className="text-3xl font-bold">78%</p>
                      </div>
                      <TrendingUp className="text-warning" size={32} />
                    </div>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="bg-white rounded-lg border border-border p-6">
                    <h3 className="text-lg font-bold mb-4">Events & Participants Trend</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={analyticsData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="events" stroke="#0066cc" />
                        <Line type="monotone" dataKey="participants" stroke="#ff6b35" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="bg-white rounded-lg border border-border p-6">
                    <h3 className="text-lg font-bold mb-4">Events by Category</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={categoryData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, value }) => `${name}: ${value}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {categoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-border p-6">
                  <h3 className="text-lg font-bold mb-4">Monthly Analytics</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={analyticsData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="events" fill="#0066cc" />
                      <Bar dataKey="alerts" fill="#ef4444" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {activeTab === "events" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Manage Events</h2>
                  <button
                    onClick={() => setShowEventForm(!showEventForm)}
                    className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition flex items-center gap-2"
                  >
                    <Plus size={20} />
                    Create Event
                  </button>
                </div>

                {/* Pending submissions moderation */}
                <div className="bg-white rounded-lg border border-border p-6">
                  <h3 className="text-lg font-bold mb-4">Pending Submissions</h3>
                  {pendingEvents.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No pending events.</p>
                  ) : (
                    <div className="space-y-3">
                      {pendingEvents.map((evt) => (
                        <div key={evt.id} className="border border-border rounded-lg p-4">
                          {editingId === evt.id ? (
                            <div className="grid md:grid-cols-2 gap-3">
                              <input name="title" value={editForm.title} onChange={onEditChange} className="px-3 py-2 border border-border rounded" />
                              <select name="category" value={editForm.category} onChange={onEditChange} className="px-3 py-2 border border-border rounded">
                                <option>Cultural</option>
                                <option>Official</option>
                                <option>Festivals</option>
                                <option>Health Camp</option>
                                <option>Emergency Alerts</option>
                                <option>Natural Disasters</option>
                              </select>
                              <input name="date" type="date" value={editForm.date} onChange={onEditChange} className="px-3 py-2 border border-border rounded" />
                              <input name="time" type="time" value={editForm.time} onChange={onEditChange} className="px-3 py-2 border border-border rounded" />
                              <input name="location" value={editForm.location} onChange={onEditChange} className="px-3 py-2 border border-border rounded" />
                              <textarea name="description" value={editForm.description} onChange={onEditChange} rows={3} className="md:col-span-2 px-3 py-2 border border-border rounded" />
                              <div className="md:col-span-2 flex gap-2 justify-end">
                                <button onClick={() => saveEdit(evt.id)} className="px-4 py-2 bg-primary text-white rounded">Save</button>
                                <button onClick={() => setEditingId(null)} className="px-4 py-2 bg-neutral-200 rounded">Cancel</button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                              <div>
                                <h4 className="font-semibold">{evt.title}</h4>
                                <p className="text-sm text-muted-foreground line-clamp-2">{evt.description}</p>
                                <p className="text-xs text-muted-foreground">{evt.category} • {evt.date} {evt.time} • {evt.location}</p>
                              </div>
                              <div className="flex gap-2">
                                <button onClick={() => startEdit(evt)} className="px-3 py-2 bg-neutral-100 rounded">Edit</button>
                                <button onClick={() => approveEvent(evt.id)} className="px-3 py-2 bg-success text-white rounded">Approve</button>
                                <button onClick={() => rejectEvent(evt.id)} className="px-3 py-2 bg-danger text-white rounded">Reject</button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {showEventForm && (
                  <div className="bg-white rounded-lg border border-border p-6">
                    <h3 className="text-lg font-bold mb-4">Create New Event</h3>
                    <form className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <input
                          type="text"
                          placeholder="Event Title"
                          className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <select className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                          <option>Select Category</option>
                          <option>Festivals</option>
                          <option>Cultural</option>
                          <option>Health Camp</option>
                          <option>Official</option>
                          <option>Emergency Alerts</option>
                        </select>
                      </div>
                      <textarea
                        placeholder="Event Description"
                        rows={4}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <div className="grid md:grid-cols-2 gap-4">
                        <input
                          type="date"
                          className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <input
                          type="time"
                          className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="Location"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
                        >
                          Create Event
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowEventForm(false)}
                          className="px-6 py-2 bg-neutral-200 text-foreground rounded-lg hover:bg-neutral-300 transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="bg-white rounded-lg border border-border p-6">
                  <h3 className="text-lg font-bold mb-4">Approved Events</h3>
                  {approvedEvents.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No approved events.</p>
                  ) : (
                    <div className="space-y-3">
                      {approvedEvents.map((evt) => (
                        <div key={evt.id} className="border border-border rounded-lg p-4">
                          {editingApprovedId === evt.id ? (
                            <div className="grid md:grid-cols-2 gap-3">
                              <input name="title" value={approvedEditForm.title} onChange={onApprovedEditChange} className="px-3 py-2 border border-border rounded" />
                              <select name="category" value={approvedEditForm.category} onChange={onApprovedEditChange} className="px-3 py-2 border border-border rounded">
                                <option>Cultural</option>
                                <option>Official</option>
                                <option>Festivals</option>
                                <option>Health Camp</option>
                                <option>Emergency Alerts</option>
                                <option>Natural Disasters</option>
                              </select>
                              <input name="date" type="date" value={approvedEditForm.date} onChange={onApprovedEditChange} className="px-3 py-2 border border-border rounded" />
                              <input name="time" type="time" value={approvedEditForm.time} onChange={onApprovedEditChange} className="px-3 py-2 border border-border rounded" />
                              <input name="location" value={approvedEditForm.location} onChange={onApprovedEditChange} className="px-3 py-2 border border-border rounded" />
                              <textarea name="description" value={approvedEditForm.description} onChange={onApprovedEditChange} rows={3} className="md:col-span-2 px-3 py-2 border border-border rounded" />
                              <div className="md:col-span-2 flex gap-2 justify-end">
                                <button onClick={() => saveEditApproved(evt.id)} className="px-4 py-2 bg-primary text-white rounded">Save</button>
                                <button onClick={cancelEditApproved} className="px-4 py-2 bg-neutral-200 rounded">Cancel</button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                              <div>
                                <h4 className="font-semibold">{evt.title}</h4>
                                <p className="text-sm text-muted-foreground line-clamp-2">{evt.description}</p>
                                <p className="text-xs text-muted-foreground">{evt.category} • {evt.date} {evt.time} • {evt.location}</p>
                              </div>
                              <div className="flex gap-2">
                                <button onClick={() => startEditApproved(evt)} className="px-3 py-2 bg-neutral-100 rounded">Edit</button>
                                <button onClick={() => deleteApproved(evt.id)} className="px-3 py-2 bg-danger text-white rounded">Delete</button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="space-y-6">
                <div className="bg-white rounded-lg border border-border p-6">
                  <h2 className="text-2xl font-bold mb-4">Send Notifications</h2>
                  {notifStatus && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                      <div className={`p-4 rounded-lg ${notifStatus.email === "active" ? "bg-green-50" : "bg-red-50"}`}>
                        <p className="font-semibold">Email Status:</p>
                        <p className="text-sm">{notifStatus.email === "active" ? "🟢 Active" : "🔴 Not Configured"}</p>
                      </div>
                      <div className={`p-4 rounded-lg ${notifStatus.sms === "active" ? "bg-green-50" : "bg-red-50"}`}>
                        <p className="font-semibold">SMS Status:</p>
                        <p className="text-sm">{notifStatus.sms === "active" ? "🟢 Active" : "🔴 Not Configured"}</p>
                      </div>
                    </div>
                  )}
                  <form className="space-y-4" onSubmit={onSendNotification}>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Recipient Group</label>
                      <select
                        value={recipientGroup}
                        onChange={(e) => setRecipientGroup(e.target.value)}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option>All Users</option>
                        <option>By Area</option>
                        <option>By Interest</option>
                        <option>VIP Users</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Notification Type</label>
                      <select className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                        <option>Event Announcement</option>
                        <option>Emergency Alert</option>
                        <option>VIP Visit</option>
                        <option>General Announcement</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Title</label>
                      <input
                        type="text"
                        placeholder="Notification title"
                        value={notifTitle}
                        onChange={(e) => setNotifTitle(e.target.value)}
                        required
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Message</label>
                      <textarea
                        placeholder="Notification message"
                        rows={4}
                        value={notifMessage}
                        onChange={(e) => setNotifMessage(e.target.value)}
                        required
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div className="flex gap-2">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="rounded border-border" />
                        <span className="text-sm">Send via Email</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="rounded border-border" />
                        <span className="text-sm">Send via SMS</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="rounded border-border" />
                        <span className="text-sm">Send via Push</span>
                      </label>
                    </div>
                    <button
                      type="submit"
                      disabled={isSending}
                      className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition flex items-center gap-2 disabled:opacity-60"
                    >
                      <Send size={20} />
                      {isSending ? "Sending..." : "Send Notification"}
                    </button>
                  </form>
                </div>

                {/* Demo sender */}
                <div className="bg-white rounded-lg border border-border p-6">
                  <h3 className="text-lg font-bold mb-4">Send Demo Notification</h3>
                  <div className="grid md:grid-cols-3 gap-3">
                    <input
                      type="email"
                      placeholder="Recipient email"
                      value={demoEmail}
                      onChange={(e) => setDemoEmail(e.target.value)}
                      className="px-3 py-2 border border-border rounded"
                    />
                    <input
                      type="tel"
                      placeholder="Recipient phone (+E164)"
                      value={demoPhone}
                      onChange={(e) => setDemoPhone(e.target.value)}
                      className="px-3 py-2 border border-border rounded"
                    />
                    <button
                      onClick={async () => {
                        setIsSending(true)
                        try {
                          const res = await fetch("/api/notify", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              title: "Smart City Demo",
                              message: "This is a demo notification",
                              emails: demoEmail ? [demoEmail] : [],
                              phones: demoPhone ? [demoPhone] : [],
                            }),
                          })
                          const data = await res.json().catch(() => ({}))
                          if (!res.ok) throw new Error(data?.error || "Failed to send")
                          alert("Demo notification dispatched")
                        } catch (err: any) {
                          alert(err?.message || "Failed to send demo")
                        } finally {
                          setIsSending(false)
                        }
                      }}
                      disabled={isSending || (!demoEmail && !demoPhone)}
                      className="px-4 py-2 bg-primary text-white rounded disabled:opacity-60"
                    >
                      {isSending ? "Sending..." : "Send Demo"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
