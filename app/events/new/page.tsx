"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function NewEventPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Cultural",
    location: "",
    date: "",
    time: "",
    image: "",
  })
  useEffect(() => {
    try {
      const loggedIn = localStorage.getItem("isLoggedIn") === "true"
      if (!loggedIn) router.push("/login")
    } catch {}
  }, [router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setForm((f) => ({ ...f, image: String(reader.result || "") }))
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    let ownerEmail = ""
    let ownerPhone = ""
    try {
      ownerEmail = localStorage.getItem("userEmail") || ""
      const profileRaw = localStorage.getItem("profile")
      if (profileRaw) {
        const p = JSON.parse(profileRaw)
        ownerPhone = p?.phone || ""
      }
    } catch {}
    const newEvent = {
      id: crypto.randomUUID(),
      title: form.title,
      description: form.description,
      category: form.category as any,
      location: form.location,
      latitude: 0,
      longitude: 0,
      date: form.date,
      time: form.time,
      image: form.image,
      ownerEmail,
      ownerPhone,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: "pending",
    } as any
    try {
      const existing = JSON.parse(localStorage.getItem("pendingEvents") || "[]")
      const next = [newEvent, ...existing]
      localStorage.setItem("pendingEvents", JSON.stringify(next))
    } catch {}
    router.push("/events")
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-12">
          <div className="container-custom">
            <h1 className="text-4xl font-bold mb-2">Create Event</h1>
            <p className="text-blue-100">Submit your event for admin approval</p>
          </div>
        </section>
        <section className="py-10">
          <div className="container-custom max-w-2xl">
            <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg border border-border">
              <div>
                <label className="block text-sm font-semibold mb-2">Title</label>
                <input name="title" value={form.title} onChange={handleChange} required className="w-full px-4 py-2 border border-border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Description</label>
                <textarea name="description" value={form.description} onChange={handleChange} required rows={4} className="w-full px-4 py-2 border border-border rounded-lg" />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Category</label>
                  <select name="category" value={form.category} onChange={handleChange} className="w-full px-4 py-2 border border-border rounded-lg">
                    <option value="Cultural">Cultural</option>
                    <option value="Official">Official</option>
                    <option value="Festivals">Festivals</option>
                    <option value="Health Camp">Health Camp</option>
                    <option value="Emergency Alerts">Emergency Alerts</option>
                    <option value="Natural Disasters">Natural Disasters</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Location</label>
                  <input name="location" value={form.location} onChange={handleChange} required className="w-full px-4 py-2 border border-border rounded-lg" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Date</label>
                  <input type="date" name="date" value={form.date} onChange={handleChange} required className="w-full px-4 py-2 border border-border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Time</label>
                  <input type="time" name="time" value={form.time} onChange={handleChange} required className="w-full px-4 py-2 border border-border rounded-lg" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Image</label>
                <input type="file" accept="image/*" onChange={handleImage} className="w-full" />
                {form.image && <img src={form.image} alt="preview" className="mt-3 h-32 object-cover rounded" />}
              </div>
              <button type="submit" className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark">Submit for Approval</button>
            </form>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
