import { Card, CardContent } from "@/components/ui/card"
import { FileEdit, FileText, CheckCircle } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      icon: FileEdit,
      number: "01",
      title: "Le client remplit un formulaire simple",
      description: "Un formulaire intuitif et rapide à compléter pour toutes les informations nécessaires.",
    },
    {
      icon: FileText,
      number: "02",
      title: "Speedvis génère un devis PDF professionnel",
      description: "PDF en euros avec logo, TVA incluse, et mise en page professionnelle automatique.",
    },
    {
      icon: CheckCircle,
      number: "03",
      title: "L'artisan valide et envoie en un clic",
      description: "Validation rapide et envoi automatique au client par e-mail.",
    },
  ]

  return (
    <section id="comment-ca-marche" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Comment ça marche ?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Trois étapes simples pour créer des devis professionnels
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="relative border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-12 pb-8 px-6">
                <div className="absolute -top-6 left-6">
                  <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
                    <step.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                </div>
                <div className="text-6xl font-bold text-primary/10 mb-4">{step.number}</div>
                <h3 className="text-xl font-semibold mb-3 text-balance">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
