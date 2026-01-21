"use client"

import { useState, useEffect, useRef } from "react"
import { TrendingUp, Star } from "lucide-react"

export function HeroSection() {
  const [leadsGenerated, setLeadsGenerated] = useState(47944)
  const [leadsThisYear, setLeadsThisYear] = useState(27981)
  const [isVisible, setIsVisible] = useState(false)
  const [typingText, setTypingText] = useState("")
  const [showCursor, setShowCursor] = useState(true)
  const [isInView, setIsInView] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const line1Text = "Less Headaches."
  const line2Text = "More Jobs."
  const line3Text = "Exclusive Leads & Appts Delivered. No Ads. No SEO. No Doorknocking."

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      { threshold: 0.05 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setIsVisible(true)

    if (!isInView) return

    const interval = setInterval(() => {
      setLeadsGenerated((prev) => prev + Math.floor(Math.random() * 2) + 1)
    }, 5000)

    const scheduleNextIncrement = () => {
      const randomDelay = Math.random() * 4000 + 2000
      const randomIncrement = Math.random() < 0.8 ? 1 : 2

      setTimeout(() => {
        if (isInView) {
          setLeadsThisYear((prev) => prev + randomIncrement)
          scheduleNextIncrement()
        }
      }, randomDelay)
    }

    scheduleNextIncrement()

    let i = 0
    const fullText = line1Text + " " + line2Text
    const typingInterval = setInterval(() => {
      if (i < fullText.length && isInView) {
        setTypingText(fullText.slice(0, i + 1))
        i++
      } else if (i >= fullText.length) {
        clearInterval(typingInterval)
        setShowCursor(false)
      }
    }, 100)

    const cursorInterval = setInterval(() => {
      if (isInView) {
        setShowCursor((prev) => !prev)
      }
    }, 600)

    return () => {
      clearInterval(interval)
      clearInterval(typingInterval)
      clearInterval(cursorInterval)
    }
  }, [isInView])

  const scrollToCalendar = () => {
    document.getElementById("book-calendar")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  const getCursorPosition = () => {
    const currentLength = typingText.length
    if (currentLength <= line1Text.length) return "line1"
    if (currentLength <= line1Text.length + 1 + line2Text.length) return "line2"
    return "line3"
  }

  return (
    <section
      ref={sectionRef}
      className="pt-16 pb-8 sm:pt-20 sm:pb-12 lg:pt-24 lg:pb-16 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 particle-bg relative overflow-hidden"
    >
      {isInView && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-[20%] left-[10%] w-12 h-12 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-full blur-lg animate-float will-change-transform"></div>
          <div className="absolute top-[60%] right-[10%] w-10 h-10 bg-gradient-to-r from-blue-500/8 to-purple-500/8 rounded-full blur-md animate-float-delayed will-change-transform"></div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div
            className={`space-y-6 lg:space-y-8 transform transition-all duration-1000 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}
          >
            <div className="space-y-4 lg:space-y-6">
              <div className="space-y-2">
                <h1 className="block sm:hidden text-3xl font-bold leading-tight min-h-[180px]">
                  <span className="typing-effect">
                    <div className="text-2xl font-bold mb-3 flex items-center gap-2">
                      <span className="text-white">Leads</span>
                      <span className="gradient-text-purple-blue -ml-1">Local</span>
                      <span className="text-purple-400">=</span>
                    </div>
                    <div className="text-white font-bold text-3xl">
                      {typingText.slice(0, line1Text.length)}
                      {getCursorPosition() === "line1" && showCursor && (
                        <span className="animate-pulse text-purple-400">|</span>
                      )}
                    </div>
                    {typingText.length > line1Text.length && (
                      <div className="gradient-text-purple-blue text-4xl font-black">
                        {typingText.slice(line1Text.length + 1, line1Text.length + 1 + line2Text.length)}
                        {getCursorPosition() === "line2" && showCursor && (
                          <span className="animate-pulse text-purple-400">|</span>
                        )}
                      </div>
                    )}
                  </span>
                  <div className="text-white font-normal mt-4 space-y-1">
                    <div className="text-base">Exclusive Leads & Appts Delivered.</div>
                    <div className="text-sm">No Ads. No SEO. No Doorknocking.</div>
                  </div>
                </h1>

                <h1 className="hidden sm:block text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight min-h-[120px] sm:min-h-[160px] lg:min-h-[220px] xl:min-h-[260px]">
                  <span className="typing-effect block">
                    <div className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 flex items-center gap-3">
                      <span className="text-white">Leads</span>
                      <span className="gradient-text-purple-blue -ml-2">Local</span>
                      <span className="text-purple-400">=</span>
                    </div>
                    <div className="text-white font-bold">
                      {typingText.slice(0, line1Text.length)}
                      {getCursorPosition() === "line1" && showCursor && (
                        <span className="animate-pulse text-purple-400">|</span>
                      )}
                    </div>
                    {typingText.length > line1Text.length && (
                      <div className="gradient-text-purple-blue font-black">
                        {typingText.slice(line1Text.length + 1, line1Text.length + 1 + line2Text.length)}
                        {getCursorPosition() === "line2" && showCursor && (
                          <span className="animate-pulse text-purple-400">|</span>
                        )}
                      </div>
                    )}
                  </span>
                  <div className="text-white font-normal mt-6 space-y-2">
                    <div className="text-lg sm:text-xl lg:text-2xl">Exclusive Leads & Appts Delivered.</div>
                    <div className="text-base sm:text-lg lg:text-xl">No Ads. No SEO. No Doorknocking.</div>
                  </div>
                </h1>
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: "3s" }}>
                <button
                  onClick={scrollToCalendar}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center w-full sm:w-auto justify-center"
                >
                  See If My Market Is Available
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div
            className={`relative transform transition-all duration-1000 mt-8 lg:mt-0 ${isVisible ? "animate-slide-in-right" : "opacity-0"}`}
            style={{ animationDelay: "1s" }}
          >
            <div className="bg-slate-800 rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8 border border-slate-700 hover-lift">
              <div className="space-y-4 lg:space-y-6">
                <div className="text-center">
                  <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-white mb-3 lg:mb-4 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-green-400" />
                    Our Track Record
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {[
                    { label: "$53.2M Client Revenue Generated", value: "$53.2M", delay: "2s" },
                    { label: "Average ROI", value: "8.2x", delay: "2.3s" },
                    {
                      label: "Leads Generated This Year",
                      value: leadsThisYear.toLocaleString(),
                      delay: "2.6s",
                      highlight: true,
                    },
                    { label: "Active Clients", value: "247", delay: "2.9s" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className={`text-center p-3 sm:p-4 bg-slate-900 rounded-lg hover:bg-slate-700 hover:scale-105 transition-all duration-300 animate-fade-in-up ${
                        item.highlight ? "bg-gradient-to-br from-purple-900/20 to-blue-900/20" : ""
                      }`}
                      style={{ animationDelay: item.delay }}
                    >
                      <div
                        className={`text-lg sm:text-xl lg:text-2xl font-bold animate-counter-up ${
                          item.highlight
                            ? "sm:text-xl lg:text-3xl gradient-text-purple-blue"
                            : "gradient-text-purple-blue"
                        }`}
                      >
                        {item.value}
                      </div>
                      <div
                        className={`text-xs sm:text-sm leading-tight ${item.highlight ? "text-purple-300 font-semibold" : "text-slate-400"}`}
                      >
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className="text-center pt-3 sm:pt-4 border-t border-slate-700 animate-fade-in-up"
                  style={{ animationDelay: "3s" }}
                >
                  <div className="flex items-center justify-center space-x-2 text-xs sm:text-sm text-slate-400">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span>Results updated in real-time</span>
                  </div>
                </div>

                <div
                  className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-3 sm:p-4 animate-fade-in-up mt-4"
                  style={{ animationDelay: "3.2s" }}
                >
                  <div className="flex items-start space-x-2 sm:space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-gradient-to-r from-purple-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm">
                        JL
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center space-x-1 mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-white font-medium italic text-xs sm:text-sm lg:text-base leading-relaxed">
                        "Our investment ROI was achieved for the entire year in the first couple months with Leads
                        Local, this is a business owner's dream."
                      </p>
                      <p className="text-purple-300 text-xs sm:text-sm mt-1">— Jamal Lally, FloodPros</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
