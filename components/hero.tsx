import { Button } from "@/components/ui/button"
import { Sparkles, TrendingUp } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-pink-50 via-rose-50 to-white px-4 py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-pink-100 px-3 py-1.5 text-xs font-medium text-pink-700 sm:mb-6 sm:px-4 sm:py-2 sm:text-sm">
              <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>+10.000 Figurinhas Criativas</span>
            </div>

            <h1 className="mb-4 text-balance font-display text-3xl font-bold leading-tight text-gray-900 sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
              Transforme seu Instagram em um{" "}
              <span className="bg-gradient-to-r from-pink-500 to-rose-400 bg-clip-text text-transparent">
                ímã de engajamento
              </span>{" "}
              e vendas
            </h1>

            <p className="mb-6 text-pretty text-base leading-relaxed text-gray-600 sm:mb-8 sm:text-lg md:text-xl">
              Stories que conquistam seguidores e fazem seu perfil crescer todos os dias.
            </p>

            <div className="flex flex-col gap-3 sm:gap-4 lg:flex-row">
              <Button
                size="lg"
                className="w-full rounded-full bg-pink-500 text-sm font-semibold text-white shadow-lg shadow-pink-200 transition-all hover:bg-pink-600 hover:shadow-xl sm:text-base lg:w-auto"
                asChild
              >
                <a href="#pricing">
                  Quero Transformar Meu Instagram
                  <TrendingUp className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </a>
              </Button>
            </div>

            <p className="mt-4 text-xs text-gray-500 sm:mt-6 sm:text-sm">
              ✓ Acesso imediato após pagamento • ✓ Garantia de 30 dias
            </p>
          </div>

          <div className="relative mt-4 lg:mt-0">
            <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none">
              <Image
                src="/Gradient-Answer-Box-Instagram-Post.webp"
                alt="Exemplo de figurinha criativa do Zeed Pack"
                width={600}
                height={600}
                className="rounded-3xl shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -left-20 top-20 h-40 w-40 rounded-full bg-pink-200 opacity-30 blur-3xl sm:h-64 sm:w-64" />
      <div className="absolute -right-20 bottom-20 h-40 w-40 rounded-full bg-rose-200 opacity-30 blur-3xl sm:h-64 sm:w-64" />
    </section>
  )
}
