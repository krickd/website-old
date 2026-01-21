"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Header() {
  const scrollToCalendar = () => {
    const calendarSection = document.getElementById("book-calendar")
    if (calendarSection) {
      calendarSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm border-b border-slate-700 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold hover:opacity-80 transition-opacity">
              <span className="text-white">Leads</span>
              <span className="gradient-text-purple-blue">Local</span>
            </Link>
          </div>

          <nav className="hidden lg:flex items-center space-x-6">
            <button
              onClick={() => scrollToSection("results")}
              className="text-slate-300 hover:text-purple-400 transition-colors cursor-pointer text-sm"
            >
              Results
            </button>
            <button
              onClick={() => scrollToSection("how-it-works-section")}
              className="text-slate-300 hover:text-purple-400 transition-colors cursor-pointer text-sm"
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-slate-300 hover:text-purple-400 transition-colors cursor-pointer text-sm"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("case-studies")}
              className="text-slate-300 hover:text-purple-400 transition-colors cursor-pointer text-sm"
            >
              Case Studies
            </button>
            <button
              onClick={() => scrollToSection("why-choose-us-section")}
              className="text-slate-300 hover:text-purple-400 transition-colors cursor-pointer text-sm"
            >
              Why Us
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            <Link href="https://app.leadslocal.io" target="_blank" rel="noopener noreferrer">
              <Button
                variant="outline"
                className="hidden sm:inline-flex bg-transparent border-slate-600 text-slate-300 hover:bg-slate-800"
              >
                Login
              </Button>
            </Link>
            <Button
              onClick={scrollToCalendar}
              className="gradient-purple-blue hover:gradient-hover-purple-blue text-white px-6 py-2.5 font-semibold text-sm shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 animate-pulse"
            >
              Book My Free Growth Audit
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
