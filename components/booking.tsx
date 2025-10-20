"use client"

import type React from "react"

import { useMemo, useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar, Clock, User, CheckCircle, Sparkles } from "lucide-react"
import { gsap } from "gsap"

export function Booking() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    phone: "",
    date: "",
    time: "",
    service: "",
    barber: "",
  })
  const [error, setError] = useState<string>("")
  const [isCompleted, setIsCompleted] = useState(false)
  
  // Refs for animations
  const stepContentRef = useRef<HTMLDivElement>(null)
  const stepperRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const sparklesRef = useRef<HTMLDivElement>(null)
  const urgencyBannerRef = useRef<HTMLDivElement>(null)
  const socialProofRef = useRef<HTMLDivElement>(null)

  const services = useMemo(
    () => [
      { id: "signature-cut", name: "Corte Assinatura", price: "45€", description: "Corte de precisão com styling", badge: "Mais Popular", originalPrice: "55€" },
      { id: "fade", name: "Fade/Taper", price: "50€", description: "Fade limpo com lineup", badge: "Trending", originalPrice: "60€" },
      { id: "buzz", name: "Corte Militar", price: "30€", description: "Corte com máquina em todo o lado", badge: "Económico" },
      { id: "kids", name: "Corte Infantil (até 12 anos)", price: "35€", description: "Corte de cabelo para crianças", badge: "Família" },
      { id: "beard-trim", name: "Aparar Barba", price: "25€", description: "Modelar e aparar", badge: "Rápido" },
      { id: "hot-shave", name: "Barba com Toalha Quente", price: "40€", description: "Barba tradicional com navalha", badge: "Premium" },
      { id: "executive", name: "O Executivo", price: "85€", description: "Corte, barba e tratamento com toalha quente", badge: "VIP", originalPrice: "120€" },
      // Combo services
      { id: "cut-beard-combo", name: "Corte + Barba", price: "65€", description: "Corte Assinatura + Aparar Barba", badge: "Poupança", originalPrice: "70€" },
      { id: "fade-beard-combo", name: "Fade + Barba", price: "70€", description: "Fade/Taper + Aparar Barba", badge: "Poupança", originalPrice: "75€" },
      { id: "cut-hot-shave-combo", name: "Corte + Barba Premium", price: "80€", description: "Corte Assinatura + Barba com Toalha Quente", badge: "Melhor Valor", originalPrice: "85€" },
      { id: "fade-hot-shave-combo", name: "Fade + Barba Premium", price: "85€", description: "Fade/Taper + Barba com Toalha Quente", badge: "Melhor Valor", originalPrice: "90€" },
    ],
    []
  )

  const barbers = useMemo(
    () => [
      { id: "marcus", name: "Marcus Johnson", specialty: "Fades & Cortes Clássicos", rating: "4.9", clients: "500+", available: true },
      { id: "david", name: "David Chen", specialty: "Estilos Modernos", rating: "4.8", clients: "400+", available: true },
      { id: "james", name: "James Rodriguez", specialty: "Barbas & Cuidados", rating: "4.9", clients: "350+", available: false },
      { id: "alex", name: "Alex Thompson", specialty: "Designs & Tendências", rating: "4.7", clients: "300+", available: true },
    ],
    []
  )

  const availableTimes = useMemo(
    () => ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
    []
  )

  // Animate new persuasive elements on mount
  useEffect(() => {
    // Only run animations on client side to prevent hydration issues
    if (typeof window === 'undefined') return

    const ctx = gsap.context(() => {
      // Initial state for new elements
      gsap.set([urgencyBannerRef.current, socialProofRef.current], {
        opacity: 0,
        y: -20
      })

      // Animate urgency banner with pulsing effect
      gsap.to(urgencyBannerRef.current, {
        duration: 0.8,
        opacity: 1,
        y: 0,
        ease: "power2.out",
        delay: 0.2
      })

      // Add pulsing animation to urgency banner
      gsap.to(urgencyBannerRef.current, {
        duration: 1.5,
        scale: 1.02,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1
      })

      // Animate social proof elements
      gsap.to(socialProofRef.current, {
        duration: 0.8,
        opacity: 1,
        y: 0,
        ease: "power2.out",
        delay: 0.4
      })

      // Add floating animation to social proof icons
      if (socialProofRef.current) {
        const icons = socialProofRef.current.querySelectorAll('svg')
        icons.forEach((icon, index) => {
          gsap.to(icon, {
            duration: 2 + index * 0.5,
            y: -5,
            ease: "power1.inOut",
            yoyo: true,
            repeat: -1,
            delay: 1 + index * 0.2
          })
        })
      }

    }, [urgencyBannerRef, socialProofRef])

    return () => ctx.revert()
  }, [])

  const nextStep = () => {
    setError("")
    if (currentStep === 0 && !formData.service) {
      setError("Selecione um serviço para continuar.")
      return
    }
    if (currentStep === 1 && !formData.barber) {
      setError("Selecione um barbeiro para continuar.")
      return
    }
    if (currentStep === 2 && (!formData.date || !formData.time)) {
      setError("Escolha a data e a hora para continuar.")
      return
    }
    
    // Animate step transition
    if (typeof window !== 'undefined' && stepContentRef.current) {
      gsap.to(stepContentRef.current, {
        duration: 0.3,
        opacity: 0,
        y: -20,
        ease: "power2.out",
        onComplete: () => {
          setCurrentStep((s) => Math.min(s + 1, 3))
          // Animate new step in
          gsap.fromTo(stepContentRef.current, 
            { opacity: 0, y: 20 },
            { duration: 0.4, opacity: 1, y: 0, ease: "power2.out", delay: 0.1 }
          )
        }
      })
    }
    
    // Animate stepper progress
    if (typeof window !== 'undefined' && stepperRef.current) {
      gsap.to(stepperRef.current.children[currentStep + 1], {
        duration: 0.5,
        scale: 1.1,
        ease: "back.out(1.7)",
        yoyo: true,
        repeat: 1
      })
    }
  }

  const prevStep = () => {
    setError("")
    setCurrentStep((s) => Math.max(s - 1, 0))
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  // Enhanced animate selection feedback with badge animations
  const animateSelection = (element: HTMLElement) => {
    // Only run animations on client side
    if (typeof window === 'undefined') return

    // Animate the main element
    gsap.fromTo(element, 
      { scale: 1 },
      { 
        duration: 0.2, 
        scale: 0.95, 
        ease: "power2.out",
        yoyo: true,
        repeat: 1,
        onComplete: () => {
          gsap.to(element, {
            duration: 0.3,
            scale: 1.02,
            ease: "back.out(1.7)",
            yoyo: true,
            repeat: 1
          })
        }
      }
    )

    // Animate any badges within the element
    const badge = element.querySelector('[class*="absolute"]')
    if (badge) {
      gsap.fromTo(badge, 
        { scale: 0, rotation: -180 },
        { 
          duration: 0.4, 
          scale: 1, 
          rotation: 0,
          ease: "back.out(1.7)"
        }
      )
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (!formData.phone) {
      setError("Insira o seu número de telemóvel para confirmar a marcação.")
      return
    }
    
    // Trigger success animation
    setIsCompleted(true)
    
    // Celebration animation - only on client side
    if (typeof window !== 'undefined' && successRef.current && sparklesRef.current) {
      gsap.fromTo(successRef.current, 
        { scale: 0, opacity: 0 },
        { 
          duration: 0.6, 
          scale: 1, 
          opacity: 1, 
          ease: "back.out(1.7)",
          onComplete: () => {
            // Sparkles animation
            if (sparklesRef.current) {
              gsap.to(sparklesRef.current, {
                duration: 2,
                rotation: 360,
                ease: "power2.inOut",
                repeat: -1
              })
            }
            
            // Confetti-like effect
            if (sparklesRef.current) {
              for (let i = 0; i < 20; i++) {
                const sparkle = document.createElement('div')
                sparkle.className = 'absolute w-2 h-2 bg-secondary rounded-full'
                sparkle.style.left = Math.random() * 100 + '%'
                sparkle.style.top = Math.random() * 100 + '%'
                sparklesRef.current.appendChild(sparkle)
                
                gsap.fromTo(sparkle, 
                  { scale: 0, opacity: 1 },
                  { 
                    duration: 1.5, 
                    scale: 1.5, 
                    opacity: 0, 
                    y: -100,
                    ease: "power2.out",
                    onComplete: () => sparkle.remove()
                  }
                )
              }
            }
          }
        }
      )
    }
    
    console.log("Booking submitted:", formData)
    
    // Show success message after animation
    setTimeout(() => {
      alert("🎉 Obrigado! Vamos confirmar a sua marcação por SMS.")
    }, 1000)
  }

  return (
    <section id="booking" className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <div ref={urgencyBannerRef} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 mb-6">
            <Clock className="h-4 w-4 text-red-500" />
            <span className="text-sm font-medium text-red-500">⚡ Últimos horários disponíveis hoje!</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Marque o Seu Agendamento</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed mb-4">
            Pronto para um corte fresco? <strong className="text-foreground">Mais de 2.000 clientes satisfeitos</strong> já confiaram em nós. 
            Marque o seu agendamento online ou ligue-nos para{" "}
            <a href="tel:+351912345678" className="text-secondary hover:underline font-semibold">
              +351 912 345 678
            </a>
          </p>
          <div ref={socialProofRef} className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <User className="h-4 w-4 text-secondary" />
              <span>12 pessoas marcaram hoje</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4 text-secondary" />
              <span>Profissionais Certificados</span>
            </div>
          </div>
        </div>

        <Card className="border-border relative overflow-hidden">
          <CardHeader>
            <CardTitle className="text-2xl">Marque a Sua Visita</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div ref={stepperRef} className="grid grid-cols-4 gap-2 text-sm">
                {["Serviço", "Profissional", "Data & Hora", "Contacto"].map((label, idx) => (
                  <div
                    key={label}
                    className={`rounded-md border p-3 text-center transition-all duration-300 flex items-center justify-between ${
                      idx === currentStep
                        ? "bg-secondary/10 border-secondary/30 text-foreground"
                        : idx < currentStep
                        ? "bg-muted border-border text-foreground"
                        : "bg-card border-border text-muted-foreground"
                    }`}
                  >
                    <span className="flex-1">{label}</span>
                    {idx < currentStep && <CheckCircle className="h-4 w-4 text-secondary ml-2" />}
                  </div>
                ))}
              </div>

              {error && <div className="text-sm text-destructive">{error}</div>}

              <div ref={stepContentRef}>
                {currentStep === 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {services.map((s) => (
                      <button
                        type="button"
                        key={s.id}
                        onClick={(e) => {
                          setFormData((p) => ({ ...p, service: s.id }))
                          animateSelection(e.currentTarget)
                        }}
                        className={`text-left rounded-lg border p-4 transition-all duration-300 hover:scale-105 relative ${
                          formData.service === s.id ? "border-secondary bg-secondary/10 scale-105" : "border-border hover:bg-muted"
                        }`}
                      >
                        {s.badge && (
                          <div className={`absolute -top-2 -right-2 px-2 py-1 rounded-full text-xs font-bold ${
                            s.badge === 'Mais Popular' ? 'bg-red-500 text-white' :
                            s.badge === 'Trending' ? 'bg-blue-500 text-white' :
                            s.badge === 'VIP' ? 'bg-purple-500 text-white' :
                            s.badge === 'Poupança' || s.badge === 'Melhor Valor' ? 'bg-green-500 text-white' :
                            'bg-secondary text-secondary-foreground'
                          }`}>
                            {s.badge}
                          </div>
                        )}
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-semibold">{s.name}</div>
                          <div className="text-right">
                            <div className="text-secondary font-bold text-lg">{s.price}</div>
                            {s.originalPrice && (
                              <div className="text-xs text-muted-foreground line-through">{s.originalPrice}</div>
                            )}
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">{s.description}</div>
                        {s.originalPrice && (
                          <div className="mt-2 text-xs text-green-600 font-medium">
                            💰 Poupa {parseInt(s.originalPrice) - parseInt(s.price)}€ hoje!
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {barbers.map((b) => (
                      <button
                        type="button"
                        key={b.id}
                        onClick={(e) => {
                          if (b.available) {
                            setFormData((p) => ({ ...p, barber: b.id }))
                            animateSelection(e.currentTarget)
                          }
                        }}
                        disabled={!b.available}
                        className={`rounded-lg border p-4 text-left transition-all duration-300 hover:scale-105 relative ${
                          !b.available ? "opacity-50 cursor-not-allowed border-muted" :
                          formData.barber === b.id ? "border-secondary bg-secondary/10 scale-105" : "border-border hover:bg-muted"
                        }`}
                      >
                        {!b.available && (
                          <div className="absolute top-2 right-2 px-2 py-1 bg-red-500 text-white text-xs rounded-full">
                            Indisponível
                          </div>
                        )}
                        <div className="font-semibold text-lg mb-2">{b.name}</div>
                        <div className="text-sm text-muted-foreground mb-2">{b.specialty}</div>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-1">
                            <span className="text-yellow-500">⭐</span>
                            <span className="font-medium">{b.rating}</span>
                          </div>
                          <div className="text-muted-foreground">{b.clients} clientes</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

              {currentStep === 2 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="date">Data *</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="date"
                        name="date"
                        type="date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="time">Hora *</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {availableTimes.map((t) => (
                        <button
                          type="button"
                          key={t}
                          onClick={(e) => {
                            setFormData((p) => ({ ...p, time: t }))
                            animateSelection(e.currentTarget)
                          }}
                          className={`rounded-md border px-3 py-2 text-sm transition-all duration-300 hover:scale-105 ${
                            formData.time === t ? "border-secondary bg-secondary/10 scale-105" : "border-border hover:bg-muted"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4">
                  <div className="rounded-lg border border-border p-4 bg-card">
                    <div className="font-semibold mb-2">Resumo</div>
                    <div className="text-sm text-muted-foreground">
                      <div>Serviço: {services.find((s) => s.id === formData.service)?.name || "—"}</div>
                      <div>Profissional: {barbers.find((b) => b.id === formData.barber)?.name || "—"}</div>
                      <div>Data: {formData.date || "—"}</div>
                      <div>Hora: {formData.time || "—"}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Telemóvel *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+351 912 345 678"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      aria-label="Insira o seu número de telemóvel"
                    />
                  </div>
                </div>
              )}
              </div>

              {/* Success Animation */}
              {isCompleted && (
                <div ref={successRef} className="absolute inset-0 bg-background/95 backdrop-blur-sm flex items-center justify-center z-30">
                  <div className="text-center">
                    <div ref={sparklesRef} className="relative mb-4">
                      <Sparkles className="h-16 w-16 text-secondary mx-auto" />
                    </div>
                    <h3 className="text-2xl font-bold text-secondary mb-2">Marcação Confirmada!</h3>
                    <p className="text-muted-foreground">Vamos enviar-lhe um SMS de confirmação.</p>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-3">
                <Button type="button" variant="outline" onClick={prevStep} disabled={currentStep === 0}>
                  Anterior
                </Button>
                {currentStep < 3 ? (
                  <Button type="button" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground" onClick={nextStep}>
                    {currentStep === 0 ? "Escolher Profissional →" : 
                     currentStep === 1 ? "Selecionar Data →" : 
                     "Finalizar Agendamento →"}
                  </Button>
                ) : (
                  <Button type="submit" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg font-bold relative overflow-hidden">
                    <span className="relative z-10">🎯 Confirmar Agendamento Agora</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-shimmer"></div>
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div>
            <Clock className="h-8 w-8 text-secondary mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Horários</h3>
            <p className="text-sm text-muted-foreground">
              Seg-Sex: 9h - 19h
              <br />
              Sáb: 9h - 18h
              <br />
              Dom: 10h - 16h
            </p>
          </div>
          <div>
            <User className="h-8 w-8 text-secondary mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Localização</h3>
            <p className="text-sm text-muted-foreground">
              Rua Principal, 123
              <br />
              Centro da Cidade
              <br />
              Lisboa, Portugal
            </p>
          </div>
          <div>
            <Calendar className="h-8 w-8 text-secondary mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Contacto</h3>
            <p className="text-sm text-muted-foreground">
              <a href="tel:+351912345678" className="hover:text-secondary transition-colors">
                +351 912 345 678
              </a>
              <br />
              <a href="mailto:info@gbbarbershop.com" className="hover:text-secondary transition-colors">
                info@gbbarbershop.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
