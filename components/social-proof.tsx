import { Clock, FileCheck, CheckCircle, Mail } from "lucide-react"

export function SocialProof() {
  const badges = [
    {
      icon: Clock,
      title: "Gain de temps",
      description: "5 minutes par devis",
    },
    {
      icon: FileCheck,
      title: "PDF pro",
      description: "Automatiquement généré",
    },
    {
      icon: CheckCircle,
      title: "Validation simple",
      description: "En un clic",
    },
    {
      icon: Mail,
      title: "E-mails auto",
      description: "Envoi automatique",
    },
  ]

  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {badges.map((badge, index) => (
            <div key={index} className="flex flex-col items-center text-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <badge.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{badge.title}</h3>
                <p className="text-sm text-muted-foreground">{badge.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
