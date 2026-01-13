import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock } from "lucide-react"

export function UrgencySection() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <Card className="border-4 border-destructive bg-destructive/5">
            <CardContent className="p-8 md:p-12 text-center space-y-6">
              <div className="flex justify-center">
                <div className="h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center animate-pulse">
                  <Clock className="h-8 w-8 text-destructive" />
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-balance">
                  Oferta Especial: R$ 97 apenas para as primeiras 100 cópias
                </h2>
                <p className="text-xl text-muted-foreground">Após isso, o valor volta para R$ 197</p>
              </div>

              <Button
                asChild
                size="lg"
                className="text-lg px-8 py-6 bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-xl"
              >
                <a href="https://pay.cakto.com.br/4fndxbh_723172" target="_blank" rel="noopener noreferrer">
                  GARANTIR MINHA VAGA AGORA
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
