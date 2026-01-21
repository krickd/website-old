"use client"

import { useState, useEffect } from "react"
import { Clock, Users, TrendingUp, X } from "lucide-react"

export function ScarcitySection() {
  const [isVisible, setIsVisible] = useState(false)
  const [animationStep, setAnimationStep] = useState(0)

  useEffect(() => {
    let intervalId: NodeJS.Timeout

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
          const runAnimationCycle = () => {
            setAnimationStep(0) // Show problems
            setTimeout(() => setAnimationStep(1), 5000) // Start blur/crossout
            setTimeout(() => setAnimationStep(2), 5500) // Show solutions
            setTimeout(() => setAnimationStep(0), 10000) // Reset to problems
          }

          runAnimationCycle()
          intervalId = setInterval(runAnimationCycle, 10000) // Loop every 10 seconds
        } else if (!entry.isIntersecting && isVisible) {
          setIsVisible(false)
          setAnimationStep(0)
          if (intervalId) clearInterval(intervalId)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("scarcity")
    if (element) observer.observe(element)

    return () => {
      observer.disconnect()
      if (intervalId) clearInterval(intervalId)
    }
  }, [isVisible])

  const waitingCosts = [
    {
      problem: "Missing $50K+ in revenue every quarter you wait",
      solution: "Predictable pipeline generating $200K+ opportunities quarterly",
      icon: Clock,
    },
    {
      problem: "Your competitors are booking YOUR ideal clients right now",
      solution: "You dominate your market with systematic first-mover advantage",
      icon: Users,
    },
    {
      problem: "6-month delay = losing 2+ years of compound growth",
      solution: "Early adopters see 3x faster ROI and market dominance",
      icon: TrendingUp,
    },
  ]

  return (
    <section id="scarcity" className="bg-slate-900 py-16 particle-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Every Month You Wait Costs You $50,000+</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            While you're thinking it over, your competitors are booking the clients you should be closing. The cost of
            inaction compounds daily.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {waitingCosts.map((item, index) => {
            const IconComponent = item.icon
            return (
              <div key={index} className="text-center relative min-h-[200px]">
                {/* Problem State */}
                <div
                  className={`transition-all duration-1000 ease-in-out ${
                    animationStep === 1 ? "blur-sm opacity-30" : animationStep === 2 ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <div className="w-16 h-16 mx-auto bg-gradient-to-r from-red-600 to-orange-600 rounded-full flex items-center justify-center mb-6">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>

                  <div className="mb-4 relative">
                    <div
                      className={`text-lg text-red-400 mb-2 transition-all duration-1000 ${
                        animationStep >= 1 ? "line-through" : ""
                      }`}
                    >
                      <X className="inline w-5 h-5 mr-2" />
                      {item.problem}
                    </div>
                  </div>
                </div>

                {/* Solution State */}
                <div
                  className={`absolute inset-0 flex flex-col justify-center transition-all duration-1000 ease-in-out ${
                    animationStep === 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  <div className="w-16 h-16 mx-auto bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mb-6">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-lg text-green-400 font-semibold px-4">{item.solution}</div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Niche Exclusivity */}
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/30 rounded-lg p-8 hover-glow">
            <h3 className="text-2xl font-bold text-white mb-4">Limited Availability by Market</h3>
            <p className="text-lg text-slate-300 mb-4">
              We only work with one business per niche in each market to avoid conflicts of interest.
            </p>
            <p className="text-lg mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent font-semibold">
              Once a market is taken, it's closed. Secure your spot before your competitor does.
            </p>
            <button
              onClick={() => {
                const calendarSection = document.getElementById("book-calendar")
                if (calendarSection) {
                  calendarSection.scrollIntoView({ behavior: "smooth" })
                }
              }}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25"
            >
              See If Your Market Is Available
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
