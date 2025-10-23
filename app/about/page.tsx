"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-12">
          <div className="container-custom">
            <h1 className="text-4xl font-bold mb-2">About Smart City Digital Notice Board</h1>
            <p className="text-blue-100">Connecting citizens with real-time city updates and events</p>
          </div>
        </section>

        <section className="py-12">
          <div className="container-custom space-y-10">
            <div className="grid lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-lg border border-border p-6">
                  <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    The Smart City Digital Notice Board is designed to keep residents informed about city-wide
                    announcements, cultural events, health camps, emergency alerts, and more. Our goal is to provide
                    a centralized, accessible, and real-time information platform for every citizen.
                  </p>
                </div>

                <div className="bg-white rounded-lg border border-border p-6">
                  <h2 className="text-2xl font-bold mb-4">Key Features</h2>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Real-time event listings with categories and filters</li>
                    <li>Detailed event pages with schedules, locations, and VIP indicators</li>
                    <li>Admin moderation workflow for community-submitted events</li>
                    <li>Email and SMS notifications for important updates</li>
                    <li>User profiles with personalized interests</li>
                  </ul>
                </div>

                <div className="bg-white rounded-lg border border-border p-6">
                  <h2 className="text-2xl font-bold mb-4">Contact</h2>
                  <p className="text-muted-foreground">For feedback or support, please reach out at:</p>
                  <p className="mt-2 font-semibold">support@smartcity.gov</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-lg border border-border p-6">
                  <h3 className="font-bold mb-2">Version</h3>
                  <p className="text-sm text-muted-foreground">v0.1.0</p>
                </div>
                <div className="bg-white rounded-lg border border-border p-6">
                  <h3 className="font-bold mb-2">Tech Stack</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>Next.js (App Router)</li>
                    <li>React</li>
                    <li>Tailwind CSS</li>
                    <li>TypeScript</li>
                  </ul>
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
