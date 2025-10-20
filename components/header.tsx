"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Scissors } from "lucide-react"
import { gsap } from "gsap"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isClient, setIsClient] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // Only run animations on client side to prevent hydration issues
    if (typeof window === 'undefined') return

    const ctx = gsap.context(() => {
      // Create timeline for sequential animations
      const tl = gsap.timeline()

      // First animate header
      if (headerRef.current) {
        tl.fromTo(headerRef.current, 
          { y: -100, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
        )
      }

      // Then animate urgency banner after header completes
      const urgencyBanner = document.querySelector('[class*="bg-red-500"]')
      if (urgencyBanner) {
        // Wait for header to finish, then animate banner
        tl.fromTo(urgencyBanner, 
          { y: -50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          "+=0.1" // Start 0.1s after header animation ends
        )
        
        // Add pulsing animation after banner appears
        tl.to(urgencyBanner, {
          duration: 2,
          scale: 1.02,
          ease: "power1.inOut",
          yoyo: true,
          repeat: -1
        }, "-=0.2")
      }
    })

    return () => ctx.revert()
  }, [])

  // Set client-side flag after hydration
  useEffect(() => {
    setIsClient(true)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  return (
    <>
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Scissors className="h-6 w-6 text-secondary" />
            <span className="text-xl font-bold">Gb barbershop</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("work")} className="text-sm hover:text-secondary transition-colors">
              Os Nossos Trabalhos
            </button>
            <button onClick={() => scrollToSection("team")} className="text-sm hover:text-secondary transition-colors">
              Equipa
            </button>
            <button
              onClick={() => scrollToSection("reviews")}
              className="text-sm hover:text-secondary transition-colors"
            >
              Avaliações
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="text-sm hover:text-secondary transition-colors"
            >
              Preços
            </button>
            <Button
              onClick={() => scrollToSection("booking")}
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
            >
              Marcar Agora
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2" aria-label="Toggle menu">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pt-4 pb-2 flex flex-col gap-4">
            <button
              onClick={() => scrollToSection("work")}
              className="text-left py-2 hover:text-secondary transition-colors"
            >
              Os Nossos Trabalhos
            </button>
            <button
              onClick={() => scrollToSection("team")}
              className="text-left py-2 hover:text-secondary transition-colors"
            >
              Equipa
            </button>
            <button
              onClick={() => scrollToSection("reviews")}
              className="text-left py-2 hover:text-secondary transition-colors"
            >
              Avaliações
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="text-left py-2 hover:text-secondary transition-colors"
            >
              Preços
            </button>
            <Button
              onClick={() => scrollToSection("booking")}
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground w-full"
            >
              Marcar Agora
            </Button>
          </nav>
        )}
      </div>
    </header>
    
    {/* Urgency Banner - Client Side Only */}
    {isClient && (
      <div className="fixed top-16 left-0 right-0 z-50 bg-red-500 text-white text-center py-2 text-sm font-medium">
        🔥 OFERTA LIMITADA: 20% desconto em todos os serviços hoje! 
        <a href="#booking" className="underline ml-2 font-bold">Marcar Agora →</a>
      </div>
    )}
    </>
  )
}
