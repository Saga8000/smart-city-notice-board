export interface Event {
  id: string
  title: string
  description: string
  category: "Cultural" | "Official" | "Festivals" | "Health Camp" | "Emergency Alerts" | "Natural Disasters"
  location: string
  latitude: number
  longitude: number
  date: string
  time: string
  vipGuests?: string[]
  image?: string
  video?: string
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  email: string
  name: string
  phone?: string
  role: "user" | "admin"
  favoriteEvents: string[]
  notificationPreferences: {
    email: boolean
    sms: boolean
    push: boolean
  }
  area?: string
  interests?: string[]
  createdAt: string
}

export interface Notification {
  id: string
  userId: string
  eventId?: string
  title: string
  message: string
  type: "event" | "alert" | "vip" | "emergency"
  read: boolean
  createdAt: string
}
