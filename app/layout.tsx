"use client"

import { useEffect, useState } from "react"
import { Geist } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const geistSans = Geist({ subsets: ["latin"] })

function ClientLayout({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    document.body.classList.add('animate-fade-in')
    
    return () => {
      document.body.classList.remove('animate-fade-in')
    }
  }, [])

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="relative z-10">
      {children}
      
      {/* Global neon effects */}
      <style jsx global>{`
        /* Enhanced text visibility */
        body {
          color: #111111;
          text-shadow: 0 1px 1px rgba(0, 0, 0, 0.1);
          -webkit-font-smoothing: antialiased;
        }
        
        h1, h2, h3, h4, h5, h6 {
          color: #000000;
          text-shadow: 
            0 1px 2px rgba(0, 0, 0, 0.1);
          letter-spacing: 0.03em;
          font-weight: 700;
        }
        
        /* Enhanced link and button visibility */
        a, button {
          transition: all 0.3s ease;
          position: relative;
        }
        
        a:hover, button:hover {
          text-shadow: 
            0 0 5px #fff,
            0 0 10px rgba(0, 240, 255, 0.8),
            0 0 20px rgba(0, 240, 255, 0.6);
          transform: translateY(-1px);
        }
        
        /* Neon text effect */
        .neon-text {
          color: #000000;
          text-shadow: 
            0 0 5px rgba(0, 0, 0, 0.2),
            0 0 10px rgba(0, 168, 255, 0.5),
            0 0 20px rgba(0, 168, 255, 0.3);
          animation: neonGlow 2s ease-in-out infinite alternate;
          font-weight: 800;
        }
        
        /* Floating animation */
        .animate-float {
          animation: float 6s ease-in-out infinite;
          filter: drop-shadow(0 0 8px rgba(0, 240, 255, 0.6));
        }
        
        @keyframes float {
          0%, 100% { 
            transform: translateY(0) scale(1);
            filter: drop-shadow(0 0 8px rgba(0, 240, 255, 0.8));
          }
          50% { 
            transform: translateY(-15px) scale(1.02);
            filter: drop-shadow(0 0 12px rgba(0, 240, 255, 1));
          }
        }
        
        /* Fade in animation */
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
        
        @keyframes fadeIn {
          from { 
            opacity: 0;
            transform: translateY(10px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* Card glow effect */
        .card-glow {
          position: relative;
          z-index: 1;
        }
        
        .card-glow::before {
          content: '';
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          background: linear-gradient(45deg, #00f0ff, #7d00ff, #ff00ff, #00f0ff);
          background-size: 400%;
          z-index: -1;
          border-radius: inherit;
          opacity: 0.7;
          filter: blur(8px);
          animation: glow 8s linear infinite;
        }
        
        @keyframes glow {
          0% { background-position: 0% 50%; }
          100% { background-position: 400% 50%; }
        }
      `}</style>
    </div>
  )
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <title>Smart City Notice Board</title>
        <meta name="description" content="Digital notice board for smart city events and alerts" />
      </head>
      <body className={`${geistSans.className} bg-background text-foreground min-h-screen relative overflow-x-hidden`}>
        {/* Animated background elements */}
        <div className="fixed inset-0 -z-10 overflow-hidden opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background"></div>
        </div>
        
        <ClientLayout>
          {children}
        </ClientLayout>
        
        {/* Toast Notifications */}
        <Toaster />
      </body>
    </html>
  )
}
