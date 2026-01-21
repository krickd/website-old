"use client"

export function CompanyLogosSection() {
  const companies = ["Apollo.io", "Salesforce", "HubSpot", "ZoomInfo", "Clay", "Octave", "HighLevel", "HeyReach"]

  return (
    <section className="py-12 bg-slate-800 border-y-2 border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-lg text-slate-300 font-semibold">Trusted by industry leaders:</p>
        </div>

        {/* Desktop version */}
        <div className="hidden md:block relative overflow-hidden">
          <div className="flex animate-scroll-horizontal space-x-12">
            {/* First set of companies */}
            {companies.map((company, index) => (
              <div
                key={`first-${index}`}
                className="flex-shrink-0 text-slate-300 font-bold text-xl hover:text-purple-400 transition-colors duration-300"
              >
                {company}
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {companies.map((company, index) => (
              <div
                key={`second-${index}`}
                className="flex-shrink-0 text-slate-300 font-bold text-xl hover:text-purple-400 transition-colors duration-300"
              >
                {company}
              </div>
            ))}
          </div>
        </div>

        <div className="md:hidden relative overflow-hidden">
          <div className="flex animate-scroll-horizontal space-x-8">
            {/* All companies in one row, duplicated for seamless loop */}
            {companies.concat(companies).map((company, index) => (
              <div
                key={`mobile-${index}`}
                className="flex-shrink-0 text-slate-300 font-semibold text-base hover:text-purple-400 transition-colors duration-300 whitespace-nowrap"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
