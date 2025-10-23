"use client"

import { useEffect, useRef } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import FeaturedEvents from "@/components/featured-events"
import UpcomingEvents from "@/components/upcoming-events"
import Footer from "@/components/footer"

export default function Home() {
  const sections = useRef<(HTMLDivElement | null)[]>([])
  const observer = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    // Initialize intersection observer for scroll animations
    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0", "translate-x-0")
            entry.target.classList.remove("opacity-0")
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "-50px 0px -50px 0px",
      }
    )

    // Observe each section
    sections.current.forEach((section) => {
      if (section) observer.current?.observe(section)
    })

    return () => {
      if (observer.current) {
        sections.current.forEach((section) => {
          if (section) observer.current?.unobserve(section)
        })
      }
    }
  }, [])

  const addToRefs = (el: HTMLDivElement | null, index: number) => {
    if (el && !sections.current.includes(el)) {
      sections.current[index] = el
    }
  }

  // Animation variants for different sections
  const sectionVariants = [
    { initial: "opacity-0 translate-y-10", animate: "opacity-100 translate-y-0" },
    { initial: "opacity-0 -translate-x-10", animate: "opacity-100 translate-x-0" },
    { initial: "opacity-0 translate-x-10", animate: "opacity-100 translate-x-0" },
    { initial: "opacity-0 -translate-y-10", animate: "opacity-100 translate-y-0" },
  ]

  return (
    <main className="min-h-screen">
      <div 
        ref={(el) => addToRefs(el, 0)}
        className={`transition-all duration-1000 ease-out ${sectionVariants[0].initial}`}
      >
        <Header />
      </div>
      
      <div 
        ref={(el) => addToRefs(el, 1)}
        className={`transition-all duration-1000 delay-200 ease-out ${sectionVariants[1].initial}`}
      >
        <Hero />
      </div>
      
      <div 
        ref={(el) => addToRefs(el, 2)}
        className={`transition-all duration-1000 delay-300 ease-out ${sectionVariants[2].initial}`}
      >
        <FeaturedEvents />
      </div>
      
      <div 
        ref={(el) => addToRefs(el, 3)}
        className={`transition-all duration-1000 delay-500 ease-out ${sectionVariants[3].initial}`}
      >
        <UpcomingEvents />
      </div>
      
      <div 
        ref={(el) => addToRefs(el, 4)}
        className={`transition-all duration-1000 delay-700 ease-out ${sectionVariants[0].initial}`}
      >
        <Footer />
      </div>
      
      {/* Add floating particles animation */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-primary/20"
            style={{
              width: `${Math.random() * 10 + 5}px`,
              height: `${Math.random() * 10 + 5}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 10 + 10}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: Math.random() * 0.5 + 0.1,
            }}
          />
        ))}
      </div>
    </main>
  )
}
