"use client"

import { useState, useEffect } from "react"
import { 
  Zap, 
  Target, 
  DollarSign, 
  Clock, 
  TrendingUp, 
  Shield 
} from "lucide-react"

export function BenefitsGrid() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("benefits-grid")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const benefits = [
    {
      icon: Target,
      title: "Eliminate Cold Calling",
      description: "Stop wasting hours on the phone. We do the prospecting so you can focus on closing deals."
    },
    {
      icon: DollarSign,
      title: "Stop Overpaying for Leads",
      description: "No more shared leads or bidding wars. Get exclusive prospects at a fraction of the cost."
    },
    {
      icon: Zap,
      title: "Launch in Days, Not Months",
      description: "Our systems are ready to deploy. Start seeing leads in as little as 2-3 weeks."
    },
    {
      icon: Clock,
      title: "Reclaim Your Time",
      description: "We handle outreach, follow-ups, and scheduling. You just show up to appointments."
    },
    {
      icon: TrendingUp,
      title: "Scale Without Hiring",
      description: "Get SDR output without the payroll. Grow your pipeline without growing your headcount."
    },
    {
      icon: Shield,
      title: "Guaranteed Market Exclusivity",
      description: "Lock out your competition. We only work with one business per niche per market."
    },
  ]

  return (
    <section id="benefits-grid" className="bg-slate-800 py-16 relative overflow-hidden border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            How You Can{" "}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Benefit</span>{" "}
            from LeadsLocal
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon
            return (
              <div
                key={index}
                className={`group bg-slate-900/50 border border-slate-700 rounded-xl p-6 transition-all duration-500 hover:border-purple-500/50 hover:bg-slate-900 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
