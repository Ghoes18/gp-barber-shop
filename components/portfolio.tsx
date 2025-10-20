"use client"

import { Card } from "@/components/ui/card"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const portfolioItems = [
  {
    title: "Fade Clássico",
    image: "/professional-fade-haircut-barbershop.jpg",
    category: "Cortes Assinatura",
  },
  {
    title: "Escultura da Barba",
    image: "/professional-beard-trim-grooming.jpg",
    category: "Cuidados Pessoais",
  },
  {
    title: "Pompadour Moderno",
    image: "/pompadour-hairstyle-professional.jpg",
    category: "Cortes Assinatura",
  },
  {
    title: "Barba com Toalha Quente",
    image: "/traditional-hot-towel-shave-barbershop.jpg",
    category: "Serviços Premium",
  },
  {
    title: "Corte Texturizado",
    image: "/textured-crop-haircut-modern.jpg",
    category: "Cortes Assinatura",
  },
  {
    title: "Line Up",
    image: "/sharp-hairline-lineup-barbershop.jpg",
    category: "Cuidados Pessoais",
  },
]

export function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    // Only run animations on client side to prevent hydration issues
    if (typeof window === 'undefined') return

    const ctx = gsap.context(() => {
      // Set initial state for cards
      gsap.set(cardsRef.current, {
        opacity: 0,
        y: 100,
        scale: 0.8
      })

      // Animate cards on scroll
      gsap.to(cardsRef.current, {
        duration: 0.8,
        opacity: 1,
        y: 0,
        scale: 1,
        ease: "power2.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      })

      // Add hover animations to cards
      cardsRef.current.forEach((card) => {
        if (card) {
          const hoverTl = gsap.timeline({ paused: true })
          
          hoverTl.to(card, {
            duration: 0.3,
            scale: 1.05,
            ease: "power2.out"
          })

          card.addEventListener("mouseenter", () => hoverTl.play())
          card.addEventListener("mouseleave", () => hoverTl.reverse())
        }
      })

    }, [sectionRef, cardsRef])

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="work" className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Os Nossos Trabalhos</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Cada corte conta uma história. Navegue pelo nosso portfólio de cortes de precisão, estilos clássicos e transformações modernas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => (
            <Card key={index} ref={(el) => { if (el) { cardsRef.current[index] = el } }} className="overflow-hidden group cursor-pointer border-border">
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="text-secondary text-sm mb-1">{item.category}</div>
                  <h3 className="text-white font-semibold text-xl">{item.title}</h3>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
