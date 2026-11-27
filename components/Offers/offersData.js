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
];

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
