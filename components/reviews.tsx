import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const reviews = [
  {
    name: "Michael Stevens",
    rating: 5,
    text: "Melhor barbearia da cidade! O Marcus deu-me o fade mais limpo que alguma vez tive. A atenção ao detalhe é incomparável.",
    date: "há 2 semanas",
  },
  {
    name: "Robert Martinez",
    rating: 5,
    text: "Venho aqui há 3 anos. Qualidade consistente, serviço profissional e excelente ambiente. Recomendo vivamente!",
    date: "há 1 mês",
  },
  {
    name: "Chris Anderson",
    rating: 5,
    text: "O David é um mestre na sua arte. Ele sempre sabe exatamente o que preciso e entrega sempre. Vale cada cêntimo.",
    date: "há 3 semanas",
  },
  {
    name: "Jason Lee",
    rating: 5,
    text: "A experiência da barba com toalha quente é incrível. O James fez-me sentir como realeza. Isto é barbearia tradicional no seu melhor.",
    date: "há 1 semana",
  },
]

export function Reviews() {
  return (
    <section id="reviews" className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-secondary text-secondary" />
              ))}
            </div>
            <span className="text-2xl font-bold">4.9</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Avaliações dos Clientes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Não acredite apenas na nossa palavra. Veja o que os nossos clientes têm a dizer sobre a sua experiência.
          </p>
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-secondary hover:underline"
          >
            Ver todas as 500+ avaliações do Google →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <Card key={index} className="border-border">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-foreground mb-4 leading-relaxed">{review.text}</p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{review.name}</span>
                  <span className="text-sm text-muted-foreground">{review.date}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
