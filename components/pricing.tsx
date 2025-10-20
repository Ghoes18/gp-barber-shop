import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

const services = [
  {
    category: "Cortes de Cabelo",
    items: [
      { name: "Corte Assinatura", price: "45€", description: "Corte de precisão com styling" },
      { name: "Fade/Taper", price: "50€", description: "Fade limpo com lineup" },
      { name: "Corte Militar", price: "30€", description: "Corte com máquina em todo o lado" },
      { name: "Corte Infantil (até 12 anos)", price: "35€", description: "Corte de cabelo para crianças" },
    ],
  },
  {
    category: "Cuidados Pessoais",
    items: [
      { name: "Aparar Barba", price: "25€", description: "Modelar e aparar" },
      { name: "Barba com Toalha Quente", price: "40€", description: "Barba tradicional com navalha" },
      { name: "Barba e Bigode", price: "35€", description: "Cuidados faciais completos" },
    ],
  },
  {
    category: "Serviços Premium",
    items: [
      { name: "O Executivo", price: "85€", description: "Corte, barba e tratamento com toalha quente" },
      { name: "Coloração de Cabelo", price: "60€+", description: "Serviço de coloração profissional" },
      { name: "Tratamento do Couro Cabeludo", price: "30€", description: "Massagem relaxante e tratamento do couro cabeludo" },
    ],
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Serviços e Preços</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Preços transparentes para serviços premium. Todos os serviços incluem consultoria e produtos de acabamento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card key={index} className="border-border">
              <CardHeader>
                <CardTitle className="text-2xl">{service.category}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {service.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="pb-4 border-b border-border last:border-0 last:pb-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-semibold">{item.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                      </div>
                      <span className="font-bold text-secondary ml-4">{item.price}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 max-w-3xl mx-auto">
          <Card className="bg-secondary/10 border-secondary/20">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-4">O que está incluído</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  "Consultoria profissional",
                  "Produtos premium",
                  "Serviço de toalha quente",
                  "Bebida gratuita",
                  "Produtos de styling",
                  "Conselhos de cuidados",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-secondary flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
