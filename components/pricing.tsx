import { Button } from "@/components/ui/button"
import { Check, Zap } from "lucide-react"
import Image from "next/image"

export function Pricing() {
  return (
    <section id="pricing" className="bg-gradient-to-b from-white to-pink-50 px-4 py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-3 text-center font-display text-2xl font-bold text-gray-900 sm:mb-4 sm:text-3xl md:text-4xl">
          Escolha seu plano
        </h2>
        <p className="mb-8 text-center text-sm text-gray-600 sm:mb-12 sm:text-base">
          Pagamento único, sem mensalidades
        </p>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
          {/* Basic Plan */}
          <div className="rounded-3xl border-2 border-pink-200 bg-white p-6 sm:p-8">
            <h3 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">Plano Básico</h3>
            <p className="mb-4 text-sm text-gray-600 sm:mb-6 sm:text-base">Ideal para começar</p>

            <div className="mb-4 sm:mb-6">
              <span className="text-4xl font-bold text-gray-900 sm:text-5xl">R$5,99</span>
              <span className="ml-2 text-sm text-gray-600 sm:text-base">pagamento único</span>
            </div>

            <ul className="mb-6 space-y-2 sm:mb-8 sm:space-y-3">
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-500 sm:h-5 sm:w-5" />
                <span className="text-sm text-gray-700 sm:text-base">Pack +10.000 Figurinhas Criativas</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-500 sm:h-5 sm:w-5" />
                <span className="text-sm text-gray-700 sm:text-base">Acesso por 3 meses</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-500 sm:h-5 sm:w-5" />
                <span className="text-sm text-gray-700 sm:text-base">7 Dias de Garantia</span>
              </li>
            </ul>

            <div className="mb-4 flex justify-center sm:mb-6">
              <Image
                src="/garantia-7-dias.webp"
                alt="Garantia de 7 dias"
                width={120}
                height={120}
                className="h-auto w-20 sm:w-24"
              />
            </div>

            <Button
              size="lg"
              variant="outline"
              className="w-full rounded-full border-2 border-pink-500 bg-transparent text-sm font-semibold text-pink-600 hover:bg-pink-50 sm:text-base"
              asChild
            >
              <a href="#">Começar Agora</a>
            </Button>

            <p className="mt-3 text-center text-xs text-gray-500 sm:mt-4">
              Acesso imediato após confirmação do pagamento
            </p>
          </div>

          {/* Premium Plan */}
          <div className="relative rounded-3xl border-2 border-pink-300 bg-gradient-to-b from-pink-50 to-white p-6 shadow-xl sm:p-8">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 sm:-top-4">
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-3 py-1 text-xs font-bold text-white shadow-lg sm:px-4 sm:text-sm">
                <Zap className="h-3 w-3 sm:h-4 sm:w-4" />
                MAIS VENDIDO
              </span>
            </div>

            <h3 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">Plano Completo</h3>
            <p className="mb-4 text-sm text-gray-600 sm:mb-6 sm:text-base">Tudo que você precisa</p>

            <div className="mb-4 sm:mb-6">
              <span className="text-4xl font-bold text-pink-600 sm:text-5xl">R$10,99</span>
              <span className="ml-2 text-sm text-gray-600 sm:text-base">pagamento único</span>
            </div>

            <ul className="mb-6 space-y-2 sm:mb-8 sm:space-y-3">
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pink-600 sm:h-5 sm:w-5" />
                <span className="text-sm font-medium text-gray-900 sm:text-base">
                  Pack +10.000 Figurinhas criativas
                </span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pink-600 sm:h-5 sm:w-5" />
                <span className="text-sm font-medium text-gray-900 sm:text-base">Acesso vitalício</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pink-600 sm:h-5 sm:w-5" />
                <span className="text-sm font-medium text-gray-900 sm:text-base">30 Dias de Garantia</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pink-600 sm:h-5 sm:w-5" />
                <span className="text-sm text-gray-700 sm:text-base">
                  <strong>Bônus 01:</strong> Canal no Telegram
                </span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pink-600 sm:h-5 sm:w-5" />
                <span className="text-sm text-gray-700 sm:text-base">
                  <strong>Bônus 02:</strong> Stories Prontos
                </span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pink-600 sm:h-5 sm:w-5" />
                <span className="text-sm text-gray-700 sm:text-base">
                  <strong>Bônus 03:</strong> 100 Vídeos Prontos
                </span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pink-600 sm:h-5 sm:w-5" />
                <span className="text-sm text-gray-700 sm:text-base">
                  <strong>Bônus 04:</strong> Capas Para Destaque
                </span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pink-600 sm:h-5 sm:w-5" />
                <span className="text-sm text-gray-700 sm:text-base">
                  <strong>Atualizações:</strong> Materiais novos semanalmente!
                </span>
              </li>
            </ul>

            <Button
              size="lg"
              className="w-full rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-sm font-semibold text-white shadow-lg shadow-pink-200 transition-all hover:shadow-xl sm:text-base"
              asChild
            >
              <a href="#">
                Quero Transformar Meu Instagram
              </a>
            </Button>

            <p className="mt-3 text-center text-xs text-gray-500 sm:mt-4">
              Acesso imediato após confirmação do pagamento
            </p>

            <div className="mt-4 rounded-2xl bg-rose-50 p-3 text-center sm:mt-6 sm:p-4">
              <p className="text-xs font-semibold text-rose-700 sm:text-sm">⚡ Aproveite, pois é por tempo limitado!</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
