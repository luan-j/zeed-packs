import { Shield } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        {/* Anti-Piracy Notice */}
        <div className="mb-6 rounded-2xl border-2 border-red-200 bg-red-50 p-4 sm:mb-8 sm:rounded-3xl sm:p-6">
          <div className="mb-2 flex items-center gap-2 sm:mb-3">
            <Shield className="h-5 w-5 shrink-0 text-red-600 sm:h-6 sm:w-6" />
            <h3 className="text-base font-bold text-red-900 sm:text-lg md:text-xl">Pirataria é Crime</h3>
          </div>
          <p className="text-xs leading-relaxed text-red-800 sm:text-sm">
            A venda do Produto só pode ser realizada através deste site. Qualquer outro site onde você encontre este
            produto é uma FALSIFICAÇÃO e vai contra as leis. Evite falsificações e recuse conteúdos ilegais ou
            pirateados. NÃO adquira programas parecidos e que não são baseados em anos de estudo. Não nos
            responsabilizamos por compras realizadas em outros sites.
          </p>
        </div>

        {/* Footer Bottom */}
        <div className="text-center">
          <p className="text-xs text-gray-600 sm:text-sm">
            © {new Date().getFullYear()} Zeed Pack. Todos os direitos reservados.
          </p>
          <p className="mt-2 text-xs text-gray-500">
            Este site não faz parte do Facebook ou do Instagram. Não somos afiliados ao Facebook ou Instagram de nenhuma
            forma.
          </p>
        </div>
      </div>
    </footer>
  )
}
