import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShieldCheck } from "lucide-react"

export function GuaranteeSection() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <Card className="border-2 border-secondary">
            <CardContent className="p-8 md:p-12 text-center space-y-6">
              <div className="flex justify-center">
                <div className="h-20 w-20 rounded-full bg-secondary/10 flex items-center justify-center">
                  <ShieldCheck className="h-10 w-10 text-secondary" />
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-balance">Garantia de Satisfação</h2>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
                  Sua satisfação é nossa prioridade. Adquira com confiança e tenha acesso imediato ao material completo
                  para transformar sua prática clínica.
                </p>
              </div>

              <Button
                asChild
                size="lg"
                className="text-lg px-8 py-6 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
              >
                <a href="https://pay.cakto.com.br/4fndxbh_723172" target="_blank" rel="noopener noreferrer">
                  GARANTIR MINHA VAGA
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
