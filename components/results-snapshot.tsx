"use client"

import { useState, useEffect, useRef } from "react"
import { BarChart3, Calendar, Handshake } from "lucide-react"

export function ResultsSnapshot() {
  const [isVisible, setIsVisible] = useState(false)
  const [counters, setCounters] = useState([0, 0, 0])
  const sectionRef = useRef<HTMLElement>(null)

  const stats = [
    {
      value: "$2.4M",
      numericValue: 2400000,
      label: "in Pipeline in 90 Days",
      description: "For a commercial roofing business",
      icon: BarChart3,
      color: "from-green-400 to-emerald-400",
    },
    {
      value: "22.4",
      numericValue: 22.4,
      label: "Leads Per Month",
      description: "Delivered to our clients on average",
      icon: Calendar,
      color: "from-purple-400 to-blue-400",
    },
    {
      value: "$53.2M+",
      numericValue: 53200000,
      label: "in Closed Deals",
      description: "Generated for our clients",
      icon: Handshake,
      color: "from-blue-400 to-cyan-400",
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          stats.forEach((stat, index) => {
            let start = 0
            const end = stat.numericValue
            const duration = 2000
            const increment = end / (duration / 16)

            const timer = setInterval(() => {
              start += increment
              if (start >= end) {
                setCounters((prev) => {
                  const newCounters = [...prev]
                  newCounters[index] = end
                  return newCounters
                })
                clearInterval(timer)
              } else {
                setCounters((prev) => {
                  const newCounters = [...prev]
                  newCounters[index] = Math.floor(start)
                  return newCounters
                })
              }
            }, 16)
          })
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const formatCounter = (value: number, originalValue: string) => {
    if (originalValue.includes("M")) {
      return `$${(value / 1000000).toFixed(1)}M`
    } else if (originalValue.includes("%")) {
      return `${value}%`
    } else if (originalValue.includes(".")) {
      return value.toFixed(1)
    }
    return value.toLocaleString()
  }

  return (
    <section id="results" ref={sectionRef} className="bg-slate-800 py-16 particle-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-12 transform transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Proven Results for High-Ticket Service Businesses
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what we've delivered for businesses just like yours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <div
                key={index}
                className={`text-center transform transition-all duration-700 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div
                  className={`bg-slate-900 border border-slate-700 rounded-lg p-8 hover:border-purple-500/50 transition-all duration-300 relative overflow-hidden`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${stat.color} opacity-5 animate-gradient-shift`}
                  ></div>

                  <div className="relative z-10">
                    <div className={`w-12 h-12 mx-auto mb-4 animate-float-subtle`}>
                      <IconComponent
                        className={`w-full h-full ${
                          stat.color === "from-green-400 to-emerald-400"
                            ? "text-green-400"
                            : stat.color === "from-purple-400 to-blue-400"
                              ? "text-purple-400"
                              : "text-blue-400"
                        }`}
                      />
                    </div>

                    <div
                      className={`text-5xl md:text-6xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-4 animate-counter-up`}
                    >
                      {isVisible
                        ? stat.value.includes("+")
                          ? `${formatCounter(counters[index], stat.value)}+`
                          : formatCounter(counters[index], stat.value)
                        : "0"}
                    </div>

                    <div className="text-xl font-semibold text-white mb-2">{stat.label}</div>
                    <div className="text-slate-400">{stat.description}</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div
          className={`bg-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-8 mb-12 transform transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          style={{ transitionDelay: "600ms" }}
        >
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 text-yellow-400 animate-pulse"
                  style={{ animationDelay: `${i * 100}ms` }}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <blockquote className="text-xl md:text-2xl font-medium text-white italic mb-4">
              "Best leads I've ever received compared to any other lead generation company."
            </blockquote>
            <cite className="text-purple-300 font-semibold">— Alina Lalic, Bright Star Cleans</cite>
          </div>
        </div>
      </div>
    </section>
  )
}
