import React from 'react'
import { Link } from 'react-router-dom'
import { Building2, CheckCircle2, FileCheck2, ArrowRight, ExternalLink } from 'lucide-react'

export default function MsmeTrustSection() {
  return (
    <section
      id="msme-registration"
      aria-labelledby="msme-trust-heading"
      className="relative py-12 sm:py-16 md:py-20 bg-[#F8FAFC] border-t border-slate-200/70 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-100/50 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/40 p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Designation & Overview */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold tracking-wide uppercase">
                <Building2 size={14} className="text-blue-600" />
                <span>Udyam Registered Micro Enterprise</span>
              </div>

              <h2
                id="msme-trust-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight"
              >
                Recognized MSME Services Enterprise in India
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                <strong className="text-slate-900">RUDRIFIX</strong> is an{' '}
                <strong className="text-slate-900">Udyam Registered Micro Enterprise</strong>{' '}
                registered under the Ministry of Micro, Small and Medium Enterprises (MSME), Government of India. Operating in the{' '}
                <strong className="text-slate-900">Services</strong> sector, we deliver Software Development, AI Automation, Web Application Development, and Digital Marketing solutions for startups and growing businesses.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/msme-registration"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-md shadow-blue-600/20 hover:scale-[1.01]"
                >
                  <FileCheck2 size={16} />
                  <span>View Registration Details</span>
                  <ArrowRight size={15} />
                </Link>

                <a
                  href="https://udyamregistration.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold rounded-xl transition-colors"
                >
                  <span>Verify on Udyam Portal</span>
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>

            {/* Right: Compact Registration Verification Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-3.5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                      Official Registration Summary
                    </span>
                    <h3 className="text-base font-black text-slate-900 mt-0.5">
                      Udyam Registration
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                    <CheckCircle2 size={13} />
                    Active
                  </span>
                </div>

                <dl className="space-y-3 text-xs sm:text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-500 font-medium">Business Name</dt>
                    <dd className="font-bold text-slate-900 text-right">RUDRIFIX</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-slate-200/60 pt-2.5">
                    <dt className="text-slate-500 font-medium">Udyam Number</dt>
                    <dd className="font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200 text-right">
                      UDYAM-TN-26-0106520
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-slate-200/60 pt-2.5">
                    <dt className="text-slate-500 font-medium">Enterprise Category</dt>
                    <dd className="font-bold text-slate-900 text-right">Micro Enterprise</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-slate-200/60 pt-2.5">
                    <dt className="text-slate-500 font-medium">Business Activity</dt>
                    <dd className="font-bold text-slate-900 text-right">Services</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-slate-200/60 pt-2.5">
                    <dt className="text-slate-500 font-medium">Registered Under</dt>
                    <dd className="font-semibold text-slate-800 text-right">Ministry of MSME, Govt. of India</dd>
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
