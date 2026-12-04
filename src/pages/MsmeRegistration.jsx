import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import BreadcrumbNav from '../components/AEO/BreadcrumbNav'
import { buildWebPageSchema, buildBreadcrumbSchema } from '../utils/schemaBuilders'
import {
  Building2,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  FileCheck2,
  Eye,
  X,
  ArrowRight,
  Code2,
  ShoppingCart,
  Bot,
  Workflow,
  Search,
  Megaphone,
  Palette,
  ShieldCheck
} from 'lucide-react'

const UDYAM_NUMBER = 'UDYAM-TN-26-0106520'
const UDYAM_PORTAL_URL = 'https://udyamregistration.gov.in/'

const coreServices = [
  {
    name: 'Custom Software & Web Development',
    desc: 'Tailored web applications, SaaS platforms, and scalable software engineered with modern frameworks.',
    href: '/web-development',
    icon: Code2,
  },
  {
    name: 'Website & E-commerce Development',
    desc: 'High-converting corporate websites and responsive e-commerce storefronts built for speed and SEO.',
    href: '/ecommerce-solutions',
    icon: ShoppingCart,
  },
  {
    name: 'AI Automation Solutions',
    desc: 'Intelligent AI workflows, assistants, and automated data pipelines designed to reduce manual effort.',
    href: '/automation-tools',
    icon: Bot,
  },
  {
    name: 'Business Process Automation',
    desc: 'Custom CRM, ERP, and internal workflow tools that streamline daily business operations.',
    href: '/custom-saas-crm',
    icon: Workflow,
  },
  {
    name: 'SEO & Digital Marketing',
    desc: 'Technical SEO, local search optimization, and organic growth strategies for sustainable visibility.',
    href: '/seo-services',
    icon: Search,
  },
  {
    name: 'Google Ads & Meta Ads Management',
    desc: 'ROI-focused paid search and social advertising campaigns engineered for qualified lead generation.',
    href: '/google-ads-management',
    icon: Megaphone,
  },
  {
    name: 'Branding & Creative Design',
    desc: 'Cohesive visual identities, UI/UX design systems, and creative assets that build market trust.',
    href: '/branding',
    icon: Palette,
  },
]

const registrationDetails = [
  { label: 'Company Name', value: 'RUDRIFIX' },
  { label: 'Registration Type', value: 'Udyam Registration' },
  { label: 'Enterprise Category', value: 'Micro Enterprise' },
  { label: 'Business Activity', value: 'Services' },
  { label: 'Registered Under', value: 'Ministry of Micro, Small and Medium Enterprises (MSME), Government of India' },
  { label: 'Udyam Registration Number', value: UDYAM_NUMBER, isMono: true },
]

export default function MsmeRegistration() {
  const [copied, setCopied] = useState(false)
  const [certModalOpen, setCertModalOpen] = useState(false)
  const [certImageAvailable, setCertImageAvailable] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleCopyNumber = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(UDYAM_NUMBER)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const siteUrl = 'https://www.rudrifix.com'
  const pageUrl = `${siteUrl}/msme-registration`
  const pageTitle = 'MSME Udyam Registration | Rudrifix Micro Enterprise (Services)'
  const pageDescription =
    'Rudrifix is an Udyam Registered Micro Enterprise (UDYAM-TN-26-0106520) under the Ministry of MSME, Government of India, operating in the Services sector.'

  const schemas = [
    buildWebPageSchema(pageTitle, pageDescription, pageUrl),
    buildBreadcrumbSchema([
      { name: 'Home', url: siteUrl },
      { name: 'MSME Registration', url: pageUrl },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'RUDRIFIX',
      url: siteUrl,
      identifier: {
        '@type': 'PropertyValue',
        propertyID: 'Udyam Registration Number',
        value: UDYAM_NUMBER,
      },
    },
  ]

  const breadcrumbs = [{ label: 'MSME Registration', href: '/msme-registration' }]

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <SEO
        title={pageTitle}
        description={pageDescription}
        keywords="Rudrifix Udyam Registration, Rudrifix MSME Registered Micro Enterprise, UDYAM-TN-26-0106520, MSME Services Enterprise India, Software Development MSME"
        canonicalUrl="/msme-registration"
        schemas={schemas}
      />

      {/* Hero Section */}
      <section className="relative pt-24 sm:pt-28 md:pt-36 pb-12 sm:pb-16 bg-white border-b border-slate-200/70 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[130px] pointer-events-none -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-100/40 rounded-full blur-[120px] pointer-events-none translate-y-1/3 -translate-x-1/3" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-4">
            <BreadcrumbNav crumbs={breadcrumbs} />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wide mb-5">
            <Building2 size={14} className="text-blue-600" />
            <span>Udyam Registered Micro Enterprise</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.15] mb-5 max-w-4xl">
            Rudrifix – Udyam Registered MSME Company in India
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mb-8">
            <strong className="text-slate-900">RUDRIFIX</strong> is an{' '}
            <strong className="text-slate-900">Udyam Registered Micro Enterprise</strong>{' '}
            recognized under the Ministry of Micro, Small and Medium Enterprises (MSME), Government of India. Operating in the{' '}
            <strong className="text-slate-900">Services</strong> sector, we specialize in Software Development, AI Automation, Web Application Development, and Digital Marketing solutions for startups, small businesses, and growing enterprises.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setCertModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-blue-600/20 hover:scale-[1.01]"
            >
              <Eye size={16} />
              <span>View Original Udyam Certificate</span>
            </button>

            <a
              href={UDYAM_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm transition-all shadow-md"
            >
              <span>Official Udyam Verification Portal</span>
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* Registration Card & Certificate Preview */}
      <section className="py-12 sm:py-16 md:py-20" aria-labelledby="registration-details-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Registration Details Card */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block mb-1">
                    Business Registration Details
                  </span>
                  <h2 id="registration-details-heading" className="text-xl sm:text-2xl font-black text-slate-900">
                    Official MSME Udyam Record
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  <CheckCircle2 size={14} />
                  Registered Services Enterprise
                </span>
              </div>

              <dl className="divide-y divide-slate-100">
                {registrationDetails.map((item) => (
                  <div
                    key={item.label}
                    className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                  >
                    <dt className="text-xs sm:text-sm font-semibold text-slate-500">
                      {item.label}
                    </dt>
                    <dd className="text-sm sm:text-base font-bold text-slate-900 sm:text-right flex items-center gap-2 sm:justify-end">
                      {item.isMono ? (
                        <>
                          <span className="font-mono text-blue-700 bg-blue-50 px-3 py-1 rounded-lg border border-blue-200">
                            {item.value}
                          </span>
                          <button
                            type="button"
                            onClick={handleCopyNumber}
                            aria-label="Copy Udyam Registration Number"
                            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                            title="Copy Registration Number"
                          >
                            {copied ? <Check size={15} className="text-emerald-600" /> : <Copy size={15} />}
                          </button>
                        </>
                      ) : (
                        <span>{item.value}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  You can independently verify our registration status on the Ministry of MSME Udyam Registration portal using number{' '}
                  <strong className="font-mono text-slate-900">{UDYAM_NUMBER}</strong>.
                </p>
                <a
                  href={UDYAM_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700"
                >
                  <span>Verify Now</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Certificate Preview Card */}
            <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                    Document Preview
                  </span>
                  <h3 className="text-lg font-black text-slate-900">
                    Udyam Registration Certificate
                  </h3>
                </div>
                <FileCheck2 size={22} className="text-blue-600" />
              </div>

              <div className="relative rounded-2xl border border-slate-200 bg-[#F8FAFC] overflow-hidden mb-5">
                {certImageAvailable ? (
                  <img
                    src="/udyam-certificate.webp"
                    alt="Rudrifix Udyam Registration Certificate preview showing Micro Enterprise Services registration UDYAM-TN-26-0106520"
                    className="w-full h-auto object-contain max-h-80 mx-auto"
                    loading="lazy"
                    onError={() => setCertImageAvailable(false)}
                  />
                ) : (
                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                        Udyam Registration Summary
                      </span>
                      <span className="text-[11px] font-mono font-bold text-slate-500">
                        MSME / Services
                      </span>
                    </div>
                    <div className="space-y-2.5 text-xs sm:text-sm">
                      <div>
                        <span className="text-slate-500 block text-[11px] uppercase font-semibold">Enterprise Name</span>
                        <span className="font-black text-slate-900 text-base">RUDRIFIX</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[11px] uppercase font-semibold">Udyam Registration Number</span>
                        <span className="font-mono font-bold text-blue-700">{UDYAM_NUMBER}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 pt-1">
                        <div>
                          <span className="text-slate-500 block text-[11px] uppercase font-semibold">Category</span>
                          <span className="font-bold text-slate-900">Micro Enterprise</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[11px] uppercase font-semibold">Major Activity</span>
                          <span className="font-bold text-slate-900">Services</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-3 mt-auto">
                <button
                  type="button"
                  onClick={() => setCertModalOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-colors shadow-md shadow-blue-600/15"
                >
                  <Eye size={16} />
                  <span>View Original Udyam Certificate</span>
                </button>

                <a
                  href={UDYAM_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-sm transition-colors"
                >
                  <span>Verify at udyamregistration.gov.in</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white border-y border-slate-200/70" aria-labelledby="msme-services-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3">
              <ShieldCheck size={13} />
              <span>Services Sector Capabilities</span>
            </div>
            <h2 id="msme-services-heading" className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-3">
              Our Core Services
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              At Rudrifix, we combine technology, creativity, and automation to deliver practical digital solutions that support business growth for startups, small businesses, and growing enterprises.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {coreServices.map((service) => {
              const Icon = service.icon
              return (
                <Link
                  key={service.name}
                  to={service.href}
                  className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 hover:border-blue-300 hover:bg-white hover:shadow-md transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {service.desc}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600">
                    <span>Learn More</span>
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 sm:py-20 bg-gradient-to-br from-blue-900 via-indigo-950 to-slate-950 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4 tracking-tight">
            Rudrifix – Software Development, AI Automation & Digital Marketing Solutions
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Partner with an Udyam Registered Micro Enterprise committed to building reliable software, automation workflows, and high-performing digital marketing systems.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm transition-all shadow-xl shadow-blue-500/25"
            >
              <span>Start Your Project</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl font-bold text-sm transition-all"
            >
              <span>Explore Our Projects</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Certificate Modal */}
      {certModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setCertModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-5 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-200">
              <div>
                <h3 id="cert-modal-title" className="text-lg sm:text-xl font-black text-slate-900">
                  Udyam Registration Certificate – RUDRIFIX
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 font-mono mt-0.5">
                  Registration No: {UDYAM_NUMBER}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCertModalOpen(false)}
                aria-label="Close certificate preview"
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {certImageAvailable ? (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-2 mb-5">
                <img
                  src="/udyam-certificate.webp"
                  alt="Original Udyam Registration Certificate for RUDRIFIX showing registration number UDYAM-TN-26-0106520"
                  className="w-full h-auto rounded-xl object-contain"
                  onError={() => setCertImageAvailable(false)}
                />
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 mb-5 space-y-4">
                <p className="text-sm text-slate-700 leading-relaxed">
                  Official Udyam Registration details for <strong className="text-slate-900">RUDRIFIX</strong>:
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  <li><strong>Business Name:</strong> RUDRIFIX</li>
                  <li><strong>Registration Type:</strong> Udyam Registration</li>
                  <li><strong>Enterprise Category:</strong> Micro Enterprise</li>
                  <li><strong>Business Activity:</strong> Services</li>
                  <li><strong>Registered Under:</strong> Ministry of MSME, Government of India</li>
                  <li><strong>Udyam Registration Number:</strong> <span className="font-mono font-bold text-blue-700">{UDYAM_NUMBER}</span></li>
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <a
                href="/udyam-certificate.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors"
              >
                <span>Open PDF Certificate</span>
                <ExternalLink size={14} />
              </a>
              <a
                href={UDYAM_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold rounded-xl transition-colors"
              >
                <span>Verify on udyamregistration.gov.in</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
