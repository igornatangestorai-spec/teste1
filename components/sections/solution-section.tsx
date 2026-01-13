import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ClipboardList, Pill, CheckCircle, Stethoscope, Sparkles } from "lucide-react"

const features = [
  {
    icon: ClipboardList,
    title: "Fundamentos e Analgesia",
    description: "Anatomia da receita, tipos de receituários, Escada Analgésica da OMS",
    color: "from-blue-500/20 to-blue-500/5",
  },
  {
    icon: Pill,
    title: "Antibióticos e Corticoides",
    description: "Quando e como usar Amoxicilina, Clindamicina, Dexametasona",
    color: "from-teal-500/20 to-teal-500/5",
  },
  {
    icon: CheckCircle,
    title: "Protocolos Prontos",
    description: "Scripts exatos para Exodontia de Siso, Pulpite Agudo, Abscessos, Pericoronarite",
    color: "from-green-500/20 to-green-500/5",
  },
  {
    icon: Stethoscope,
    title: "Manejo Sistêmico",
    description: "Diretrizes para atender pacientes com Gastrite, Hipertensão, Cardiopatias",
    color: "from-purple-500/20 to-purple-500/5",
  },
]

export function SolutionSection() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-background via-secondary/5 to-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <div className="flex justify-center">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-secondary to-secondary/80 flex items-center justify-center shadow-lg">
                <Sparkles className="h-8 w-8 text-secondary-foreground" />
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-balance leading-tight">
              Conheça o <span className="gradient-text">Guia de Bolso</span>: Prescrição Odontológica Sem Erro
            </h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Baseado em evidências científicas e na experiência clínica de especialistas
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card
                  key={index}
                  className="border-2 hover:shadow-2xl hover:border-secondary/50 transition-all duration-300 hover:-translate-y-1 group overflow-hidden relative"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />
                  <CardContent className="p-8 space-y-4 relative z-10">
                    <div className="flex items-start gap-5">
                      <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-secondary/20 to-secondary/5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-7 w-7 text-secondary" />
                      </div>
                      <div className="space-y-3 flex-1">
                        <h3 className="text-2xl font-bold text-balance">{feature.title}</h3>
                        <p className="text-muted-foreground leading-relaxed text-pretty text-base">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="flex justify-center pt-8">
            <Button
              asChild
              size="lg"
              className="text-lg px-10 py-7 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80 text-primary-foreground shadow-xl shadow-primary/30 hover:shadow-primary/40 transition-all duration-300 hover:scale-105 font-semibold"
            >
              <a href="https://pay.cakto.com.br/4fndxbh_723172" target="_blank" rel="noopener noreferrer">
                GARANTIR MINHA CÓPIA AGORA
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
