import { Send, ImageIcon, Video, Bookmark } from "lucide-react"

const bonuses = [
  {
    icon: Send,
    title: "Canal no Telegram",
    description: "Acesso rápido e prático a todas as figurinhas + atualizações semanais",
  },
  {
    icon: ImageIcon,
    title: "Stories Prontos",
    description: "Bom dia, Boa tarde, Boa noite, Boa semana e muito mais",
  },
  {
    icon: Video,
    title: "100 Vídeos Prontos",
    description: "Vídeos incríveis para stories e reels mais envolventes",
  },
  {
    icon: Bookmark,
    title: "Capas para Destaque",
    description: "Capas prontas para organizar seus destaques do Instagram",
  },
]

export function Bonuses() {
  return (
    <section className="bg-gradient-to-b from-pink-600 to-rose-600 px-4 py-12 text-white sm:py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-3 text-center sm:mb-4">
          <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-pink-600 sm:px-4 sm:py-1.5 sm:text-sm">
            SUPER BÔNUS
          </span>
        </div>
        <h2 className="mb-3 text-center font-display text-2xl font-bold sm:mb-4 sm:text-3xl md:text-4xl">
          Para quem adquirir o Pack Premium
        </h2>
        <p className="mb-8 text-center text-sm text-pink-100 sm:mb-12 sm:text-base">
          Conteúdos exclusivos para turbinar seus resultados
        </p>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {bonuses.map((bonus) => (
            <div
              key={bonus.title}
              className="rounded-2xl border border-pink-400/30 bg-white/10 p-4 backdrop-blur-sm transition-all hover:bg-white/20 sm:rounded-3xl sm:p-6"
            >
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-pink-600 sm:mb-4 sm:h-12 sm:w-12">
                <bonus.icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <h3 className="mb-2 text-base font-semibold sm:text-lg md:text-xl">{bonus.title}</h3>
              <p className="text-sm leading-relaxed text-pink-50 sm:text-base">{bonus.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
