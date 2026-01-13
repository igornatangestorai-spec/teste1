import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Smartphone, RefreshCw, Clock, Zap } from "lucide-react"

const benefits = [
  { icon: Check, text: "Guia Completo de Prescrição Odontológica" },
  { icon: Check, text: "Protocolos Prontos para Usar Imediatamente" },
  { icon: Smartphone, text: "Acesso Imediato no Celular (Formato Digital)" },
  { icon: RefreshCw, text: "Atualizações Gratuitas" },
  { icon: Clock, text: "Garantia de 7 Dias" },
]

export function OfferSection() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-secondary/5" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-6 mb-16">
            <Badge className="text-base px-6 py-2 bg-gradient-to-r from-secondary to-secondary/90 text-secondary-foreground border-0">
              <Zap className="h-4 w-4 mr-2" />
              Oferta Especial
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-balance leading-tight">
              Transforme Sua <span className="gradient-text">Segurança Clínica</span> Hoje
            </h2>
          </div>

          <Card className="border-4 border-primary shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />

            <CardHeader className="text-center pb-8 pt-10 relative z-10">
              <CardTitle className="text-3xl md:text-4xl font-bold text-balance">
                Tudo Que Você Precisa para Prescrever com Confiança
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-10 pb-10 relative z-10">
              <div className="space-y-5 bg-muted/30 rounded-2xl p-8">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon
                  return (
                    <div key={index} className="flex items-start gap-4 group/item">
                      <div className="h-8 w-8 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0 group-hover/item:bg-secondary/20 transition-colors">
                        <Icon className="h-5 w-5 text-secondary" />
                      </div>
                      <span className="text-lg font-medium">{benefit.text}</span>
                    </div>
                  )
                })}
              </div>

              <div className="text-center space-y-6 pt-8 border-t-2 border-dashed border-border">
                <div className="space-y-3">
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-muted-foreground line-through text-2xl">De R$ 197</span>
                    <Badge variant="destructive" className="text-sm px-3 py-1">
                      50% OFF
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <div className="text-6xl md:text-7xl font-bold gradient-text">R$ 97</div>
                    <p className="text-base text-muted-foreground font-medium">ou 12x de R$ 9,49 no cartão</p>
                  </div>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto">
                    Menos que o custo de um único erro de prescrição ou um processo jurídico
                  </p>
                </div>

                <Button
                  asChild
                  size="lg"
                  className="w-full text-xl py-8 bg-gradient-to-r from-secondary via-secondary/95 to-secondary/90 hover:from-secondary/90 hover:to-secondary/80 text-secondary-foreground shadow-2xl shadow-secondary/30 hover:shadow-secondary/50 transition-all duration-300 hover:scale-105 font-bold"
                >
                  <a href="https://pay.cakto.com.br/4fndxbh_723172" target="_blank" rel="noopener noreferrer">
                    SIM, QUERO MINHA SEGURANÇA CLÍNICA
                  </a>
                </Button>

                <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Zap className="h-4 w-4 text-secondary" />
                    <span className="font-medium">Acesso imediato</span>
                  </div>
                  <span className="text-muted-foreground">•</span>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-secondary" />
                    <span className="font-medium">Pagamento 100% seguro</span>
                  </div>
                  <span className="text-muted-foreground">•</span>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 text-secondary" />
                    <span className="font-medium">Garantia de 7 dias</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
