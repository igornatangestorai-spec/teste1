import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Quote } from "lucide-react"

const testimonials = [
  {
    name: "Dra. Ana Silva",
    initials: "AS",
    quote: "Agora prescrevo sem insegurança. O guia está sempre comigo no consultório",
  },
  {
    name: "Dr. Carlos Mendes",
    initials: "CM",
    quote: "Economizei horas de pesquisa. Tudo que preciso em um só lugar",
  },
  {
    name: "Dra. Juliana Costa",
    initials: "JC",
    quote: "Minha segurança aumentou 100%. Recomendo para todos os colegas",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-32 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-balance">Dentistas Que Já Transformaram Sua Prática</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
                <CardContent className="p-6 space-y-6">
                  <Quote className="h-8 w-8 text-primary/40" />
                  <p className="text-lg leading-relaxed text-pretty">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-3 pt-4">
                    <Avatar>
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
