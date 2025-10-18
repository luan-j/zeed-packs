"use client"

import { Clock } from "lucide-react"

export function UrgencyBanner() {
  const today = new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })

  return (
    <div className="bg-gradient-to-r from-rose-500 to-pink-500 text-white py-3 px-4 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 animate-pulse" />
          <span className="font-semibold text-sm sm:text-base">DESCONTO ESPECIAL APENAS HOJE</span>
        </div>
        <span className="text-xs sm:text-sm font-medium bg-white/20 px-3 py-1 rounded-full">{today}</span>
      </div>
    </div>
  )
}
