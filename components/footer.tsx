import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="text-2xl font-bold">
              Leads<span className="gradient-text-purple-blue">Local</span>
            </div>
            <p className="text-slate-400">
              Building predictable B2B lead pipelines for high-ticket service businesses.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Services</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#services" className="hover:text-purple-400 transition-colors">
                  Direct Job Campaigns
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-purple-400 transition-colors">
                  Referral Partnerships
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-purple-400 transition-colors">
                  Full-Service Management
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Resources</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <Link href="/case-studies" className="hover:text-purple-400 transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  ROI Calculator
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  Industry Reports
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Contact</h4>
            <ul className="space-y-2 text-slate-400">
              <li>support@leadslocal.io</li>
              <li>(949) 990-5080</li>
              <li>
                <a href="#book-calendar" className="hover:text-purple-400 transition-colors">
                  Book a free consultation
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-400">
          <p>&copy; 2024 Leads Local. All rights reserved. Built for results, powered by ROI.</p>
        </div>
      </div>
    </footer>
  )
}
