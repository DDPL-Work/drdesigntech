export const WHATSAPP_BASE = 'https://wa.me/917217052558';
export const CONTACT_EMAIL = 'contact@drdesigntech.com';

export const OFFER_PLANS = [
  {
    id: 'seo-web',
    tag: 'Most popular',
    title: 'SEO + Website',
    sub: '1 month · get online and get found',
    price: { intl: '$99', india: '₹9,999' },
    items: [
      'Website design & development',
      'Mobile-friendly, fast-loading build',
      'On-page & technical SEO setup',
      'Google Business Profile optimisation',
      'Google Search Console & Analytics',
      'Monthly performance report',
    ],
    icon: '🌐',
  },
  {
    id: 'smm-ads',
    tag: 'Best for leads',
    title: 'Social Media + Ads',
    sub: '1 month · grow followers and enquiries',
    price: { intl: '$69', india: '₹6,599' },
    items: [
      'Social media management (Instagram, Facebook, LinkedIn)',
      'Posts & reels creative design',
      'Meta / Google ad campaign setup',
      'Audience targeting & daily optimisation',
      'Lead form or WhatsApp campaign',
      'Monthly performance report',
    ],
    icon: '📣',
  },
  {
    id: 'xmas-combo',
    season: 'christmas',
    tag: 'Christmas combo',
    title: 'Website + SEO + Social Media',
    sub: '2 months · everything to launch and grow',
    price: { intl: '$199', india: '₹15,999' },
    items: [
      'Website design & development',
      'On-page & technical SEO for 2 months',
      'Google Business Profile optimisation',
      'Social media management (Instagram, Facebook, LinkedIn)',
      'Posts & reels creative design',
      'Monthly performance reports',
    ],
    icon: '🎄',
  },
  {
    id: 'shopify-store',
    more: true,
    tag: 'E-commerce',
    title: 'Shopify E-commerce Website',
    sub: 'Store design & development · 50+ products listed',
    price: { india: '₹23,999', intl: '₹23,999' },
    gst: 'incl. GST',
    dur: 'One-time project',
    items: [
      'Shopify store design & development',
      '50+ products listed for you',
      'Mobile-friendly storefront',
      'GST included in the price',
    ],
    icon: '🛒',
  },
  {
    id: 'info-website',
    more: true,
    tag: 'Best value',
    title: 'Information Website',
    sub: 'Design & development · domain + hosting for 1 year',
    price: { india: '₹9,999', intl: '₹9,999' },
    gst: 'incl. GST',
    dur: 'One-time project',
    items: [
      'Website design & development',
      'Domain name for 1 year',
      'Hosting for 1 year',
      'GST included in the price',
    ],
    icon: '🌐',
  },
  {
    id: 'meta-ads',
    more: true,
    tag: 'Leads on Meta',
    title: 'Meta Ads + Creatives',
    sub: '1 month · Facebook & Instagram ads',
    price: { india: '₹8,999', intl: '₹8,999' },
    gst: 'incl. 18% GST',
    dur: '1 month',
    items: [
      'Meta ads campaign management for 1 month',
      'Creative posts for your ads',
      'UGC ad video',
      '18% GST included in the price',
    ],
    icon: '📣',
  },
  {
    id: 'google-ads',
    more: true,
    tag: 'Search leads',
    title: 'Google Ads',
    sub: '1 month · campaign management',
    price: { india: '₹7,000', intl: '₹7,000' },
    gst: '+ 18% GST',
    dur: '1 month',
    items: [
      'Google Ads campaign management for 1 month',
      'Ad budget is paid directly to Google',
      '18% GST charged extra',
    ],
    icon: '🔍',
  },
  {
    id: 'smm-monthly',
    more: true,
    tag: 'Full management',
    title: 'Social Media Management',
    sub: '1 month · posts, reels, stories & UGC',
    price: { india: '₹10,999', intl: '₹10,999' },
    gst: '+ 18% GST',
    dur: '1 month',
    items: [
      '5 posts every week',
      '2 reels every week',
      'Daily stories',
      '2 carousels a month',
      '2 UGC videos a month',
      '18% GST charged extra',
    ],
    icon: '📱',
  },
];

export const ENQUIRY_SERVICES = [
  'Website',
  'Mobile App',
  'ERP / CRM',
  'SEO & Google Ads',
  'Social Media & Ads',
  'AI Chatbot',
  'Geospatial / GIS',
  'Not sure yet',
];

export function saveOfferThanks(kind, message, meta = {}) {
  const wa = `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
  writeSessionJson('dd-thanks', {
    kind,
    wa,
    name: meta.name || '',
    plan: meta.plan || '',
  });
  try {
    window.dispatchEvent(new Event('dd-thanks-change'));
  } catch {
    // Ignore dispatch errors
  }
}

export const XMAS_PLAN = OFFER_PLANS.find((plan) => plan.season === 'christmas');

export const PAYMENT_LINKS = {
  'seo-web': { india: '', intl: '' },
  'smm-ads': { india: '', intl: '' },
  'xmas-combo': { india: '', intl: '' },
};

export const readSessionJson = (key) => {
  try {
    return JSON.parse(sessionStorage.getItem(key) || 'null');
  } catch {
    return null;
  }
};

export const writeSessionJson = (key, value) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors
  }
};
