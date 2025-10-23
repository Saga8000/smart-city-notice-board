"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { User, Mail, Phone, MapPin, Heart, LogOut } from "lucide-react"

export default function ProfilePage() {
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    area: "Downtown District",
    interests: ["Festivals", "Cultural Events", "Health Camps"],
  })
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({ name: "", email: "", phone: "", area: "", interests: "" })
  const router = useRouter()
  useEffect(() => {
    try {
      const storedEmail = localStorage.getItem("userEmail")
      const isLoggedIn = localStorage.getItem("isLoggedIn") === "true"
      if (!isLoggedIn) {
        router.push("/login")
        return
      }
      const storedProfileRaw = localStorage.getItem("profile")
      if (storedProfileRaw) {
        const storedProfile = JSON.parse(storedProfileRaw)
        setUser((u) => ({
          ...u,
          ...storedProfile,
          interests: Array.isArray(storedProfile?.interests)
            ? storedProfile.interests
            : typeof storedProfile?.interests === "string"
            ? storedProfile.interests.split(",").map((s: string) => s.trim()).filter(Boolean)
            : u.interests,
        }))
      }
      if (storedEmail) setUser((u) => ({ ...u, email: storedEmail }))
    } catch {}
  }, [router])

  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    push: true,
  })

  const [favoriteEvents] = useState([
    { id: 1, title: "Christmas Festival 2025" },
    { id: 2, title: "New Year Celebration" },
  ])

  const [myEvents, setMyEvents] = useState<any[]>([])
  useEffect(() => {
    try {
      const approved = JSON.parse(localStorage.getItem("approvedEvents") || "[]")
      const email = (user.email || "").toLowerCase()
      const mine = approved.filter((e: any) => (e.ownerEmail || "").toLowerCase() === email)
      setMyEvents(mine)
    } catch {}
  }, [user.email])

  const deleteMyEvent = (id: string) => {
    try {
      const approved = JSON.parse(localStorage.getItem("approvedEvents") || "[]")
      const next = approved.filter((e: any) => e.id !== id)
      localStorage.setItem("approvedEvents", JSON.stringify(next))
      setMyEvents((cur) => cur.filter((e) => e.id !== id))
    } catch {}
  }

  const handleSignOut = () => {
    try {
      localStorage.removeItem("isLoggedIn")
      localStorage.removeItem("userEmail")
    } catch {}
    router.push("/")
  }

  const startEdit = () => {
    setIsEditing(true)
    setEditForm({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      area: user.area || "",
      interests: Array.isArray(user.interests) ? user.interests.join(", ") : "",
    })
  }

  const cancelEdit = () => {
    setIsEditing(false)
  }

  const saveEdit = () => {
    const nextUser = {
      ...user,
      name: editForm.name.trim(),
      email: editForm.email.trim(),
      phone: editForm.phone.trim(),
      area: editForm.area.trim(),
      interests: editForm.interests
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    }
    setUser(nextUser)
    try {
      localStorage.setItem(
        "profile",
        JSON.stringify({
          name: nextUser.name,
          email: nextUser.email,
          phone: nextUser.phone,
          area: nextUser.area,
          interests: nextUser.interests,
        })
      )
      localStorage.setItem("userEmail", nextUser.email)
    } catch {}
    setIsEditing(false)
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-12">
          <div className="container-custom">
            <h1 className="text-4xl font-bold mb-2">My Profile</h1>
            <p className="text-blue-100">Manage your account and preferences</p>
          </div>
        </section>

        <section className="py-12">
          <div className="container-custom">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-white rounded-lg border border-border p-6">
                  <h2 className="text-2xl font-bold mb-6">Personal Information</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Full Name</label>
                      {isEditing ? (
                        <input
                          value={editForm.name}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          className="w-full px-3 py-2 border border-border rounded"
                        />
                      ) : (
                        <div className="flex items-center gap-2 p-3 bg-neutral-50 rounded-lg">
                          <User size={20} className="text-muted-foreground" />
                          <span>{user.name}</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Email Address</label>
                      {isEditing ? (
                        <input
                          type="email"
                          value={editForm.email}
                          onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                          className="w-full px-3 py-2 border border-border rounded"
                        />
                      ) : (
                        <div className="flex items-center gap-2 p-3 bg-neutral-50 rounded-lg">
                          <Mail size={20} className="text-muted-foreground" />
                          <span>{user.email}</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Phone Number</label>
                      {isEditing ? (
                        <input
                          value={editForm.phone}
                          onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                          className="w-full px-3 py-2 border border-border rounded"
                        />
                      ) : (
                        <div className="flex items-center gap-2 p-3 bg-neutral-50 rounded-lg">
                          <Phone size={20} className="text-muted-foreground" />
                          <span>{user.phone}</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Area</label>
                      {isEditing ? (
                        <input
                          value={editForm.area}
                          onChange={(e) => setEditForm({ ...editForm, area: e.target.value })}
                          className="w-full px-3 py-2 border border-border rounded"
                        />
                      ) : (
                        <div className="flex items-center gap-2 p-3 bg-neutral-50 rounded-lg">
                          <MapPin size={20} className="text-muted-foreground" />
                          <span>{user.area}</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Interests (comma separated)</label>
                      {isEditing ? (
                        <input
                          value={editForm.interests}
                          onChange={(e) => setEditForm({ ...editForm, interests: e.target.value })}
                          className="w-full px-3 py-2 border border-border rounded"
                        />
                      ) : null}
                    </div>
                    {!isEditing ? (
                      <button onClick={startEdit} className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition">
                        Edit Profile
                      </button>
                    ) : (
                      <div className="flex gap-2">
                        <button onClick={saveEdit} className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition">
                          Save Changes
                        </button>
                        <button onClick={cancelEdit} className="px-6 py-2 bg-neutral-200 rounded-lg hover:bg-neutral-300 transition">
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-border p-6">
                  <h2 className="text-2xl font-bold mb-6">Notification Preferences</h2>
                  <div className="space-y-4">
                    {Object.entries(notifications).map(([key, value]) => (
                      <label key={key} className="flex items-center gap-3 p-3 bg-neutral-50 rounded-lg cursor-pointer">
                        <input
                          type="checkbox"
                          checked={value}
                          onChange={(e) =>
                            setNotifications({
                              ...notifications,
                              [key]: e.target.checked,
                            })
                          }
                          className="rounded border-border"
                        />
                        <span className="font-semibold capitalize">{key} Notifications</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-border p-6">
                  <h2 className="text-2xl font-bold mb-6">Interests</h2>
                  <div className="flex flex-wrap gap-2">
                    {user.interests.map((interest, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-50 text-primary rounded-full text-sm font-semibold"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-border p-6">
                  <h2 className="text-2xl font-bold mb-6">My Events</h2>
                  {myEvents.length === 0 ? (
                    <p className="text-sm text-muted-foreground">You don’t have any approved events yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {myEvents.map((evt) => (
                        <div key={evt.id} className="flex items-center justify-between gap-3 border border-border rounded p-3">
                          <div>
                            <p className="font-semibold">{evt.title}</p>
                            <p className="text-xs text-muted-foreground">{evt.date} {evt.time} • {evt.location}</p>
                          </div>
                          <button onClick={() => deleteMyEvent(evt.id)} className="px-3 py-2 bg-danger text-white rounded">Delete</button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg border border-border p-6 space-y-4">
                  <div className="text-center pb-4 border-b border-border">
                    <div className="w-16 h-16 bg-primary rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold">
                      JD
                    </div>
                    <h3 className="font-bold text-lg">{user.name}</h3>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Heart size={20} />
                      Favorite Events
                    </h4>
                    <div className="space-y-2">
                      {favoriteEvents.map((event) => (
                        <div key={event.id} className="p-2 bg-neutral-50 rounded text-sm">
                          {event.title}
                        </div>
                      ))}
                    </div>
                  </div>

                  <button onClick={handleSignOut} className="w-full px-4 py-2 bg-neutral-100 text-foreground rounded-lg hover:bg-neutral-200 transition flex items-center justify-center gap-2">
                    <LogOut size={20} />
                    Sign Out
                  </button>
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
