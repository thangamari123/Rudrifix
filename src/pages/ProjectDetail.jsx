import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  getProjectBySlug, 
  getAllProjects 
} from '../data/projectsData';
import SEO from '../components/SEO';
import BreadcrumbNav from '../components/AEO/BreadcrumbNav';
import { 
  ExternalLink, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Smartphone, 
  Monitor, 
  Tablet, 
  Layers, 
  Code2, 
  Sparkles, 
  Zap, 
  Search, 
  Calendar, 
  Users, 
  Building2, 
  Target, 
  AlertCircle,
  Clock,
  Compass,
  Cpu,
  HelpCircle
} from 'lucide-react';

export default function ProjectDetail() {
  const { projectSlug } = useParams();
  const navigate = useNavigate();
  const project = getProjectBySlug(projectSlug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectSlug]);

  // ── Custom 404 Not Found Handling ──
  if (!project) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4 py-24">
        <SEO
          title="Project Not Found | Rudrifix Portfolio"
          description="The requested project case study could not be found in the Rudrifix web development portfolio."
          canonicalUrl="/projects"
        />
        <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 text-center shadow-xl border border-slate-100">
          <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-2xl border border-amber-200">
            404
          </div>
          <h1 className="text-2xl font-black text-slate-900 mb-2">Project Not Found</h1>
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">
            The project case study you are looking for does not exist or may have been relocated.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/projects"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-blue-500/20"
            >
              Back to All Projects
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition-all"
            >
              Contact Rudrifix
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── SEO & Schemas ──
  const siteUrl = "https://www.rudrifix.com";
  const canonicalUrl = `/projects/${project.slug}`;
  const fullPageUrl = `${siteUrl}${canonicalUrl}`;
  const imageUrl = `${siteUrl}${project.image}`;

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": project.headline,
    "headline": project.headline,
    "description": project.seo.description,
    "url": fullPageUrl,
    "image": imageUrl,
    "inLanguage": "en",
    "creator": {
      "@type": "Organization",
      "name": "Rudrifix",
      "url": siteUrl,
      "logo": `${siteUrl}/rudrifix%20logo.webp`
    },
    "publisher": {
      "@type": "Organization",
      "name": "Rudrifix",
      "url": siteUrl
    },
    "about": {
      "@type": "Thing",
      "name": project.name,
      "description": project.aboutBusiness
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": siteUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Projects",
        "item": `${siteUrl}/projects`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": project.name,
        "item": fullPageUrl
      }
    ]
  };

  const faqSchema = project.faqs && project.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": project.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  } : null;

  const breadcrumbs = [
    { label: 'Projects', href: '/projects' },
    { label: project.name, href: `/projects/${project.slug}` }
  ];

  // ── Related Projects ──
  const relatedProjects = (project.relatedSlugs || [])
    .map(slug => getProjectBySlug(slug))
    .filter(Boolean);

  const agencyProcess = [
    {
      step: '01',
      title: 'Requirement Analysis',
      desc: `In-depth consultation to map out ${project.name}'s business workflows, brand positioning, audience pain points, and conversion goals.`
    },
    {
      step: '02',
      title: 'Planning & Architecture',
      desc: 'Defining clean information architecture, component hierarchy, responsive grid systems, and data models for rapid browsing.'
    },
    {
      step: '03',
      title: 'UI/UX Design',
      desc: 'Developing an intentional, bespoke visual identity with tailored color palettes, modern typography, and intuitive mobile ergonomics.'
    },
    {
      step: '04',
      title: 'Website Development',
      desc: 'Building responsive, accessible frontend components in React.js with modular Tailwind CSS styling and smooth micro-interactions.'
    },
    {
      step: '05',
      title: 'Testing & Optimization',
      desc: 'Cross-browser rendering audits, Core Web Vitals profiling, mobile viewport testing, and semantic SEO schema validation.'
    },
    {
      step: '06',
      title: 'Deployment & Launch',
      desc: 'Edge deployment on Cloudflare CDN, production asset minification, sitemap indexing, and live post-launch monitoring.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <SEO
        title={project.seo.title}
        description={project.seo.description}
        keywords={[project.seo.primaryKeyword, ...(project.seo.secondaryKeywords || []), ...(project.seo.longTailKeywords || [])].join(', ')}
        canonicalUrl={canonicalUrl}
        image={imageUrl}
        type="article"
        schemas={[projectSchema, breadcrumbSchema, ...(faqSchema ? [faqSchema] : [])]}
      />

      {/* ── SECTION A: Project Hero Section ── */}
      <section className="relative pt-24 sm:pt-28 md:pt-36 pb-12 sm:pb-16 overflow-hidden border-b border-slate-200/60 bg-white">
        <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-blue-100/40 rounded-full blur-[140px] pointer-events-none -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-100/40 rounded-full blur-[130px] pointer-events-none translate-y-1/3 -translate-x-1/3" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-4">
            <BreadcrumbNav crumbs={breadcrumbs} />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
              {project.category}
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <ShieldCheck size={13} className="text-emerald-600" />
              Developed by Rudrifix
            </span>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
              <Zap size={12} className="text-amber-500" />
              {project.metric}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15] mb-5">
            {project.headline}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mb-8">
            {project.shortIntro}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-blue-600/25 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Visit Live Website</span>
                <ExternalLink size={16} />
              </a>
            )}

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm transition-all shadow-md hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Build a Website Like This</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Hero Visual Preview Showcase */}
          <div className="relative rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden bg-slate-950 group">
            <div className="h-9 sm:h-11 bg-slate-900/90 border-b border-slate-800 px-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                <span className="text-[11px] text-slate-400 font-mono ml-2 hidden sm:inline-block">
                  {project.link ? new URL(project.link).hostname : 'rudrifix.com/portfolio'}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-400 font-semibold">
                <span className="hidden sm:inline">Certified Project by</span>
                <span className="text-white font-bold">Rudrifix</span>
              </div>
            </div>

            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-slate-900 overflow-hidden">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-102"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION B: Project Overview ── */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
                <Building2 size={13} />
                Project Overview
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-4 tracking-tight">
                About {project.name} & Business Context
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base mb-6">
                {project.aboutBusiness}
              </p>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base mb-8">
                {project.industryContext}
              </p>

              {/* Requirements & Objectives */}
              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-sm mb-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Target size={18} className="text-blue-600" />
                  Primary Project Objectives
                </h3>
                <ul className="space-y-3 text-sm text-slate-600">
                  {project.projectObjectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar Cards */}
            <div className="lg:col-span-5 space-y-6">
              {/* Quick Specs */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
                <h3 className="text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100 flex items-center justify-between">
                  <span>Project Metadata</span>
                  <span className="text-xs font-mono text-blue-600 font-bold uppercase">{project.category}</span>
                </h3>
                <div className="space-y-3.5 text-xs sm:text-sm">
                  <div className="flex justify-between items-center py-1">
                    <span className="text-slate-500 font-medium">Client</span>
                    <span className="font-bold text-slate-900 text-right">{project.name}</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-t border-slate-50">
                    <span className="text-slate-500 font-medium">Industry</span>
                    <span className="font-bold text-slate-900 text-right">{project.category}</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-t border-slate-50">
                    <span className="text-slate-500 font-medium">Agency Partner</span>
                    <span className="font-bold text-blue-700 text-right">Rudrifix Digital</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-t border-slate-50">
                    <span className="text-slate-500 font-medium">Core Scope</span>
                    <span className="font-bold text-slate-900 text-right">{project.tag}</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-t border-slate-50">
                    <span className="text-slate-500 font-medium">Live Website</span>
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
                    >
                      <span>Visit Site</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Challenges Addressed */}
              <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800">
                <h3 className="text-base font-bold mb-4 flex items-center gap-2 text-cyan-300">
                  <AlertCircle size={18} />
                  Digital Challenges Solved
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
                  {project.challengesAddressed.map((chal, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-2" />
                      <span>{chal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── SECTION C: Our Approach ── */}
      <section className="py-12 sm:py-16 bg-white border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3">
              <Code2 size={13} />
              The Rudrifix Method
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-4">
              Our Strategic Engineering Approach
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Every business has unique operational needs. Here is how Rudrifix tailored the design, code, and search architecture for {project.name}.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-5 sm:p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
                <Sparkles size={20} />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">1. UI/UX Design</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {project.ourApproach.uiUx}
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-4">
                <Layers size={20} />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">2. Frontend Architecture</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {project.ourApproach.frontend}
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                <Zap size={20} />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">3. Performance Optimization</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {project.ourApproach.performance}
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-4">
                <Search size={20} />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">4. Technical SEO</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {project.ourApproach.seo}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION D: Key Features & Functionalities ── */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
              <Zap size={13} />
              Functional Capabilities
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-4">
              Features Implemented for {project.name}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Tailored functionality engineered specifically for this client's industry, customer journey, and operational goals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {project.keyFeatures.map((feat, i) => {
              const IconComp = feat.icon || CheckCircle2;
              return (
                <div 
                  key={i} 
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                    <IconComp size={20} />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION E: Technology Stack ── */}
      {project.technologies && project.technologies.length > 0 && (
        <section className="py-12 sm:py-16 bg-white border-y border-slate-200/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
                <Cpu size={13} />
                Engineering Architecture
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-4">
                Technology Stack for {project.name}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Rudrifix selected a modern, production-grade technology stack calibrated for speed, cross-device compatibility, and high search engine crawlability.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.technologies.map((tech, i) => (
                <div key={i} className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 hover:border-blue-300 transition-colors flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm shrink-0">
                    <Code2 size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-1">
                      {tech.name}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {tech.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── SECTION F: Responsive Design Showcase ── */}
      <section className="py-12 sm:py-16 md:py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
              <Smartphone size={13} />
              Multi-Device Adaptation
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-4">
              Responsive Multi-Device Engineering
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Over 65% of Indian web users browse on mobile devices. Rudrifix engineered {project.name} to deliver seamless usability from compact smartphones to 4K desktop screens.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
                <Monitor size={24} />
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-2">Desktop Viewport</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Spacious multi-column layouts, smooth hover micro-animations, and full-width banners optimized for mouse navigation.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-4">
                <Tablet size={24} />
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-2">Tablet Viewport</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Adaptive two-column grids and touch-friendly navigation drawers calibrated for iPad and Android tablet users.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                <Smartphone size={24} />
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-2">Mobile Viewport</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Thumb-friendly tap targets, sticky contact actions, instant calling buttons, and fluid horizontal carousels.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 p-2 sm:p-4 bg-slate-50">
            <img 
              src={project.image} 
              alt={`${project.name} mobile and desktop responsive preview`} 
              className="w-full rounded-xl object-cover shadow-sm"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ── SECTION G: Rudrifix Services Implemented (Internal Linking) ── */}
      {project.relatedServices && project.relatedServices.length > 0 && (
        <section className="py-12 sm:py-16 md:py-20 bg-slate-50 border-b border-slate-200/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles size={13} />
                Rudrifix Capabilities
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-3">
                Services Provided for This Project
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Explore the specialized digital engineering and strategic design services Rudrifix deployed for {project.name}.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.relatedServices.map((service, i) => (
                <Link
                  key={i}
                  to={service.path}
                  className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-base mb-2 group-hover:text-blue-600 transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                      {service.reason}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 group-hover:text-blue-700 pt-3 border-t border-slate-100">
                    <span>Explore {service.name}</span>
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── SECTION G: Design & Development Process ── */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
              <Clock size={13} />
              Development Workflow
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-4">
              How Rudrifix Built This Website
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Our structured 6-stage development process ensures precision, on-time delivery, and production excellence for every client.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {agencyProcess.map((proc, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm relative overflow-hidden">
                <span className="text-4xl font-black text-slate-100 absolute top-4 right-4 pointer-events-none">
                  {proc.step}
                </span>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2">
                  Stage {proc.step}
                </span>
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  {proc.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {proc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION H: Project Results ── */}
      <section className="py-12 sm:py-16 bg-white border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3">
                <CheckCircle2 size={13} />
                Verified Impact
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-4">
                Real Outcomes for {project.name}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                Rudrifix transformed {project.name}'s digital presence into a modern, high-performing corporate asset that drives authentic business credibility.
              </p>
              <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200">
                <span className="text-xs font-bold text-blue-800 uppercase block mb-1">Client Metric Highlight</span>
                <div className="text-2xl font-black text-blue-900">{project.metric}</div>
                <div className="text-xs text-blue-700 mt-0.5">{project.subMetric}</div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.results.map((res, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm mb-3">
                      ✓
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                      {res}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION: Project-Specific FAQs (SEO & Topical Authority) ── */}
      {project.faqs && project.faqs.length > 0 && (
        <section className="py-12 sm:py-16 md:py-20 bg-slate-50 border-b border-slate-200/70">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
                <HelpCircle size={13} />
                Frequently Asked Questions
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-3">
                Questions About {project.name}'s Web Project
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Real engineering decisions, design choices, and business solutions implemented by Rudrifix for {project.name}.
              </p>
            </div>

            <div className="space-y-4">
              {project.faqs.map((faq, i) => (
                <div 
                  key={i} 
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-sm hover:border-slate-300 transition-colors"
                >
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-2.5 flex items-start gap-3">
                    <span className="w-6 h-6 rounded-lg bg-blue-100 text-blue-700 text-xs flex items-center justify-center font-bold shrink-0 mt-0.5">
                      Q
                    </span>
                    <span>{faq.q}</span>
                  </h3>
                  <div className="pl-9 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.a}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── SECTION I: Related Projects Section ── */}
      {relatedProjects.length > 0 && (
        <section className="py-12 sm:py-16 md:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <div className="text-xs font-bold uppercase text-blue-600 tracking-wider mb-2">More Portfolio Work</div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Related Projects by Rudrifix
                </h2>
              </div>
              <Link 
                to="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors"
              >
                <span>View All 13 Projects</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map(rel => (
                <div 
                  key={rel.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all group flex flex-col"
                >
                  <Link to={`/projects/${rel.slug}`} className="block relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img 
                      src={rel.image} 
                      alt={rel.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-2.5 right-2.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/90 text-slate-800 shadow-sm backdrop-blur-sm">
                        {rel.category}
                      </span>
                    </div>
                  </Link>

                  <div className="p-4 sm:p-5 flex flex-col flex-1">
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-1.5 line-clamp-1">
                      {rel.name}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed flex-1">
                      {rel.shortIntro}
                    </p>
                    <Link
                      to={`/projects/${rel.slug}`}
                      className="inline-flex items-center justify-between w-full py-2.5 px-3.5 bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 rounded-xl text-xs font-bold transition-colors border border-slate-200/80"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── SECTION J: Final CTA Section ── */}
      <section className="py-14 sm:py-20 bg-gradient-to-br from-blue-900 via-indigo-950 to-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-500/15 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-bold tracking-wider uppercase mb-4 border border-white/10">
            <Sparkles size={13} />
            Let's Collaborate
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4 tracking-tight leading-tight">
            Want a Website Like This for Your Business?
          </h2>

          <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-xl mx-auto leading-relaxed">
            Rudrifix helps businesses build modern, responsive, and scalable digital experiences. Let's discuss your next website project.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all shadow-xl shadow-blue-500/30 hover:scale-[1.02] active:scale-[0.98] text-sm"
            >
              <span>Start Your Project</span>
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl font-bold transition-all text-sm"
            >
              <span>Contact Rudrifix</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
