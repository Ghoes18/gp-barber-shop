"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Scissors, Award } from "lucide-react"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const teamMembers = [
  {
    name: "Marcus Johnson",
    role: "Barbeiro Mestre e Proprietário",
    image: "/professional-barber-portrait-male.jpg",
    experience: "15 anos",
    specialty: "Cortes clássicos e fades",
  },
  {
    name: "David Chen",
    role: "Barbeiro Sénior",
    image: "/professional-barber-portrait-asian-male.jpg",
    experience: "10 anos",
    specialty: "Estilos modernos e coloração",
  },
  {
    name: "James Rodriguez",
    role: "Barbeiro Estilista",
    image: "/professional-barber-portrait-latino-male.jpg",
    experience: "8 anos",
    specialty: "Cuidados da barba e barbas",
  },
  {
    name: "Alex Thompson",
    role: "Barbeiro",
    image: "/professional-barber-portrait-young-male.jpg",
    experience: "5 anos",
    specialty: "Cortes trendy e designs",
  },
]

export function Team() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    // Only run animations on client side to prevent hydration issues
    if (typeof window === 'undefined') return

    const ctx = gsap.context(() => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

      // Initial state: subtle fade-up, no 3D
      gsap.set(cardsRef.current, {
        opacity: 0,
        y: prefersReduced ? 0 : 24,
      })

      // Scroll reveal: clean staggered fade-up
      gsap.to(cardsRef.current, {
        duration: prefersReduced ? 0 : 0.6,
        opacity: 1,
        y: 0,
        ease: "power2.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      })

    }, [sectionRef, cardsRef])

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="team" className="py-24 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Conheça a Equipa</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Os nossos barbeiros especializados trazem décadas de experiência combinada e paixão pela arte para cada agendamento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={index} ref={(el) => { if (el) { cardsRef.current[index] = el } }} className="overflow-hidden border-border group transition-transform will-change-transform hover:-translate-y-1 duration-300">
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-semibold text-xl mb-1">{member.name}</h3>
                <p className="text-secondary text-sm mb-4">{member.role}</p>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-secondary" />
                    <span>{member.experience} de experiência</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Scissors className="h-4 w-4 text-secondary" />
                    <span>{member.specialty}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
