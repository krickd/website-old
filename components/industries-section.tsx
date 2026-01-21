"use client"

import { useState, useEffect, useRef } from "react"

export function IndustriesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-12 bg-slate-900 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-12 transform transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <p className="text-slate-400 mb-6 text-lg">Trusted across industries</p>

          {/* Desktop version - 2 rows */}
          <div className="hidden md:block space-y-4">
            <div className="overflow-hidden">
              <div className="animate-scroll-horizontal flex space-x-6 whitespace-nowrap">
                {[
                  "Home Services",
                  "Roofing",
                  "Hood Cleaning",
                  "Water Damage Restoration",
                  "Kitchen Exhaust Cleaning",
                  "Pest Control",
                  "Commercial Cleaning",
                  "Carpet Cleaning",
                  "Window Cleaning",
                  "HVAC",
                  "Insurance",
                ]
                  .concat([
                    "Home Services",
                    "Roofing",
                    "Hood Cleaning",
                    "Water Damage Restoration",
                    "Kitchen Exhaust Cleaning",
                    "Pest Control",
                    "Commercial Cleaning",
                    "Carpet Cleaning",
                    "Window Cleaning",
                    "HVAC",
                    "Insurance",
                  ])
                  .map((industry, index) => (
                    <div
                      key={`row1-${industry}-${index}`}
                      className="text-slate-300 font-medium hover:text-purple-300 transition-all duration-300 hover:scale-110 cursor-default px-4 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50 flex-shrink-0"
                    >
                      {industry}
                    </div>
                  ))}
              </div>
            </div>

            <div className="overflow-hidden">
              <div className="animate-scroll-horizontal-reverse flex space-x-6 whitespace-nowrap">
                {[
                  "Debt Consolidation",
                  "Accounting",
                  "Marketing Agencies",
                  "Mold Inspectors",
                  "Fire & Smoke Restoration",
                  "Plumbing",
                  "Solar Installation",
                  "Tax Consulting",
                  "Painting",
                  "Facility Services",
                  "Energy Efficiency",
                ]
                  .concat([
                    "Debt Consolidation",
                    "Accounting",
                    "Marketing Agencies",
                    "Mold Inspectors",
                    "Fire & Smoke Restoration",
                    "Plumbing",
                    "Solar Installation",
                    "Tax Consulting",
                    "Painting",
                    "Facility Services",
                    "Energy Efficiency",
                  ])
                  .map((industry, index) => (
                    <div
                      key={`row2-${industry}-${index}`}
                      className="text-slate-300 font-medium hover:text-blue-300 transition-all duration-300 hover:scale-110 cursor-default px-4 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50 flex-shrink-0"
                    >
                      {industry}
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Mobile version - 2 rows */}
          <div className="md:hidden space-y-2">
            <div className="overflow-hidden">
              <div className="animate-scroll-horizontal flex space-x-3 whitespace-nowrap">
                {[
                  "Home Services",
                  "Roofing",
                  "Hood Cleaning",
                  "Water Damage",
                  "Kitchen Exhaust",
                  "Pest Control",
                  "Commercial Cleaning",
                  "Carpet Cleaning",
                  "Window Cleaning",
                  "HVAC",
                  "Insurance",
                ]
                  .concat([
                    "Home Services",
                    "Roofing",
                    "Hood Cleaning",
                    "Water Damage",
                    "Kitchen Exhaust",
                    "Pest Control",
                    "Commercial Cleaning",
                    "Carpet Cleaning",
                    "Window Cleaning",
                    "HVAC",
                    "Insurance",
                  ])
                  .map((industry, index) => (
                    <div
                      key={`mobile-row1-${industry}-${index}`}
                      className="text-slate-300 text-xs font-medium px-2 py-1 bg-slate-800/50 rounded border border-slate-700/50 flex-shrink-0"
                    >
                      {industry}
                    </div>
                  ))}
              </div>
            </div>

            <div className="overflow-hidden">
              <div className="animate-scroll-horizontal-reverse flex space-x-3 whitespace-nowrap">
                {[
                  "Debt Consolidation",
                  "Accounting",
                  "Marketing",
                  "Mold Inspectors",
                  "Fire & Smoke",
                  "Plumbing",
                  "Solar",
                  "Tax Consulting",
                  "Painting",
                  "Facility Services",
                  "Energy Efficiency",
                ]
                  .concat([
                    "Debt Consolidation",
                    "Accounting",
                    "Marketing",
                    "Mold Inspectors",
                    "Fire & Smoke",
                    "Plumbing",
                    "Solar",
                    "Tax Consulting",
                    "Painting",
                    "Facility Services",
                    "Energy Efficiency",
                  ])
                  .map((industry, index) => (
                    <div
                      key={`mobile-row2-${industry}-${index}`}
                      className="text-slate-300 text-xs font-medium px-2 py-1 bg-slate-800/50 rounded border border-slate-700/50 flex-shrink-0"
                    >
                      {industry}
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
