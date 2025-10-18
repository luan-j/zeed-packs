import { Instagram, Heart } from "lucide-react"

const testimonials = [
  {
    username: "@juliamarques",
    avatar: "/3-1.webp",
    content: "Gente, essas figurinhas são PERFEITAS! Meu engajamento aumentou muito depois que comecei a usar 💕",
    likes: 234,
    verified: true,
  },
  {
    username: "@carolstore",
    avatar: "/4.webp",
    content: "Melhor compra que fiz! Minhas clientes adoram os stories com essas figurinhas ✨",
    likes: 189,
    verified: false,
  },
  {
    username: "@biancacoach",
    avatar: "/5.webp",
    content: "Não consigo mais fazer stories sem essas figurinhas! São lindas demais 😍",
    likes: 312,
    verified: true,
  },
  {
    username: "@lariempreende",
    avatar: "/7.webp",
    content: "Vale muito a pena! Meu Instagram ficou muito mais profissional e bonito 🌸",
    likes: 156,
    verified: false,
  },
  {
    username: "@fernandabeauty",
    avatar: "/8.webp",
    content: "Comprei e já estou usando todos os dias! As figurinhas são incríveis e super fáceis de usar 💖",
    likes: 278,
    verified: true,
  },
  {
    username: "@mariafashion",
    avatar: "/9.webp",
    content: "Meu feed nunca esteve tão lindo! Recomendo muito esse pack de figurinhas ✨",
    likes: 201,
    verified: false,
  },
]

export function Testimonials() {
  return (
    <section className="bg-gradient-to-b from-pink-50 to-white px-4 py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-3 text-center font-display text-2xl font-bold text-gray-900 sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl">
          Quem compra se apaixona
        </h2>
        <p className="mb-8 text-center text-sm text-gray-600 sm:mb-12 sm:text-base md:text-lg">
          Veja o que nossas clientes estão dizendo no Instagram
        </p>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.username}
              className="rounded-2xl border border-pink-100 bg-white p-4 shadow-sm transition-all hover:shadow-md sm:rounded-3xl sm:p-5 md:p-6"
            >
              <div className="mb-3 flex items-center gap-2 sm:mb-4 sm:gap-3">
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-pink-400 to-rose-400 p-0.5 sm:h-12 sm:w-12">
                  <div className="h-full w-full overflow-hidden rounded-full bg-white p-0.5">
                    <img
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.username}
                      className="h-full w-full rounded-full object-cover"
                    />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1">
                    <p className="truncate text-sm font-semibold text-gray-900 sm:text-base">{testimonial.username}</p>
                    {testimonial.verified && (
                      <svg
                        className="h-3.5 w-3.5 shrink-0 text-blue-500 sm:h-4 sm:w-4"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                      </svg>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Instagram className="h-3 w-3" />
                    <span>Instagram</span>
                  </div>
                </div>
              </div>

              <p className="mb-3 text-sm leading-relaxed text-gray-700 sm:mb-4 sm:text-base">{testimonial.content}</p>

              <div className="flex items-center gap-2 text-gray-500">
                <Heart className="h-4 w-4 fill-pink-500 text-pink-500" />
                <span className="text-xs font-medium sm:text-sm">{testimonial.likes} curtidas</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
