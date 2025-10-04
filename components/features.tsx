import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Workflow, FileText, Mail, Wrench } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Workflow,
      title: "Champs conditionnels",
      description:
        "Prix dynamiques qui s'adaptent automatiquement selon le type d'intervention et les options choisies par le client.",
    },
    {
      icon: FileText,
      title: "PDF professionnel",
      description: "Devis avec votre logo, TVA incluse, montants en euros. Conforme aux normes légales françaises.",
    },
    {
      icon: Mail,
      title: "Envoi automatique par email",
      description: "Le client reçoit son devis instantanément par email dès votre validation. Gain de temps garanti.",
    },
    {
      icon: Wrench,
      title: "Interface artisan simple",
      description: "Conçue pour les plombiers. Pas de formation nécessaire, prise en main immédiate.",
    },
  ]

  return (
    <section id="fonctionnalites" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Fonctionnalités pensées pour les plombiers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Tout ce dont vous avez besoin pour créer des devis professionnels rapidement
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
