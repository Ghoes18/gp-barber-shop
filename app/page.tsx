import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Portfolio } from "@/components/portfolio"
import { Team } from "@/components/team"
import { Reviews } from "@/components/reviews"
import { Pricing } from "@/components/pricing"
import { Booking } from "@/components/booking"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Portfolio />
      <Team />
      <Reviews />
      <Pricing />
      <Booking />
      <Footer />
    </main>
  )
}
