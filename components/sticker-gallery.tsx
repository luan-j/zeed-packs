import Image from "next/image"

const stickerImages = [
  "/9.webp",
  "/10.webp",
  "/11.webp",
  "/12.webp",
  "/13.webp",
  "/14.webp",
  "/15.webp",
  "/16.webp",
  "/17.webp",
  "/6.webp",
]

export function StickerGallery() {
  return (
    <section className="bg-gradient-to-b from-white to-pink-50 px-4 py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-3 text-center font-display text-2xl font-bold text-gray-900 sm:mb-4 sm:text-3xl md:text-4xl">
          Exemplos de Figurinhas
        </h2>
        <p className="mb-8 text-center text-sm text-gray-600 sm:mb-12 sm:text-base">
          Veja alguns exemplos do que você vai receber no pack completo
        </p>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
          {stickerImages.map((image, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-2xl border border-pink-100 bg-white p-2 transition-all hover:border-pink-300 hover:shadow-lg sm:rounded-3xl"
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`Exemplo de figurinha ${index + 1}`}
                width={200}
                height={200}
                className="h-auto w-full rounded-xl transition-transform group-hover:scale-105 sm:rounded-2xl"
              />
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-gray-500 sm:mt-8 sm:text-sm">
          E muito mais! São mais de 10.000 figurinhas criativas para você usar
        </p>
      </div>
    </section>
  )
}
