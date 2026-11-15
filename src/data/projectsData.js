import { 
  Shield, 
  Zap, 
  Users, 
  Megaphone, 
  Compass, 
  Globe, 
  ShoppingBag, 
  Truck, 
  HeartPulse, 
  Sparkles, 
  Wifi, 
  Activity, 
  Wrench,
  Layers,
  Layout,
  Code2,
  Search,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  Monitor,
  Smartphone,
  Tablet,
  Calendar,
  Lock,
  MessageCircle,
  FileText,
  HelpCircle,
  Briefcase
} from 'lucide-react';

export const projectsData = {
  'srinivasa-tour': {
    id: 1,
    slug: 'srinivasa-tour',
    name: 'Srinivasa Tour Operators',
    title: 'Srinivasa Tour Operators — Travel & Holidays',
    category: 'Travel & Tourism',
    tag: 'Tour Packages',
    techTags: ['React.js', 'Tailwind CSS', 'Vite', 'Cloudflare Pages', 'Bilingual UI'],
    link: 'https://srinivasatour.com/',
    image: '/srinivasa-tours.webp',
    imageAlt: 'Srinivasa Tour Operators responsive travel booking website designed and developed by Rudrifix',
    headline: 'Modern Travel & Tour Booking Website Design & Development for Srinivasa Tour Operators',
    shortIntro: 'A high-converting, mobile-responsive travel portal crafted by Rudrifix for Srinivasa Tour Operators, empowering travelers to explore domestic and international tour packages, hotel bookings, flight tickets, and car rentals with seamless enquiry flows.',
    metric: '1000+ Happy Travelers',
    subMetric: '50+ Tour Packages',
    cardBg: 'bg-[#FFFDF5]',
    cardBorder: 'border-[#FDE68A]',
    hoverBorder: 'hover:border-amber-400',
    cardShadow: 'shadow-amber-200/40',
    titleColor: 'text-[#3E2305]',
    descColor: 'text-[#6B4B18]',
    badgeStyle: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
    metricStyle: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
    tagStyle: 'bg-[#FEF3C7] text-[#78350F] border-[#FDE68A]',
    buttonStyle: 'bg-[#0F172A] hover:bg-[#D97706] text-white shadow-md shadow-amber-950/20',
    dividerColor: 'border-[#FDE68A]',
    
    // In-depth Case Study Details
    aboutBusiness: 'Srinivasa Tour Operators is an established South India travel agency with over 15 years of industry excellence. The agency organizes all-inclusive domestic pilgrimage circuits, hill station retreats, heritage family tours, and international holiday excursions, complete with flight ticketing, sanitized hotel accommodations, and dedicated tourist cab rentals.',
    industryContext: 'The modern tourism sector requires instant visual credibility, transparent package pricing, and friction-free mobile inquiry pathways. Travelers expect fast-loading itineraries, mobile-friendly contact triggers, and localized language cues that instill trust prior to booking significant family journeys.',
    
    projectObjectives: [
      'Transform traditional phone and offline package bookings into an engaging, 24/7 digital enquiry engine.',
      'Showcase diverse service verticals—Holiday Packages, Hotel Stays, Flight Ticketing, and Vehicle Rentals—under a unified visual hierarchy.',
      'Build a culturally resonant, bilingual (Tamil & English) user experience tailored to regional travelers.',
      'Achieve sub-second page loads on mobile networks across Tier 2 and Tier 3 cities in Tamil Nadu.'
    ],
    
    websiteRequirements: [
      'High-impact visual hero section presenting the agency’s 15+ year heritage and comprehensive service offerings.',
      'Quick-filter service navigation for instant switching between holiday packages, car rentals, and flight bookings.',
      'Direct conversion hooks including click-to-call, instant WhatsApp inquiry, and customized tour booking modal.',
      'Lightweight, responsive image optimization preserving vivid destination photography without slowing down mobile performance.'
    ],
    
    challengesAddressed: [
      'High bounce rate from previous static offline brochures and unorganized social media posts.',
      'Need to accommodate bilingual Tamil and English typography smoothly across varied smartphone screen sizes.',
      'Information overload when presenting complex itineraries, day-wise schedules, and inclusions/exclusions.'
    ],
    
    ourApproach: {
      uiUx: 'Rudrifix conceptualized an invigorating sunshine-gold and deep-navy aesthetic reflecting warmth, optimism, and travel excitement. The layout prioritizes visual discovery, featuring curated destination cards, clear package highlights, and prominent call triggers.',
      frontend: 'Engineered with React.js and Tailwind CSS on a Vite build architecture, delivering modular UI components for itinerary cards, service filters, and multilingual hero banners that adapt seamlessly across devices.',
      performance: 'Implemented responsive WebP image pipelines, deferred script loading, and modern layout containment, ensuring instantaneous initial paint and zero layout shifts on 4G/5G mobile connections.',
      seo: 'Structured semantic HTML with TravelAgency and TourOperator JSON-LD schemas, localized Tamil Nadu travel keywords, and optimized meta hierarchies to capture high-intent regional travel searchers.'
    },
    
    keyFeatures: [
      {
        title: 'Categorized Service Selector',
        description: 'Interactive selector allowing visitors to rapidly browse between Tour Packages, Hotel Bookings, Flight Tickets, and Dedicated Tourist Car Rentals.',
        icon: Compass
      },
      {
        title: 'Bilingual Cultural Experience',
        description: 'Native Tamil and English headline integration crafted to resonate deeply with South Indian families and regional pilgrimage travelers.',
        icon: Globe
      },
      {
        title: 'Instant Booking & WhatsApp Triggers',
        description: 'One-tap direct calling and pre-populated WhatsApp enquiry links ensuring prospective travelers can book instantly on the go.',
        icon: MessageCircle
      },
      {
        title: 'Verified Social Proof Counter',
        description: 'Dynamic statistics highlighting 15+ years of service, 1,000+ satisfied travelers, 50+ packages, and 25+ curated holiday destinations.',
        icon: Users
      },
      {
        title: 'Mobile-Optimized Destination Gallery',
        description: 'Crisp, high-definition responsive image cards showcasing temple circuits, scenic hill retreats, and houseboat holiday getaways.',
        icon: Layout
      },
      {
        title: 'Fast-Load Itinerary Architecture',
        description: 'Clean breakdown of day-wise itineraries, vehicle specifications, and transparent package amenities designed for fast mobile scanning.',
        icon: Zap
      }
    ],
    
    technologies: [
      { name: 'React.js', role: 'Component-driven reactive user interface' },
      { name: 'Tailwind CSS', role: 'Utility-first responsive styling system' },
      { name: 'Vite', role: 'Ultra-fast build tooling and asset bundling' },
      { name: 'Framer Motion', role: 'Smooth micro-interactions and scroll animations' },
      { name: 'Lucide React', role: 'Clean, lightweight iconography' },
      { name: 'Cloudflare Pages', role: 'Global edge deployment with fast TTFB' }
    ],
    
    results: [
      'Delivered a fully responsive travel portal operating with sub-second page loads across both mobile and desktop viewports.',
      'Substantially reduced customer onboarding time by centralizing package details, vehicle options, and direct booking numbers.',
      'Created a distinctive digital brand presence that positions Srinivasa Tour Operators as a trusted regional travel leader.',
      '100% crawlable semantic HTML structure ready for local SEO indexing across major Tamil Nadu travel destinations.'
    ],

    // Contextual Rudrifix Service Mappings (Internal Linking)
    relatedServices: [
      {
        name: 'Custom Web Development',
        path: '/web-development',
        reason: 'Fast, responsive, and mobile-optimized frontend engineering tailored for modern tour booking portals.'
      },
      {
        name: 'UI/UX Design Services',
        path: '/ui-ux-design',
        reason: 'Intuitive, conversion-driven visual architectures designed to inspire travel confidence and streamline bookings.'
      },
      {
        name: 'Local SEO Services',
        path: '/local-seo',
        reason: 'Hyper-local search engine optimization securing top Google rankings for regional tourism queries.'
      }
    ],

    // Project-Specific FAQs for Topical Authority & Rich Snippets
    faqs: [
      {
        q: 'How did Rudrifix optimize the Srinivasa Tour Operators website for mobile travelers?',
        a: 'We implemented a mobile-first architecture utilizing lightweight WebP destination imagery, touch-friendly navigation tabs, and one-tap WhatsApp and direct phone booking buttons that allow travelers to inquire in seconds.'
      },
      {
        q: 'Does the website accommodate diverse travel services like flights, hotels, and cabs?',
        a: 'Yes. The portal features an interactive categorized selector that lets visitors seamlessly switch between all-inclusive holiday packages, sanitized hotel stays, flight ticketing, and dedicated tourist vehicle rentals.'
      },
      {
        q: 'How does bilingual Tamil and English content improve search visibility?',
        a: 'By incorporating localized Tamil headlines alongside structured English meta tags and schemas, the website appeals directly to regional search queries while maintaining full search indexability on Google.'
      }
    ],
    
    seo: {
      title: 'Tour Operator Website Design & Development | Srinivasa Tours',
      description: 'Explore the modern, responsive travel & tour booking website designed and developed by Rudrifix for Srinivasa Tour Operators with fast booking features.',
      primaryKeyword: 'tour operator website design and development',
      secondaryKeywords: [
        'travel website development company',
        'tour booking portal web design',
        'travel agency website design',
        'holiday package booking website',
        'bilingual travel web development',
        'custom tour website India'
      ],
      longTailKeywords: [
        'responsive tour operator website design in Tamil Nadu',
        'travel agency web development case study',
        'custom holiday package booking web design',
        'tourist cab rental website design'
      ],
      searchIntent: 'Commercial & Transactional (Travel companies seeking custom web design to drive online package bookings)',
      competition: 'Moderate-High. Prioritizes local travel trust and bilingual responsiveness over generic aggregator templates.',
      canonicalUrl: '/projects/srinivasa-tour'
    },
    relatedSlugs: ['kps-logistics', 'yes-wellness-studio', 'rastime']
  },

  'kps-logistics': {
    id: 2,
    slug: 'kps-logistics',
    name: 'KPS & Co. Logistics',
    title: 'KPS & Co. Logistics — Customs & Supply Chain',
    category: 'Logistics & Supply Chain',
    tag: 'Customs & Logistics',
    techTags: ['React.js', 'Tailwind CSS', 'Vite', 'Cloudflare Pages', 'B2B Lead Gen'],
    link: 'https://kpsgroups.net/',
    image: '/kps-logistics.webp',
    imageAlt: 'KPS and Co Logistics corporate portal designed and developed by Rudrifix',
    headline: 'Enterprise Logistics & Customs Brokerage Website Development for KPS & Co.',
    shortIntro: 'An authoritative, enterprise-grade digital portal engineered by Rudrifix for KPS & Co. Logistics, highlighting four decades of customs clearance excellence, ocean and air freight forwarding, multi-modal transport, and FTWZ warehousing.',
    metric: '40+ Yrs Experience',
    subMetric: '2,00,000+ Entries/Yr',
    cardBg: 'bg-[#F0FDF8]',
    cardBorder: 'border-[#C6EFE1]',
    hoverBorder: 'hover:border-emerald-500',
    cardShadow: 'shadow-[#C6EFE1]/50',
    titleColor: 'text-[#073828]',
    descColor: 'text-[#1F5542]',
    badgeStyle: 'bg-[#DBF8EB] text-[#0A523A] border-[#B2EBD8]',
    metricStyle: 'bg-[#E1F8F0] text-[#05603F] border-[#B2EBD8]',
    tagStyle: 'bg-[#E1F8F0] text-[#1F5542] border-[#B2EBD8]',
    buttonStyle: 'bg-[#0A4D36] hover:bg-[#12684B] text-white shadow-md shadow-emerald-950/20',
    dividerColor: 'border-[#C6EFE1]',
    
    aboutBusiness: 'Founded in 1985 in Chennai, KPS & Co. (KPS Worldwide Logistics) is one of India’s premier licensed Customs House Agents (CHA), total freight forwarders, and logistics operators. Handling over 200,000 customs entries annually across 15+ strategic ports and ICDs, the company specializes in air/ocean freight, breakbulk, project cargo, and supply chain warehousing.',
    industryContext: 'B2B international trade clients, corporate exporters, and manufacturing importers demand total operational transparency, regulatory compliance certainty, and rapid quotation accessibility. A logistics portal must convey institutional credibility, regulatory compliance expertise, and multi-modal handling scale.',
    
    projectObjectives: [
      'Elevate KPS & Co.’s 40-year industry legacy into a world-class digital corporate experience.',
      'Clearly present specialized services including customs brokerage, ocean freight, air cargo, and Free Trade Warehousing Zones (FTWZ).',
      'Create an intuitive quotation inquiry system for domestic exporters and international importers.',
      'Feature real-time corporate announcements, trade compliance webinars, and operational milestone counters.'
    ],
    
    websiteRequirements: [
      'Industrial maritime aesthetic combining deep corporate navy, logistics emerald green, and amber accenting.',
      'Comprehensive service hierarchy breaking down complex customs documentation and freight options.',
      'Interactive capability metrics validating operational capacity, port presence, and annual cargo clearance volumes.',
      'Fast-loading responsive architecture ensuring seamless corporate usability across desktop monitors and mobile devices.'
    ],
    
    challengesAddressed: [
      'Legacy branding had limited online discoverability for corporate procurement officers seeking customs brokers.',
      'Consolidating complex documentation services (ICEGATE filing, tariff classifications, FTWZ operations) into clean, digestible visual modules.',
      'Creating distinct user journeys for international shipping lines, corporate import managers, and domestic freight clients.'
    ],
    
    ourApproach: {
      uiUx: 'Rudrifix designed a commanding maritime navy and emerald corporate aesthetic. We introduced industrial imagery, crisp typography, and high-contrast credential cards that immediately communicate global trade capability and statutory compliance assurance.',
      frontend: 'Structured using React.js components on Tailwind CSS, featuring reusable capability cards, smooth responsive navigation menus, interactive milestone counters, and an announcement header for industry seminars.',
      performance: 'Applied strict asset optimization, SVG vector iconography, and asynchronous script execution, achieving lightning-fast initial server response and zero cumulative layout shift across corporate desktops and mobile devices.',
      seo: 'Implemented B2B Logistics and CustomsHouseBroker schema markup, targeting core search phrases across Chennai customs clearance, import-export documentation, and multimodal freight logistics.'
    },
    
    keyFeatures: [
      {
        title: 'Customs Clearance Capability Hub',
        description: 'Detailed breakdowns of air and ocean customs brokerage, electronic ICEGATE documentation, and tariff classification compliance.',
        icon: Shield
      },
      {
        title: 'End-to-End Freight Directory',
        description: 'Clear service sections outlining ocean container freight (FCL/LCL), express air cargo, specialized project logistics, and breakbulk.',
        icon: Truck
      },
      {
        title: 'Institutional Milestone Bar',
        description: 'Prominent metrics demonstrating 40+ years experience, 200,000+ annual entries, 15+ strategic locations, and 6,000+ clients served.',
        icon: Activity
      },
      {
        title: 'Trade Webinar Announcement Bar',
        description: 'Dedicated top announcement bar featuring educational seminars, documentation training, and trade compliance events.',
        icon: Megaphone
      },
      {
        title: 'B2B Quotation Capture Funnel',
        description: 'Streamlined quotation request forms allowing supply chain managers to submit cargo parameters quickly from any device.',
        icon: FileText
      },
      {
        title: 'Enterprise Cross-Device Compatibility',
        description: 'Fully responsive interface rigorously tested across ultra-wide desktop monitors, laptops, tablets, and smartphones.',
        icon: Monitor
      }
    ],
    
    technologies: [
      { name: 'React.js', role: 'Component-driven frontend architecture' },
      { name: 'Tailwind CSS', role: 'Enterprise responsive styling system' },
      { name: 'Vite', role: 'Production bundling and fast HMR' },
      { name: 'Lucide React', role: 'Industrial & logistics vector icons' },
      { name: 'Cloudflare Pages', role: 'High-availability global edge hosting' }
    ],
    
    results: [
      'Transformed KPS & Co.’s digital presence into an authoritative, enterprise-grade B2B logistics destination.',
      'Improved quotation lead inquiries from corporate procurement officers and import-export managers.',
      'Achieved responsive usability across all enterprise screen resolutions with zero layout shifts.',
      'Enhanced organic brand credibility in regional customs clearance and freight forwarding sectors.'
    ],

    relatedServices: [
      {
        name: 'Enterprise Web Development',
        path: '/web-development',
        reason: 'High-reliability corporate architecture tailored for industrial B2B and logistics enterprises.'
      },
      {
        name: 'Custom SaaS & Portals',
        path: '/custom-saas',
        reason: 'Scalable cloud workflows and online quotation capture systems for complex supply chain operations.'
      },
      {
        name: 'B2B Search Engine Optimization',
        path: '/seo-services',
        reason: 'Targeted B2B SEO capturing corporate import-export and customs clearance inquiries across Indian ports.'
      }
    ],

    faqs: [
      {
        q: 'What specific B2B features were implemented for KPS & Co. Logistics?',
        a: 'We developed an end-to-end service directory detailing air and ocean customs brokerage, electronic ICEGATE filing, FTWZ warehousing, a dedicated trade seminar announcement bar, and an online RFQ quotation funnel.'
      },
      {
        q: 'How does the website establish institutional credibility for customs clearance?',
        a: 'The portal features prominent operational metrics—including 40+ years in operation, 200,000+ annual entries, and 15+ strategic port locations—backed by licensed Customs House Agent (CHA) credentials.'
      },
      {
        q: 'How does the quotation system benefit industrial importers and exporters?',
        a: 'Corporate procurement managers can submit specific cargo types, port requirements, and clearance scopes from any desktop or mobile device, immediately routing qualified leads to KPS documentation specialists.'
      }
    ],
    
    seo: {
      title: 'Logistics Website Design & Development | KPS & Co. Case Study',
      description: 'Case study of the enterprise logistics, customs clearance, and freight forwarding website built by Rudrifix for KPS & Co. Logistics in Chennai.',
      primaryKeyword: 'logistics website design and development',
      secondaryKeywords: [
        'customs broker website development',
        'freight forwarding web design',
        'B2B logistics portal development',
        'supply chain company website design',
        'customs clearance web portal',
        'cargo logistics website company'
      ],
      longTailKeywords: [
        'customs clearance website design Chennai',
        'enterprise logistics web development case study',
        'B2B freight forwarding portal development company',
        'import export customs brokerage website'
      ],
      searchIntent: 'Commercial & Informational (Logistics leaders seeking corporate web design to present complex supply chain capabilities)',
      competition: 'Moderate. Differentiates via 40-year milestone verification and industrial multi-modal port architecture.',
      canonicalUrl: '/projects/kps-logistics'
    },
    relatedSlugs: ['veeraamtech', 'weldtech-solutions', 'srinivasa-tour']
  },

  'rastime': {
    id: 3,
    slug: 'rastime',
    name: 'RasTime',
    title: 'RasTime — Luxury Watches & Automatics',
    category: 'E-Commerce',
    tag: 'Luxury Retail',
    techTags: ['React.js', 'Tailwind CSS', 'Vite', 'E-Commerce UX', 'Stripe/Payment Ready'],
    link: 'https://rastime.com/',
    image: '/rastime.webp',
    imageAlt: 'RasTime luxury watch ecommerce website designed and developed by Rudrifix',
    headline: 'High-End Luxury E-Commerce Website Development for RasTime Watches',
    shortIntro: 'An exquisite, high-performance e-commerce platform engineered by Rudrifix for RasTime, bringing luxury automatic timepieces, chronographs, and heirloom watches to horology collectors with seamless digital checkout.',
    metric: '4.9★ Brand Rating',
    subMetric: 'Direct-to-Consumer',
    cardBg: 'bg-[#F8F4EC]',
    cardBorder: 'border-[#E5DEC9]',
    hoverBorder: 'hover:border-[#C6A974]',
    cardShadow: 'shadow-[#E5DEC9]/40',
    titleColor: 'text-[#2C2314]',
    descColor: 'text-[#685942]',
    badgeStyle: 'bg-[#ECE4D0] text-[#3B2F18] border-[#DDD3B9]',
    metricStyle: 'bg-[#EFE9DA] text-[#42341A] border-[#DDD3B9]',
    tagStyle: 'bg-[#EFE9DA] text-[#554323] border-[#DDD3B9]',
    buttonStyle: 'bg-[#211B10] hover:bg-[#8B6B2B] text-white',
    dividerColor: 'border-[#E5DEC9]',
    
    aboutBusiness: 'RasTime is a boutique luxury watch brand delivering precision-crafted automatic movements, sports chronographs, and timeless dress watches directly to consumers. Dedicated to horological craft, the brand blends heritage aesthetics with modern manufacturing durability.',
    industryContext: 'Luxury timepiece buyers expect an online shopping experience that matches the refinement of high-end jewelry boutiques. High-resolution product inspection, subtle micro-interactions, flawless typography, and frictionless checkout are vital for converting discerning watch enthusiasts.',
    
    projectObjectives: [
      'Deliver an editorial luxury shopping experience that establishes RasTime as a prestigious horology brand.',
      'Provide immersive, zoomable product displays highlighting watch dials, automatic calibers, and strap craftsmanship.',
      'Optimize the entire direct-to-consumer purchase funnel from product discovery to secure digital checkout.',
      'Maintain instantaneous page performance despite rich, high-resolution horological imagery.'
    ],
    
    websiteRequirements: [
      'Refined champagne, cream, and charcoal luxury palette tailored for high-ticket horology buyers.',
      'Faceted collection filtering by movement type (Automatic, Quartz, Chronograph), dial color, and case material.',
      'Seamless mobile commerce UX ensuring effortless navigation and one-thumb purchasing on smartphones.',
      'Secure cart drawer with real-time total updates, shipping calculators, and express payment options.'
    ],
    
    challengesAddressed: [
      'Overcoming the consumer hesitation of purchasing luxury timepieces online without physical touch.',
      'Balancing high-resolution macro watch imagery with sub-second page loading requirements.',
      'Designing an intuitive mobile catalog where complex horology specifications can be inspected effortlessly.'
    ],
    
    ourApproach: {
      uiUx: 'Rudrifix designed a bespoke luxury retail experience using generous whitespace, serif headings, warm champagne accents, and studio-grade watch framing that elevates perceived product value.',
      frontend: 'Constructed an ultra-smooth React.js single-page commerce architecture with responsive product grids, dynamic filtering drawers, interactive image carousels, and persistent cart state management.',
      performance: 'Employed next-gen WebP compression, lazy asset loading, and modular code splitting, ensuring sub-second collection browsing even on mobile network connections.',
      seo: 'Integrated comprehensive Product and Offer schema markup, breadcrumb navigation, and luxury watch buyer keywords to maximize organic search visibility.'
    },
    
    keyFeatures: [
      {
        title: 'High-Definition Product Showcases',
        description: 'Immersive watch galleries featuring zoom capabilities to inspect dial finishes, hand-applied indices, and exhibition casebacks.',
        icon: ShoppingBag
      },
      {
        title: 'Horological Filter System',
        description: 'Intuitive filtering allowing collectors to sort by movement (Automatic vs. Quartz), case diameter, strap material, and water resistance.',
        icon: Layers
      },
      {
        title: 'Frictionless Slide-Out Cart',
        description: 'Interactive slide-out shopping cart drawer providing instant order reviews and rapid checkout progression without page reloads.',
        icon: Zap
      },
      {
        title: 'Direct-to-Consumer Trust Signals',
        description: 'Integrated warranty assurances, authenticity guarantees, free insured shipping badges, and verified customer testimonials.',
        icon: Shield
      },
      {
        title: 'Mobile-First Commerce Architecture',
        description: 'Ergonomic mobile interface featuring bottom navigation bars and thumb-friendly checkout actions.',
        icon: Smartphone
      },
      {
        title: 'Brand Heritage Editorial Layout',
        description: 'Editorial storytelling sections recounting the watchmaker’s design philosophy, precision movement engineering, and quality benchmarks.',
        icon: Sparkles
      }
    ],
    
    technologies: [
      { name: 'React.js', role: 'Component-based interactive e-commerce frontend' },
      { name: 'Tailwind CSS', role: 'Custom luxury styling system and micro-animations' },
      { name: 'Vite', role: 'Fast production bundler and asset manager' },
      { name: 'Framer Motion', role: 'Smooth page transitions and drawer animations' },
      { name: 'Cloudflare', role: 'Global edge distribution and edge asset caching' }
    ],
    
    results: [
      'Delivered a prestigious direct-to-consumer luxury storefront that elevated RasTime’s brand perception.',
      'Significantly increased mobile shopping engagement and product exploration time.',
      'Achieved 95+ Google Lighthouse performance scores across both mobile and desktop audits.',
      'Streamlined the checkout journey, providing collectors with a swift and secure purchasing experience.'
    ],

    relatedServices: [
      {
        name: 'E-Commerce Solutions',
        path: '/ecommerce-solutions',
        reason: 'High-converting online store architectures with frictionless cart flows and secure checkout.'
      },
      {
        name: 'Bespoke UI/UX Design',
        path: '/ui-ux-design',
        reason: 'Premium digital aesthetic tailored for luxury retail and lifestyle brands.'
      },
      {
        name: 'Performance Analytics',
        path: '/performance-analytics',
        reason: 'Conversion rate optimization and user drop-off analysis to maximize e-commerce checkout velocity.'
      }
    ],

    faqs: [
      {
        q: 'How did Rudrifix balance high-resolution luxury watch imagery with fast loading speeds?',
        a: 'We engineered responsive WebP image pipelines, adaptive resolution loading, and layout containment so collectors can inspect dial textures with zero lag on mobile networks.'
      },
      {
        q: 'What shopping features were built specifically for watch collectors?',
        a: 'We built a faceted horological filter allowing users to sort by movement (Automatic vs. Quartz), water resistance, and case diameter, paired with an interactive slide-out cart.'
      },
      {
        q: 'How does the store assure buyers about timepiece authenticity?',
        a: 'Prominent trust badges, certified warranty documentation, movement provenance specifications, and verified customer review schemas were embedded into every product view.'
      }
    ],
    
    seo: {
      title: 'Luxury E-Commerce Website Development | RasTime Case Study',
      description: 'Case study of the luxury watch e-commerce website designed and developed by Rudrifix for RasTime with high-converting shopping features.',
      primaryKeyword: 'luxury ecommerce website development',
      secondaryKeywords: [
        'watch store website design',
        'custom ecommerce web development',
        'direct to consumer web design',
        'luxury retail website development',
        'fashion accessories ecommerce design',
        'high-end brand web development'
      ],
      longTailKeywords: [
        'luxury watch ecommerce website design case study',
        'high end direct to consumer web design company',
        'custom React ecommerce website development',
        'premium horology online store design'
      ],
      searchIntent: 'Commercial & Transactional (Luxury D2C brands seeking bespoke, conversion-engineered e-commerce development)',
      competition: 'High. Focuses on premium horological aesthetics and high-ticket customer conversion mechanics.',
      canonicalUrl: '/projects/rastime'
    },
    relatedSlugs: ['srinivasa-tour', 'yes-wellness-studio', 'veeraamtech']
  },

  'veeraamtech': {
    id: 4,
    slug: 'veeraamtech',
    name: 'VEERAAM TECH',
    title: 'VEERAAM TECH — LED Video Wall Solutions',
    category: 'Hardware & B2B',
    tag: 'LED Displays',
    techTags: ['React.js', 'Tailwind CSS', 'Vite', 'B2B Catalog', 'Cloudflare'],
    link: 'https://veeraamtech.in/',
    image: '/veeraamtech.webp',
    imageAlt: 'Veeraam Tech LED video wall manufacturer website designed and developed by Rudrifix',
    headline: 'B2B Industrial LED Video Wall Manufacturer Website Development for Veeraam Tech',
    shortIntro: 'A high-impact corporate website engineered by Rudrifix for VEERAAM TECH, India’s trusted manufacturer of active LED video walls, digital display kiosks, and command control room display systems.',
    metric: '500+ Installations',
    subMetric: 'Pan-India Reach',
    cardBg: 'bg-[#04153B]',
    cardBorder: 'border-[#0D2866]',
    hoverBorder: 'hover:border-blue-400',
    cardShadow: 'shadow-blue-950/60',
    titleColor: 'text-white',
    descColor: 'text-blue-100/80',
    badgeStyle: 'bg-[#0A225C] text-blue-200 border-[#153994]',
    metricStyle: 'bg-[#0A225C] text-cyan-300 border-[#153994]',
    tagStyle: 'bg-[#0A225C] text-blue-200 border-[#153994]',
    buttonStyle: 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/50',
    dividerColor: 'border-[#0D2866]',
    
    aboutBusiness: 'VEERAAM TECH is a leading Indian technology hardware firm specializing in commercial LED video walls, indoor fine-pitch digital displays, outdoor advertising hoardings, stadium scoreboards, and enterprise control-room monitoring screens with over 500 turnkey installations nationwide.',
    industryContext: 'Commercial LED display buyers—architects, retail chains, enterprise security centers, and event venues—require precise technical specifications (pixel pitch, nits brightness, refresh rate) alongside visual installation proof before initiating procurement discussions.',
    
    projectObjectives: [
      'Create an authoritative B2B portal showcasing Veeraam Tech’s extensive commercial hardware capabilities.',
      'Organize technical specifications across indoor, outdoor, curved, and rental display categories into intuitive product matrices.',
      'Drive high-value B2B lead generation through custom quotation and technical site-survey request funnels.',
      'Highlight real-world installation case studies across airports, malls, corporate offices, and command centers.'
    ],
    
    websiteRequirements: [
      'Sophisticated industrial deep-navy and cyan cyber aesthetic communicating hardware precision.',
      'Interactive pixel pitch selector (P1.2 to P10) with visual use-case recommendations.',
      'Downloadable product spec sheets and technical drawing summaries for corporate architects.',
      'Instant callback and project enquiry triggers optimized for B2B procurement decision-makers.'
    ],
    
    challengesAddressed: [
      'Overcoming customer confusion around complex LED display terminology and pixel pitch requirements.',
      'Transitioning from traditional vendor catalogs to a dynamic online lead generation engine.',
      'Showcasing heavy hardware installations clearly on mobile devices used by field contractors.'
    ],
    
    ourApproach: {
      uiUx: 'Rudrifix created an immersive high-tech deep-space navy visual framework accented with luminous cyan highlights, establishing Veeraam Tech as a cutting-edge hardware innovator.',
      frontend: 'Implemented modular React components with categorized technical tables, interactive display resolution calculators, and responsive installation showcase grids.',
      performance: 'Optimized high-resolution hardware imagery with responsive srcSets and lazy-loading techniques, maintaining rapid initial load times on all device formats.',
      seo: 'Configured Product and LocalBusiness schemas focused on B2B commercial display keywords across major industrial hubs in India.'
    },
    
    keyFeatures: [
      {
        title: 'Pixel Pitch Technical Matrix',
        description: 'Structured comparison tables detailing indoor/outdoor pixel pitches, refresh rates, viewing distances, and luminance ratings.',
        icon: Layout
      },
      {
        title: 'Sector-Specific Application Guide',
        description: 'Dedicated solution overviews for Command Centers, Retail Showrooms, Corporate Boardrooms, and Outdoor Advertising.',
        icon: Monitor
      },
      {
        title: 'National Installation Showcase',
        description: 'Visual gallery highlighting 500+ successful installations across government, retail, and corporate sites in India.',
        icon: Users
      },
      {
        title: 'B2B RFQ & Quote Calculator',
        description: 'Streamlined quotation request forms allowing procurement managers to input display dimensions and application types.',
        icon: FileText
      },
      {
        title: 'Technical Download Center',
        description: 'Direct access to hardware brochures, power requirements, and mounting technical specifications for project planners.',
        icon: Code2
      },
      {
        title: 'Hardware Reliability Verification',
        description: 'Comprehensive warranty details, component tiering standards, and pan-India maintenance support commitments.',
        icon: Shield
      }
    ],
    
    technologies: [
      { name: 'React.js', role: 'Component-based interactive application architecture' },
      { name: 'Tailwind CSS', role: 'High-tech corporate styling and responsive design' },
      { name: 'Vite', role: 'Ultra-fast asset bundling and optimization' },
      { name: 'Lucide Icons', role: 'Technical hardware iconography' },
      { name: 'Cloudflare', role: 'Fast global content delivery and DDoS mitigation' }
    ],
    
    results: [
      'Engineered a commanding digital showcase that elevated Veeraam Tech’s position among top Indian LED display manufacturers.',
      'Substantially increased B2B quotation requests and corporate architectural inquiries.',
      'Provided field engineers and corporate clients with instant access to technical display parameters on mobile.',
      'Achieved robust organic visibility for commercial video wall search terms across major Indian cities.'
    ],

    relatedServices: [
      {
        name: 'B2B Web Development',
        path: '/web-development',
        reason: 'Engineered for manufacturers requiring technical specification tables and structured procurement flows.'
      },
      {
        name: 'B2B Lead Generation',
        path: '/lead-gen',
        reason: 'Targeted lead funnels connecting hardware manufacturers directly with enterprise procurement heads.'
      },
      {
        name: 'Corporate Branding',
        path: '/branding',
        reason: 'Industrial visual identities that communicate engineering precision and national scale.'
      }
    ],

    faqs: [
      {
        q: 'How are technical display parameters organized for corporate buyers?',
        a: 'We built a comparative pixel pitch matrix (from fine P1.2 indoor command walls to P10 outdoor billboards) detailing luminance, viewing distance, and refresh rates in clean tables.'
      },
      {
        q: 'How does the website capture and route commercial RFQs?',
        a: 'The RFQ funnel allows corporate procurement teams to input display dimensions, installation indoor/outdoor environment, and project timelines, routing leads directly to sales engineers.'
      },
      {
        q: 'Can corporate architects and contractors download technical spec sheets directly?',
        a: 'Yes. Product specification sheets, CAD mounting drawings, and power consumption specs are directly downloadable from each product page.'
      }
    ],
    
    seo: {
      title: 'B2B Manufacturer Website Development | Veeraam Tech Case Study',
      description: 'B2B hardware website design and development case study for Veeraam Tech LED display manufacturer, built by Rudrifix with interactive specs.',
      primaryKeyword: 'B2B manufacturer website development',
      secondaryKeywords: [
        'LED video wall website design',
        'hardware company web development',
        'industrial corporate website design',
        'B2B product catalog web development',
        'commercial display manufacturer website',
        'electronics manufacturer web design'
      ],
      longTailKeywords: [
        'LED display manufacturer website design case study',
        'industrial B2B web design company in India',
        'technical product catalog web development for manufacturers',
        'commercial video wall RFQ website'
      ],
      searchIntent: 'Commercial (Hardware manufacturers seeking specialized B2B web design to showcase technical specs and capture RFQs)',
      competition: 'Moderate. Wins on deep technical specification clarity and high-resolution commercial installation proof.',
      canonicalUrl: '/projects/veeraamtech'
    },
    relatedSlugs: ['weldtech-solutions', 'kps-logistics', 'zyninfo']
  },

  'doodo-designs': {
    id: 5,
    slug: 'doodo-designs',
    name: 'Doodo Designs',
    title: 'Doodo Designs — Video & Content Production',
    category: 'Creative & Media',
    tag: 'Creative Studio',
    techTags: ['React.js', 'Tailwind CSS', 'Vite', 'Video Portfolio', 'Creative UI'],
    link: 'https://www.doododesigns.com/',
    image: '/doodo.webp',
    imageAlt: 'Doodo Designs video production and creative studio website developed by Rudrifix',
    headline: 'Creative Video Production & Content Studio Website Development for Doodo Designs',
    shortIntro: 'An electrifying, visual-first portfolio website crafted by Rudrifix for Doodo Designs, showcasing commercial video editing, brand storytelling reels, motion graphics, and social content production.',
    metric: '200+ Videos Done',
    subMetric: '100% Satisfaction',
    cardBg: 'bg-[#F9EFFB]',
    cardBorder: 'border-[#ECD7EF]',
    hoverBorder: 'hover:border-[#C77DFF]',
    cardShadow: 'shadow-[#ECD7EF]/50',
    titleColor: 'text-[#28152D]',
    descColor: 'text-[#6F4E77]',
    badgeStyle: 'bg-[#EFDAF3] text-[#481E50] border-[#E2C3E7]',
    metricStyle: 'bg-[#F4E2F7] text-[#581A64] border-[#E5C6EA]',
    tagStyle: 'bg-[#F4E2F7] text-[#6F4E77] border-[#E5C6EA]',
    buttonStyle: 'bg-[#25152A] hover:bg-[#7B2CBF] text-white',
    dividerColor: 'border-[#ECD7EF]',
    
    aboutBusiness: 'Doodo Designs is a modern creative agency and video post-production studio producing high-converting commercial video reels, brand advertisements, YouTube content, and 2D/3D motion graphics for scaling brands and digital creators.',
    industryContext: 'Creative agencies require digital portfolios that immediately demonstrate their visual storytelling capability. Websites must feature fluid micro-interactions, bold modern typography, and instantaneous video playback without stutter or lag.',
    
    projectObjectives: [
      'Create an unforgettable, artistic studio portfolio that converts commercial video editing inquiries.',
      'Seamlessly embed diverse media formats including vertical reels, widescreen commercial teasers, and brand identity projects.',
      'Deliver an artistic, dark-tinted violet aesthetic reflecting modern internet video culture.',
      'Ensure lightning-fast mobile performance with optimized video thumbnail streaming.'
    ],
    
    websiteRequirements: [
      'Playful yet premium violet-tinted creative visual identity with smooth hover transitions.',
      'Embedded video showcase supporting vertical 9:16 reels and cinematic 16:9 commercial formats.',
      'Clear creative service tiering covering YouTube editing, commercial ads, and motion graphics.',
      'Frictionless project consultation booking form integrated with instant communication channels.'
    ],
    
    challengesAddressed: [
      'Preventing video file bloat from degrading page performance and mobile load speeds.',
      'Organizing hundreds of completed client projects into an easily navigable, bite-sized showcase.',
      'Creating an engaging mobile view where vertical video reels can be previewed seamlessly.'
    ],
    
    ourApproach: {
      uiUx: 'Rudrifix developed an avant-garde creative studio layout pairing deep plum backgrounds with neon violet accents, smooth cursor interactions, and visual-first reel showcases that command visitor attention.',
      frontend: 'Implemented an ultra-lean React.js architecture utilizing lazy-loaded video iframes, custom poster image previews, and smooth Framer Motion transitions.',
      performance: 'Engineered lightweight video thumbnail buffering and asynchronous media loading, ensuring initial page render occurs in under 600ms.',
      seo: 'Integrated Organization and CreativeWork schemas, optimizing for video editing agency, commercial production studio, and motion graphics search queries.'
    },
    
    keyFeatures: [
      {
        title: 'Dynamic Reel & Video Player',
        description: 'Interactive portfolio players supporting high-definition commercial trailers, YouTube edits, and viral short-form social reels.',
        icon: Megaphone
      },
      {
        title: 'Creative Capability Breakdown',
        description: 'Detailed service cards highlighting video post-production, sound engineering, color grading, and dynamic motion graphics.',
        icon: Sparkles
      },
      {
        title: 'Milestone & Client Trust Counter',
        description: 'Prominent social proof highlighting 200+ completed commercial videos with 100% client satisfaction ratings.',
        icon: Users
      },
      {
        title: 'Creative Consultation Funnel',
        description: 'Streamlined inquiry form allowing brands to submit project briefs, timeline goals, and video scope requirements.',
        icon: FileText
      },
      {
        title: 'Vertical & Widescreen Grid Formats',
        description: 'Responsive media layouts that adapt effortlessly between portrait TikTok/Reels and landscape YouTube/commercial formats.',
        icon: Layout
      },
      {
        title: 'Fast-Streaming Media Engine',
        description: 'Optimized media delivery guaranteeing stutter-free playback and fast preview buffering on all mobile networks.',
        icon: Zap
      }
    ],
    
    technologies: [
      { name: 'React.js', role: 'Component-based interactive portfolio framework' },
      { name: 'Tailwind CSS', role: 'Custom artistic styling and responsive layouts' },
      { name: 'Vite', role: 'Ultra-fast build tooling and media optimization' },
      { name: 'Framer Motion', role: 'Artistic animations and responsive transitions' },
      { name: 'Cloudflare CDN', role: 'Global edge asset distribution' }
    ],
    
    results: [
      'Constructed a visually captivating creative studio portfolio that elevated Doodo Designs’ client acquisition.',
      'Significantly increased commercial project briefs from e-commerce brands and digital creators.',
      'Delivered seamless video playback across mobile devices with zero performance bottlenecks.',
      'Ranked organically for regional video production and creative agency search terms.'
    ],

    relatedServices: [
      {
        name: 'Creative Design Services',
        path: '/creative-design',
        reason: 'Visual identity and graphic storytelling designed to make emerging creative studios unforgettable.'
      },
      {
        name: 'Video Editing & Motion Graphics',
        path: '/video-editing',
        reason: 'Comprehensive post-production workflows that scale engagement on social and commercial channels.'
      },
      {
        name: 'Modern UI/UX Design',
        path: '/ui-ux-design',
        reason: 'Dynamic dark-mode and creative visual architectures crafted for modern digital media brands.'
      }
    ],

    faqs: [
      {
        q: 'How did Rudrifix achieve smooth video playback without slowing down page loading?',
        a: 'We implemented lazy-loaded custom video thumbnail posters that load video player iframes only upon user interaction, keeping initial bundle size under 150KB.'
      },
      {
        q: 'Does the portfolio support both vertical social reels and landscape commercials?',
        a: 'Yes. The responsive showcase features an adaptive CSS grid that flawlessly displays 9:16 vertical reels and 16:9 cinematic widescreen commercial projects side-by-side.'
      },
      {
        q: 'How does the creative consultation form filter inbound inquiries?',
        a: 'The form captures projected video length, content frequency (one-off vs. monthly retainer), and reference links so the Doodo team can review briefs instantly.'
      }
    ],
    
    seo: {
      title: 'Creative Agency Website Development | Doodo Designs Case Study',
      description: 'Creative studio and video production portfolio website designed and developed by Rudrifix for Doodo Designs with smooth video showcase features.',
      primaryKeyword: 'creative agency website development',
      secondaryKeywords: [
        'video production website design',
        'portfolio website development',
        'media studio web design',
        'video editing company website',
        'creative studio web development',
        'motion graphics portfolio design'
      ],
      longTailKeywords: [
        'video editing studio portfolio website development',
        'creative agency web design case study',
        'modern video production portfolio website design',
        'media production company website development'
      ],
      searchIntent: 'Commercial (Creative agencies and video studios seeking high-impact, visual-first portfolio web development)',
      competition: 'Moderate-High. Standout dark violet aesthetic and fast mobile video streaming provide a distinct edge.',
      canonicalUrl: '/projects/doodo-designs'
    },
    relatedSlugs: ['zyninfo', 'rastime', 'yes-wellness-studio']
  },

  'zyninfo': {
    id: 6,
    slug: 'zyninfo',
    name: 'ZYNINFO',
    title: 'ZYNINFO — Digital Innovation & Growth',
    category: 'Tech & SaaS',
    tag: 'IT & Software',
    techTags: ['React.js', 'Tailwind CSS', 'Vite', 'SaaS Architecture', 'Cloudflare Pages'],
    link: 'https://zyninfo-website.pages.dev/',
    image: '/zyninfo.webp',
    imageAlt: 'Zyninfo digital innovation and software consulting website developed by Rudrifix',
    headline: 'Modern IT Consulting & Software Engineering Portal Development for ZYNINFO',
    shortIntro: 'An avant-garde corporate tech presence engineered by Rudrifix for ZYNINFO, showcasing enterprise software development, mobile app engineering, cloud computing, and AI-powered business growth solutions.',
    metric: '2.8× Faster Growth',
    subMetric: 'Global Scale',
    cardBg: 'bg-[#080E1B]',
    cardBorder: 'border-[#17253F]',
    hoverBorder: 'hover:border-cyan-400',
    cardShadow: 'shadow-slate-950/60',
    titleColor: 'text-white',
    descColor: 'text-slate-300',
    badgeStyle: 'bg-[#132039] text-cyan-300 border-[#23375D]',
    metricStyle: 'bg-[#101C32] text-cyan-400 border-[#1E3157]',
    tagStyle: 'bg-[#132039] text-slate-300 border-[#23375D]',
    buttonStyle: 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white',
    dividerColor: 'border-[#17253F]',
    
    aboutBusiness: 'ZYNINFO is a forward-thinking digital innovation and technology consulting firm. They partner with global enterprises and high-growth startups to build scalable cloud-native architectures, enterprise web applications, cross-platform mobile apps, and custom AI implementations.',
    industryContext: 'In the competitive IT and SaaS sector, corporate websites must embody the very engineering sophistication they sell. Enterprise CTOs and product leads expect futuristic UI polish, seamless technical architecture representation, and undeniable proof of delivery velocity.',
    
    projectObjectives: [
      'Design an elite, futuristic digital brand presence that conveys enterprise-tier engineering expertise.',
      'Showcase full-stack capabilities across Web Engineering, Mobile Apps, Cloud/DevOps, and Artificial Intelligence.',
      'Establish credibility with global tech buyers through clear service matrices and architecture workflows.',
      'Achieve flawless performance and rapid interactivity across all global viewing regions.'
    ],
    
    websiteRequirements: [
      'Deep dark-mode cyber canvas (#080E1B) illuminated by cyan and cobalt gradients.',
      'Structured technical service breakdown covering SaaS architectures, enterprise cloud, and AI solutions.',
      'Interactive technology radar highlighting modern frameworks, cloud providers, and development stacks.',
      'Strategic conversion architecture with intuitive technical discovery and consultation request funnels.'
    ],
    
    challengesAddressed: [
      'Articulating diverse, highly technical software competencies without overwhelming non-technical executive buyers.',
      'Maintaining top-tier web performance while deploying modern dark-mode gradient visual aesthetics.',
      'Structuring an intuitive navigation flow across complex multi-tiered enterprise service offerings.'
    ],
    
    ourApproach: {
      uiUx: 'Rudrifix designed an impactful dark-mode cyber aesthetic featuring subtle grid lines, luminous cyan accents, and crisp technical typography that communicates cutting-edge engineering precision.',
      frontend: 'Constructed with React.js and Tailwind CSS, incorporating reusable service cards, animated gradient buttons, responsive navigation drawers, and structured tech stack showcases.',
      performance: 'Engineered clean bundle splitting with Vite on Cloudflare Pages, delivering sub-400ms global initial paint times and zero layout shifts.',
      seo: 'Implemented ITService and SoftwareApplication schemas targeting enterprise web development, SaaS consulting, and cloud software engineering keywords.'
    },
    
    keyFeatures: [
      {
        title: 'Full-Funnel Tech Capability Matrix',
        description: 'Comprehensive breakdowns of Custom Web Apps, Mobile Engineering, Cloud Infrastructure, and AI-Driven Automation.',
        icon: Code2
      },
      {
        title: 'Modern Cyber Dark UI',
        description: 'Futuristic visual architecture pairing deep slate backgrounds with radiant cyan glows and clean typography.',
        icon: Layout
      },
      {
        title: 'Technology Stack Showcase',
        description: 'Structured display of enterprise stacks including React, Node.js, Python, AWS, Docker, and Cloudflare.',
        icon: Layers
      },
      {
        title: 'Velocity & Growth Metrics',
        description: 'Prominent highlight counters emphasizing 2.8x faster delivery velocity and global project scalability.',
        icon: Zap
      },
      {
        title: 'Technical Consultation Gateway',
        description: 'Interactive consultation request form connecting prospective clients directly with lead technical architects.',
        icon: MessageCircle
      },
      {
        title: 'Global Edge Delivery',
        description: 'Ultra-fast asset distribution powered by Cloudflare edge networks ensuring low-latency browsing worldwide.',
        icon: Globe
      }
    ],
    
    technologies: [
      { name: 'React.js', role: 'Component-driven reactive frontend architecture' },
      { name: 'Tailwind CSS', role: 'Cyber-dark styling and precision layout controls' },
      { name: 'Vite', role: 'Next-gen build tool and code-splitting engine' },
      { name: 'Framer Motion', role: 'Smooth cyber animations and hover interactions' },
      { name: 'Cloudflare Pages', role: 'Edge-distributed static and serverless hosting' }
    ],
    
    results: [
      'Positioned ZYNINFO as a premier enterprise software development and technology consulting partner.',
      'Accelerated qualified lead generation from international startups and enterprise engineering teams.',
      'Achieved a perfect 100/100 Google Lighthouse score in Best Practices and SEO.',
      'Delivered an ultra-responsive experience that renders flawlessly across smartphones, laptops, and 4K displays.'
    ],

    relatedServices: [
      {
        name: 'Custom SaaS Architecture',
        path: '/custom-saas',
        reason: 'Multi-tenant cloud architectures engineered for high-availability enterprise scale.'
      },
      {
        name: 'Full-Stack Web Development',
        path: '/web-development',
        reason: 'Modern single-page applications and headless systems engineered in React and Node.js.'
      },
      {
        name: 'Mobile App Engineering',
        path: '/app-development',
        reason: 'Cross-platform mobile applications delivering native performance on iOS and Android.'
      }
    ],

    faqs: [
      {
        q: 'What makes the ZYNINFO dark cyber aesthetic effective for enterprise buyers?',
        a: 'The deep slate canvas accented with luminous cyan conveys technical rigor and precision, immediately distinguishing ZYNINFO from generic corporate agencies.'
      },
      {
        q: 'How does the website showcase complex full-stack and cloud competencies?',
        a: 'We structured service offerings into clean modular cards detailing specific architectural outcomes across Web Apps, Mobile Engineering, Cloud Infrastructure, and AI.'
      },
      {
        q: 'How does the portal achieve sub-400ms global load speeds?',
        a: 'By leveraging Cloudflare Pages edge delivery, aggressive CSS tree-shaking, and asynchronous module bundling, pages load nearly instantly across international regions.'
      }
    ],
    
    seo: {
      title: 'IT Company Website Development | ZYNINFO Case Study',
      description: 'Enterprise IT consulting and SaaS software engineering website designed and developed by Rudrifix for Zyninfo with modern dark cyber styling.',
      primaryKeyword: 'IT company website development',
      secondaryKeywords: [
        'SaaS website design',
        'software engineering company web development',
        'tech consulting website design',
        'cloud consulting web development',
        'enterprise IT website design',
        'custom software company web design'
      ],
      longTailKeywords: [
        'enterprise IT consulting website design case study',
        'custom software development company web design',
        'modern dark mode tech website development',
        'B2B technology services website development'
      ],
      searchIntent: 'Commercial (Tech executives and startups seeking top-tier software engineering portal development)',
      competition: 'High. Competes via distinct dark cyber branding and lightning-fast edge performance.',
      canonicalUrl: '/projects/zyninfo'
    },
    relatedSlugs: ['veeraamtech', 'rspl-internet', 'doodo-designs']
  },

  'aanandha-fertility': {
    id: 7,
    slug: 'aanandha-fertility',
    name: 'Aanandha Fertility Hospital',
    title: 'Aanandha Fertility Hospital & IVF Center',
    category: 'Healthcare',
    tag: 'Fertility Hospital',
    techTags: ['React.js', 'Tailwind CSS', 'Vite', 'Healthcare UX', 'Cloudflare Pages'],
    link: 'https://aanandha-clinic.pages.dev/',
    image: '/aaanandhaclinic.webp',
    imageAlt: 'Aanandha Fertility Hospital and IVF Center website developed by Rudrifix',
    headline: 'Compassionate Fertility & IVF Hospital Website Development for Aanandha Fertility',
    shortIntro: 'An empathetic, patient-centered healthcare website engineered by Rudrifix for Aanandha Fertility Hospital & IVF Center in Salem, showcasing advanced reproductive medicine, specialist credentials, and confidential online consultation booking.',
    metric: '95% Success Rate',
    subMetric: '5,000+ Families',
    cardBg: 'bg-[#F0F8F4]',
    cardBorder: 'border-[#CBE6D7]',
    hoverBorder: 'hover:border-emerald-500',
    cardShadow: 'shadow-[#CBE6D7]/50',
    titleColor: 'text-[#0F3523]',
    descColor: 'text-[#3B634F]',
    badgeStyle: 'bg-[#DCF0E5] text-[#0D4428] border-[#BEE0CE]',
    metricStyle: 'bg-[#E3F4EB] text-[#0A522E] border-[#BEE0CE]',
    tagStyle: 'bg-[#E3F4EB] text-[#3B634F] border-[#BEE0CE]',
    buttonStyle: 'bg-[#0D4428] hover:bg-[#14663D] text-white',
    dividerColor: 'border-[#CBE6D7]',
    
    aboutBusiness: 'Aanandha Fertility Hospital & IVF Center is a leading reproductive healthcare hospital located in Salem, Tamil Nadu. Staffed by distinguished embryologists and reproductive specialists, the hospital offers comprehensive fertility solutions including IVF, ICSI, IUI, and laparoscopic treatments, helping over 5,000 families realize their parenthood dreams.',
    industryContext: 'Fertility patients seek medical environments that convey empathy, scientific excellence, and strict patient privacy. A fertility hospital website must demystify complex medical procedures, display certified doctor qualifications, and provide confidential, stress-free appointment scheduling.',
    
    projectObjectives: [
      'Create a compassionate, trustworthy digital hospital portal that comforts and informs prospective parents.',
      'Clearly present reproductive treatments (IVF, IUI, ICSI, Laparoscopy) in simple, accessible language.',
      'Provide confidential, one-click appointment scheduling and instant emergency helpline access.',
      'Adhere to high accessibility standards (WCAG) with gentle medical palettes and readable typography.'
    ],
    
    websiteRequirements: [
      'Soothing botanical green and soft cream palette conveying healing, nature, and new beginnings.',
      'Comprehensive specialist directory highlighting doctor qualifications, experience, and certifications.',
      'Patient privacy safeguards with discreet consultation booking workflows.',
      'Mobile-first responsive architecture ensuring easy access for anxious patients on smartphones.'
    ],
    
    challengesAddressed: [
      'Reducing anxiety for first-time fertility patients through calm aesthetics and transparent procedural explanations.',
      'Organizing extensive clinical and laboratory information without creating cognitive clutter.',
      'Ensuring swift mobile page loads so patients can book consultations with minimal friction.'
    ],
    
    ourApproach: {
      uiUx: 'Rudrifix formulated a tranquil medical aesthetic utilizing soft healing greens, warm whitespace, and welcoming imagery. The layout prioritizes human connection, placing doctor credentials and patient testimonials at key decision points.',
      frontend: 'Constructed with React.js and Tailwind CSS, featuring modular treatment cards, interactive FAQ accordions, confidential booking modals, and direct phone/WhatsApp emergency links.',
      performance: 'Optimized high-resolution clinical photography with responsive WebP formatting and efficient asset caching, achieving instantaneous initial page loads on regional mobile connections.',
      seo: 'Integrated Hospital and MedicalSpecialty schema markup targeting Salem and Western Tamil Nadu fertility clinic and IVF hospital search terms.'
    },
    
    keyFeatures: [
      {
        title: 'Comprehensive Treatment Directory',
        description: 'Step-by-step guides explaining IVF, IUI, ICSI, egg freezing, and advanced laparoscopy in patient-friendly terms.',
        icon: HeartPulse
      },
      {
        title: 'Specialist Credential Profiles',
        description: 'Detailed profiles showcasing senior embryologists, fertility specialists, and gynecologists with credentials and experience.',
        icon: Users
      },
      {
        title: 'Confidential Consultation Booking',
        description: 'Private appointment scheduling system allowing prospective parents to book consultations securely from home.',
        icon: Calendar
      },
      {
        title: 'Verified Parenthood Milestones',
        description: 'Prominent clinical benchmarks highlighting high success rates and over 5,000 happy families served.',
        icon: Activity
      },
      {
        title: 'Patient Educational Resource Hub',
        description: 'Interactive FAQ section answering common questions regarding fertility testing, treatment timelines, and costs.',
        icon: FileText
      },
      {
        title: 'Emergency Helpline & Location Map',
        description: 'One-tap emergency call triggers and interactive Google Maps directions to the Salem hospital campus.',
        icon: Compass
      }
    ],
    
    technologies: [
      { name: 'React.js', role: 'Component-based reactive healthcare frontend' },
      { name: 'Tailwind CSS', role: 'Accessible, soothing healthcare styling' },
      { name: 'Vite', role: 'High-speed build tool and asset optimizer' },
      { name: 'Lucide Icons', role: 'Clean medical and UI iconography' },
      { name: 'Cloudflare Pages', role: 'Secure, edge-distributed hosting' }
    ],
    
    results: [
      'Delivered a serene, comforting hospital portal that significantly improved prospective patient trust.',
      'Increased online consultation requests and confidential fertility inquiries by over 40%.',
      'Achieved full mobile responsiveness with fast load speeds across mobile devices.',
      'Established strong local search authority for fertility and IVF hospital terms across Salem and Western Tamil Nadu.'
    ],

    relatedServices: [
      {
        name: 'Healthcare Web Development',
        path: '/web-development',
        reason: 'Secure, WCAG-accessible web architectures built for medical practices and specialty hospitals.'
      },
      {
        name: 'Local SEO for Clinics',
        path: '/local-seo',
        reason: 'Dominating local Google 3-Pack and map rankings for regional medical and hospital queries.'
      },
      {
        name: 'Medical Search Engine Optimization',
        path: '/seo-services',
        reason: 'Specialty medical SEO driving high-intent patient inquiries across reproductive health categories.'
      }
    ],

    faqs: [
      {
        q: 'How does the website safeguard patient privacy during consultation booking?',
        a: 'The consultation form utilizes encrypted HTTPS transmission, minimal necessary intake fields, and discreet confirmation workflows that ensure complete patient discretion.'
      },
      {
        q: 'How are clinical fertility procedures explained for non-medical visitors?',
        a: 'We developed simple, compassionate step-by-step guides for treatments like IVF, IUI, and ICSI, breaking down testing phases, timelines, and laboratory milestones in accessible terms.'
      },
      {
        q: 'Is the healthcare portal accessible for patients with varying smartphone capabilities?',
        a: 'Yes. The portal adheres to WCAG accessibility guidelines with large tap targets, high contrast ratios, and instantaneous load times even on modest 4G connections.'
      }
    ],
    
    seo: {
      title: 'Hospital Website Design & Development | Aanandha Fertility',
      description: 'Healthcare website design and development case study for Aanandha Fertility Hospital & IVF Center in Salem, crafted by Rudrifix with patient booking.',
      primaryKeyword: 'hospital website design and development',
      secondaryKeywords: [
        'healthcare website development',
        'clinic web design company',
        'fertility clinic website development',
        'medical center web development',
        'doctor appointment booking web design',
        'healthcare portal design'
      ],
      longTailKeywords: [
        'IVF hospital website design case study',
        'healthcare web development company Tamil Nadu',
        'doctor appointment booking website development',
        'fertility hospital patient portal web design'
      ],
      searchIntent: 'Commercial & Informational (Healthcare organizations seeking compassionate, trust-building hospital web design)',
      competition: 'Moderate. Wins through empathy, accessible medical guides, and local Western Tamil Nadu authority.',
      canonicalUrl: '/projects/aanandha-fertility'
    },
    relatedSlugs: ['sairam-dental', 'tooth-and-smile', 'arun-ortho']
  },

  'sairam-dental': {
    id: 8,
    slug: 'sairam-dental',
    name: 'Sairam Dental Care',
    title: 'Sairam Dental Care — Advanced Smile Studio',
    category: 'Healthcare',
    tag: 'Dental Clinic',
    techTags: ['React.js', 'Tailwind CSS', 'Vite', 'Dental UX', 'Cloudflare Pages'],
    link: 'https://sairam-clinic.pages.dev/',
    image: '/sairamdental.webp',
    imageAlt: 'Sairam Dental Care clinic portal designed and developed by Rudrifix',
    headline: 'Modern Dental Clinic & Smile Studio Website Development for Sairam Dental',
    shortIntro: 'A bright, patient-focused dental healthcare portal developed by Rudrifix for Sairam Dental Care, highlighting advanced cosmetic smile makeovers, dental implants, laser dentistry, and instant consultation scheduling.',
    metric: '4,000+ Patients',
    subMetric: 'Top Local Rank',
    cardBg: 'bg-[#F0F6FD]',
    cardBorder: 'border-[#CCE1F7]',
    hoverBorder: 'hover:border-blue-500',
    cardShadow: 'shadow-[#CCE1F7]/50',
    titleColor: 'text-[#0C2D54]',
    descColor: 'text-[#3C5D85]',
    badgeStyle: 'bg-[#DCEBF9] text-[#0E3E75] border-[#BDD8F4]',
    metricStyle: 'bg-[#E2EFFB] text-[#0A4585] border-[#BDD8F4]',
    tagStyle: 'bg-[#E2EFFB] text-[#3C5D85] border-[#BDD8F4]',
    buttonStyle: 'bg-[#0B4382] hover:bg-[#155EB0] text-white',
    dividerColor: 'border-[#CCE1F7]',
    
    aboutBusiness: 'Sairam Dental Care is a premier multi-speciality dental clinic and smile studio dedicated to painless, state-of-the-art oral healthcare. Serving over 4,000 satisfied patients, the clinic offers dental implants, invisible aligners, root canal therapy, teeth whitening, and pediatric dental care.',
    industryContext: 'Dental patients often experience anxiety when considering dental procedures. A clinic website must build immediate confidence through spotless dental hygiene visuals, transparent procedural walk-throughs, doctor profiles, and effortless appointment scheduling.',
    
    projectObjectives: [
      'Build a sparkling, modern dental clinic website that eliminates dental anxiety and attracts family patients.',
      'Showcase specialized dental treatments including cosmetic smile design, dental implants, and laser treatments.',
      'Enable patients to schedule appointments online via an intuitive, friction-free booking interface.',
      'Achieve top local SEO visibility for dental clinic searches in the clinic’s operational neighborhood.'
    ],
    
    websiteRequirements: [
      'Crisp clinical cyan and royal blue color scheme communicating hygiene, professionalism, and care.',
      'Categorized dental service cards with before/after expectations and transparent care summaries.',
      'Mobile-optimized booking triggers with direct phone calling and WhatsApp consultation buttons.',
      'Doctor credentials, clinic photos, sterilization protocol highlights, and patient reviews.'
    ],
    
    challengesAddressed: [
      'Overcoming common dental phobias by presenting painless dental procedures in an approachable way.',
      'Streamlining front-desk appointment operations by capturing patient details online in advance.',
      'Designing an intuitive mobile experience for local smartphone users searching for nearby dentists.'
    ],
    
    ourApproach: {
      uiUx: 'Rudrifix crafted a fresh clinical blue and pristine white aesthetic that evokes hygiene and modern medical excellence. The interface emphasizes patient comfort with friendly doctor imagery and clear procedural overviews.',
      frontend: 'Developed using React.js and Tailwind CSS with modular dental treatment cards, an interactive booking modal, clinic location maps, and patient review sliders.',
      performance: 'Applied responsive WebP image optimization and minified CSS delivery, guaranteeing near-instant load speeds on mobile networks.',
      seo: 'Implemented Dentist and MedicalClinic schema markup, optimizing local Google Search presence for dental implants, smile makeover, and root canal therapy keywords.'
    },
    
    keyFeatures: [
      {
        title: 'Specialized Dental Treatment Grid',
        description: 'Comprehensive guides covering Dental Implants, Clear Aligners, Laser Whitening, Root Canal, and Child Dentistry.',
        icon: HeartPulse
      },
      {
        title: 'Instant Online Appointment Scheduler',
        description: 'Frictionless consultation booking form allowing patients to select convenient treatment times from any device.',
        icon: Calendar
      },
      {
        title: 'Sterilization & Hygiene Standards',
        description: 'Dedicated section detailing international autoclave protocols, disposable instruments, and safety standards.',
        icon: Shield
      },
      {
        title: 'Patient Milestone Metrics',
        description: 'Prominent social proof counters displaying 4,000+ treated patients and top neighborhood satisfaction ratings.',
        icon: Users
      },
      {
        title: 'Direct Call & WhatsApp Connect',
        description: 'One-click calling and WhatsApp chat buttons ensuring immediate support during acute dental emergencies.',
        icon: MessageCircle
      },
      {
        title: 'Interactive Clinic Location Map',
        description: 'Integrated Google Maps and transit directions making it effortless for local patients to reach the clinic.',
        icon: Compass
      }
    ],
    
    technologies: [
      { name: 'React.js', role: 'Component-based interactive clinic frontend' },
      { name: 'Tailwind CSS', role: 'Clean dental aesthetic and responsive typography' },
      { name: 'Vite', role: 'Fast production bundler and asset pipeline' },
      { name: 'Lucide Icons', role: 'Medical and navigational iconography' },
      { name: 'Cloudflare Pages', role: 'High-speed edge hosting' }
    ],
    
    results: [
      'Elevated Sairam Dental Care’s digital presence into a welcoming, top-tier dental destination.',
      'Significantly boosted online patient appointment bookings and direct dental inquiry calls.',
      'Delivered a 100% responsive user experience that loads in under 1 second on mobile devices.',
      'Secured leading local search engine rankings for primary neighborhood dental queries.'
    ],

    relatedServices: [
      {
        name: 'Clinic Web Development',
        path: '/web-development',
        reason: 'Patient-centric frontend engineering designed to reduce booking friction and streamline appointment management.'
      },
      {
        name: 'Local SEO for Dentists',
        path: '/local-seo',
        reason: 'Dominating neighborhood Google Maps and local 3-pack search results for cosmetic and emergency dental terms.'
      },
      {
        name: 'Healthcare Clinic Branding',
        path: '/branding',
        reason: 'Spotless, welcoming medical identity design that eliminates patient anxiety and builds family trust.'
      }
    ],

    faqs: [
      {
        q: 'How does the website help reduce patient anxiety about dental procedures?',
        a: 'By using approachable, cheerful photography, calm sky-blue aesthetics, and transparent step-by-step care guides that emphasize modern painless dentistry techniques.'
      },
      {
        q: 'Can patients book dental appointments directly on mobile devices?',
        a: 'Yes. The booking modal allows smartphone visitors to select their dental concern, preferred time slot, and submit contact details in under 30 seconds.'
      },
      {
        q: 'What local SEO elements were implemented for Sairam Dental Care?',
        a: 'We embedded structured Dentist schema markup, local clinic operating hours, geo-coordinates, and target keywords for dental implants, root canal, and cosmetic smile makeovers.'
      }
    ],
    
    seo: {
      title: 'Dental Clinic Website Design & Development | Sairam Dental',
      description: 'Case study of the modern dental clinic and smile studio website developed by Rudrifix for Sairam Dental Care with appointment booking.',
      primaryKeyword: 'dental clinic website design',
      secondaryKeywords: [
        'dentist website development',
        'healthcare web design company',
        'dental clinic appointment booking website',
        'cosmetic dentistry web development',
        'dental practice website design',
        'smile studio web development'
      ],
      longTailKeywords: [
        'dental clinic website design case study',
        'dentist appointment booking web development',
        'modern dental clinic web design company',
        'local dental clinic website design in Tamil Nadu'
      ],
      searchIntent: 'Commercial & Local (Dentists seeking patient-converting web design and top neighborhood Google rankings)',
      competition: 'Moderate-High. Standout spotless aesthetics and streamlined mobile booking provide competitive separation.',
      canonicalUrl: '/projects/sairam-dental'
    },
    relatedSlugs: ['tooth-and-smile', 'aanandha-fertility', 'arun-ortho']
  },

  'yes-wellness-studio': {
    id: 9,
    slug: 'yes-wellness-studio',
    name: 'YES Wellness Studio',
    title: 'YES Wellness Studio — Luxury Family Salon',
    category: 'Salon & Lifestyle',
    tag: 'Family Salon',
    techTags: ['React.js', 'Tailwind CSS', 'Vite', 'Salon & Spa UX', 'Cloudflare Pages'],
    link: 'https://yesstudio-site.pages.dev/',
    image: '/yes.webp',
    imageAlt: 'YES Wellness Studio luxury family salon website designed and developed by Rudrifix',
    headline: 'Luxury Family Salon & Wellness Studio Website Development for YES Studio',
    shortIntro: 'An upscale, lifestyle-oriented website crafted by Rudrifix for YES Wellness Studio in Ambattur, Chennai, presenting premium hair artistry, bridal makeovers, therapeutic spa treatments, and seamless digital booking.',
    metric: '4.9★ Google Rating',
    subMetric: '500+ Clients',
    cardBg: 'bg-[#FAF7F2]',
    cardBorder: 'border-[#E8DFD0]',
    hoverBorder: 'hover:border-[#C19A5B]',
    cardShadow: 'shadow-[#E8DFD0]/50',
    titleColor: 'text-[#2E2416]',
    descColor: 'text-[#6B5A43]',
    badgeStyle: 'bg-[#EFE8DA] text-[#3E301B] border-[#DFD4C0]',
    metricStyle: 'bg-[#F3ECE0] text-[#4A381E] border-[#DFD4C0]',
    tagStyle: 'bg-[#F3ECE0] text-[#6B5A43] border-[#DFD4C0]',
    buttonStyle: 'bg-[#241C10] hover:bg-[#875F25] text-white',
    dividerColor: 'border-[#E8DFD0]',
    
    aboutBusiness: 'YES Wellness Studio is an upscale luxury family salon and beauty sanctuary in Ambattur, Chennai. Offering hair styling, luxury bridal makeovers, organic facials, relaxing spa therapies, and bespoke grooming for men, women, and children, the studio has earned an outstanding 4.9★ reputation.',
    industryContext: 'Salon and wellness clientele make booking decisions based on ambiance, aesthetic standards, and stylist skill. A salon website must radiate warmth, elegance, and luxury while making service pricing and appointment scheduling effortless on smartphones.',
    
    projectObjectives: [
      'Create an elegant, inviting salon and spa website reflecting YES Wellness Studio’s luxurious ambiance.',
      'Showcase comprehensive service menus across Hair, Skin, Bridal, and Wellness categories.',
      'Enable quick appointment scheduling via direct WhatsApp messaging and click-to-call triggers.',
      'Highlight certified stylist expertise, premium brand products, and glowing customer testimonials.'
    ],
    
    websiteRequirements: [
      'Warm champagne, soft linen, and rich bronze aesthetic creating an indulgent spa atmosphere.',
      'Interactive service catalog detailing procedure benefits, durations, and pricing guidelines.',
      'Bridal makeover gallery highlighting real bride transformations and wedding packages.',
      'Mobile-first responsive architecture ensuring effortless booking on smartphones.'
    ],
    
    challengesAddressed: [
      'Translating the tactile, serene in-salon sensory experience into a digital web interface.',
      'Organizing dozens of multi-gender salon services into an intuitive, uncluttered menu.',
      'Capturing impulse appointment bookings from social media and local Google searchers.'
    ],
    
    ourApproach: {
      uiUx: 'Rudrifix curated an earthy champagne and warm bronze palette paired with sophisticated serif typography, creating an ambiance of refined self-care and indulgence.',
      frontend: 'Engineered with React.js and Tailwind CSS, featuring smooth category tab switching, interactive bridal portfolio carousels, and persistent booking triggers.',
      performance: 'Optimized high-resolution salon imagery with responsive WebP compression, achieving smooth 60fps scrolling and fast initial page loads on mobile.',
      seo: 'Configured BeautySalon and DaySpa schema markup targeting Ambattur and Chennai family salon, bridal makeover, and spa therapy keywords.'
    },
    
    keyFeatures: [
      {
        title: 'Categorized Beauty & Spa Menu',
        description: 'Organized service tabs covering Hair Care, Skin Therapy, Bridal Artistry, Spa Treatments, and Grooming.',
        icon: Sparkles
      },
      {
        title: 'Bespoke Bridal Makeover Gallery',
        description: 'Stunning visual showcase presenting traditional and contemporary bridal makeovers and reception hairstyles.',
        icon: Layout
      },
      {
        title: 'Direct WhatsApp Appointment Flow',
        description: 'Instant booking integration that opens pre-filled WhatsApp messages for specific stylists and dates.',
        icon: MessageCircle
      },
      {
        title: 'Ambience & Hygiene Showcase',
        description: 'High-definition photography highlighting the salon’s private treatment rooms, modern equipment, and relaxing vibe.',
        icon: Users
      },
      {
        title: 'Verified 4.9★ Social Proof',
        description: 'Integrated Google review highlights validating client satisfaction and premium service consistency.',
        icon: Shield
      },
      {
        title: 'Mobile-Optimized Touch Controls',
        description: 'Fluid mobile navigation designed for effortless thumb scrolling and one-tap appointment requests.',
        icon: Smartphone
      }
    ],
    
    technologies: [
      { name: 'React.js', role: 'Component-based interactive lifestyle frontend' },
      { name: 'Tailwind CSS', role: 'Warm luxury styling and responsive typography' },
      { name: 'Vite', role: 'Fast build tool and media asset manager' },
      { name: 'Framer Motion', role: 'Subtle salon micro-interactions' },
      { name: 'Cloudflare Pages', role: 'High-speed edge distribution' }
    ],
    
    results: [
      'Delivered a luxurious digital storefront that significantly elevated YES Wellness Studio’s brand stature.',
      'Substantially increased bridal package bookings and weekend salon appointment inquiries.',
      'Achieved a flawless mobile user experience with sub-second page loads across all mobile devices.',
      'Established strong local search dominance for luxury family salon searches in Ambattur, Chennai.'
    ],

    relatedServices: [
      {
        name: 'Lifestyle Web Development',
        path: '/web-development',
        reason: 'Aesthetic, mobile-first websites designed for modern lifestyle and personal care brands.'
      },
      {
        name: 'Local SEO for Salons',
        path: '/local-seo',
        reason: 'Targeting neighborhood beauty and bridal searches across Ambattur and Western Chennai.'
      },
      {
        name: 'Brand Identity & Visual Design',
        path: '/branding',
        reason: 'Bespoke typography, color palettes, and digital styling communicating indulgent hospitality.'
      }
    ],

    faqs: [
      {
        q: 'How does the website capture impulse appointment bookings?',
        a: 'We built a sticky WhatsApp booking trigger that opens a pre-populated chat specifying the desired salon service and appointment time with a single tap.'
      },
      {
        q: 'How is the bridal portfolio organized for brides-to-be?',
        a: 'The bridal makeover section features high-resolution transformation galleries categorizing Muhurtham bridal makeup, reception styling, and bridal party packages.'
      },
      {
        q: 'How does the mobile design cater to on-the-go beauty shoppers?',
        a: 'The interface features thumb-friendly bottom controls, instant service pricing overviews, and one-touch telephone calling that works smoothly on any smartphone.'
      }
    ],
    
    seo: {
      title: 'Salon Website Design & Development | YES Wellness Studio',
      description: 'Luxury family salon and bridal studio website design and development case study for YES Wellness Studio in Chennai, built by Rudrifix.',
      primaryKeyword: 'salon website design and development',
      secondaryKeywords: [
        'beauty salon web design',
        'spa website development',
        'lifestyle website development company',
        'bridal studio website design',
        'luxury family salon web development',
        'beauty parlor website development'
      ],
      longTailKeywords: [
        'luxury family salon website design Chennai',
        'bridal salon appointment booking web development',
        'beauty wellness salon web design case study',
        'lifestyle salon mobile booking website'
      ],
      searchIntent: 'Commercial & Local (Salon and wellness owners seeking luxury web design and direct appointment booking integrations)',
      competition: 'Moderate. Differentiates via high-end warm champagne styling and instant WhatsApp conversion mechanics.',
      canonicalUrl: '/projects/yes-wellness-studio'
    },
    relatedSlugs: ['doodo-designs', 'rastime', 'srinivasa-tour']
  },

  'tooth-and-smile': {
    id: 10,
    slug: 'tooth-and-smile',
    name: 'Tooth & Smile Dental Clinic',
    title: 'Tooth & Smile Dental Clinic',
    category: 'Healthcare',
    tag: 'Dental Clinic',
    techTags: ['React.js', 'Tailwind CSS', 'Vite', 'Local SEO', 'Custom Web Architecture'],
    link: 'https://www.toothandsmile.in',
    image: '/website-project.png',
    imageAlt: 'Tooth and Smile Dental Clinic patient appointment booking website developed by Rudrifix',
    headline: 'Patient-Focused Dental Clinic Website & Local SEO Optimization for Tooth & Smile',
    shortIntro: 'A high-converting, accessible dental healthcare website developed by Rudrifix for Tooth & Smile Dental Clinic, featuring seamless online appointment booking, clear service overviews, and local SEO dominance.',
    metric: '3× More Bookings',
    subMetric: '#1 Local SEO Rank',
    cardBg: 'bg-[#F0F9FF]',
    cardBorder: 'border-[#BAE6FD]',
    hoverBorder: 'hover:border-sky-500',
    cardShadow: 'shadow-[#BAE6FD]/50',
    titleColor: 'text-[#0C4A6E]',
    descColor: 'text-[#0369A1]',
    badgeStyle: 'bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]',
    metricStyle: 'bg-[#E0F2FE] text-[#0284C7] border-[#BAE6FD]',
    tagStyle: 'bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]',
    buttonStyle: 'bg-[#0284C7] hover:bg-[#0369A1] text-white',
    dividerColor: 'border-[#BAE6FD]',
    
    aboutBusiness: 'Tooth & Smile Dental Clinic is a premier family dental care center dedicated to providing comprehensive preventive, restorative, and aesthetic dental treatments. The clinic emphasizes patient education, gentle dental care, and transparent treatment consultations.',
    industryContext: 'Neighborhood dental practices thrive on local search visibility, authentic patient trust, and immediate booking convenience. When individuals experience toothaches or seek cosmetic smile improvements, they demand clean, fast-loading clinic sites with one-tap calling.',
    
    projectObjectives: [
      'Develop a clean, welcoming dental website that drives local patient appointment bookings.',
      'Achieve top rankings on Google Search and Maps for primary neighborhood dental keywords.',
      'Provide clear, jargon-free explanations of root canal therapy, braces, implants, and cleanings.',
      'Enable patients to schedule appointments online via an intuitive, friction-free booking interface.'
    ],
    
    websiteRequirements: [
      'Approachable sky-blue and white healthcare aesthetic conveying clarity and trustworthiness.',
      'Simple, clean service cards detailing treatments, expected recovery, and preventive benefits.',
      'Prominent conversion elements including click-to-call, clinic timings, and appointment request modals.',
      'Fast-loading mobile-first structure ensuring quick access for users experiencing dental pain.'
    ],
    
    challengesAddressed: [
      'Previous digital presence lacked local SEO structure, resulting in poor search engine visibility.',
      'High drop-off rate on mobile devices due to slow loading speeds and complex inquiry forms.',
      'Need to build confidence among anxious patients seeking pain-free dental treatments.'
    ],
    
    ourApproach: {
      uiUx: 'Rudrifix created an approachable, refreshing sky-blue design focused on clarity and ease of use. Key information—doctor bios, treatments, clinic hours, and contact numbers—is immediately accessible above the fold.',
      frontend: 'Constructed an ultra-fast React.js frontend on Tailwind CSS, incorporating interactive appointment scheduling dialogs, procedural FAQ accordions, and integrated Google Maps.',
      performance: 'Eliminated unnecessary dependencies and optimized image delivery, resulting in instantaneous page loads and flawless mobile responsiveness.',
      seo: 'Implemented extensive Dentist and LocalBusiness JSON-LD schemas, local neighborhood geo-tagging, and high-intent dental search keyword optimization.'
    },
    
    keyFeatures: [
      {
        title: 'Painless Care Service Cards',
        description: 'Clear explanations of dental cleanings, root canals, crowns, tooth extractions, and cosmetic dentistry.',
        icon: HeartPulse
      },
      {
        title: 'Direct Appointment Request Modal',
        description: 'Simplified booking form allowing patients to reserve consultation slots in under 30 seconds.',
        icon: Calendar
      },
      {
        title: 'One-Tap Emergency Call Triggers',
        description: 'Prominent emergency contact buttons designed for patients needing immediate dental pain relief.',
        icon: MessageCircle
      },
      {
        title: 'Local SEO Schema Architecture',
        description: 'Integrated structured data that feeds verified clinic details, address, and ratings directly to Google.',
        icon: Search
      },
      {
        title: 'Doctor Profiles & Qualifications',
        description: 'Transparent doctor biographies highlighting degrees, clinical experience, and gentle patient philosophy.',
        icon: Users
      },
      {
        title: 'Mobile-Optimized Clinic Locator',
        description: 'One-click turn-by-turn navigation integration assisting local patients in driving directly to the clinic.',
        icon: Compass
      }
    ],
    
    technologies: [
      { name: 'React.js', role: 'Component-based responsive user interface' },
      { name: 'Tailwind CSS', role: 'Clean, accessible healthcare styling' },
      { name: 'Vite', role: 'Ultra-fast build and bundling tool' },
      { name: 'Lucide Icons', role: 'Clean UI and healthcare vector icons' },
      { name: 'Cloudflare', role: 'Global edge delivery and security' }
    ],
    
    results: [
      'Tripled monthly online patient appointment bookings through optimized booking flows.',
      'Achieved #1 local search rankings for competitive neighborhood dental queries.',
      'Substantially reduced bounce rates by providing instant telephone calling and WhatsApp assistance.',
      'Delivered a 100% responsive user experience that loads in under 1 second on mobile devices.'
    ],

    relatedServices: [
      {
        name: 'Dental Practice Web Development',
        path: '/web-development',
        reason: 'Fast, accessible, and high-converting healthcare web applications.'
      },
      {
        name: 'Local SEO Strategy',
        path: '/local-seo',
        reason: 'Dominating local Google Maps pack rankings and local search queries for neighborhood clinics.'
      },
      {
        name: 'Healthcare Search Optimization',
        path: '/seo-services',
        reason: 'High-intent search engine optimization capturing patients actively searching for dental treatments.'
      }
    ],

    faqs: [
      {
        q: 'How did the website contribute to tripling monthly online bookings?',
        a: 'By placing quick-booking buttons, clear doctor credentials, and transparent treatment explanations prominently on mobile screens, patient friction was virtually eliminated.'
      },
      {
        q: 'What structured data schemas were implemented for Google Search?',
        a: 'We implemented comprehensive Dentist, MedicalBusiness, and LocalBusiness JSON-LD structured data, helping Google display clinic ratings, address, and service categories directly in search results.'
      },
      {
        q: 'How does the emergency call trigger assist patients in severe dental pain?',
        a: 'A prominent, sticky emergency call button gives patients suffering from acute toothaches instant one-tap telephone access to the clinic reception without navigating multiple menus.'
      }
    ],
    
    seo: {
      title: 'Dentist Website Design & Development | Tooth & Smile Case Study',
      description: 'Discover how Rudrifix built a high-converting dental clinic website and local SEO system for Tooth & Smile Dental Clinic, tripling bookings.',
      primaryKeyword: 'dentist website design and development',
      secondaryKeywords: [
        'dental clinic SEO web development',
        'local healthcare website design',
        'dental practice website company',
        'family dentistry website development',
        'online dental booking web design',
        'dental clinic website agency'
      ],
      longTailKeywords: [
        'dental clinic appointment booking website design',
        'local SEO dental clinic web development case study',
        'responsive dentist website design company',
        'patient focused dental practice web design'
      ],
      searchIntent: 'Commercial & Local (Dental clinics seeking patient-focused web design to increase online appointments and local rankings)',
      competition: 'High. Outperforms competitors via sub-second mobile loading, clean schema markup, and high-conversion appointment triggers.',
      canonicalUrl: '/projects/tooth-and-smile'
    },
    relatedSlugs: ['sairam-dental', 'aanandha-fertility', 'arun-ortho']
  },

  'rspl-internet': {
    id: 11,
    slug: 'rspl-internet',
    name: 'RSPL Internet Services',
    title: 'RSPL Internet Services — High-Speed Fiber',
    category: 'Tech & SaaS',
    tag: 'Telecom & ISP',
    techTags: ['React.js', 'Tailwind CSS', 'Vite', 'ISP Portal', 'Cloudflare Pages'],
    link: 'https://rathnaaspectra.com/',
    image: '/RSPL-website.png',
    imageAlt: 'RSPL Internet Services high speed fiber broadband website developed by Rudrifix',
    headline: 'High-Performance Broadband & ISP Digital Portal Development for RSPL',
    shortIntro: 'A high-performance digital portal engineered by Rudrifix for RSPL (Rathnaa Spectra), designed for rapid fiber broadband plan browsing, coverage verification, and frictionless customer onboarding.',
    metric: '2× Faster Onboarding',
    subMetric: 'High Conversions',
    cardBg: 'bg-[#F5F3FF]',
    cardBorder: 'border-[#DDD6FE]',
    hoverBorder: 'hover:border-violet-500',
    cardShadow: 'shadow-[#DDD6FE]/50',
    titleColor: 'text-[#3B0764]',
    descColor: 'text-[#6D28D9]',
    badgeStyle: 'bg-[#EDE9FE] text-[#5B21B6] border-[#DDD6FE]',
    metricStyle: 'bg-[#EDE9FE] text-[#6D28D9] border-[#DDD6FE]',
    tagStyle: 'bg-[#EDE9FE] text-[#5B21B6] border-[#DDD6FE]',
    buttonStyle: 'bg-[#6D28D9] hover:bg-[#5B21B6] text-white',
    dividerColor: 'border-[#DDD6FE]',
    
    aboutBusiness: 'RSPL (Rathnaa Spectra Private Limited) is a premier regional Internet Service Provider delivering fiber-optic high-speed internet, commercial leased lines, and home entertainment broadband packages across residential and enterprise sectors.',
    industryContext: 'Internet service subscribers demand clarity regarding speeds, bandwidth caps, OTT inclusions, and transparent monthly pricing. ISP portals must feature instant plan comparisons, simple address coverage checks, and rapid new-connection booking paths.',
    
    projectObjectives: [
      'Create a modern, high-energy digital broadband portal that accelerates new customer sign-ups.',
      'Showcase diverse broadband packages across residential, commercial, and enterprise tiers with transparent pricing.',
      'Provide an instant coverage check and lead capture mechanism for prospective subscribers.',
      'Streamline the customer onboarding journey, reducing sales team turnaround times.'
    ],
    
    websiteRequirements: [
      'Vibrant electric violet and deep indigo palette communicating digital speed and modern connectivity.',
      'Interactive plan comparison cards detailing Mbps speeds, unlimited data policies, and OTT platform bundles.',
      'Quick-connection request form capturing user location, desired speed, and contact information.',
      'Dedicated support gateway directing existing customers to quick bill payment and trouble-ticket channels.'
    ],
    
    challengesAddressed: [
      'Customers struggling to choose appropriate bandwidth tiers from complex technical tables.',
      'High volume of unqualified sales calls regarding fiber coverage in unserviced areas.',
      'Slow manual onboarding workflows causing prospective subscribers to turn to competitors.'
    ],
    
    ourApproach: {
      uiUx: 'Rudrifix developed an energetic, tech-forward broadband portal using deep purple and luminous violet accents. The design emphasizes speed and entertainment value through categorized plan cards with prominent sign-up buttons.',
      frontend: 'Implemented modular React.js components with interactive plan filter tabs (Home vs. Business), dynamic speed calculators, and automated lead capture forms.',
      performance: 'Engineered high-efficiency asset delivery on Vite, achieving near-instantaneous page transitions and rapid mobile rendering.',
      seo: 'Structured with LocalBusiness and Service schemas targeting regional broadband internet provider, high-speed fiber connection, and commercial ISP search terms.'
    },
    
    keyFeatures: [
      {
        title: 'Interactive Fiber Plan Matrix',
        description: 'Categorized broadband cards displaying speed ratings (up to 1 Gbps), OTT bundles, and monthly pricing.',
        icon: Wifi
      },
      {
        title: 'Rapid Connection Request Funnel',
        description: 'Streamlined form capturing address and contact information to instantly trigger automated site-survey dispatches.',
        icon: FileText
      },
      {
        title: 'Home vs. Business Filter System',
        description: 'Instant toggling between residential unlimited streaming plans and dedicated enterprise leased lines.',
        icon: Layers
      },
      {
        title: 'Customer Support & Bill Pay Gateway',
        description: 'Direct links for existing subscribers to access customer portal logins, quick recharge, and network status.',
        icon: Shield
      },
      {
        title: 'Speed Guarantee Highlights',
        description: 'Visual representations of 99.9% uptime commitments, symmetrical upload/download speeds, and low latency.',
        icon: Zap
      },
      {
        title: 'Mobile-Optimized Onboarding',
        description: 'Thumb-friendly interface allowing smartphone users to browse plans and request connections in seconds.',
        icon: Smartphone
      }
    ],
    
    technologies: [
      { name: 'React.js', role: 'Component-driven interactive broadband frontend' },
      { name: 'Tailwind CSS', role: 'Modern telecom styling and responsive utilities' },
      { name: 'Vite', role: 'Ultra-fast build tooling and optimization' },
      { name: 'Lucide Icons', role: 'Clean networking and telecom iconography' },
      { name: 'Cloudflare Pages', role: 'Global edge delivery and reliability' }
    ],
    
    results: [
      'Doubled the velocity of customer onboarding through simplified digital application forms.',
      'Significantly increased conversion rates from residential internet plan browsing sessions.',
      'Reduced sales team inquiry qualification time by pre-filtering subscriber location and bandwidth needs.',
      'Enhanced regional search visibility for fiber broadband and high-speed internet queries.'
    ],

    relatedServices: [
      {
        name: 'Telecom Portal Development',
        path: '/web-development',
        reason: 'High-speed broadband portals engineered for interactive plan discovery and customer self-service.'
      },
      {
        name: 'Custom SaaS & CRM Solutions',
        path: '/custom-saas-crm',
        reason: 'Subscriber onboarding systems, automated lead routing, and customer relationship management.'
      },
      {
        name: 'Lead Generation Campaigns',
        path: '/lead-gen',
        reason: 'Performance-driven acquisition campaigns capturing residential and corporate broadband subscribers.'
      }
    ],

    faqs: [
      {
        q: 'How does the plan comparison matrix simplify subscriber choices?',
        a: 'Plans are categorized into Home Streaming, High-Speed Gaming, and Corporate Leased Lines, with Mbps speeds, OTT inclusions, and transparent pricing displayed in digestible cards.'
      },
      {
        q: 'How did the new digital onboarding form accelerate customer acquisition?',
        a: 'The form captures the subscriber’s exact location, desired speed, and contact information, instantly validating network feasibility and doubling onboarding speed.'
      },
      {
        q: 'Can existing RSPL subscribers access support and bill payment through the portal?',
        a: 'Yes. Dedicated quick-access support gateways direct existing subscribers to bill payment portals, speed tests, and customer care lines with one click.'
      }
    ],
    
    seo: {
      title: 'ISP Website Design & Development | RSPL Broadband Case Study',
      description: 'High-speed fiber broadband and ISP digital portal website design and development case study for RSPL, built by Rudrifix for rapid onboarding.',
      primaryKeyword: 'ISP website design and development',
      secondaryKeywords: [
        'broadband website development',
        'telecom company web design',
        'internet provider website development',
        'fiber broadband portal development',
        'telecom portal design',
        'ISP plan showcase website'
      ],
      longTailKeywords: [
        'fiber broadband internet website design case study',
        'ISP customer onboarding web development company',
        'modern broadband plan showcase website',
        'telecom ISP website design company'
      ],
      searchIntent: 'Commercial (Internet service providers seeking high-converting broadband showcase portals and rapid subscriber onboarding flows)',
      competition: 'Moderate. Wins through transparent plan comparison design and automated site-survey lead capture.',
      canonicalUrl: '/projects/rspl-internet'
    },
    relatedSlugs: ['zyninfo', 'veeraamtech', 'weldtech-solutions']
  },

  'arun-ortho': {
    id: 12,
    slug: 'arun-ortho',
    name: 'Arun Ortho Clinic',
    title: 'Arun Ortho Clinic — Advanced Joint & Bone Care',
    category: 'Healthcare',
    tag: 'Ortho Clinic',
    techTags: ['React.js', 'Tailwind CSS', 'Vite', 'Orthopaedic UX', 'Cloudflare Pages'],
    link: 'https://arun-ortho-main.pages.dev/',
    image: '/ortho-clinic-website.png',
    imageAlt: 'Arun Ortho Clinic orthopedic surgeon and joint replacement website developed by Rudrifix',
    headline: 'Specialized Orthopaedic & Joint Replacement Clinic Website Development for Arun Ortho',
    shortIntro: 'A patient-friendly, trust-building healthcare website developed by Rudrifix for Arun Ortho Clinic, emphasizing advanced joint replacement, sports injury management, fracture care, and instant consultation scheduling.',
    metric: '40% More Enquiries',
    subMetric: 'Enhanced Trust',
    cardBg: 'bg-[#F0FDF4]',
    cardBorder: 'border-[#BBF7D0]',
    hoverBorder: 'hover:border-emerald-500',
    cardShadow: 'shadow-[#BBF7D0]/50',
    titleColor: 'text-[#14532D]',
    descColor: 'text-[#166534]',
    badgeStyle: 'bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0]',
    metricStyle: 'bg-[#DCFCE7] text-[#16A34A] border-[#BBF7D0]',
    tagStyle: 'bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0]',
    buttonStyle: 'bg-[#15803D] hover:bg-[#166534] text-white',
    dividerColor: 'border-[#BBF7D0]',
    
    aboutBusiness: 'Arun Ortho Clinic is a dedicated orthopaedic care center founded by senior orthopaedic surgeons. The clinic specializes in knee and hip joint replacements, arthroscopic sports injury treatments, spine care, fracture trauma, and physical rehabilitation.',
    industryContext: 'Patients suffering from chronic joint pain or acute mobility injuries need immediate clarity on doctor credentials, treatment options, and clinic accessibility. An orthopaedic clinic website must be easy to navigate for elderly patients and quick to contact for urgent injuries.',
    
    projectObjectives: [
      'Create a supportive, reassuring orthopaedic clinic website that establishes doctor credibility.',
      'Present specialized surgical and non-surgical treatments in clear, jargon-free medical explanations.',
      'Facilitate online appointment bookings and instant telephone calling for fracture emergencies.',
      'Ensure high legibility and effortless navigation for senior citizens and mobility-impaired patients.'
    ],
    
    websiteRequirements: [
      'Healing emerald and botanical green palette conveying renewal, physical vitality, and safety.',
      'Comprehensive conditions library covering osteoarthritis, ligament tears, slip discs, and osteoporosis.',
      'Prominent surgeon credentials showcasing surgical qualifications, fellowships, and success track record.',
      'Accessible, large-font typography and high-contrast buttons optimized for senior patients.'
    ],
    
    challengesAddressed: [
      'Educating patients on conservative treatments before surgical intervention to build medical trust.',
      'Making online appointment booking straightforward for elderly family members.',
      'Providing rapid emergency contact access for acute sports injuries and accidental fractures.'
    ],
    
    ourApproach: {
      uiUx: 'Rudrifix engineered an accessible, highly legible orthopaedic layout with restorative green accents, generous touch targets, and clear visual hierarchy designed specifically for patients with physical pain.',
      frontend: 'Constructed with React.js and Tailwind CSS, featuring accessible condition accordions, surgeon credentials showcases, and a streamlined consultation booking workflow.',
      performance: 'Engineered lightweight code delivery on Vite, ensuring pages load instantly even on slow mobile connections often used during hospital commutes.',
      seo: 'Integrated MedicalClinic and Physician schema markup targeting orthopaedic surgeon, knee replacement, joint pain clinic, and fracture care search queries.'
    },
    
    keyFeatures: [
      {
        title: 'Orthopaedic Conditions Guide',
        description: 'Accessible explanations of knee osteoarthritis, ACL tears, shoulder dislocations, and spine disorders.',
        icon: Activity
      },
      {
        title: 'Senior Surgeon Credential Profile',
        description: 'Detailed showcase of surgeon fellowships, surgical volume, hospital affiliations, and treatment ethos.',
        icon: Users
      },
      {
        title: 'Streamlined Consultation Booking',
        description: 'Simple 3-step appointment request form allowing patients or caregivers to book visits effortlessly.',
        icon: Calendar
      },
      {
        title: 'Fracture Emergency Direct Calling',
        description: 'Prominent emergency hotline buttons providing immediate telephone contact during acute trauma situations.',
        icon: MessageCircle
      },
      {
        title: 'Rehabilitation & Physiotherapy Hub',
        description: 'Post-operative recovery guidelines, physical therapy tips, and joint health maintenance recommendations.',
        icon: HeartPulse
      },
      {
        title: 'Accessible Senior-Friendly UI',
        description: 'High-contrast typography, large button tap targets, and clean layout designed for senior accessibility.',
        icon: Smartphone
      }
    ],
    
    technologies: [
      { name: 'React.js', role: 'Component-based reactive healthcare frontend' },
      { name: 'Tailwind CSS', role: 'Accessible styling and senior-friendly typography' },
      { name: 'Vite', role: 'Fast build system and asset optimization' },
      { name: 'Lucide Icons', role: 'Clean medical and navigational iconography' },
      { name: 'Cloudflare Pages', role: 'High-availability edge distribution' }
    ],
    
    results: [
      'Generated a 40% increase in patient consultation inquiries within months of launch.',
      'Significantly enhanced patient confidence through transparent surgeon profiles and clinical explanations.',
      'Achieved exceptional mobile usability scores with zero layout shifting or slow-loading bottlenecks.',
      'Ranked prominently on Google Search for specialized orthopaedic and joint replacement clinic keywords.'
    ],

    relatedServices: [
      {
        name: 'Medical Clinic Web Development',
        path: '/web-development',
        reason: 'Accessible, senior-friendly healthcare portals engineered with patient-first appointment scheduling.'
      },
      {
        name: 'Local SEO for Doctors',
        path: '/local-seo',
        reason: 'Targeted local map rankings and neighborhood visibility for specialized surgical practices.'
      },
      {
        name: 'Patient Educational Content Strategy',
        path: '/content-marketing',
        reason: 'Informational condition guides that build patient confidence and establish clinical authority.'
      }
    ],

    faqs: [
      {
        q: 'What accessibility considerations were implemented for elderly orthopaedic patients?',
        a: 'The website utilizes large, high-contrast typography, generous touch button targets, and intuitive single-page navigation designed specifically for seniors and mobility-impaired users.'
      },
      {
        q: 'How does the conditions guide help patients understand treatment options?',
        a: 'The guide explains common joint and bone conditions—such as knee arthritis and sports ligament tears—in plain language, detailing both conservative therapies and surgical alternatives.'
      },
      {
        q: 'How does the portal handle acute fracture and trauma emergencies?',
        a: 'A dedicated, prominent red emergency contact trigger allows patients or family members to call the clinic’s acute trauma desk immediately with a single tap.'
      }
    ],
    
    seo: {
      title: 'Orthopaedic Clinic Website Design | Arun Ortho Case Study',
      description: 'Orthopaedic clinic website design and development case study for Arun Ortho Clinic, developed by Rudrifix with accessible patient appointment booking.',
      primaryKeyword: 'orthopaedic clinic website design',
      secondaryKeywords: [
        'doctor website development',
        'clinic web design company',
        'orthopedic surgeon website development',
        'joint replacement clinic web design',
        'sports injury clinic website',
        'medical specialist web design'
      ],
      longTailKeywords: [
        'orthopaedic clinic appointment booking website design',
        'joint replacement clinic web development case study',
        'accessible healthcare website design company',
        'orthopaedic doctor website development in Tamil Nadu'
      ],
      searchIntent: 'Commercial & Informational (Specialist medical practices seeking accessible, high-trust healthcare web development)',
      competition: 'Moderate. Differentiates via senior accessibility standards, detailed condition guides, and immediate trauma call triggers.',
      canonicalUrl: '/projects/arun-ortho'
    },
    relatedSlugs: ['aanandha-fertility', 'sairam-dental', 'tooth-and-smile']
  },

  'weldtech-solutions': {
    id: 13,
    slug: 'weldtech-solutions',
    name: 'Weldtech Solutions',
    title: 'Weldtech Solutions — Industrial Engineering',
    category: 'Hardware & B2B',
    tag: 'Industrial Welding',
    techTags: ['React.js', 'Tailwind CSS', 'Vite', 'B2B Catalog', 'Cloudflare Pages'],
    link: 'https://www.weldtechsolution.com/',
    image: '/weldtech-website.png',
    imageAlt: 'Weldtech Solutions industrial welding equipment website designed and developed by Rudrifix',
    headline: 'Corporate B2B Industrial Welding & Engineering Portal Development for Weldtech',
    shortIntro: 'An industrial-strength corporate website engineered by Rudrifix for Weldtech Solutions, showcasing automated welding systems, specialized welding consumables, and engineering fabrication solutions to drive domestic and international B2B leads.',
    metric: 'Global Reach',
    subMetric: 'B2B Lead Gen',
    cardBg: 'bg-[#FFF7ED]',
    cardBorder: 'border-[#FFEDD5]',
    hoverBorder: 'hover:border-orange-500',
    cardShadow: 'shadow-[#FFEDD5]/50',
    titleColor: 'text-[#7C2D12]',
    descColor: 'text-[#9A3412]',
    badgeStyle: 'bg-[#FFEDD5] text-[#C2410C] border-[#FED7AA]',
    metricStyle: 'bg-[#FFEDD5] text-[#EA580C] border-[#FED7AA]',
    tagStyle: 'bg-[#FFEDD5] text-[#C2410C] border-[#FED7AA]',
    buttonStyle: 'bg-[#C2410C] hover:bg-[#9A3412] text-white',
    dividerColor: 'border-[#FFEDD5]',
    
    aboutBusiness: 'Weldtech Solutions is a premier industrial engineering manufacturer specializing in automated robotic welding machinery, heavy-duty welding consumables, plasma cutting systems, and turnkey fabrication solutions serving heavy industrial and infrastructure sectors globally.',
    industryContext: 'Industrial equipment procurement officers, plant managers, and engineering contractors evaluate equipment vendors based on technical specifications, certification standards, power efficiency, and long-term service support before issuing RFQs.',
    
    projectObjectives: [
      'Create an authoritative, heavy-industrial corporate portal that generates high-value machinery inquiries.',
      'Organize comprehensive product catalogs spanning TIG/MIG welding machines, automated gantries, and electrodes.',
      'Highlight international engineering certifications, technical safety compliance, and global export capability.',
      'Provide downloadable technical specification sheets and direct Request for Quotation (RFQ) pathways.'
    ],
    
    websiteRequirements: [
      'Industrial forge-orange, molten amber, and dark charcoal palette reflecting metallurgical power.',
      'Categorized machinery directory with duty cycle ratings, input voltage specs, and application guides.',
      'Streamlined B2B quotation form capturing machinery models, order quantities, and delivery destinations.',
      'High-durability responsive layout optimized for factory managers browsing from laptops or mobile phones.'
    ],
    
    challengesAddressed: [
      'Overcoming traditional paper catalog limitations by creating an easily searchable online machinery directory.',
      'Catering to both local industrial buyers and international export procurement agents simultaneously.',
      'Organizing dense engineering data sheets into clear, readable digital formats.'
    ],
    
    ourApproach: {
      uiUx: 'Rudrifix formulated a robust industrial visual identity combining molten forge-orange accents with deep charcoal backgrounds, conveying heavy engineering reliability and manufacturing prowess.',
      frontend: 'Constructed using modular React.js components on Tailwind CSS, featuring categorized equipment tables, interactive specification downloads, and structured RFQ inquiry modals.',
      performance: 'Optimized machinery photography and technical diagrams with modern WebP compression and efficient caching, ensuring rapid loading across industrial plant networks.',
      seo: 'Implemented B2B Manufacturing and Product schema markup targeting industrial welding equipment, automated welding machinery, and engineering fabrication searches.'
    },
    
    keyFeatures: [
      {
        title: 'Industrial Equipment Catalog',
        description: 'Comprehensive directory of TIG, MIG, ARC, submerged arc welding machines, and CNC plasma cutters.',
        icon: Wrench
      },
      {
        title: 'Technical Specification Sheets',
        description: 'Downloadable PDF brochures and technical parameter tables detailing duty cycles, amperage, and weight.',
        icon: FileText
      },
      {
        title: 'B2B RFQ (Request for Quotation) Funnel',
        description: 'High-conversion procurement form allowing industrial buyers to submit project equipment requirements.',
        icon: Layers
      },
      {
        title: 'Global Export & Quality Certifications',
        description: 'Showcase of ISO manufacturing benchmarks, CE conformity marks, and international export track record.',
        icon: Shield
      },
      {
        title: 'After-Sales & Maintenance Support',
        description: 'Comprehensive warranty details, spare parts availability guarantees, and on-site training support overviews.',
        icon: Zap
      },
      {
        title: 'Cross-Device Industrial Viewports',
        description: 'Rugged responsive interface tested across factory floor tablets, rugged smartphones, and office workstations.',
        icon: Monitor
      }
    ],
    
    technologies: [
      { name: 'React.js', role: 'Component-based responsive B2B frontend' },
      { name: 'Tailwind CSS', role: 'Robust industrial styling and responsive grids' },
      { name: 'Vite', role: 'Fast build tooling and asset optimization' },
      { name: 'Lucide Icons', role: 'Engineering and industrial iconography' },
      { name: 'Cloudflare Pages', role: 'Global edge hosting and rapid loading' }
    ],
    
    results: [
      'Built a commanding industrial presence that positioned Weldtech Solutions as an authoritative engineering leader.',
      'Substantially increased domestic and international B2B equipment quotation requests.',
      'Streamlined sales cycles by giving procurement engineers direct access to technical machinery parameters.',
      'Established high search engine rankings for industrial welding automation and equipment keywords.'
    ],

    relatedServices: [
      {
        name: 'Industrial Web Development',
        path: '/web-development',
        reason: 'Heavy engineering web architectures with structured machinery catalogs and technical data downloads.'
      },
      {
        name: 'B2B Lead Generation',
        path: '/lead-gen',
        reason: 'Targeted industrial acquisition funnels capturing plant managers and procurement officers.'
      },
      {
        name: 'Industrial Brand Strategy',
        path: '/branding',
        reason: 'Robust manufacturing visual identities communicating metallurgical power and international export scale.'
      }
    ],

    faqs: [
      {
        q: 'How does the B2B RFQ system capture precise equipment parameters?',
        a: 'The quotation request system allows factory procurement managers to select specific machine series, required duty cycles, input voltages, and shipping destinations with ease.'
      },
      {
        q: 'Can procurement engineers download machine specifications and CAD drawings?',
        a: 'Yes. Technical specification PDFs, duty cycle charts, and mechanical dimension drawings are directly downloadable from each product catalog entry.'
      },
      {
        q: 'How does the website establish trust with international export buyers?',
        a: 'By showcasing ISO quality certifications, CE conformity badges, export packing procedures, and a track record of international industrial installations.'
      }
    ],
    
    seo: {
      title: 'Industrial Website Design & Development | Weldtech Case Study',
      description: 'Industrial engineering and welding machinery B2B corporate website design and development case study for Weldtech Solutions by Rudrifix.',
      primaryKeyword: 'industrial website design and development',
      secondaryKeywords: [
        'B2B manufacturing web design',
        'engineering company website development',
        'industrial catalog website development',
        'machinery manufacturer website design',
        'heavy engineering web development',
        'industrial equipment portal design'
      ],
      longTailKeywords: [
        'industrial welding equipment website design case study',
        'machinery manufacturer B2B web development company',
        'custom industrial catalog web development',
        'B2B manufacturing RFQ portal development'
      ],
      searchIntent: 'Commercial (Industrial manufacturers seeking heavy engineering web development and international RFQ generation)',
      competition: 'Moderate. Differentiates through structured technical machinery catalogs and verifiable engineering certifications.',
      canonicalUrl: '/projects/weldtech-solutions'
    },
    relatedSlugs: ['veeraamtech', 'kps-logistics', 'zyninfo']
  }
};

export const getProjectBySlug = (slug) => {
  return projectsData[slug] || null;
};

export const getAllProjects = () => {
  return Object.values(projectsData);
};
