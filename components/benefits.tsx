import Image from "next/image"

const benefits = [
  {
    image: "/3-1.webp",
    title: "Reconhecimento",
    description: "Destaque-se da concorrência",
  },
  {
    image: "/4.webp",
    title: "Atenção",
    description: "Capture olhares instantaneamente",
  },
  {
    image: "/5.webp",
    title: "Compartilhamento",
    description: "Conteúdo viral e memorável",
  },
  {
    image: "/7.webp",
    title: "Criatividade",
    description: "Expresse sua marca única",
  },
  {
    image: "/8.webp",
    title: "Vendas",
    description: "Converta seguidores em clientes",
  },
]

export function Benefits() {
  return (
    <section className="bg-white px-4 py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-3 text-center font-display text-2xl font-bold text-gray-900 sm:mb-4 sm:text-3xl md:text-4xl">
          Vantagens
        </h2>
        <p className="mb-8 text-center text-sm text-gray-600 sm:mb-12 sm:text-base">
          Tudo que você precisa para crescer no Instagram
        </p>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 lg:grid-cols-5">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="group rounded-2xl border border-pink-100 bg-white p-3 text-center transition-all hover:border-pink-300 hover:shadow-lg sm:rounded-3xl sm:p-4"
            >
              <div className="mb-2 overflow-hidden rounded-xl sm:mb-4 sm:rounded-2xl">
                <Image
                  src={benefit.image || "/placeholder.svg"}
                  alt={benefit.title}
                  width={200}
                  height={200}
                  className="h-auto w-full transition-transform group-hover:scale-105"
                />
              </div>
              <h3 className="mb-1 text-xs font-semibold text-gray-900 sm:mb-2 sm:text-sm md:text-base">
                {benefit.title}
              </h3>
              <p className="text-xs text-gray-600 sm:text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
