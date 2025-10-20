"use client"

import { Button } from "@/components/ui/button"
import { Scissors } from "lucide-react"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"

export function Hero() {
  const badgeRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const descriptionRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Only run animations on client side to prevent hydration issues
    if (typeof window === 'undefined') return

    const ctx = gsap.context(() => {
      // Initial state - hide all elements
      gsap.set([badgeRef.current, titleRef.current, descriptionRef.current, buttonsRef.current, statsRef.current], {
        opacity: 0,
        y: 50
      })

      // Create timeline for sequential animations
      const tl = gsap.timeline({ delay: 0.5 })

      tl.to(badgeRef.current, {
        duration: 0.8,
        opacity: 1,
        y: 0,
        ease: "power2.out"
      })
      .to(titleRef.current, {
        duration: 1,
        opacity: 1,
        y: 0,
        ease: "power2.out"
      }, "-=0.4")
      .to(descriptionRef.current, {
        duration: 0.8,
        opacity: 1,
        y: 0,
        ease: "power2.out"
      }, "-=0.6")
      .to(buttonsRef.current, {
        duration: 0.8,
        opacity: 1,
        y: 0,
        ease: "power2.out"
      }, "-=0.4")
      .to(statsRef.current, {
        duration: 1,
        opacity: 1,
        y: 0,
        ease: "power2.out"
      }, "-=0.2")

    }, [badgeRef, titleRef, descriptionRef, buttonsRef, statsRef])

    return () => ctx.revert()
  }, [])

  const scrollToBooking = () => {
    const element = document.getElementById("booking")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="relative z-10 container mx-auto text-center max-w-4xl">
        <div ref={badgeRef} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-6">
          <Scissors className="h-4 w-4 text-secondary" />
          <span className="text-sm font-medium text-secondary">Barbearia Premium</span>
        </div>

        <h1 ref={titleRef} className="text-5xl md:text-7xl font-bold mb-6 text-balance tracking-tight">
          O Seu Estilo,
          <br />
          <span className="text-secondary">A Nossa Arte</span>
        </h1>

        <p ref={descriptionRef} className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty leading-relaxed">
          Cortes modernos, fade impecável e barba alinhada. <strong className="text-foreground">Transforme o seu visual</strong> com quem entende de estilo.
        </p>

        <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-base font-semibold btn-animate"
            onClick={scrollToBooking}
          >
            🚀 Marcar Agora - Últimos Horários!
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 bg-transparent btn-animate"
            onClick={() => {
              const element = document.getElementById("work")
              if (element) element.scrollIntoView({ behavior: "smooth" })
            }}
          >
            Ver Trabalhos
          </Button>
        </div>

        <div ref={statsRef} className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
          <div className="p-4 rounded-xl bg-card border border-border">
            <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">3+</div>
            <div className="text-sm text-muted-foreground">Anos de Experiência</div>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border">
            <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">2K+</div>
            <div className="text-sm text-muted-foreground">Clientes Satisfeitos</div>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border">
            <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">4.9</div>
            <div className="text-sm text-muted-foreground">Avaliação Google</div>
          </div>
        </div>
      </div>
    </section>
  )
}
