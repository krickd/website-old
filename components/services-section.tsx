"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Handshake, BarChart3 } from "lucide-react"

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 9,
    hours: 14,
    minutes: 21,
    seconds: 45,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev

        if (seconds > 0) {
          seconds--
        } else if (minutes > 0) {
          minutes--
          seconds = 59
        } else if (hours > 0) {
          hours--
          minutes = 59
          seconds = 59
        } else if (days > 0) {
          days--
          hours = 23
          minutes = 59
          seconds = 59
        }

        return { days, hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="text-center text-xs sm:text-sm text-white mb-2">
      <div className="font-medium">Expires in:</div>
      <div className="font-mono font-bold text-white">
        {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
      </div>
    </div>
  )
}

export function ServicesSection() {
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

    const element = document.getElementById("services")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const scrollToCalendar = () => {
    document.getElementById("book-calendar")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  const services = [
    {
      icon: Mail,
      title: "Direct Job Campaigns",
      description: "Target decision-makers who need your services right now. Perfect for winning new clients directly.",
      features: [
        "Custom prospect research",
        "Personalized outreach sequences",
        "A/B tested messaging",
        "Real-time optimization",
      ],
      price: "$2,000/month",
      popular: false,
    },
    {
      icon: BarChart3,
      title: "Full-Service Management",
      description:
        "Deploy both cold email and call center systems for maximum results. Includes direct job campaigns and referral partnership campaigns.",
      features: [
        "Complete campaign management",
        "Cold email + call center outreach",
        "Dedicated account manager",
        "Weekly performance reports",
        "Continuous optimization",
      ],
      price: "$3,500/month",
      popular: true,
    },
    {
      icon: Handshake,
      title: "Referral Partnership Campaigns",
      description: "Connect with businesses who can send you consistent, high-quality referrals month after month.",
      features: [
        "Partner ecosystem mapping",
        "Relationship-building sequences",
        "Joint venture proposals",
        "Partnership tracking",
      ],
      price: "$2,000/month",
      popular: false,
    },
  ]

  return (
    <section
      id="services"
      className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800 border-t-2 border-purple-500/50 particle-bg relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-blue-500/5"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-4 mb-12 lg:mb-16">
          <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent drop-shadow-lg">
            Choose Your Growth Strategy
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-3xl mx-auto px-4">
            Whether you need direct clients or referral partners, we have the proven campaigns to scale your revenue
            predictably.
          </p>
          <div className="inline-block bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium animate-pulse">
            🚀 Start Scaling with Predictable Demand
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-8 lg:mb-12">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`relative hover:shadow-xl transition-all duration-500 bg-slate-800/80 backdrop-blur-sm border-slate-600 hover:border-purple-400/50 animate-card-hover-lift hover:scale-105 ${
                service.popular ? "md:scale-105 shadow-2xl border-purple-500 ring-2 ring-purple-500/20" : ""
              } ${isVisible ? `animate-fade-in-up animate-delay-${(index + 1) * 200}` : ""}`}
            >
              {service.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="gradient-purple-blue text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse-glow">
                    Most Popular
                  </div>
                </div>
              )}

              <CardHeader className="text-center pb-4 p-4 sm:p-6">
                <div className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 gradient-purple-blue rounded-xl mx-auto mb-4 animate-float-subtle">
                  <service.icon className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                </div>
                <CardTitle className="text-lg sm:text-xl text-white leading-tight">{service.title}</CardTitle>
                <p className="text-sm text-slate-300 leading-relaxed mt-2">{service.description}</p>
              </CardHeader>

              <CardContent className="space-y-4 p-4 sm:p-6">
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start text-sm text-slate-300">
                      <div className="w-2 h-2 gradient-purple-blue rounded-full mr-3 mt-2 animate-pulse flex-shrink-0"></div>
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-slate-700">
                  <div className="text-xl sm:text-2xl font-bold text-white mb-4">{service.price}</div>
                  <Button
                    onClick={scrollToCalendar}
                    className="w-full gradient-purple-blue hover:gradient-hover-purple-blue text-white hover-glow text-sm py-3"
                  >
                    Get Started
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
            <Card className="relative bg-gradient-to-br from-green-900/40 to-emerald-800/40 border-green-400 border-2 shadow-2xl hover:shadow-green-500/20 transition-all duration-300 hover:scale-105">
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-2 sm:px-3 lg:px-4 py-1 rounded-full text-xs font-medium animate-bounce">
                  LIMITED TIME
                </div>
              </div>

              <CardContent className="px-4 sm:px-6 py-6">
                <div className="text-center space-y-3">
                  <div className="text-lg sm:text-xl font-bold text-white">Low-Risk Lead Generation</div>
                  <div className="text-sm text-green-200">Only 60 day commitment</div>
                  <div className="text-xs text-green-300">Pay per lead with minimal upfront investment</div>

                  <CountdownTimer />

                  <div className="py-3">
                    <div className="flex items-center justify-center space-x-6">
                      <div className="text-center">
                        <div className="text-xl font-bold text-white">$200</div>
                        <div className="text-xs text-green-200">per lead</div>
                      </div>
                      <div className="w-px h-10 bg-green-500/30"></div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-white">$1,000</div>
                        <div className="text-xs text-green-200">deposit to start</div>
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={scrollToCalendar}
                    className="bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white px-8 py-3 text-sm font-medium w-full"
                  >
                    Claim Offer
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="relative bg-gradient-to-br from-orange-900/40 to-red-800/40 border-orange-400 border-2 shadow-2xl hover:shadow-orange-500/20 transition-all duration-300 hover:scale-105">
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white px-2 sm:px-3 lg:px-4 py-1 rounded-full text-xs font-medium animate-bounce delay-500">
                  10X RESULTS
                </div>
              </div>

              <CardContent className="px-4 sm:px-6 py-6">
                <div className="text-center space-y-3">
                  <div className="text-lg sm:text-xl font-bold text-white">Whale Campaign</div>
                  <div className="text-sm text-orange-200">Cold email + call center systems • 10x leads expected</div>
                  <div className="text-xs text-orange-300">Includes both referral and direct job campaigns</div>

                  <div className="text-center text-sm text-orange-300 mb-2">
                    <div className="font-medium">up to 70,000 businesses</div>
                    <div className="font-mono font-bold text-orange-400">contacted each month</div>
                  </div>

                  <div className="py-3">
                    <div className="flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-xl font-bold text-white">$5,000</div>
                        <div className="text-xs text-orange-200">per month</div>
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={scrollToCalendar}
                    className="bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 text-white px-8 py-3 text-sm font-medium w-full"
                  >
                    Get 10x Results
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
