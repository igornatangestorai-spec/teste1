import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shield, Award, CheckCircle2, TrendingUp } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-24 md:py-32 lg:py-40">
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          <div className="space-y-8 animate-slide-up">
            <div className="flex flex-wrap gap-3">
              <Badge
                variant="secondary"
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-secondary/10 text-secondary border-secondary/20"
              >
                <Award className="h-3.5 w-3.5" />
                Baseado em Evidências
              </Badge>
              <Badge
                variant="secondary"
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-primary/10 text-primary border-primary/20"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Aprovado por Especialistas
              </Badge>
            </div>

            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] text-balance">
                Prescreva com <span className="gradient-text">Segurança</span>
                {". "}
                <span className="block mt-2">Nunca Mais Tenha Medo de Assinar o Carimbo</span>
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground leading-relaxed text-pretty">
                O manual prático que todo dentista recém-formado precisa ter:{" "}
                <strong className="text-foreground font-semibold">protocolos validados</strong>,{" "}
                <strong className="text-foreground font-semibold">dosagens precisas</strong> e segurança clínica no dia
                a dia do consultório
              </p>
            </div>

            <div className="space-y-4">
              <Button
                asChild
                size="lg"
                className="text-lg px-10 py-7 bg-gradient-to-r from-secondary via-secondary/95 to-secondary/90 hover:from-secondary/90 hover:to-secondary/80 text-secondary-foreground shadow-2xl shadow-secondary/30 hover:shadow-secondary/40 transition-all duration-300 hover:scale-105 font-semibold"
              >
                <a href="https://pay.cakto.com.br/4fndxbh_723172" target="_blank" rel="noopener noreferrer">
                  QUERO PRESCREVER COM SEGURANÇA AGORA
                </a>
              </Button>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="h-4 w-4 text-secondary" />
                <span>
                  <strong className="text-foreground">+500 dentistas</strong> já prescrevem com confiança
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-4">
              <Badge
                variant="outline"
                className="flex items-center gap-2 px-5 py-3 text-sm border-2 border-primary/30 bg-primary/5 hover:bg-primary/10 transition-colors"
              >
                <Shield className="h-5 w-5 text-primary" />
                <span className="font-semibold">7 dias de garantia incondicional</span>
              </Badge>
            </div>
          </div>

          <div className="relative animate-fade-in">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-2xl -z-10 scale-95" />
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-8 border-white/50">
              <Image
                src="/professional-dental-ebook-mockup-with-confident-de.jpg"
                alt="Guia de Prescrição Odontológica - Ebook Mockup"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border-2 border-primary/10">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">97</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wide">Reais</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
