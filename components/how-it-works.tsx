"use client"
import { Target, Database, Search, Mail, MessageSquare, CheckCircle, ArrowRight } from "lucide-react"
import { useState, useEffect } from "react"

export function HowItWorks() {
  const [isVisible, setIsVisible] = useState(false)
  const [animatedSteps, setAnimatedSteps] = useState<boolean[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          steps.forEach((_, index) => {
            setTimeout(() => {
              setAnimatedSteps((prev) => {
                const newState = [...prev]
                newState[index] = true
                return newState
              })
            }, index * 200)
          })
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("how-it-works-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setAnimatedSteps(new Array(6).fill(false))
  }, [])

  const steps = [
    {
      icon: Target,
      title: "Target",
      description:
        "We identify your most profitable territories right down to the zip code and uncover every decision-maker using Google Maps, LinkedIn, and company websites. We filter and clean this data into a verified database so every campaign starts laser-focused and accurate.",
    },
    {
      icon: Database,
      title: "Build & Prepare",
      description:
        "While building your database, we also set up branded dedicated email accounts. Our proprietary warming and monitoring system ensures 99.97% inbox deliverability so every campaign starts strong and ready to scale.",
    },
    {
      icon: Search,
      title: "Launch",
      description:
        "With the foundation in place, we deploy both our cold email system and call center system with proven, conversion-optimized sequences. This dual-channel approach doubles your results by reaching prospects through multiple touchpoints, ensuring maximum visibility and response rates.",
    },
    {
      icon: Mail,
      title: "Engage",
      description:
        "We continuously optimize subject lines, timing, messaging angles, and call scripts across both email and phone outreach to maximize replies. By constantly refining both channels, we keep your pipeline full of qualified prospects that are actively looking for your services.",
    },
    {
      icon: MessageSquare,
      title: "Manage",
      description:
        "Our inbox specialists monitor every reply in real time handling objections, follow-ups, and scheduling. This ensures no opportunity slips away and every interested lead moves closer to becoming a booked call.",
    },
    {
      icon: CheckCircle,
      title: "Deliver",
      description:
        "You receive complete lead packages including name, contact info, and context delivered directly to your inbox. All you need to do is show up, run the call, and close the deal. We hand you the layup.",
    },
  ]

  return (
    <section id="how-it-works-section" className="bg-slate-900 py-16 relative overflow-hidden particle-bg">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-500 rounded-full animate-float opacity-60"></div>
        <div
          className="absolute top-3/4 right-1/4 w-3 h-3 bg-blue-500 rounded-full animate-float opacity-40"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-3/4 w-1 h-1 bg-purple-400 rounded-full animate-float opacity-80"
          style={{ animationDelay: "4s" }}
        ></div>
        <div
          className="absolute top-1/3 right-1/3 w-2 h-2 bg-blue-400 rounded-full animate-float opacity-50"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-purple-300 rounded-full animate-float opacity-70"
          style={{ animationDelay: "3s" }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            How We Turn Your Local Market Into a Predictable Revenue Machine
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Our battle-tested 6-step system fills your calendar with prospects who are already saying "yes, I need a
            quote."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => {
            const IconComponent = step.icon
            return (
              <div
                key={index}
                className={`relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 text-center transition-all duration-700 hover-lift hover-glow ${
                  animatedSteps[index] ? "animate-step-reveal" : "opacity-0 translate-y-8"
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="absolute -top-4 -left-2 text-6xl font-black text-purple-500/20">
                  0{index + 1}
                </div>

                <div className="w-16 h-16 mx-auto gradient-purple-blue rounded-xl flex items-center justify-center mb-4 animate-float-subtle">
                  <IconComponent className="h-8 w-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{step.description}</p>

                {index < steps.length - 1 && (index + 1) % 3 !== 0 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-purple-400 animate-pulse" />
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div
          className={`text-center transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"}`}
          style={{ animationDelay: "1200ms" }}
        >
          <button
            onClick={() => {
              const element = document.getElementById("book-calendar")
              if (element) {
                element.scrollIntoView({ behavior: "smooth" })
              }
            }}
            className="gradient-purple-blue hover:gradient-hover-purple-blue text-white px-8 py-4 text-lg font-semibold hover-lift animate-gradient-shift hover-glow rounded-lg inline-flex items-center transition-all duration-300"
          >
            See How This Process Would Work for Your Business
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
