import { Card, CardContent } from "@/components/ui/card"
import { Snowflake, AlertTriangle, GraduationCap } from "lucide-react"

const problems = [
  {
    icon: Snowflake,
    title: "Frio na barriga ao prescrever",
    description: "Aquela insegurança na hora de definir dosagem para uma criança ou caso complexo",
  },
  {
    icon: AlertTriangle,
    title: "Medo de errar",
    description: "Receio de interação medicamentosa ou erro que comprometa sua credibilidade",
  },
  {
    icon: GraduationCap,
    title: "Teoria x Prática",
    description: "A faculdade ensinou a operar, mas não preparou você para a responsabilidade real da prescrição",
  },
]

export function ProblemSection() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.03),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-balance leading-tight">
              Você Já Sentiu <span className="gradient-text">Isso</span>?
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Reconheça os sinais de insegurança que afetam sua prática diária
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {problems.map((problem, index) => {
              const Icon = problem.icon
              return (
                <Card
                  key={index}
                  className="border-2 hover:border-primary/40 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card/80 backdrop-blur-sm group"
                >
                  <CardContent className="p-8 space-y-6">
                    <div className="flex justify-center">
                      <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-center text-balance">{problem.title}</h3>
                    <p className="text-muted-foreground text-center leading-relaxed text-pretty">
                      {problem.description}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="text-center max-w-3xl mx-auto bg-destructive/5 border-2 border-destructive/20 rounded-2xl p-8">
            <p className="text-xl font-semibold text-foreground leading-relaxed text-balance">
              Erros de prescrição são evitáveis. A dúvida no consultório pode custar sua{" "}
              <span className="text-destructive font-bold">reputação</span> e a{" "}
              <span className="text-destructive font-bold">segurança do paciente</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
