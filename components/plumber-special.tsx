import { Check } from "lucide-react"

export function PlumberSpecial() {
  const plumberFeatures = [
    "Forfait déplacement inclus",
    "Main-d'œuvre horaire",
    "Pièces et matériaux",
    "Dépannage urgent ou installation",
  ]

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left column: Text content */}
            <div>
              <div className="inline-block px-4 py-2 bg-accent/20 text-accent-foreground rounded-full text-sm font-semibold mb-4">
                Spécial Plombiers
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Conçu pour les plombiers</h2>
              <p className="text-lg text-muted-foreground mb-8 text-pretty">
                Speedvis intègre toutes les spécificités de votre métier pour des devis complets et professionnels.
              </p>

              <div className="space-y-4">
                {plumberFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <p className="text-base font-medium text-foreground">{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column: Illustration */}
            <div className="relative">
              <img
                src="/plumber-tools-illustration.jpg"
                alt="Outils de plomberie professionnels"
                className="w-full h-auto rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
