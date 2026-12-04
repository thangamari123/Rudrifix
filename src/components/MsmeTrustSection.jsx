import React from 'react'
import { Link } from 'react-router-dom'
import { Building2, CheckCircle2, FileCheck2, ArrowRight, ExternalLink } from 'lucide-react'

export default function MsmeTrustSection() {
  return (
    <section
      id="msme-registration"
      aria-labelledby="msme-trust-heading"
      className="relative py-6 sm:py-8 md:py-10 bg-[#F8FAFC] border-t border-slate-200/70 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 sm:p-6 lg:p-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center">
            {/* Left: Designation & Compact Overview */}
            <div className="lg:col-span-7 space-y-2.5 sm:space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-bold tracking-wide uppercase">
                <Building2 size={13} className="text-blue-600" />
                <span>Udyam Registered Micro Enterprise</span>
              </div>

              <h2
                id="msme-trust-heading"
                className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-snug"
              >
                Recognized MSME Services Enterprise in India
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                <strong className="text-slate-900">RUDRIFIX</strong> is an{' '}
                <strong className="text-slate-900">Udyam Registered Micro Enterprise</strong>{' '}
                under the Ministry of MSME, Government of India, operating in the{' '}
                <strong className="text-slate-900">Services</strong> sector for Software Development, AI Automation, Web Applications, and Digital Marketing.
              </p>

              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-0.5">
                <Link
                  to="/msme-registration"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold rounded-lg sm:rounded-xl transition-colors shadow-sm shadow-blue-600/20"
                >
                  <FileCheck2 size={14} />
                  <span>View Registration</span>
                  <ArrowRight size={13} />
                </Link>

                <a
                  href="https://udyamregistration.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold rounded-lg sm:rounded-xl transition-colors"
                >
                  <span>Verify on Udyam Portal</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>

            {/* Right: Compact 2x2 Registration Summary Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3.5 sm:p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200/80">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                      Udyam Registration Number
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-black text-blue-700">
                      UDYAM-TN-26-0106520
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] sm:text-[11px] font-bold shrink-0">
                    <CheckCircle2 size={11} />
                    Active
                  </span>
                </div>

                <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-[11px] sm:text-xs">
                  <div>
                    <dt className="text-slate-500 font-medium">Business Name</dt>
                    <dd className="font-bold text-slate-900">RUDRIFIX</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 font-medium">Enterprise Category</dt>
                    <dd className="font-bold text-slate-900">Micro Enterprise</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 font-medium">Business Activity</dt>
                    <dd className="font-bold text-slate-900">Services</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 font-medium">Ministry</dt>
                    <dd className="font-semibold text-slate-800">MSME, Govt. of India</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
