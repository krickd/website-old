"use client"

import { useState, useEffect } from "react"
import { AlertTriangle, CheckCircle, ArrowRight } from "lucide-react"

export function ProblemSolutionSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeSection, setActiveSection] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("problem-solution-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const problems = [
    {
      number: "01",
      problem: "Inconsistent Lead Flow Kills Growth",
      problemDetail: "Most service businesses rely on referrals and word-of-mouth—which means feast or famine months. You can't scale what you can't predict, and hoping for the phone to ring isn't a growth strategy.",
      solution: "Predictable Pipeline System",
      solutionDetail: "Our dual-channel cold email + call center system generates a consistent flow of qualified leads every month. No more wondering where your next job is coming from—we fill your calendar on autopilot."
    },
    {
      number: "02", 
      problem: "Lead Gen Services Burn Your Budget",
      problemDetail: "HomeAdvisor, Angi, and other platforms sell the same lead to 5+ competitors. You're paying top dollar to race to the bottom, competing on price instead of value. The ROI rarely makes sense.",
      solution: "100% Exclusive Leads",
      solutionDetail: "Every lead we generate is exclusively yours. No shared leads, no bidding wars. You're the only one they hear from, which means higher close rates and better margins on every job."
    },
    {
      number: "03",
      problem: "Hiring SDRs Is Expensive & Risky", 
      problemDetail: "A single SDR costs $60K-$100K+ per year when you factor in salary, benefits, training, and tools. And there's no guarantee they'll perform. Most businesses can't afford that gamble.",
      solution: "SDR Output Without The Payroll",
      solutionDetail: "Get the output of a full sales development team at a fraction of the cost. Our systems and specialists do the prospecting, outreach, and appointment setting—you just show up and close deals."
    },
  ]

  return (
    <section id="problem-solution-section" className="bg-slate-900 py-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-30"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Why Your Lead Gen Is{" "}
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Stuck</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            (And How to Fix It Fast)
          </p>
        </div>

        <div className="space-y-8">
          {problems.map((item, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${index * 200}ms` }}
              onMouseEnter={() => setActiveSection(index)}
              onMouseLeave={() => setActiveSection(null)}
            >
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300">
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Problem Side */}
                  <div className="p-8 bg-gradient-to-br from-red-900/20 to-orange-900/10 border-b md:border-b-0 md:border-r border-slate-700">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <span className="text-5xl font-black text-red-500/30">{item.number}</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <AlertTriangle className="h-5 w-5 text-red-400" />
                          <span className="text-sm font-semibold text-red-400 uppercase tracking-wider">Problem</span>
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-4">{item.problem}</h3>
                        <p className="text-slate-400 leading-relaxed">{item.problemDetail}</p>
                      </div>
                    </div>
                  </div>

                  {/* Solution Side */}
                  <div className="p-8 bg-gradient-to-br from-purple-900/20 to-blue-900/10">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <ArrowRight className={`h-8 w-8 text-purple-400 mt-4 transition-transform duration-300 ${activeSection === index ? "translate-x-2" : ""}`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <CheckCircle className="h-5 w-5 text-green-400" />
                          <span className="text-sm font-semibold text-green-400 uppercase tracking-wider">Solution</span>
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">{item.solution}</h3>
                        <p className="text-slate-300 leading-relaxed">{item.solutionDetail}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "800ms" }}
        >
          <button
            onClick={() => {
              const element = document.getElementById("book-calendar")
              if (element) {
                element.scrollIntoView({ behavior: "smooth" })
              }
            }}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg font-bold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/25 inline-flex items-center gap-2"
          >
            Get Your Custom Growth Plan
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
