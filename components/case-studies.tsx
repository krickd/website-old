import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export function CaseStudies() {
  const cases = [
    {
      company: "FloodPros, USA",
      industry: "Restoration Services • Bradenton, FL",
      result: "$1M+ in new revenue",
      timeframe: "first year",
      description:
        "Built a systematic referral partnership campaign that transformed FloodPros from storm-dependent revenue to a predictable multi 7-figure revenue stream through strategic partnerships.",
      metrics: [
        { label: "Referral Partner Leads", value: "213" },
        { label: "Official Partnerships", value: "55" },
        { label: "ROI", value: "71x" },
      ],
    },
    {
      company: "Western Montana Roofing",
      industry: "Roofing Services • Missoula, MT",
      result: "$1.5M in new pipeline",
      timeframe: "2 months",
      description:
        "Built a three-pronged campaign strategy generating direct commercial opportunities, referral partnerships, and reactivating cold prospects simultaneously.",
      metrics: [
        { label: "Direct Opportunities", value: "29" },
        { label: "Referral Leads", value: "47" },
        { label: "Reactivated Projects", value: "12" },
      ],
    },
    {
      company: "Lower Mainland Roofing",
      industry: "Commercial Roofing • B.C.",
      result: "$8M in roofing jobs",
      timeframe: "6 months",
      description:
        "Generated 260 qualified commercial roofing leads resulting in $4M in proposals within the first 10 days, scaling to nearly $8M in contracted work within 6 months.",
      metrics: [
        { label: "Qualified Leads", value: "260" },
        { label: "Proposal Value", value: "$8M" },
        { label: "Largest Deal", value: "$1.8M" },
      ],
    },
    {
      company: "Icon Fire Prevention Inc.",
      industry: "Hood Cleaning Services • Corona, CA",
      result: "112 hood cleaning leads",
      timeframe: "2 months",
      description:
        "Generated 112 hood cleaning leads with a 73% close rate into recurring clients requiring services every 2-3 months. Rapidly expanding into new territories with additional service technicians.",
      metrics: [
        { label: "Total Leads", value: "112" },
        { label: "Close Rate", value: "73%" },
        { label: "Service Frequency", value: "2-3 mo" },
      ],
    },
    {
      company: "Treasure State Kitchen Exhaust",
      industry: "Hood Cleaning Services • Helena, MT",
      result: "59 hood cleaning leads",
      timeframe: "3 months",
      description:
        "Despite operating in a rural market with limited commercial kitchens, generated 59 qualified hood cleaning leads with a 64% close rate into recurring clients.",
      metrics: [
        { label: "Total Leads", value: "59" },
        { label: "Close Rate", value: "64%" },
        { label: "Rural Market", value: "✓" },
      ],
    },
    {
      company: "Airlite Hood Cleaning",
      industry: "Hood Cleaning Services . Nashville, TN",
      result: "77 hood cleaning leads",
      timeframe: "2 months",
      description:
        "Generated the client 77 hood cleaning leads with commercial kitchens seeking their recurring services in the first two months. Airlite closed 52% of their leads into new clients.",
      metrics: [
        { label: "Total Leads", value: "77" },
        { label: "Close Rate", value: "52%" },
        { label: "Timeframe", value: "2 mo" },
      ],
    },
  ]

  const testimonials = [
    {
      quote: "24 restoration calls scheduled in just the first two weeks. Incredible results.",
      name: "Eric Argueta",
      title: "Complete Flood Restoration",
      image: "/professional-male-business-owner-headshot.jpg",
    },
    {
      quote: "Leads Local has been a valuable asset. I found two of my top clients from their leads.",
      name: "Jennifer Cho",
      title: "Golden Coast Cleaning Services",
      image: "/professional-asian-woman-business-owner-headshot.jpg",
    },
    {
      quote: "They connected us with partners and customers in our local area. The results speak for themselves.",
      name: "Andy Paynter",
      title: "Arrow Exterior Design",
      image: "/professional-contractor-headshot.png",
    },
    {
      quote: "Our campaign was profitable from month one. The opportunities keep coming in.",
      name: "Anthony Allen",
      title: "Allen Capital & Antson Enterprises",
      image: "/executive-business-owner-headshot.jpg",
    },
    {
      quote: "I recently won a bid to do 4 locations with a 5th pending. I couldn't have done it without them.",
      name: "Otis Johnson",
      title: "JJS Commercial Cleaning",
      image: "/professional-african-american-business-owner-heads.jpg",
    },
    {
      quote: "Quality leads turned into meaningful relationships and new revenue.",
      name: "Peyton Lee",
      title: "Building Waters, Inc.",
      image: "/professional-business-executive-headshot.jpg",
    },
    {
      quote: "Super helpful team. Excited to see the magic they deliver.",
      name: "Devyn Haney",
      title: "Cooking Clean Kitchen Exhaust Services",
      image: "/young-business-owner-headshot.jpg",
    },
  ]

  return (
    <section id="case-studies" className="py-20 bg-slate-900 border-t-2 border-slate-700 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-white">Real Results from Real Businesses</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            See how we've helped businesses like yours build predictable, profitable lead generation systems.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {cases.map((caseStudy, index) => (
            <Card key={index} className="hover:shadow-xl transition-shadow bg-slate-800 border-slate-700">
              <CardContent className="p-8 space-y-6">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">{caseStudy.company}</h3>
                  <p className="text-slate-300">{caseStudy.industry}</p>
                </div>

                <div className="space-y-2">
                  <div className="text-2xl font-bold gradient-text-purple-blue">{caseStudy.result}</div>
                  <div className="text-slate-300">in {caseStudy.timeframe}</div>
                </div>

                <p className="text-slate-300 leading-relaxed">{caseStudy.description}</p>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-600">
                  {caseStudy.metrics.map((metric, metricIndex) => (
                    <div key={metricIndex} className="text-center">
                      <div className="font-bold text-white">{metric.value}</div>
                      <div className="text-xs text-slate-400">{metric.label}</div>
                    </div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full bg-transparent border-slate-600 text-slate-300 hover:bg-slate-700"
                  asChild
                >
                  <Link
                    href={
                      index === 0
                        ? "/case-studies#floodpros-usa"
                        : index === 1
                          ? "/case-studies#western-montana-roofing"
                          : index === 2
                            ? "/case-studies#lower-mainland-roofing"
                            : index === 3
                              ? "/case-studies#icon-fire-prevention-inc"
                              : index === 4
                                ? "/case-studies#treasure-state-kitchen-exhaust"
                                : "/case-studies#airlite-hood-cleaning"
                    }
                  >
                    Read Full Case Study
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16">
          <div className="hidden md:block overflow-hidden">
            <div className="animate-scroll-horizontal-seamless flex space-x-6">
              {/* First set of testimonials */}
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-[480px] bg-slate-800 rounded-xl p-5 border border-slate-700"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={`${testimonial.name}, ${testimonial.title}`}
                        width={48}
                        height={48}
                        sizes="48px"
                        className="rounded-full object-cover border-2 border-purple-500"
                        loading="lazy"
                        priority={index < 2}
                      />
                    </div>
                    <div className="flex-1">
                      <blockquote className="text-slate-200 leading-relaxed mb-2 text-sm">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="flex items-center justify-between">
                        <div className="text-slate-300 text-sm">
                          <span className="font-semibold text-white">{testimonial.name}</span>
                          <span className="text-slate-400"> • {testimonial.title}</span>
                        </div>
                        <div className="flex space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <svg key={i} className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="md:hidden space-y-4">
            {/* Row 1 */}
            <div className="overflow-hidden">
              <div className="animate-scroll-horizontal flex space-x-4">
                {testimonials.slice(0, 3).map((testimonial, index) => (
                  <div
                    key={`mobile-row1-${index}`}
                    className="flex-shrink-0 w-[280px] bg-slate-800 rounded-lg p-3 border border-slate-700"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <Image
                          src={testimonial.image || "/placeholder.svg"}
                          alt={`${testimonial.name}, ${testimonial.title}`}
                          width={32}
                          height={32}
                          sizes="32px"
                          className="rounded-full object-cover border border-purple-500"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex-1">
                        <blockquote className="text-slate-200 leading-relaxed mb-2 text-xs">
                          "{testimonial.quote.substring(0, 120)}..."
                        </blockquote>
                        <div className="text-slate-300 text-xs">
                          <span className="font-semibold text-white">{testimonial.name}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2 */}
            <div className="overflow-hidden">
              <div className="animate-scroll-horizontal-reverse flex space-x-4">
                {testimonials.slice(3, 6).map((testimonial, index) => (
                  <div
                    key={`mobile-row2-${index}`}
                    className="flex-shrink-0 w-[280px] bg-slate-800 rounded-lg p-3 border border-slate-700"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <Image
                          src={testimonial.image || "/placeholder.svg"}
                          alt={`${testimonial.name}, ${testimonial.title}`}
                          width={32}
                          height={32}
                          sizes="32px"
                          className="rounded-full object-cover border border-purple-500"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex-1">
                        <blockquote className="text-slate-200 leading-relaxed mb-2 text-xs">
                          "{testimonial.quote.substring(0, 120)}..."
                        </blockquote>
                        <div className="text-slate-300 text-xs">
                          <span className="font-semibold text-white">{testimonial.name}</span>
                        </div>
                      </div>
                    </div>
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
