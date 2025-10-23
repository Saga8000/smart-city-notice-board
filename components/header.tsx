"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Calendar, Bell, MapPin, HelpCircle, Menu, X, CheckCircle, AlertCircle } from "lucide-react"
import { toast } from "@/hooks/use-toast"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [loggedIn, setLoggedIn] = useState(false)
  const [role, setRole] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    try {
      setLoggedIn(localStorage.getItem("isLoggedIn") === "true")
      setRole(localStorage.getItem("role"))
    } catch {}
  }, [])

  const handleSignOut = () => {
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("userRole")
    setLoggedIn(false)
    setRole(null)
    
    toast({
      title: "Successfully signed out",
      description: "You have been signed out successfully.",
      variant: "default",
      icon: <CheckCircle className="h-5 w-5 text-green-500" />
    })
    
    router.push("/")
  }
  
  const handleLoginClick = (e: React.MouseEvent) => {
    e.preventDefault()
    toast({
      title: "Redirecting to login",
      description: "Please wait while we take you to the login page...",
      variant: "default",
    })
    router.push("/login")
  }
  
  const handleSignUpClick = (e: React.MouseEvent) => {
    e.preventDefault()
    toast({
      title: "Creating your account",
      description: "Redirecting to the signup page...",
      variant: "default",
    })
    router.push("/signup")
  }
  
  const handleCreateEventClick = (e: React.MouseEvent) => {
    if (!loggedIn) {
      e.preventDefault()
      toast({
        title: "Authentication required",
        description: "You need to be logged in to create an event.",
        variant: "destructive",
        icon: <AlertCircle className="h-5 w-5" />,
        action: (
          <button 
            onClick={() => router.push("/login")}
            className="px-3 py-1 bg-primary text-white rounded-md text-sm hover:bg-primary/90 transition-colors"
          >
            Login
          </button>
        )
      })
    } else {
      toast({
        title: "Create New Event",
        description: "Preparing the event creation form...",
        variant: "default"
      })
    }
  }

  return (
    <header className="bg-white border-b border-border sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SC</span>
            </div>
            <span className="font-bold text-lg hidden sm:inline">Smart City</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <div className="relative group">
              <Link 
                href="/events" 
                className="relative z-10 px-3 py-1.5 text-foreground hover:text-primary transition-all duration-300 transform hover:scale-110 inline-flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span className="relative z-10">Events</span>
                <span className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="absolute -inset-0.5 bg-gradient-to-r from-primary via-purple-500 to-blue-500 rounded-md opacity-0 group-hover:opacity-70 blur transition-all duration-300 group-hover:duration-200"></span>
              </Link>
            </div>
            <Link href="/alerts" className="text-foreground hover:text-primary transition flex items-center gap-2 px-3 py-1.5">
              <Bell className="w-4 h-4" />
              <span>Alerts</span>
            </Link>
            <Link href="/map" className="text-foreground hover:text-primary transition flex items-center gap-2 px-3 py-1.5">
              <MapPin className="w-4 h-4" />
              <span>Map</span>
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition flex items-center gap-2 px-3 py-1.5">
              <HelpCircle className="w-4 h-4" />
              <span>About</span>
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {loggedIn ? (
              <>
                <Link
                  href="/events/new"
                  onClick={handleCreateEventClick}
                  className="px-4 py-2 text-foreground hover:text-primary rounded-lg transition"
                >
                  Create Event
                </Link>
                {role === "admin" && (
                  <Link
                    href="/admin"
                    className="px-4 py-2 text-primary hover:bg-primary hover:text-white rounded-lg transition"
                  >
                    Admin
                  </Link>
                )}
                <Link
                  href="/profile"
                  className="px-4 py-2 text-primary hover:bg-primary hover:text-white rounded-lg transition"
                >
                  Profile
                </Link>
                <button
                  onClick={handleSignOut}
                  className="px-4 py-2 bg-neutral-100 text-foreground rounded-lg hover:bg-neutral-200 transition"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={handleLoginClick}
                  className="px-4 py-2 text-primary hover:bg-primary hover:text-white rounded-lg transition"
                >
                  Login
                </Link>
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-purple-500 to-blue-500 rounded-lg opacity-70 group-hover:opacity-100 blur transition-all duration-300 group-hover:duration-200 animate-tilt"></div>
                  <Link
                    href="/signup"
                    onClick={handleSignUpClick}
                    className="relative px-6 py-2.5 bg-primary text-white rounded-lg leading-none flex items-center font-medium group-hover:bg-primary/90 transition-all duration-300"
                  >
                    <span className="text-white font-semibold">Create Account</span>
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
              </>
            )}
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-4">
            <div className="relative group w-full">
              <Link 
                href="/events" 
                className="relative z-10 px-3 py-2.5 -ml-3 text-foreground hover:text-primary transition-all duration-300 transform hover:scale-[1.02] inline-flex items-center gap-3 w-full"
              >
                <Calendar className="w-5 h-5" />
                <span className="relative z-10">Events</span>
                <span className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </Link>
            </div>
            <Link href="/alerts" className="text-foreground hover:text-primary flex items-center gap-3 px-3 py-2.5 -ml-3 hover:bg-primary/5 rounded-md transition-colors">
              <Bell className="w-5 h-5" />
              <span>Alerts</span>
            </Link>
            <Link href="/map" className="text-foreground hover:text-primary flex items-center gap-3 px-3 py-2.5 -ml-3 hover:bg-primary/5 rounded-md transition-colors">
              <MapPin className="w-5 h-5" />
              <span>Map</span>
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary flex items-center gap-3 px-3 py-2.5 -ml-3 hover:bg-primary/5 rounded-md transition-colors">
              <HelpCircle className="w-5 h-5" />
              <span>About</span>
            </Link>
            <div className="flex gap-2 pt-2">
              {loggedIn ? (
                <>
                  <Link
                    href="/events/new"
                    className="flex-1 px-4 py-2 text-center text-foreground border border-border rounded-lg"
                  >
                    Create Event
                  </Link>
                  {role === "admin" && (
                    <Link
                      href="/admin"
                      className="flex-1 px-4 py-2 text-center text-primary border border-primary rounded-lg"
                    >
                      Admin
                    </Link>
                  )}
                  <Link
                    href="/profile"
                    className="flex-1 px-4 py-2 text-center text-primary border border-primary rounded-lg"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="flex-1 px-4 py-2 text-center bg-neutral-100 text-foreground rounded-lg"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="flex-1 px-4 py-2 text-center text-primary border border-primary rounded-lg"
                  >
                    Login
                  </Link>
                  <Link href="/signup" className="flex-1 px-4 py-2 text-center bg-primary text-white rounded-lg">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
