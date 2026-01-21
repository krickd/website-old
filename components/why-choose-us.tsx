"use client"

import { Check, X } from "lucide-react"
import { useState, useEffect } from "react"

export function WhyChooseUs() {
  const [isVisible, setIsVisible] = useState(false)
  const [animatedRows, setAnimatedRows] = useState<boolean[]>([])
  const [animatedDiffs, setAnimatedDiffs] = useState<boolean[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          animatedRows.forEach((_, index) => {
            setTimeout(() => {
              setAnimatedRows((prev) => {
                const newState = [...prev]
                newState[index] = true
                return newState
              })
            }, index * 100)
          })
          setTimeout(() => {
            animatedDiffs.forEach((_, index) => {
              setTimeout(() => {
                setAnimatedDiffs((prev) => {
                  const newState = [...prev]
                  newState[index] = true
                  return newState
                })
              }, index * 200)
            })
          }, 800)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("why-choose-us-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [animatedRows, animatedDiffs])

  useEffect(() => {
    setAnimatedRows(new Array(5).fill(false))
    setAnimatedDiffs(new Array(3).fill(false))
  }, [])

  const comparisons = [
    {
      feature: "Time to Launch",
      inHouse: "3-6 months to hire & train",
      leadsLocal: "Launch in 14-21 days",
    },
    {
      feature: "Monthly Cost",
      inHouse: "$8K-15K+ (salary + benefits)",
      leadsLocal: "Starting at $2,000/month",
    },
    {
      feature: "Results Guarantee",
      inHouse: "No guarantees",
      leadsLocal: "Guaranteed results",
    },
    {
      feature: "Expertise Level",
      inHouse: "Learning on your dime",
      leadsLocal: "Proven systems & experience",
    },
    {
      feature: "Scalability",
      inHouse: "Limited by team size",
      leadsLocal: "Unlimited scaling potential",
    },
  ]

  const differentiators = [
    "ROI-focused metrics, not vanity numbers",
    "Industry-specific targeting & messaging",
    "Transparent reporting with full accountability",
  ]

  return (
    <section id="why-choose-us-section" className="bg-slate-800 py-16 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/6 w-2 h-2 bg-purple-500 rounded-full animate-float opacity-60"></div>
        <div
          className="absolute top-2/3 right-1/5 w-3 h-3 bg-blue-500 rounded-full animate-float opacity-40"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-4/5 w-1 h-1 bg-purple-400 rounded-full animate-float opacity-80"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-12 transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Why Businesses Choose Leads Local</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Compare the real costs and benefits of building in-house vs. partnering with proven experts.
          </p>
        </div>

        <div
          className={`hidden md:block bg-slate-900 rounded-lg overflow-hidden mb-12 transition-all duration-1000 hover-lift ${isVisible ? "animate-slide-in-up" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "300ms" }}
        >
          <div className="grid grid-cols-3 gap-0">
            <div className="p-6 border-b border-slate-700">
              <h3 className="text-lg font-semibold text-slate-300"></h3>
            </div>
            <div className="p-6 border-b border-l border-slate-700 bg-slate-800/50">
              <h3 className="text-lg font-semibold text-slate-300 text-center">In-House SDR Team</h3>
            </div>
            <div className="p-6 border-b border-l border-slate-700 bg-gradient-to-r from-purple-900/20 to-blue-900/20 animate-gradient-shift">
              <h3 className="text-lg font-semibold text-white text-center">Leads Local</h3>
            </div>
          </div>

          {comparisons.map((comparison, index) => (
            <div
              key={index}
              className={`grid grid-cols-3 gap-0 transition-all duration-500 ${
                animatedRows[index] ? "animate-slide-in-left" : "opacity-0 translate-x-8"
              }`}
              style={{ transitionDelay: `${index * 100 + 500}ms` }}
            >
              <div className="p-4 border-b border-slate-700">
                <div className="font-medium text-white">{comparison.feature}</div>
              </div>
              <div className="p-4 border-b border-l border-slate-700 bg-slate-800/50">
                <div className="text-slate-300 flex items-center">
                  <X className="h-4 w-4 text-red-400 mr-2 flex-shrink-0 animate-pulse" />
                  {comparison.inHouse}
                </div>
              </div>
              <div className="p-4 border-b border-l border-slate-700 bg-gradient-to-r from-purple-900/20 to-blue-900/20">
                <div className="text-white flex items-center">
                  <Check
                    className="h-4 w-4 text-green-400 mr-2 flex-shrink-0 animate-bounce-in"
                    style={{ animationDelay: `${index * 100 + 700}ms` }}
                  />
                  {comparison.leadsLocal}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="md:hidden space-y-6 mb-12">
          {comparisons.map((comparison, index) => (
            <div
              key={index}
              className={`bg-slate-900 rounded-lg overflow-hidden transition-all duration-500 ${
                animatedRows[index] ? "animate-slide-in-up" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100 + 300}ms` }}
            >
              <div className="p-4 border-b border-slate-700">
                <h3 className="text-lg font-semibold text-white mb-4">{comparison.feature}</h3>
              </div>

              <div className="p-4 bg-slate-800/50 border-b border-slate-700">
                <div className="text-sm text-slate-400 mb-2">In-House SDR Team</div>
                <div className="text-slate-300 flex items-start">
                  <X className="h-4 w-4 text-red-400 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{comparison.inHouse}</span>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-purple-900/20 to-blue-900/20">
                <div className="text-sm text-slate-400 mb-2">Leads Local</div>
                <div className="text-white flex items-start">
                  <Check className="h-4 w-4 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-medium">{comparison.leadsLocal}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <h3
            className={`text-2xl font-bold text-white mb-8 text-center transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "1000ms" }}
          >
            What Makes Us Different
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {differentiators.map((diff, index) => (
              <div
                key={index}
                className={`text-center transition-all duration-700 hover-lift ${
                  animatedDiffs[index] ? "animate-slide-in-up" : "opacity-0 translate-y-8"
                } ${index === 1 ? "" : "hover-glow"}`}
                style={{ transitionDelay: `${index * 200 + 1200}ms` }}
              >
                <div
                  className={`w-12 h-12 mx-auto bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mb-4 animate-gradient-shift ${
                    index === 1 ? "" : "hover:animate-pulse-glow"
                  }`}
                >
                  <Check className="h-6 w-6 text-white" />
                </div>
                <p className="text-slate-300 font-medium text-sm md:text-base">{diff}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
