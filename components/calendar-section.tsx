"use client"

import { useEffect } from "react"

export function CalendarSection() {
  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://link.leadslocal.io/js/form_embed.js"
    script.type = "text/javascript"
    document.body.appendChild(script)

    const style = document.createElement("style")
    style.textContent = `
      #zYbGc4mRpMB7R82hT9p8_1755092983787 {
        background: linear-gradient(135deg, #1e293b, #0f172a) !important;
        border-radius: 12px !important;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8), inset 0 0 30px rgba(139, 92, 246, 0.1) !important;
        border: 2px solid rgba(139, 92, 246, 0.6) !important;
        filter: drop-shadow(0 0 20px rgba(139, 92, 246, 0.3)) !important;
      }
      
      #zYbGc4mRpMB7R82hT9p8_1755092983787 * {
        color: white !important;
        background-color: transparent !important;
      }
      
      .calendar-container {
        position: relative;
        background: linear-gradient(135deg, #1e293b, #334155);
        border-radius: 16px;
        padding: 0;
        overflow: visible;
      }

      /* Added pulsing border and spotlight effect around the calendar form */
      .calendar-container::before {
        content: '';
        position: absolute;
        top: -4px;
        left: -4px;
        right: -4px;
        bottom: -4px;
        background: linear-gradient(45deg, #8b5cf6, #3b82f6, #8b5cf6, #3b82f6);
        background-size: 400% 400%;
        border-radius: 20px;
        z-index: -1;
        animation: gradient-pulse 3s ease-in-out infinite;
      }

      /* Added animated corner indicators pointing to the form */
      .calendar-container::after {
        content: '';
        position: absolute;
        top: -20px;
        left: 50%;
        transform: translateX(-50%);
        width: 0;
        height: 0;
        border-left: 20px solid transparent;
        border-right: 20px solid transparent;
        border-top: 30px solid #8b5cf6;
        filter: drop-shadow(0 0 15px rgba(139, 92, 246, 0.8));
        animation: bounce-arrow 2s infinite;
        z-index: 10;
      }

      /* Added floating attention dots around the form */
      .attention-dot {
        position: absolute;
        width: 12px;
        height: 12px;
        background: #8b5cf6;
        border-radius: 50%;
        animation: float-dot 2.5s infinite ease-in-out;
        box-shadow: 0 0 20px rgba(139, 92, 246, 0.8);
      }

      .attention-dot:nth-child(1) {
        top: 20%;
        left: -30px;
        animation-delay: 0s;
      }

      .attention-dot:nth-child(2) {
        top: 50%;
        left: -40px;
        animation-delay: 0.8s;
      }

      .attention-dot:nth-child(3) {
        top: 80%;
        left: -30px;
        animation-delay: 1.6s;
      }

      .attention-dot:nth-child(4) {
        top: 20%;
        right: -30px;
        animation-delay: 0.4s;
      }

      .attention-dot:nth-child(5) {
        top: 50%;
        right: -40px;
        animation-delay: 1.2s;
      }

      .attention-dot:nth-child(6) {
        top: 80%;
        right: -30px;
        animation-delay: 2s;
      }

      @keyframes gradient-pulse {
        0%, 100% {
          background-position: 0% 50%;
          opacity: 0.8;
        }
        50% {
          background-position: 100% 50%;
          opacity: 1;
        }
      }

      @keyframes bounce-arrow {
        0%, 100% {
          transform: translateX(-50%) translateY(0px);
        }
        50% {
          transform: translateX(-50%) translateY(-10px);
        }
      }

      @keyframes float-dot {
        0%, 100% {
          transform: translateY(0px) scale(1);
          opacity: 0.7;
        }
        50% {
          transform: translateY(-15px) scale(1.2);
          opacity: 1;
        }
      }

      /* Hide attention elements on mobile */
      @media (max-width: 768px) {
        .attention-dot, .calendar-container::after {
          display: none;
        }
        .calendar-container {
          overflow: hidden;
        }
      }
    `
    document.head.appendChild(style)

    return () => {
      document.body.removeChild(script)
      document.head.removeChild(style)
    }
  }, [])

  return (
    <section
      id="book-calendar"
      className="bg-gradient-to-br from-slate-800 via-slate-900 to-gray-900 py-20 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 text-center">
          Book My Revenue Growth
          <br />
          Strategy Call
        </h2>

        <div className="calendar-container relative">
          <div className="attention-dot"></div>
          <div className="attention-dot"></div>
          <div className="attention-dot"></div>
          <div className="attention-dot"></div>
          <div className="attention-dot"></div>
          <div className="attention-dot"></div>

          <iframe
            src="https://link.leadslocal.io/widget/booking/zYbGc4mRpMB7R82hT9p8"
            style={{
              width: "100%",
              border: "none",
              overflow: "hidden",
              minHeight: "600px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #1e293b, #0f172a)",
              display: "block",
            }}
            scrolling="no"
            id="zYbGc4mRpMB7R82hT9p8_1755092983787"
            className="w-full"
          />
        </div>
      </div>
    </section>
  )
}
