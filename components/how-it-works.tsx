import { Video, FolderOpen, Zap } from "lucide-react"

const steps = [
  {
    icon: Video,
    number: "1",
    title: "Receba o Tutorial",
    description: "Vídeo completo com passo a passo para utilizar as figurinhas",
  },
  {
    icon: FolderOpen,
    number: "2",
    title: "Acesse o Drive",
    description: "Todas as pastas organizadas com +10.000 figurinhas criativas",
  },
  {
    icon: Zap,
    number: "3",
    title: "Comece a Usar",
    description: "Aplique nos seus stories e veja o engajamento crescer",
  },
]

export function HowItWorks() {
  return (
    <section className="bg-rose-50/50 px-4 py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-3 text-center font-display text-2xl font-bold text-gray-900 sm:mb-4 sm:text-3xl md:text-4xl">
          Como utilizar?
        </h2>
        <p className="mb-8 text-center text-sm text-gray-600 sm:mb-12 sm:text-base">Simples, rápido e prático</p>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="relative">
              {/* Connector Line - Hidden on mobile */}
              {step.number !== "3" && (
                <div className="absolute left-1/2 top-12 hidden h-0.5 w-full bg-pink-200 md:block" />
              )}

              <div className="relative rounded-3xl bg-white p-5 text-center shadow-sm sm:p-6">
                <div className="relative z-10 mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-pink-500 text-xl font-bold text-white shadow-lg shadow-pink-200 sm:mb-4 sm:h-16 sm:w-16 sm:text-2xl">
                  {step.number}
                </div>
                <div className="mb-3 flex justify-center sm:mb-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-pink-100 text-pink-600 sm:h-12 sm:w-12">
                    <step.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                </div>
                <h3 className="mb-2 text-base font-semibold text-gray-900 sm:text-lg md:text-xl">{step.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600 sm:text-base">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
