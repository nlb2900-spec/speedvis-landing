import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQ() {
  const faqs = [
    {
      question: "Puis-je personnaliser mes tarifs ?",
      answer: "Oui, tout est ajustable.",
    },
    {
      question: "Est-ce que le devis inclut mon logo ?",
      answer: "Oui, automatiquement.",
    },
    {
      question: "Puis-je valider avant d'envoyer ?",
      answer: "Oui, mode validation disponible.",
    },
    {
      question: "Est-ce compatible mobile ?",
      answer: "Oui, 100% responsive.",
    },
    {
      question: "Comment sont calculés les prix ?",
      answer: "En euros, avec champs conditionnels.",
    },
  ]

  return (
    <section id="faq" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Questions fréquentes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Tout ce que vous devez savoir sur Speedvis
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-base font-semibold">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
