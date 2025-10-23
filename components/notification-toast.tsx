"use client"

import { useState, useEffect } from "react"
import { X, AlertCircle, Zap, Heart, Info } from "lucide-react"

interface NotificationToastProps {
  id: string
  title: string
  message: string
  type: "event" | "alert" | "vip" | "info"
  duration?: number
  onClose: (id: string) => void
}

export function NotificationToast({ id, title, message, type, duration = 5000, onClose }: NotificationToastProps) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      onClose(id)
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, id, onClose])

  if (!isVisible) return null

  const bgColor =
    type === "alert"
      ? "bg-red-50 border-red-200"
      : type === "vip"
        ? "bg-orange-50 border-orange-200"
        : type === "event"
          ? "bg-blue-50 border-blue-200"
          : "bg-neutral-50 border-border"

  const iconColor =
    type === "alert"
      ? "text-danger"
      : type === "vip"
        ? "text-accent"
        : type === "event"
          ? "text-primary"
          : "text-muted-foreground"

  const Icon = type === "alert" ? AlertCircle : type === "vip" ? Zap : type === "event" ? Heart : Info

  return (
    <div
      className={`fixed bottom-4 right-4 max-w-sm p-4 rounded-lg border ${bgColor} shadow-lg animate-in slide-in-from-bottom-4 z-50`}
    >
      <div className="flex gap-3">
        <Icon className={`${iconColor} flex-shrink-0`} size={24} />
        <div className="flex-1">
          <h4 className="font-bold text-sm">{title}</h4>
          <p className="text-xs text-muted-foreground mt-1">{message}</p>
        </div>
        <button
          onClick={() => {
            setIsVisible(false)
            onClose(id)
          }}
          className="flex-shrink-0 text-muted-foreground hover:text-foreground"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  )
}
