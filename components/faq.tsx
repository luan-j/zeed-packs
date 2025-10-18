import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Em quanto tempo eu irei receber meu acesso?",
    answer:
      "Logo após a aprovação do seu pagamento, você irá receber no seu e-mail e WhatsApp o acesso para área de membro.",
  },
  {
    question: "O pagamento é único? E se eu não gostar?",
    answer:
      "Sim! O pagamento é único (NÃO é mensal). Ah, se você não gostar dos conteúdos tem reembolso. Ou seja, você não corre nenhum risco.",
  },
  {
    question: "As figurinhas funcionam em qualquer celular?",
    answer:
      "Sim! As figurinhas funcionam em qualquer smartphone (Android ou iPhone) e são super fáceis de usar no Instagram.",
  },
  {
    question: "Vou receber atualizações?",
    answer:
      "No plano completo, você recebe atualizações semanais com novos materiais para sempre! No plano básico, você tem acesso ao conteúdo atual por 3 meses.",
  },
]

export function FAQ() {
  return (
    <section className="bg-white px-4 py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-3 text-center font-display text-2xl font-bold text-gray-900 sm:mb-4 sm:text-3xl md:text-4xl">
          Perguntas Frequentes
        </h2>
        <p className="mb-8 text-center text-sm text-gray-600 sm:mb-12 sm:text-base">
          Tire suas dúvidas sobre o Zeed Pack
        </p>

        <Accordion type="single" collapsible className="w-full space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="rounded-2xl border border-pink-100 bg-pink-50/30 px-4 sm:rounded-3xl sm:px-6"
            >
              <AccordionTrigger className="text-left text-sm font-semibold hover:no-underline sm:text-base md:text-lg">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-xs leading-relaxed text-gray-600 sm:text-sm md:text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
