import { Scissors, Instagram, Facebook, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Scissors className="h-6 w-6 text-secondary" />
              <span className="text-xl font-bold">Gb barbershop</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Barbearia premium que oferece experiências de grooming excecionais desde 2015.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#work" className="text-muted-foreground hover:text-secondary transition-colors">
                  Os Nossos Trabalhos
                </a>
              </li>
              <li>
                <a href="#team" className="text-muted-foreground hover:text-secondary transition-colors">
                  Equipa
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-muted-foreground hover:text-secondary transition-colors"
                >
                  Preços
                </a>
              </li>
              <li>
                <a
                  href="#booking"
                  className="text-muted-foreground hover:text-secondary transition-colors"
                >
                  Marcar Agora
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contacto</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Rua Principal, 123</li>
              <li>Centro da Cidade</li>
              <li>Lisboa, Portugal</li>
              <li className="pt-2">
                <a href="tel:+351912345678" className="hover:text-secondary transition-colors">
                  +351 912 345 678
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Sigam-nos</h3>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-secondary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-secondary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-secondary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Gb barbershop. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
