"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Baby, Scale, Sparkles } from "lucide-react"

const orderBumps = [
  {
    id: "pediatria",
    icon: Baby,
    title: "ADICIONAR: Módulo Odontopediatria - Dosagens Sem Medo",
    subtitle: "Pare de sofrer com cálculos na frente dos pais",
    features: [
      "Cálculo automático de mg/kg/dia",
      "Tabelas prontas para 10kg a 40kg",
      "Protocolos de urgências pediátricas",
    ],
    originalPrice: 47,
    salePrice: 27,
    gradient: "from-blue-500/10 to-blue-500/5",
  },
  {
    id: "juridica",
    icon: Scale,
    title: "ADICIONAR: Blindagem Jurídica e Interações Críticas",
    subtitle: "Proteja seu carimbo e seu patrimônio",
    features: [
      "Interações medicamentosas de alto risco",
      "Documentação com validade jurídica",
      "Modelos prontos de TCLE",
    ],
    originalPrice: 67,
    salePrice: 37,
    gradient: "from-teal-500/10 to-teal-500/5",
  },
]

export function OrderBumpsSection() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(59,130,246,0.03),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-6">
            <Badge className="text-base px-6 py-2 bg-gradient-to-r from-secondary to-secondary/90 text-secondary-foreground border-0">
              <Sparkles className="h-4 w-4 mr-2" />
              Bônus Exclusivos
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-balance leading-tight">
              Potencialize Seu Conhecimento com Estes <span className="gradient-text">Bônus Especiais</span>
            </h2>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              Adicione módulos especializados por um valor especial e se torne ainda mais preparado
            </p>
          </div>

          <div className="space-y-8">
            {orderBumps.map((bump) => {
              const Icon = bump.icon

              return (
                <Card
                  key={bump.id}
                  className="border-3 transition-all hover:shadow-2xl hover:border-secondary/60 group overflow-hidden relative"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${bump.gradient} opacity-50 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  <CardContent className="p-8 md:p-10 relative z-10">
                    <div className="flex gap-6">
                      <div className="flex-1 space-y-6">
                        <div className="flex items-start gap-5">
                          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-secondary/30 to-secondary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                            <Icon className="h-8 w-8 text-secondary" />
                          </div>
                          <div className="flex-1 space-y-3">
                            <h3 className="text-2xl md:text-3xl font-bold text-balance leading-tight">{bump.title}</h3>
                            <p className="text-lg text-muted-foreground text-pretty font-medium">{bump.subtitle}</p>
                          </div>
                        </div>

                        <div className="pl-0 md:pl-20">
                          <ul className="space-y-3">
                            {bump.features.map((feature, idx) => (
                              <li key={idx} className="flex items-start gap-3">
                                <div className="h-6 w-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                  <span className="text-secondary font-bold text-sm">✓</span>
                                </div>
                                <span className="text-base font-medium">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pl-0 md:pl-20 flex flex-wrap items-center gap-4 pt-4">
                          <Badge
                            variant="outline"
                            className="text-base line-through border-muted-foreground/30 px-4 py-1"
                          >
                            R$ {bump.originalPrice}
                          </Badge>
                          <div className="flex items-baseline gap-2">
                            <span className="text-4xl font-bold text-secondary">+ R$ {bump.salePrice}</span>
                          </div>
                          <Badge
                            variant="secondary"
                            className="text-sm px-3 py-1 bg-secondary/10 text-secondary border-secondary/30"
                          >
                            Apenas hoje
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
