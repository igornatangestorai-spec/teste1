import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "O ebook é atualizado?",
    answer: "Sim, você recebe atualizações gratuitas sempre que houver novos protocolos",
  },
  {
    question: "Funciona no celular?",
    answer: "Sim, formato digital otimizado para consulta rápida entre consultas",
  },
  {
    question: "É baseado em evidências?",
    answer: "Sim, todo conteúdo segue protocolos validados e literatura atual",
  },
  {
    question: "Recebo certificado?",
    answer: "Este é um material de consulta prática, não um curso certificado",
  },
]

export function FaqSection() {
  return (
    <section className="py-20 md:py-32 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">Dúvidas Frequentes</h2>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-background rounded-lg border-2 px-6">
                <AccordionTrigger className="text-lg font-semibold text-left hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
