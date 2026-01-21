"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Star } from "lucide-react"

export function FinalCTA() {
  const scrollToCalendar = () => {
    document.getElementById("book-calendar")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  return (
    <section className="bg-gradient-to-r from-purple-900 via-slate-900 to-blue-900 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to Build Your Predictable Pipeline?</h2>

        <p className="text-xl mb-8 max-w-2xl mx-auto text-slate-50">
          Book your free growth audit and discover exactly how we'll generate consistent, high-value leads for your
          business.
        </p>

        <div className="flex items-center justify-center mb-6">
          <div className="flex items-center space-x-1 mr-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
            ))}
          </div>
          <p className="text-slate-300 font-medium">Rated by 50+ business owners</p>
        </div>

        <div className="relative inline-block mb-8">
          <div className="absolute inset-0 rounded-lg p-1 animate-gradient-border">
            <div className="bg-slate-900 rounded-lg w-full h-full"></div>
          </div>
          <Button
            size="lg"
            onClick={scrollToCalendar}
            className="relative bg-white text-slate-900 hover:bg-slate-100 px-12 py-6 text-xl font-bold animate-pulsate-button hover-glow"
          >
            Book My Free Growth Audit
            <ArrowRight className="ml-3 h-6 w-6" />
          </Button>
        </div>

        <p className="text-slate-400">
          Join 200+ businesses already generating consistent, high-value leads with Leads Local
        </p>
      </div>
    </section>
  )
}
