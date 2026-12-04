import React, { useEffect, useState } from 'react';
import SEO from '../components/SEO';
import { buildWebPageSchema } from '../utils/schemaBuilders';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowRight, Zap, CheckCircle2, Layers, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getAllProjects } from '../data/projectsData';

const projectOrder = [
  'kps-logistics',
  'rspl-internet',
  'tooth-and-smile',
  'veeraamtech',
  'rastime',
  'doodo-designs',
  'zyninfo',
  'weldtech-solutions',
  'srinivasa-tour',
  'yes-wellness-studio',
  'aanandha-fertility',
  'arun-ortho',
  'sairam-dental',
];

const projects = [...getAllProjects()].sort((a, b) => {
  const indexA = projectOrder.indexOf(a.slug);
  const indexB = projectOrder.indexOf(b.slug);
  if (indexA === -1 && indexB === -1) return 0;
  if (indexA === -1) return 1;
  if (indexB === -1) return -1;
  return indexA - indexB;
});

const categories = [
  'All',
  'Travel & Tourism',
  'Logistics & Supply Chain',
  'Healthcare',
  'E-Commerce',
  'Tech & SaaS',
  'Creative & Media',
  'Hardware & B2B',
  'Salon & Lifestyle',
];

const matchesCategory = (project, category) => {
  if (category === 'All') return true;
  if (category === 'Logistics & Supply Chain') {
    return project.category === 'Logistics & Supply Chain' || project.category === 'Logistics';
  }
  return project.category === category;
};

const industryStats = categories
  .filter((cat) => cat !== 'All')
  .map((cat) => {
    const count = projects.filter((p) => matchesCategory(p, cat)).length;
    return {
      name: cat,
      count,
      percentage: projects.length > 0 ? Math.round((count / projects.length) * 100) : 0,
    };
  })
  .filter((item) => item.count > 0)
  .sort((a, b) => b.count - a.count);

function ProjectCard({ project }) {
  return (
    <div
      className={`group ${project.cardBg} rounded-xl sm:rounded-2xl border ${project.cardBorder} ${project.hoverBorder} shadow-sm ${project.cardShadow} hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full overflow-hidden`}
    >
      {/* Visual Preview linking to Case Study */}
      <Link
        to={`/projects/${project.slug}`}
        className={`relative block aspect-[16/10] ${project.cardBg} overflow-hidden border-b ${project.dividerColor} cursor-pointer`}
        aria-label={`View ${project.name} case study`}
      >
        {/* Live Indicator */}
        <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-10 pointer-events-none">
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 sm:px-2 sm:py-0.5 rounded-full text-[9px] sm:text-[10px] font-semibold bg-emerald-500 text-white shadow-sm backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Live
          </span>
        </div>

        {/* Main Image with Hover Zoom */}
        <img
          src={project.image}
          alt={project.imageAlt || project.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Quick View overlay on desktop hover */}
        <div
          className="hidden sm:flex absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 items-center justify-center gap-2 text-white font-bold text-xs backdrop-blur-[2px] z-20"
        >
          <span className="px-3.5 py-2 bg-white text-slate-900 rounded-full font-bold shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 hover:scale-105">
            View Case Study
            <ArrowRight size={14} className="text-blue-600" />
          </span>
        </div>
      </Link>

      {/* Card Content with matching theme background */}
      <div className={`p-3.5 sm:p-4 md:p-4.5 flex flex-col flex-1 ${project.cardBg}`}>
        <div className="flex items-start justify-between gap-2 mb-1 sm:mb-1.5">
          <Link to={`/projects/${project.slug}`} className="block flex-1 group/title">
            <h3 
              className={`text-sm sm:text-base md:text-[17px] font-bold ${project.titleColor} transition-colors line-clamp-1 sm:line-clamp-2 group-hover/title:text-blue-600`}
              title={project.title}
            >
              {project.title}
            </h3>
          </Link>
        </div>

        <p className={`${project.descColor} text-[11px] sm:text-xs leading-relaxed mb-2.5 line-clamp-3 flex-1`}>
          {project.shortIntro || project.aboutBusiness}
        </p>

        {/* Technology Tags */}
        {project.techTags && project.techTags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {project.techTags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded font-mono font-semibold bg-white/70 border border-slate-200/80 text-slate-600"
              >
                {tag}
              </span>
            ))}
            {project.techTags.length > 3 && (
              <span className="text-[9px] px-1 py-0.5 rounded font-mono text-slate-400">
                +{project.techTags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Metric & Category Row */}
        <div className={`flex items-center justify-between gap-1.5 pt-2.5 border-t ${project.dividerColor} mb-3 text-[11px] sm:text-xs`}>
          <div className={`inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md font-bold shadow-xs border text-[10px] sm:text-xs ${project.metricStyle}`}>
            <Zap size={12} />
            <span>{project.metric}</span>
          </div>

          <span className={`text-[10px] sm:text-[11px] font-bold border px-2 py-0.5 sm:px-2.5 sm:py-0.5 rounded-md ${project.badgeStyle}`}>
            {project.category}
          </span>
        </div>

        {/* Action Buttons: View Case Study + Live Website */}
        <div className="grid grid-cols-12 gap-2 mt-auto">
          <Link
            to={`/projects/${project.slug}`}
            className="col-span-8 flex items-center justify-center gap-1.5 py-2 sm:py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg sm:rounded-xl text-xs sm:text-sm transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
          >
            <span>View Case Study</span>
            <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
          </Link>

          <a
            href={project.link || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className={`col-span-4 flex items-center justify-center gap-1 py-2 sm:py-2.5 px-2 ${project.buttonStyle} font-semibold rounded-lg sm:rounded-xl text-xs sm:text-sm transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]`}
            title="Open Live Website in a new tab"
          >
            <span className="hidden xs:inline">Live</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const pageTitle = "Our Work & Projects | Rudrifix Web Development Portfolio";
  const pageDescription = "Explore our verified portfolio of 13 custom-built websites, e-commerce stores, and enterprise portals designed and developed by Rudrifix.";

  const schemas = [
    buildWebPageSchema(pageTitle, pageDescription, "https://rudrifix.com/projects")
  ];

  const filteredProjects = projects.filter((p) => matchesCategory(p, activeCategory));

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-gray-900">
      <SEO
        title={pageTitle}
        description={pageDescription}
        keywords="portfolio, rudrifix projects, our work, digital marketing case studies, web development portfolio, srinivasa tour operators, travel website design, kps logistics, web design case studies"
        canonicalUrl="/projects"
        schemas={schemas}
      />

      {/* Hero Section */}
      <section className="relative pt-24 pb-4 sm:pt-28 sm:pb-6 md:pt-36 md:pb-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-300/20 rounded-full blur-[120px] pointer-events-none -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-violet-300/20 rounded-full blur-[120px] pointer-events-none translate-y-1/3 -translate-x-1/3" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/80 border border-blue-200 backdrop-blur-md mb-4 shadow-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
            <span className="text-xs font-bold text-blue-800 tracking-wider uppercase">Our Portfolio</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-3 sm:mb-4"
          >
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">Best Work</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xs sm:text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed px-2"
          >
            Explore our curated portfolio of 13 responsive websites, B2B enterprise portals, and direct-to-consumer digital experiences designed and engineered by Rudrifix.
          </motion.p>
        </div>
      </section>

      {/* Completed Projects Dashboard (Total & Industry-Wise) */}
      <section className="py-2 sm:py-4 relative z-10" aria-label="Completed Projects Dashboard">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200/80 shadow-sm p-3 sm:p-5 md:p-6 mb-3 sm:mb-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-5 items-stretch">
              {/* Total Summary Column */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-2.5 sm:gap-3.5">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-blue-600">
                    <BarChart3 size={14} />
                    <span>Project Dashboard</span>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <CheckCircle2 size={11} />
                    100% Live
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveCategory('All')}
                    className={`text-left p-2.5 sm:p-3.5 rounded-xl border transition-all ${
                      activeCategory === 'All'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-600/20'
                        : 'bg-[#F8FAFC] text-slate-900 border-slate-200/80 hover:border-blue-300'
                    }`}
                  >
                    <span
                      className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-wider block ${
                        activeCategory === 'All' ? 'text-blue-100' : 'text-slate-500'
                      }`}
                    >
                      Completed
                    </span>
                    <div className="text-2xl sm:text-3xl font-black leading-tight mt-0.5">
                      {projects.length}
                    </div>
                    <span
                      className={`text-[10px] sm:text-[11px] font-semibold block ${
                        activeCategory === 'All' ? 'text-blue-100' : 'text-slate-500'
                      }`}
                    >
                      Total Projects
                    </span>
                  </button>

                  <div className="p-2.5 sm:p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80 flex flex-col justify-between">
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                      Industries
                    </span>
                    <div className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight mt-0.5">
                      {industryStats.length}
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                      <Layers size={10} className="text-blue-600" />
                      Active Sectors
                    </span>
                  </div>
                </div>
              </div>

              {/* Industry-Wise Breakdown */}
              <div className="lg:col-span-8 flex flex-col justify-between">
                <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2 sm:mb-2.5">
                  <h2 className="text-xs sm:text-sm md:text-base font-black text-slate-900">
                    Industry-Wise Projects
                  </h2>
                  <span className="text-[11px] sm:text-xs font-semibold text-slate-500">
                    Showing <strong className="text-slate-900">{filteredProjects.length}</strong>/{projects.length} ({activeCategory})
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5 sm:gap-2.5">
                  {industryStats.map((item) => {
                    const isSelected = activeCategory === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setActiveCategory(isSelected ? 'All' : item.name)}
                        className={`text-left p-2 sm:p-2.5 rounded-lg sm:rounded-xl border transition-all ${
                          isSelected
                            ? 'bg-blue-50 border-blue-400 shadow-xs'
                            : 'bg-[#F8FAFC] border-slate-200/80 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5 mb-1">
                          <span className="text-[11px] sm:text-xs font-bold text-slate-800 truncate" title={item.name}>
                            {item.name}
                          </span>
                          <span
                            className={`text-[10px] sm:text-xs font-black px-1.5 py-0.5 rounded shrink-0 leading-none ${
                              isSelected ? 'bg-blue-600 text-white' : 'bg-white text-slate-900 border border-slate-200'
                            }`}
                          >
                            {item.count}
                          </span>
                        </div>
                        <div className="w-full h-1 sm:h-1.5 rounded-full bg-slate-200/80 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isSelected ? 'bg-blue-600' : 'bg-blue-500/80'
                            }`}
                            style={{ width: `${Math.max(item.percentage, 12)}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Showcase Section */}
      <section className="py-2 pb-16 sm:pb-20 md:pb-24 relative z-10">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          
          {/* Category Filter Tabs with Smooth Mobile Touch Scrolling */}
          <div className="flex items-center justify-start sm:justify-center gap-1.5 sm:gap-2 overflow-x-auto pb-3 pt-1 mb-6 sm:mb-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden -mx-3.5 px-3.5 sm:mx-0 sm:px-0 scroll-smooth">
            {categories.map((cat) => {
              const count = projects.filter((p) => matchesCategory(p, cat)).length;
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 shrink-0 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-[1.02]'
                      : 'bg-white text-slate-600 border border-slate-200/80 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-semibold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Compact, Responsive Grid */}
          <motion.div 
            layout 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 sm:py-14 md:py-16 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 mb-3">
            Ready to start your project?
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mb-6 max-w-lg mx-auto">
            Let's create something amazing together. Rudrifix delivers custom website design and engineering tailored to your industry.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3 sm:px-8 sm:py-3.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-blue-500/30 active:scale-95 text-sm"
          >
            Get in touch <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
