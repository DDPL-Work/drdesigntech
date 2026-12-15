export const WHATSAPP_PHONE = '917217052558';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_PHONE}`;

export const services = [
  {
    id: 'web',
    title: 'Website Design & Development',
    short: 'Custom websites and e-commerce stores built for enquiries.',
    description:
      'Custom website design and development for businesses that want more enquiries, not just a nicer homepage. Fast, mobile-first, SEO-ready sites and e-commerce stores built on WordPress, Shopify or React.',
    quote: 'Our website looks outdated',
    image: '/assets/services/service-web.jpg',
    pageImage: '/assets/services/service-web-page.jpg',
    icon: '/assets/icons/web.svg',
    bakedQuote: true,
    pts: [
      'Corporate & business websites',
      'E-commerce stores (WooCommerce, custom)',
      'Landing pages that convert',
      'Speed, SEO & mobile optimisation'
    ],
    tools: ['WordPress', 'WooCommerce', 'React', 'PHP'],
    deliverables: [
      'Responsive, mobile-first design',
      'SEO-ready structure & fast load times',
      'CMS you can update yourself',
      'Google Analytics & Search Console setup',
      'Security & SSL included'
    ],
    time: 'A business website usually takes a few weeks.',
    priceFactors: ['Number of pages', 'Design complexity', 'E-commerce features', 'Content migration'],
    why: 'One team for design, development, SEO and ads — nothing lost between agencies.'
  },
  {
    id: 'app',
    title: 'Mobile App Development',
    short: 'Android and iOS apps from idea to the app stores.',
    description:
      'Android and iOS app development from idea to Play Store and App Store. We design clean user journeys, build with Flutter and give you a secure admin panel to run everything.',
    quote: 'We need our own mobile app',
    image: '/assets/services/service-app.jpg',
    pageImage: null,
    icon: '/assets/icons/app.svg',
    bakedQuote: true,
    pts: [
      'Android & iOS apps',
      'Cross-platform with Flutter',
      'Booking, delivery & marketplace apps',
      'Admin panels & dashboards'
    ],
    tools: ['Flutter', 'Firebase', 'REST APIs'],
    deliverables: [
      'Native Android & iOS builds',
      'Flutter cross-platform codebase',
      'Secure admin panel & dashboard',
      'App Store & Play Store publishing',
      'API integration & backend setup'
    ],
    time: 'Apps are delivered in milestones with a clear timeline before work starts.',
    priceFactors: ['Platform (iOS / Android / both)', 'Feature set', 'Backend & APIs', 'Design complexity'],
    why: 'Clean user journeys and a secure admin panel so you run everything yourself.'
  },
  {
    id: 'chat',
    title: 'AI Chatbot & Automation',
    short: 'AI chatbots and agents that answer questions and capture leads 24/7.',
    description:
      'AI chatbots and AI agents for your website and WhatsApp that answer customer questions, book appointments and capture leads around the clock — trained on your own services.',
    quote: "We can't reply to every WhatsApp message",
    image: '/assets/services/service-chat.jpg',
    pageImage: null,
    icon: '/assets/icons/chat.svg',
    bakedQuote: true,
    pts: [
      'WhatsApp AI chatbots',
      'AI call agents for inbound calls',
      'Lead capture & auto follow-up',
      'CRM integration'
    ],
    tools: ['WhatsApp API', 'OpenAI', 'CRM'],
    deliverables: [
      'WhatsApp Business API chatbot',
      'Website AI chatbot widget',
      'AI call agent for inbound calls',
      'Lead capture & auto follow-up',
      'CRM integration'
    ],
    time: 'AI chatbots are typically live within a few weeks, trained on your services.',
    priceFactors: ['Channels (WhatsApp / web / voice)', 'Knowledge-base size', 'Integrations', 'Message volume'],
    why: 'Your team is never buried in manual replies — the bot answers common questions 24/7.'
  },
  {
    id: 'erp',
    title: 'ERP & CRM Software',
    short: 'Connected ERP/CRM that replaces spreadsheets with one system.',
    description:
      'Custom ERP and CRM software that replaces spreadsheets with one connected system for leads, sales, inventory, billing, production and reports. Zoho and ERPNext setup available.',
    quote: 'Our operations run on spreadsheets',
    image: '/assets/services/service-erp.jpg',
    pageImage: null,
    icon: '/assets/icons/erp.svg',
    bakedQuote: false,
    pts: [
      'Custom ERP for manufacturing & trading',
      'Sales CRM & lead management',
      'Inventory, billing & accounts',
      'Zoho & ERPNext setup'
    ],
    tools: ['ERPNext', 'Zoho', 'Custom'],
    deliverables: [
      'Centralised leads, sales & inventory',
      'Billing & accounts module',
      'Production tracking',
      'Reports & dashboards',
      'Zoho / ERPNext setup or custom build'
    ],
    time: 'ERP systems are delivered in milestones with a clear timeline before work starts.',
    priceFactors: ['Modules needed', 'Users', 'Customisation level', 'Data migration'],
    why: 'Replace Excel chaos with one connected system your whole team actually uses.'
  },
  {
    id: 'seo',
    title: 'SEO & Google Ads',
    short: 'Search marketing that puts you in front of people already searching.',
    description:
      'SEO and Google Ads management that puts your business in front of people already searching for you. Technical and local SEO, Google Business Profile and Performance Max campaigns.',
    quote: "Customers can't find us on Google",
    image: '/assets/services/service-seo.jpg',
    pageImage: null,
    icon: '/assets/icons/seo.svg',
    bakedQuote: true,
    pts: [
      'Local, technical & on-page SEO',
      'Google Ads & Performance Max',
      'Google Business Profile',
      'AI search (GEO) visibility'
    ],
    tools: ['Search Console', 'Google Ads', 'Analytics'],
    deliverables: [
      'Technical & local SEO audit',
      'Google Business Profile optimisation',
      'Google Ads & Performance Max campaigns',
      'Monthly ranking & traffic reporting',
      'AI search (GEO) visibility'
    ],
    time: 'SEO builds steadily over 3–6 months; Google Ads puts you on top instantly.',
    priceFactors: ['Target keywords & locations', 'Competition level', 'Ad spend', 'Current site health'],
    why: 'Ads for quick enquiries, SEO for long-term free traffic — with transparent monthly reporting.'
  },
  {
    id: 'social',
    title: 'Social Media Marketing & Meta Ads',
    short: 'End-to-end social content and paid ads that bring in customers.',
    description:
      'Social media marketing and paid ads on Instagram, Facebook and LinkedIn — content, reels and lead-generation campaigns planned and managed end to end, with monthly reporting.',
    quote: "Our social media isn't bringing customers",
    image: '/assets/services/service-social.jpg',
    pageImage: null,
    icon: '/assets/icons/social.svg',
    bakedQuote: true,
    pts: [
      'Social media strategy & content calendar',
      'Posts, reels & creative design',
      'Meta, Instagram & LinkedIn ads management',
      'Monthly reporting & optimisation'
    ],
    tools: ['Meta Ads', 'Instagram', 'LinkedIn', 'Canva'],
    deliverables: [
      'Content calendar & strategy',
      'Posts, reels & ad creatives',
      'Meta / Instagram / LinkedIn ads management',
      'Community engagement',
      'Monthly reporting & optimisation'
    ],
    time: 'Social campaigns can start delivering enquiries within days.',
    priceFactors: ['Platforms', 'Ad spend', 'Creative volume', 'Posting frequency'],
    why: 'Content, reels and lead-generation campaigns planned and managed end to end.'
  },
  {
    id: 'geo',
    title: 'GIS & Geospatial Solutions',
    short: 'GIS mapping, survey digitisation and Web GIS dashboards.',
    description:
      'GIS mapping, survey digitisation, remote sensing and Web GIS dashboards that turn location data into clear decisions — proven on government projects across Uttarakhand.',
    quote: 'We need accurate maps and location data',
    image: '/assets/services/service-geo.jpg',
    pageImage: null,
    icon: '/assets/icons/geo.svg',
    bakedQuote: true,
    pts: [
      'GIS mapping & digitisation',
      'Survey data processing',
      'Remote sensing analysis',
      'Web GIS dashboards'
    ],
    tools: ['QGIS', 'ArcGIS', 'Web GIS'],
    deliverables: [
      'GIS mapping & digitisation',
      'Survey data processing',
      'Remote sensing analysis',
      'Web GIS dashboards',
      'Government-ready deliverables'
    ],
    time: 'GIS projects follow a clear milestone plan agreed before work starts.',
    priceFactors: ['Area covered', 'Data layers', 'Dashboard complexity', 'Accuracy requirements'],
    why: 'Proven on government projects across Uttarakhand — location data turned into clear decisions.'
  }
];

export const serviceById = (id) => services.find((s) => s.id === id);

export const serviceRoutes = {
  web: '/know-that-what-work-we-do/web-development',
  app: '/know-that-what-work-we-do/mobile-app',
  chat: '/know-that-what-work-we-do/ai-automation-service',
  erp: '/know-that-what-work-we-do/erp-crm',
  seo: '/know-that-what-work-we-do/seo-ads',
  social: '/know-that-what-work-we-do/social-media',
  geo: '/know-that-what-work-we-do/geospatial-gis'
};

export const serviceIcons = ['web', 'app', 'chat', 'erp', 'seo', 'social', 'geo'];
