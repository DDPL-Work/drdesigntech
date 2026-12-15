export const DDA_CONFIG = {
  company: 'DR. DESIGN PVT. LTD.',
  brand: 'Dr. Design Technology',
  phone: '+91 7217052558',
  tel: 'tel:+917217052558',
  wa: '917217052558',
  email: 'contact@drdesigntech.com',
  site: 'https://drdesigntech.com/',
  clientLogin: 'https://clients.drdesigntech.com/',
  address: 'Near Survey Chowk, 11 East Canal Road, Above Arora Medical Store, Dehradun, Uttarakhand 248001',
  gst: '05AAHCD8950G1ZJ',
  cin: 'U45202UR2020PTC011284',
  hours: { open: 10, close: 18, days: [1, 2, 3, 4, 5, 6] },
  holidays: ['2026-12-25', '2027-01-01', '2027-01-26', '2027-03-04', '2027-08-15', '2027-10-02'],
  slotMinutes: 30,
  bookingSlots: {
    0: { extra: ['11:00', '23:00'] },
    1: { from: '10:30', to: '17:30', extra: ['22:30'] },
    2: { from: '10:30', to: '17:30', extra: ['22:30'] },
    3: { from: '10:30', to: '17:30', extra: ['22:30'] },
    4: { from: '10:30', to: '17:30', extra: ['22:30'] },
    5: { from: '10:30', to: '17:30', extra: ['22:30'] },
    6: { from: '10:30', to: '17:30', extra: ['22:30'] },
  },
  bookingDays: 12,
  usdRate: 0,
  roi: { rampMonths: 4, convCap: 7, realism: 0.85, roas: 3 },
  services: [
    {
      id: 'web', icon: '🌐', label: 'Business Website', sub: 'Company, portfolio or landing site', route: 'web',
      hl: ['Mobile-first, fast-loading pages', 'Contact, WhatsApp & book-a-call built in', 'SEO-ready with Google Analytics'], best: 'Businesses, clinics, consultants, startups',
      about: 'A fast, mobile-first website that turns visitors into enquiries — built on WordPress or custom code, with your branding.',
      tech: ['WordPress (Elementor)', 'Custom code (React / Next.js)', 'Webflow', 'HTML + PHP', 'Not sure — advise me'],
      base: { inr: 4999, usd: 99 }, weeks: [2, 4],
      unit: { label: 'Pages', min: 1, max: 40, def: 6, inc: 5, per: { inr: 500, usd: 10 } },
      feats: [
        ['book', 'Appointment / book-a-call button', 0, 0, 'Visitors pick a time or request a call back'],
        ['wa', 'WhatsApp chat button', 0, 0, 'One-tap chat from every page'],
        ['map', 'Google Map & social links', 0, 0, 'Location, Instagram, LinkedIn, YouTube'],
        ['ssl', 'SSL & basic security setup', 0, 0, 'HTTPS padlock, spam-protected forms'],
        ['ga', 'Google Analytics & Search Console', 0, 0, 'Track visitors from day one'],
        ['mob', 'Mobile & tablet optimisation', 0, 0, 'Looks perfect on every screen'],
        ['cms', 'Blog / CMS editing', 1500, 30, 'Edit pages and post blogs yourself', 'Pages & content'],
        ['copy', 'Professional copywriting', 2000, 40, 'Sales-focused text for every page', 'Pages & content'],
        ['portfolio', 'Portfolio / gallery / case studies', 1500, 30, 'Show your best work with filters', 'Pages & content'],
        ['faq', 'FAQ & knowledge base', 1000, 20, 'Answer common questions, rank for them', 'Pages & content'],
        ['careers', 'Careers / job applications page', 1500, 30, 'Collect CVs with a simple form', 'Pages & content'],
        ['lang', 'Multi-language (Hindi/English)', 2500, 50, 'Language switcher with translated pages', 'Pages & content'],
        ['cal', 'Online booking with calendar', 2500, 50, 'Real slots, reminders and payments', 'Sales & bookings'],
        ['pay', 'Online payments', 2500, 50, 'Razorpay / Stripe / UPI checkout', 'Sales & bookings'],
        ['quote', 'Get-a-quote / estimate form', 1500, 30, 'Multi-step form that qualifies leads', 'Sales & bookings'],
        ['member', 'Member login area', 4000, 80, 'Private pages, downloads for clients', 'Sales & bookings'],
        ['lead', 'WhatsApp + CRM lead automation', 3000, 60, 'Every enquiry saved and followed up automatically', 'Automation'],
        ['chatbot', 'AI chatbot on website', 4000, 80, 'Answers questions and captures leads 24×7', 'Automation'],
        ['popup', 'Smart pop-ups & offers', 1000, 20, 'Exit-intent, festive offers, lead magnets', 'Automation'],
        ['seo', 'On-page SEO setup', 2000, 40, 'Titles, meta, schema, sitemap', 'Marketing & SEO'],
        ['local', 'Google Business Profile setup', 1500, 30, 'Show on Google Maps and “near me”', 'Marketing & SEO'],
        ['pixel', 'Meta Pixel & ads tracking', 1000, 20, 'Ready for Facebook & Google ads', 'Marketing & SEO'],
        ['motion', '3D / advanced animations', 4000, 80, 'Scroll effects, 3D elements, micro-interactions', 'Design & performance'],
        ['speed', 'Speed boost (90+ PageSpeed)', 2000, 40, 'Image optimisation, caching, CDN', 'Design & performance'],
        ['access', 'Accessibility (WCAG) improvements', 2000, 40, 'Usable by everyone, better SEO', 'Design & performance'],
        ['amc', 'Annual maintenance & backups', 3000, 60, 'Updates, backups, uptime monitoring', 'Support'],
      ],
      incl: ['Responsive design', 'Speed optimisation', 'Contact form with email alerts', 'Google Analytics setup', '1 month free support'],
    },
    {
      id: 'shop', icon: '🛒', label: 'E-commerce Store', sub: 'Shopify or WooCommerce', route: 'web', badge: 'Popular',
      hl: ['Payments, shipping & GST invoices', 'Abandoned-cart & WhatsApp automation', 'Amazon / Flipkart & ERP sync'], best: 'Brands, retailers, D2C & wholesalers',
      about: 'A complete online store with product pages, cart, checkout and order management — ready to take payments from day one.',
      tech: ['Shopify', 'WooCommerce (WordPress)', 'Custom (Next.js + headless)', 'Not sure — advise me'],
      base: { inr: 12999, usd: 249 }, weeks: [3, 6],
      unit: { label: 'Products to upload', min: 10, max: 1000, def: 50, inc: 50, step: 10, per: { inr: 10, usd: 0.2 } },
      feats: [
        ['wa', 'WhatsApp order button', 0, 0, 'Customers can order or ask on WhatsApp'],
        ['book', 'Book-a-call / demo button', 0, 0, 'For bulk or custom orders'],
        ['coupon', 'Coupons & discount codes', 0, 0, 'Run offers and festive sales'],
        ['pg', 'Payment gateway setup', 0, 0, 'UPI, cards, net banking, wallets'],
        ['policy', 'Store policy pages', 0, 0, 'Shipping, returns, privacy, terms'],
        ['variant', 'Product variants & filters', 1500, 30, 'Size, colour, price filters', 'Catalogue'],
        ['bulk', 'Bulk product upload (CSV)', 1500, 30, 'Hundreds of products in one go', 'Catalogue'],
        ['b2b', 'B2B / wholesale pricing', 4000, 80, 'Tiered prices and minimum order', 'Catalogue'],
        ['sub', 'Subscriptions & memberships', 4000, 80, 'Repeat monthly orders', 'Catalogue'],
        ['ship', 'Shipping + COD + pincode check', 2000, 40, 'Shiprocket / Delhivery integration', 'Orders & shipping'],
        ['gst', 'GST invoices', 2000, 40, 'Auto GST-compliant invoices per order', 'Orders & shipping'],
        ['track', 'Order tracking page', 1000, 20, 'Customers track without calling you', 'Orders & shipping'],
        ['return', 'Returns & exchange flow', 2000, 40, 'Self-service return requests', 'Orders & shipping'],
        ['cart', 'Abandoned-cart WhatsApp automation', 3000, 60, 'Recover lost sales automatically', 'Growth & marketing'],
        ['rev', 'Reviews & ratings', 1000, 20, 'Photo reviews on product pages', 'Growth & marketing'],
        ['loyalty', 'Loyalty points & referrals', 3000, 60, 'Reward repeat customers', 'Growth & marketing'],
        ['upsell', 'Upsell & cross-sell', 1500, 30, '“Frequently bought together”', 'Growth & marketing'],
        ['seo', 'E-commerce SEO setup', 3000, 60, 'Product schema, collections, Google Merchant', 'Growth & marketing'],
        ['feed', 'Google Shopping & Meta catalogue', 2000, 40, 'Products ready for shopping ads', 'Growth & marketing'],
        ['erp', 'Inventory / ERP / Tally sync', 8000, 160, 'Stock synced cleanly', 'Integrations'],
        ['mkt', 'Amazon / Flipkart sync', 6000, 120, 'One stock across marketplaces', 'Integrations'],
        ['multi', 'Multi-vendor marketplace', 15000, 300, 'Sellers register and list products', 'Integrations'],
        ['app', 'Store mobile app', 20000, 400, 'Android + iOS app for your store', 'Integrations'],
      ],
      incl: ['Payment gateway', 'Product, cart & checkout', 'Order emails', 'Admin training', '1 month free support'],
    },
    {
      id: 'app', icon: '📱', label: 'Mobile App', sub: 'Android + iOS', route: 'app',
      hl: ['Android + iOS from one codebase', 'Payments, chat, maps & notifications', 'Admin panel + store publishing'], best: 'Startups, service & delivery businesses',
      about: 'One codebase for Android and iOS, with a secure backend and admin panel — from UI design to Play Store and App Store launch.',
      tech: ['Flutter (Android + iOS)', 'React Native', 'Native (Kotlin / Swift)', 'Progressive Web App', 'Not sure — advise me'],
      base: { inr: 49999, usd: 999 }, weeks: [6, 12],
      unit: { label: 'App screens', min: 5, max: 60, def: 15, inc: 10, per: { inr: 1500, usd: 30 } },
      feats: [
        ['icon', 'App icon & splash screen', 0, 0, 'Branded launch experience'],
        ['support', 'In-app support / book-a-call button', 0, 0, 'Users reach you in one tap'],
        ['crash', 'Crash reporting & analytics', 0, 0, 'Firebase analytics and crash alerts'],
        ['otp', 'OTP / social login', 2000, 40, 'Phone OTP, Google, Apple sign-in', 'Users & access'],
        ['roles', 'Multiple user types', 6000, 120, 'Customer, vendor, delivery, admin apps', 'Users & access'],
        ['profile', 'Profiles, wishlist & history', 2000, 40, 'Personalised experience', 'Users & access'],
        ['pay', 'In-app payments & wallet', 4000, 80, 'UPI, cards, wallet, refunds', 'Core features'],
        ['booking', 'Booking / scheduling', 6000, 120, 'Slots, calendar, reminders', 'Core features'],
        ['chat', 'In-app chat', 8000, 160, 'User-to-user or user-to-support chat', 'Core features'],
        ['map', 'Maps & live tracking', 10000, 200, 'Location, routes, delivery tracking', 'Core features'],
        ['video', 'Video calls / streaming', 12000, 240, 'Consultations, classes, live sessions', 'Core features'],
        ['offline', 'Offline mode', 6000, 120, 'Works without internet, syncs later', 'Core features'],
        ['push', 'Push notifications', 2000, 40, 'Offers, reminders, order updates', 'Engagement'],
        ['ref', 'Referral & rewards', 4000, 80, 'Invite friends, earn points', 'Engagement'],
        ['review', 'Ratings & reviews', 2000, 40, 'Feedback on products or services', 'Engagement'],
        ['ai', 'AI features', 12000, 240, 'Smart search, recommendations, AI assistant', 'Advanced'],
        ['lang', 'Multi-language', 3000, 60, 'Hindi, English and more', 'Advanced'],
        ['admin', 'Web admin panel', 15000, 300, 'Manage users, content and orders', 'Admin & launch'],
        ['reports', 'Admin reports & dashboards', 5000, 100, 'Sales, users, growth charts', 'Admin & launch'],
        ['store', 'Play Store + App Store publishing', 3000, 60, 'Listing, screenshots, review handling', 'Admin & launch'],
        ['aso', 'App Store Optimisation (ASO)', 3000, 60, 'Rank higher in app store search', 'Admin & launch'],
      ],
      incl: ['UI/UX design', 'Backend & APIs', 'Testing on real devices', '3 months bug-fix support'],
    },
    {
      id: 'crm', icon: '📇', label: 'CRM Development', sub: 'Custom lead & sales CRM', route: 'erp', badge: 'New',
      hl: ['All leads from website, ads & portals', 'Auto-assignment & WhatsApp follow-ups', 'Quotes, invoices & sales dashboard'], best: 'Sales teams, real estate, B2B, education',
      about: 'A CRM built around how your team sells: every lead from website, ads and calls in one place, with follow-ups that never slip.',
      tech: ['Custom CRM (web app)', 'Zoho CRM setup', 'ERPNext / Frappe CRM', 'HubSpot setup', 'Not sure — advise me'],
      base: { inr: 19999, usd: 399 }, weeks: [3, 6],
      unit: { label: 'Users', min: 1, max: 100, def: 5, inc: 3, per: { inr: 500, usd: 10 } },
      feats: [
        ['capture', 'Website & ads lead capture', 0, 0, 'Leads flow in automatically'],
        ['roles', 'Role-based logins', 0, 0, 'Admin, manager and sales views'],
        ['import', 'Data import from Excel', 0, 0, 'Bring your existing leads'],
        ['pipe', 'Custom pipeline stages', 0, 0, 'Match your exact sales process'],
        ['portal', 'IndiaMART / JustDial / 99acres sync', 4000, 80, 'Portal leads pulled in automatically', 'Lead sources'],
        ['fbleads', 'Facebook & Google lead-form sync', 3000, 60, 'Ad leads land instantly', 'Lead sources'],
        ['ivr', 'IVR / call tracking integration', 5000, 100, 'Calls logged and recorded', 'Lead sources'],
        ['assign', 'Auto lead assignment (round-robin)', 2000, 40, 'Leads shared fairly across the team', 'Sales automation'],
        ['wa', 'WhatsApp integration', 5000, 100, 'Send and log WhatsApp messages', 'Sales automation'],
        ['email', 'Email & follow-up automation', 3000, 60, 'Reminders and drip emails', 'Sales automation'],
        ['score', 'Lead scoring', 3000, 60, 'Focus on the hottest leads first', 'Sales automation'],
        ['quote', 'Quotation & invoice module', 5000, 100, 'Branded PDFs in one click', 'Deals & billing'],
        ['pay', 'Payment links & tracking', 3000, 60, 'Collect advances from the CRM', 'Deals & billing'],
        ['contract', 'E-sign contracts', 4000, 80, 'Proposals signed online', 'Deals & billing'],
        ['dash', 'Sales dashboard & reports', 4000, 80, 'Pipeline, conversion, team performance', 'Reports & team'],
        ['target', 'Targets & incentives', 3000, 60, 'Track targets per salesperson', 'Reports & team'],
        ['attend', 'Field team attendance & GPS', 5000, 100, 'Check-ins and visit tracking', 'Reports & team'],
        ['tickets', 'Support tickets module', 5000, 100, 'After-sales service in one place', 'Reports & team'],
        ['mob', 'Mobile app for sales team', 15000, 300, 'Field team updates on the go', 'Reports & team'],
      ],
      incl: ['Lead pipeline', 'Tasks & reminders', 'Cloud hosting setup', 'Team training', '2 months support'],
    },
    {
      id: 'erp', icon: '🧩', label: 'ERP Software', sub: 'Sales, stock, accounts, HR', route: 'erp',
      hl: ['Inventory, purchase & production', 'Accounts, GST & Tally sync', 'HR, payroll & owner dashboard'], best: 'Manufacturers, traders, distributors',
      about: 'One system for your whole business — inventory, purchase, accounts, HR and production — designed for your workflow.',
      tech: ['Custom ERP (web app)', 'ERPNext', 'Odoo', 'Zoho One setup', 'Not sure — advise me'],
      base: { inr: 29999, usd: 599 }, weeks: [6, 14],
      unit: { label: 'Users', min: 1, max: 200, def: 10, inc: 5, per: { inr: 500, usd: 10 } },
      feats: [
        ['roles', 'Role-based logins', 0, 0, 'Each team sees only what it needs'],
        ['import', 'Data import & migration', 0, 0, 'Masters, stock and opening balances'],
        ['backup', 'Daily cloud backups', 0, 0, 'Your data is always safe'],
        ['crm', 'Leads & sales CRM', 8000, 160, 'Enquiry to order tracking', 'Sales & customers'],
        ['so', 'Sales orders & dispatch', 6000, 120, 'Orders, delivery challans, e-way bills', 'Sales & customers'],
        ['dealer', 'Dealer / distributor portal', 10000, 200, 'Partners place orders online', 'Sales & customers'],
        ['inv', 'Inventory & warehouses', 10000, 200, 'Multi-location stock, batches, barcodes', 'Stock & purchase'],
        ['po', 'Purchase & vendor management', 6000, 120, 'PO, GRN, vendor ledgers', 'Stock & purchase'],
        ['barcode', 'Barcode / QR scanning', 4000, 80, 'Faster stock-in and stock-out', 'Stock & purchase'],
        ['prod', 'Production / manufacturing', 12000, 240, 'BOM, work orders, job cards', 'Operations'],
        ['qc', 'Quality control', 5000, 100, 'Inspections and rejection tracking', 'Operations'],
        ['asset', 'Asset & maintenance', 5000, 100, 'Machines, service schedules', 'Operations'],
        ['proj', 'Projects & tasks', 6000, 120, 'Milestones, timesheets, billing', 'Operations'],
        ['acc', 'Accounts & GST', 10000, 200, 'Billing, ledgers, GST returns data', 'Finance & HR'],
        ['tally', 'Tally integration', 5000, 100, 'Sync vouchers with Tally', 'Finance & HR'],
        ['hr', 'HR, attendance & payroll', 10000, 200, 'Leaves, salary slips, biometric sync', 'Finance & HR'],
        ['expense', 'Expense claims & approvals', 4000, 80, 'Bills uploaded from phone', 'Finance & HR'],
        ['wa', 'WhatsApp & email automation', 5000, 100, 'Alerts to staff and customers', 'Automation & reports'],
        ['approve', 'Approval workflows', 4000, 80, 'Multi-level approvals for POs and expenses', 'Automation & reports'],
        ['bi', 'Reports & owner dashboard', 5000, 100, 'Live numbers in one screen', 'Automation & reports'],
        ['mob', 'Mobile app access', 15000, 300, 'Approvals and reports on phone', 'Automation & reports'],
      ],
      incl: ['Custom workflow design', 'Cloud hosting setup', 'Staff training', '3 months support'],
    },
    {
      id: 'ai', icon: '⚡', label: 'AI Automation', sub: 'Workflows, AI agents, integrations', route: 'chat', badge: 'New',
      hl: ['AI agents for WhatsApp, calls & email', 'Data entry, documents & reports automated', 'Connects Sheets, Zoho, Tally, CRMs'], best: 'Teams drowning in repetitive work',
      about: 'Automate repetitive work with AI — lead replies, reports, data entry and follow-ups — connected to the tools you already use.',
      tech: ['n8n', 'Make (Integromat)', 'Zapier', 'Custom Python / Node', 'Not sure — advise me'],
      base: { inr: 14999, usd: 299 }, weeks: [2, 5],
      unit: { label: 'Automated workflows', min: 1, max: 30, def: 3, inc: 2, per: { inr: 3000, usd: 60 } },
      feats: [
        ['map', 'Process mapping session', 0, 0, 'We find what to automate first'],
        ['train', 'Team training & handover', 0, 0, 'Your team knows how it all works'],
        ['monitor', '1 month monitoring', 0, 0, 'We watch and fine-tune every workflow'],
        ['wa', 'AI WhatsApp agent', 8000, 160, 'Answers, qualifies and books leads 24×7', 'AI agents'],
        ['voice', 'AI voice call agent', 15000, 300, 'Answers and makes calls in Hindi/English', 'AI agents'],
        ['email', 'AI email replies', 3000, 60, 'Drafts and sends replies automatically', 'AI agents'],
        ['support', 'AI customer-support agent', 8000, 160, 'Resolves common tickets on its own', 'AI agents'],
        ['leadflow', 'Lead capture → CRM → follow-up', 4000, 80, 'No lead ever slips through', 'Sales & marketing'],
        ['content', 'AI content & social posts', 4000, 80, 'Captions, blogs, posts drafted by AI', 'Sales & marketing'],
        ['review', 'Review requests & replies', 3000, 60, 'More Google reviews, answered fast', 'Sales & marketing'],
        ['docs', 'Document & invoice reading (AI)', 6000, 120, 'Extract data from PDFs and photos', 'Operations'],
        ['entry', 'Data entry automation', 4000, 80, 'Forms to Sheets/ERP without typing', 'Operations'],
        ['hrbot', 'HR automation (onboarding, leaves)', 5000, 100, 'Offer letters, leave approvals', 'Operations'],
        ['reports', 'Automatic reports', 4000, 80, 'Daily/weekly reports to your inbox', 'Reports'],
        ['alerts', 'Smart alerts on WhatsApp', 2000, 40, 'Low stock, big orders, payments due', 'Reports'],
        ['sheets', 'Google Sheets / Zoho / Tally integration', 3000, 60, 'Data flows without copy-paste', 'Integrations'],
        ['api', 'Custom API integrations', 5000, 100, 'Connect any software with an API', 'Integrations'],
      ],
      incl: ['Workflow design', 'Tool integrations', 'Error alerts', 'Documentation'],
    },
    {
      id: 'chat', icon: '🤖', label: 'AI Chatbot', sub: 'Website or WhatsApp chatbot', route: 'chat',
      hl: ['Trained on your business 24×7', 'Website, WhatsApp & Instagram', 'Books calls & captures every lead'], best: 'Clinics, coaching, real estate, stores',
      about: 'A chatbot trained on your business that answers questions, captures leads and books calls — day and night.',
      tech: ['Website chat widget', 'WhatsApp Business API', 'Website + WhatsApp', 'Instagram DM bot', 'Not sure — advise me'],
      base: { inr: 7999, usd: 159 }, weeks: [2, 4],
      unit: { label: 'Knowledge sources (docs/pages)', min: 1, max: 50, def: 5, inc: 5, per: { inr: 300, usd: 6 } },
      feats: [
        ['book', 'Appointment / book-a-call', 0, 0, 'Bot books calls straight into your calendar'],
        ['human', 'Human hand-off', 0, 0, 'Passes the chat to your team when needed'],
        ['brand', 'Custom bot name & branding', 0, 0, 'Your colours, logo and tone of voice'],
        ['wa', 'WhatsApp channel', 4000, 80, 'Same bot on WhatsApp Business', 'Channels'],
        ['insta', 'Instagram & Facebook DMs', 3000, 60, 'Auto-reply to DMs and comments', 'Channels'],
        ['voice', 'AI voice call agent', 15000, 300, 'Phone calls handled by AI', 'Channels'],
        ['lang', 'Hindi + English replies', 2500, 50, 'Replies in the customer’s language', 'Smarts'],
        ['qualify', 'Lead qualification questions', 2000, 40, 'Budget, timeline, requirement captured', 'Smarts'],
        ['order', 'Order status & tracking', 4000, 80, 'Customers check orders in chat', 'Smarts'],
        ['pay', 'Payments in chat', 3000, 60, 'Send payment links automatically', 'Smarts'],
        ['crm', 'CRM / Sheets lead hand-off', 3000, 60, 'Every lead saved automatically', 'Integrations'],
        ['broadcast', 'WhatsApp broadcasts', 3000, 60, 'Offers to opted-in customers', 'Integrations'],
        ['dash', 'Conversation analytics', 2000, 40, 'Top questions and conversion stats', 'Integrations'],
      ],
      incl: ['Trained on your business', 'Lead capture', '1 month tuning'],
    },
    {
      id: 'seo', icon: '📈', label: 'SEO', sub: 'Rank higher on Google', route: 'seo', monthly: true,
      hl: ['Keyword research & on-page fixes', 'Blogs, local SEO & backlinks', 'AI search (ChatGPT/Gemini) visibility'], best: 'Anyone who wants free Google leads',
      about: 'Monthly SEO that grows free traffic from Google — keyword research, on-page fixes, content and links, with clear reports.',
      tech: ['Local SEO focus', 'National SEO', 'International SEO', 'E-commerce SEO', 'Not sure — advise me'],
      base: { inr: 4999, usd: 99 },
      unit: { label: 'Target keywords', min: 10, max: 200, def: 25, inc: 20, step: 5, per: { inr: 100, usd: 2 } },
      feats: [
        ['audit', 'Free website audit', 0, 0, 'Speed, SEO and technical health check'],
        ['call', 'Monthly strategy call', 0, 0, '30-minute review with your SEO manager'],
        ['report', 'Monthly ranking report', 0, 0, 'Keywords, traffic and leads'],
        ['onpage', 'On-page optimisation', 2000, 40, 'Titles, meta, headings, internal links', 'On-site'],
        ['tech', 'Technical fixes', 2000, 40, 'Speed, schema, indexing issues fixed', 'On-site'],
        ['schema', 'Rich results (schema markup)', 1500, 30, 'Stars, FAQs and prices in Google', 'On-site'],
        ['blog', '4 SEO blogs / month', 3000, 60, 'Keyword-targeted articles', 'Content'],
        ['landing', 'Service / city landing pages', 3000, 60, 'Rank in every city you serve', 'Content'],
        ['local', 'Local SEO + Google Business Profile', 1500, 30, 'Rank in “near me” and Maps', 'Local & off-site'],
        ['cite', 'Local citations & directories', 1500, 30, 'Consistent listings everywhere', 'Local & off-site'],
        ['link', 'Link building', 2500, 50, 'Quality backlinks every month', 'Local & off-site'],
        ['pr', 'Digital PR & guest posts', 4000, 80, 'Mentions on news and niche sites', 'Local & off-site'],
        ['geo', 'AI search visibility (GEO)', 2500, 50, 'Get mentioned in ChatGPT, Gemini, AI Overviews', 'Advanced'],
        ['comp', 'Competitor gap analysis', 1500, 30, 'Keywords your competitors win', 'Advanced'],
        ['cro', 'Conversion rate optimisation', 3000, 60, 'Turn more visitors into leads', 'Advanced'],
      ],
      incl: ['Keyword research', 'Monthly report', 'Search Console & GA4', 'Dedicated manager'],
    },
    {
      id: 'ads', icon: '🎯', label: 'Performance Marketing', sub: 'Google Ads + Meta Ads', route: 'seo', monthly: true, badge: 'New',
      hl: ['Google, Meta, YouTube & LinkedIn ads', 'Tracking to every lead & sale', 'Creatives, landing pages & A/B tests'], best: 'Businesses ready to scale leads fast',
      about: 'Google and Meta (Instagram/Facebook) ad campaigns managed for leads and sales — tracked to the rupee. Ad spend is paid directly to Google/Meta.',
      tech: ['Google Ads', 'Meta Ads (Instagram / Facebook)', 'Google + Meta', 'LinkedIn Ads', 'Not sure — advise me'],
      base: { inr: 6999, usd: 139 },
      unit: { label: 'Active campaigns', min: 1, max: 12, def: 2, inc: 2, per: { inr: 1500, usd: 30 } },
      feats: [
        ['track', 'Conversion tracking (GA4, Pixel, CAPI)', 0, 0, 'Know exactly which ad brings sales'],
        ['research', 'Competitor & keyword research', 0, 0, 'Where your competitors advertise'],
        ['weekly', 'Weekly performance report', 0, 0, 'Spend, leads, cost per lead, ROAS'],
        ['google', 'Google Search & Maps ads', 2000, 40, 'Show up when people search', 'Campaigns'],
        ['meta', 'Meta (Instagram/Facebook) lead ads', 2000, 40, 'Leads straight from Instagram & Facebook', 'Campaigns'],
        ['pmax', 'Shopping / Performance Max', 2500, 50, 'Product ads for online stores', 'Campaigns'],
        ['yt', 'YouTube video ads', 2500, 50, 'Reach people while they watch', 'Campaigns'],
        ['li', 'LinkedIn B2B ads', 3000, 60, 'Target decision-makers by job title', 'Campaigns'],
        ['retarget', 'Retargeting campaigns', 2000, 40, 'Bring back visitors who did not buy', 'Optimisation'],
        ['ab', 'A/B testing of ads & pages', 1500, 30, 'Keep the winners, cut the losers', 'Optimisation'],
        ['geo', 'Location & time targeting', 1000, 20, 'Ads only where and when they convert', 'Optimisation'],
        ['creative', 'Ad creatives (8 / month)', 3000, 60, 'Static + video ads designed for you', 'Creatives & pages'],
        ['video', 'Video ads (2 / month)', 3500, 70, 'Scripted and edited ad videos', 'Creatives & pages'],
        ['lp', 'High-converting landing page', 4999, 99, 'Built for your best offer', 'Creatives & pages'],
        ['wa', 'WhatsApp lead automation', 3000, 60, 'Instant reply to every ad lead', 'Lead handling'],
        ['crm', 'Leads to CRM / Sheets', 2000, 40, 'Every ad lead saved and assigned', 'Lead handling'],
        ['call', 'Call tracking', 2000, 40, 'Know which ad made the phone ring', 'Lead handling'],
      ],
      incl: ['Campaign setup & optimisation', 'Budget management', 'A/B testing', 'Dedicated ads manager'],
    },
    {
      id: 'social', icon: '📣', label: 'Social Media Management', sub: 'Instagram, Facebook, LinkedIn', route: 'social', monthly: true,
      hl: ['Calendar, posts, reels & stories', 'Influencers, UGC & founder branding', 'DMs, comments & monthly reports'], best: 'Brands building trust & community',
      about: 'Consistent, on-brand content that builds trust and brings enquiries — planned, designed, posted and reported for you.',
      tech: ['Instagram + Facebook', 'LinkedIn', 'Instagram + Facebook + LinkedIn', 'YouTube + Instagram', 'Not sure — advise me'],
      base: { inr: 5999, usd: 119 },
      unit: { label: 'Posts per month', min: 8, max: 60, def: 12, inc: 12, per: { inr: 300, usd: 6 } },
      feats: [
        ['plan', 'Content calendar', 0, 0, 'Month planned in advance for approval'],
        ['call', 'Monthly strategy call', 0, 0, 'Review what worked and plan next month'],
        ['setup', 'Profile optimisation', 0, 0, 'Bio, highlights, links, branding'],
        ['reels', '4 Reels / month', 3500, 70, 'Scripted and edited short videos', 'Content'],
        ['carousel', 'Carousel & infographic posts', 2000, 40, 'High-save educational posts', 'Content'],
        ['stories', 'Daily stories', 2500, 50, 'Stay top of mind every day', 'Content'],
        ['shoot', 'Monthly photo / video shoot', 6000, 120, 'Professional content at your location', 'Content'],
        ['ugc', 'UGC / influencer videos', 5000, 100, 'Authentic creator content', 'Growth'],
        ['influencer', 'Influencer collaborations', 5000, 100, 'Find and manage local influencers', 'Growth'],
        ['li', 'LinkedIn founder branding', 3500, 70, 'Posts and outreach for decision-makers', 'Growth'],
        ['contest', 'Contests & giveaways', 2000, 40, 'Boost followers and engagement', 'Growth'],
        ['cm', 'Comment & DM management', 2000, 40, 'Replies within business hours', 'Community'],
        ['dmauto', 'DM auto-replies & lead capture', 2500, 50, 'Keyword replies send your link', 'Community'],
        ['boost', 'Post boosting management', 2000, 40, 'Small paid boosts on best posts', 'Community'],
      ],
      incl: ['Designs & captions', 'Hashtag research', 'Monthly report', 'Dedicated manager'],
    },
    {
      id: 'design', icon: '🎨', label: 'Graphic Designing', sub: 'Logo, branding, social & print', route: 'social', badge: 'New',
      hl: ['Logo, brand kit & stationery', 'Social, ads, decks & UI design', 'Packaging, brochures & signage'], best: 'New brands and rebrands',
      about: 'Professional design for your brand — logos, social media creatives, brochures, packaging and more, in your colours.',
      tech: ['Adobe Illustrator / Photoshop', 'Figma', 'Canva (editable by you)', 'Not sure — advise me'],
      base: { inr: 2999, usd: 59 }, weeks: [1, 2],
      unit: { label: 'Creatives / designs', min: 5, max: 100, def: 10, inc: 10, per: { inr: 300, usd: 6 } },
      feats: [
        ['rev', '2 revision rounds', 0, 0, 'Changes until you are happy'],
        ['src', 'Source files (AI, PSD, Canva)', 0, 0, 'You own every file'],
        ['print', 'Print-ready files', 0, 0, 'CMYK, bleed and high resolution'],
        ['logo', 'Logo design', 2999, 59, '3 concepts, final in all formats', 'Branding'],
        ['brand', 'Brand identity kit', 4999, 99, 'Colours, fonts, guidelines', 'Branding'],
        ['station', 'Business card & letterhead', 1499, 29, 'Stationery that matches your brand', 'Branding'],
        ['social', 'Social media post templates', 1999, 39, 'Editable templates for your team', 'Digital'],
        ['ads', 'Ad creatives (static & motion)', 2499, 49, 'Designed to convert in feeds', 'Digital'],
        ['web', 'Website / app UI design (Figma)', 4999, 99, 'Screens ready for development', 'Digital'],
        ['ppt', 'Pitch deck / presentation', 2999, 59, 'Investor or sales deck, up to 15 slides', 'Digital'],
        ['broch', 'Brochure / catalogue (per 4 pages)', 1999, 39, 'Company profile or product catalogue', 'Print & packaging'],
        ['pack', 'Packaging / label design', 3999, 79, 'Box, label and pouch designs', 'Print & packaging'],
        ['signage', 'Signage, banners & standees', 1999, 39, 'Shop boards, flex, exhibition stands', 'Print & packaging'],
        ['menu', 'Menu / price list design', 1499, 29, 'Restaurants, salons, clinics', 'Print & packaging'],
        ['video', 'Video / reel editing (5 videos)', 2499, 49, 'Edited reels with captions and music', 'Motion'],
        ['anim', 'Logo animation / intro', 2499, 49, 'Animated logo for videos', 'Motion'],
      ],
      incl: ['Your brand colours & fonts', 'Social-ready sizes', 'Delivery on WhatsApp/Drive'],
    },
    {
      id: 'geo', icon: '🗺️', label: 'GIS & Geospatial', sub: 'Mapping, survey, Web GIS', route: 'geo', badge: 'Govt. trusted',
      hl: ['Digitisation, DGPS & drone surveys', 'Remote sensing & hydrology analysis', 'Web GIS dashboards & field apps'], best: 'Government, utilities & infrastructure',
      about: 'GIS mapping, survey digitisation, remote sensing and Web GIS dashboards for government and enterprise projects.',
      tech: ['QGIS / open source', 'ArcGIS', 'Web GIS (custom)', 'Not sure — advise me'],
      base: { inr: 75000, usd: 1499 }, weeks: [4, 12],
      unit: { label: 'Map layers / datasets', min: 1, max: 50, def: 5, inc: 3, per: { inr: 5000, usd: 100 } },
      feats: [
        ['consult', 'Scoping consultation', 0, 0, 'Area, data and deliverables defined'],
        ['meta', 'Metadata & documentation', 0, 0, 'Standards-compliant documentation'],
        ['digit', 'Map digitisation', 10000, 200, 'Paper maps to accurate GIS layers', 'Mapping'],
        ['survey', 'Field / DGPS survey', 25000, 500, 'Ground truth with high accuracy', 'Mapping'],
        ['drone', 'Drone survey & orthomosaic', 30000, 600, 'High-resolution aerial mapping', 'Mapping'],
        ['rs', 'Satellite / remote sensing analysis', 20000, 400, 'Land use, change detection, NDVI', 'Analysis'],
        ['hydro', 'Hydrology & watershed analysis', 20000, 400, 'Catchments, flow, irrigation planning', 'Analysis'],
        ['util', 'Utility / asset mapping', 15000, 300, 'Pipelines, poles, roads, assets', 'Analysis'],
        ['webgis', 'Web GIS dashboard', 25000, 500, 'Interactive maps in the browser', 'Delivery'],
        ['mobile', 'Mobile data-collection app', 20000, 400, 'Field teams capture data offline', 'Delivery'],
        ['train', 'GIS training for your team', 10000, 200, 'Hands-on QGIS / ArcGIS sessions', 'Delivery'],
      ],
      incl: ['Project scoping', 'Quality checks', 'Data delivery in standard formats', 'Post-delivery support'],
    },
  ],
};

export const SVC_MAP = Object.fromEntries(DDA_CONFIG.services.map((s) => [s.id, s]));

export const DESIGN_LEVELS = [
  { id: 'theme', label: 'Ready theme', sub: 'Your branding on a proven layout', m: 0.85 },
  { id: 'custom', label: 'Custom design', sub: 'Unique UI/UX made for you', m: 1 },
  { id: 'premium', label: 'Premium', sub: 'Custom + motion, 3D & conversion copy', m: 1.35 },
];

export const TERM_OPTIONS = [
  { id: '1', label: '1 month' },
  { id: '3', label: '3 months' },
  { id: '6', label: '6 months' },
  { id: '12', label: '12 months' },
];

export const DELIVERY_OPTIONS = [
  { id: 'std', label: 'Standard' },
  { id: 'fast', label: '⚡ Priority / fast-track' },
];

export const BOOKING_MODES = [
  ['meet', '🎥 Google Meet'],
  ['phone', '📞 Phone call'],
  ['wa', '💬 WhatsApp video'],
  ['office', '🏢 Visit Dehradun office'],
];

export const TRACK_STAGES = [
  ['Received', 'We have your request'],
  ['Contacted', 'Our team has reached out'],
  ['Proposal', 'Meeting done / proposal sent'],
  ['In progress', 'Project confirmed & underway'],
  ['Delivered', 'Live and handed over'],
];

export const PAGE_NAMES = {
  '/': 'Home',
  '/know-about-us-more': 'About',
  '/know-that-what-work-we-do': 'Services',
  '/work-we-have-done': 'Our Work',
  '/know-answers-of-your-questions': 'FAQs',
  '/offers': 'Offers',
  '/reach-to-us': 'Contact',
  '/get-your-audit': 'Free Website Audit',
  '/checkout': 'Checkout',
  '/payment': 'Payment',
  '/thank-you': 'Thank you',
  '/know-that-what-work-we-do/web-development': 'Website Development',
  '/know-that-what-work-we-do/mobile-app': 'Mobile App Development',
  '/know-that-what-work-we-do/erp-crm': 'ERP & CRM',
  '/know-that-what-work-we-do/seo-ads': 'SEO & Google Ads',
  '/know-that-what-work-we-do/social-media': 'Social Media & Ads',
  '/know-that-what-work-we-do/geospatial-gis': 'Geospatial Solutions',
};

const IST = 330 * 60000;
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAYS_L = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function pad(n) {
  return (n < 10 ? '0' : '') + n;
}

export function istParts(ms) {
  const x = new Date((ms == null ? Date.now() : ms) + IST);
  return {
    y: x.getUTCFullYear(),
    m: x.getUTCMonth(),
    d: x.getUTCDate(),
    dow: x.getUTCDay(),
    h: x.getUTCHours(),
    mi: x.getUTCMinutes(),
  };
}

export function istMs(y, m, d, h, mi) {
  return Date.UTC(y, m, d, h, mi || 0) - IST;
}

export function istKey(p) {
  return `${p.y}-${pad(p.m + 1)}-${pad(p.d)}`;
}

export function fmtTime(h, mi) {
  const ap = h >= 12 ? 'PM' : 'AM';
  const hh = h % 12 || 12;
  return `${hh}:${pad(mi)} ${ap}`;
}

export function fmtIST(ms) {
  const p = istParts(ms);
  return `${DAYS[p.dow]}, ${p.d} ${MON[p.m]} ${p.y}, ${fmtTime(p.h, p.mi)} IST`;
}

export function uid(prefix) {
  return `${prefix}-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

export function waLink(text) {
  return `https://wa.me/${DDA_CONFIG.wa}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

export function defaultCur() {
  let tz = '';
  try {
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {}
  return /Calcutta|Kolkata/.test(tz) ? 'inr' : 'usd';
}

export function money(v, cur) {
  if (cur === 'inr') {
    const step = v < 20000 ? 100 : 500;
    return `₹${(Math.round(v / step) * step).toLocaleString('en-IN')}`;
  }
  const step = v < 500 ? 5 : 10;
  return `$${(Math.round(v / step) * step).toLocaleString('en-US')}`;
}

export function isWorkDay(p) {
  return DDA_CONFIG.hours.days.indexOf(p.dow) > -1 && DDA_CONFIG.holidays.indexOf(istKey(p)) === -1;
}

export function officeStatus() {
  const p = istParts();
  const H = DDA_CONFIG.hours;
  if (isWorkDay(p) && p.h >= H.open && p.h < H.close) {
    const left = (H.close - p.h) * 60 - p.mi;
    return {
      open: true,
      title: 'Open now — team online',
      sub: left <= 60 ? 'Closing at 6 PM IST · reply today' : 'Typical reply within 30 minutes · until 6 PM IST',
    };
  }
  for (let i = 0; i < 14; i += 1) {
    const q = istParts(Date.now() + i * 86400000);
    if (i === 0 && p.h >= H.open) continue;
    if (isWorkDay(q)) {
      const when = i === 0 ? 'today' : i === 1 ? 'tomorrow' : DAYS_L[q.dow];
      return {
        open: false,
        title: 'Closed right now',
        sub: `We open ${when} at 10 AM IST · leave a message, we reply first thing`,
      };
    }
  }
  return {
    open: false,
    title: 'Closed right now',
    sub: 'Leave a message — we reply on the next working day',
  };
}

/* Proposal Builder Helpers */
export function freeDefaults(id) {
  const f = {};
  (SVC_MAP[id]?.feats || []).forEach((x) => {
    if (!x[2]) f[x[0]] = true;
  });
  return f;
}

export function estDefaults(id) {
  const s = SVC_MAP[id];
  return {
    units: s?.unit ? s.unit.def : 0,
    feats: freeDefaults(id),
    design: 'custom',
    fast: false,
    term: '3',
    tech: s?.tech ? s.tech[s.tech.length - 1] : '',
  };
}

export function estNew(ids) {
  const e = { svcs: [], cfg: {}, step: 1, note: '' };
  (ids || []).forEach((id) => {
    if (SVC_MAP[id]) {
      e.svcs.push(id);
      e.cfg[id] = estDefaults(id);
    }
  });
  if (e.svcs.length) e.step = 2;
  return e;
}

export function estSvcLines(id, st) {
  const s = SVC_MAP[id];
  const c = st.cfg[id] || estDefaults(id);
  const out = [];
  if (!s) return { scope: '', free: [], opts: [], design: '', delivery: '', tech: '' };
  if (s.custom) return { scope: 'Scoped with our GIS team on a call', free: [], opts: [], design: '', delivery: '', tech: '' };
  s.feats.forEach((f) => {
    if (c.feats[f[0]]) out.push(f);
  });
  const termObj = TERM_OPTIONS.find((t) => t.id === c.term) || TERM_OPTIONS[1];
  const designObj = DESIGN_LEVELS.find((d) => d.id === c.design) || DESIGN_LEVELS[1];
  return {
    scope: `${c.units} ${s.unit.label.toLowerCase()}`,
    free: out.filter((f) => !f[2]),
    opts: out.filter((f) => f[2]),
    design: s.monthly ? `${termObj.label} plan` : `${designObj.label.replace(/ design$/i, '')} design`,
    delivery: s.monthly ? '' : c.fast ? 'Priority / fast-track' : 'Standard',
    tech: s.tech ? c.tech || s.tech[s.tech.length - 1] : '',
  };
}

export function estSummaryText(st) {
  return st.svcs
    .map((id, i) => {
      const s = SVC_MAP[id];
      const L = estSvcLines(id, st);
      return (
        `${i + 1}. ${s.label} — ${L.scope}` +
        (L.tech ? `, ${L.tech}` : '') +
        (L.design ? `, ${L.design}` : '') +
        (L.delivery ? `, ${L.delivery.toLowerCase()} delivery` : '') +
        (L.opts.length ? `\n   Options: ${L.opts.map((f) => f[1]).join(', ')}` : '') +
        (L.free.length ? `\n   Free: ${L.free.map((f) => f[1]).join(', ')}` : '')
      );
    })
    .join('\n');
}

/* Booking Helpers */
export function getBookingDays() {
  const out = [];
  let i = 0;
  const now = Date.now();
  while (out.length < DDA_CONFIG.bookingDays && i < 40) {
    const p = istParts(now + i * 86400000);
    i += 1;
    const rule = DDA_CONFIG.bookingSlots[p.dow];
    if (!rule || DDA_CONFIG.holidays.indexOf(istKey(p)) > -1) continue;
    const mins = [];
    const toMin = (x) => {
      const q = x.split(':');
      return +q[0] * 60 + +q[1];
    };
    if (rule.from && rule.to) {
      for (let m = toMin(rule.from); m <= toMin(rule.to); m += DDA_CONFIG.slotMinutes) mins.push(m);
    }
    (rule.extra || []).forEach((x) => {
      const v = toMin(x);
      if (mins.indexOf(v) === -1) mins.push(v);
    });
    mins.sort((a, b) => a - b);
    const slots = mins.map((m) => {
      const t = istMs(p.y, p.m, p.d, Math.floor(m / 60), m % 60);
      return {
        t,
        h: Math.floor(m / 60),
        mi: m % 60,
        eve: m >= 19 * 60,
        off: t < now + 60 * 60000,
      };
    });
    if (slots.some((s) => !s.off)) {
      out.push({
        p,
        dayName: DAYS[p.dow],
        monthName: MON[p.m],
        slots,
      });
    }
  }
  return out;
}

function icsDate(ms) {
  return new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

export function gcalLink({ t, ref, mode, modeLabel, topic }) {
  const end = t + DDA_CONFIG.slotMinutes * 60000;
  return (
    `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`Call with Dr. Design — ${topic || 'Consultation'}`)}` +
    `&dates=${icsDate(t)}/${icsDate(end)}` +
    `&details=${encodeURIComponent(`Ref ${ref}\nMode: ${modeLabel}\nWhatsApp: ${DDA_CONFIG.phone}\n${DDA_CONFIG.site}`)}` +
    `&location=${encodeURIComponent(mode === 'office' ? DDA_CONFIG.address : modeLabel)}`
  );
}

export function downloadIcs({ t, ref, mode, modeLabel, topic }) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Dr. Design//Booking//EN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${ref}@drdesigntech.com`,
    `DTSTAMP:${icsDate(Date.now())}`,
    `DTSTART:${icsDate(t)}`,
    `DTEND:${icsDate(t + DDA_CONFIG.slotMinutes * 60000)}`,
    `SUMMARY:Call with Dr. Design — ${topic || 'Consultation'}`,
    `DESCRIPTION:Ref ${ref}\\nMode: ${modeLabel}\\nWhatsApp: ${DDA_CONFIG.phone}`,
    `LOCATION:${mode === 'office' ? DDA_CONFIG.address.replace(/,/g, '\\,') : modeLabel}`,
    'BEGIN:VALARM',
    'TRIGGER:-PT15M',
    'ACTION:DISPLAY',
    'DESCRIPTION:Call with Dr. Design in 15 minutes',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = `dr-design-call-${ref}.ics`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
}

/* Growth & Profit Calculator Data */
export const ROI_CATS = [
  {
    id: 'retail',
    label: '🛍️ Retail & Food',
    items: [
      ['local', '🏪 Local shop / store', 500, 1.5, 4000, 35, 30],
      ['restaurant', '🍽️ Restaurant / café', 900, 2.5, 1500, 60, 35],
      ['kitchen', '🥡 Cloud kitchen / sweets', 1200, 2, 900, 70, 30],
      ['d2c', '🛒 Online store / D2C brand', 2000, 1.2, 1500, 100, 40],
      ['fashion', '💍 Fashion / jewellery', 1200, 1.2, 6000, 30, 35],
      ['auto', '🚗 Automobile / dealer', 700, 1.5, 40000, 8, 12],
    ],
  },
  {
    id: 'health',
    label: '🩺 Health & Wellness',
    items: [
      ['clinic', '🩺 Clinic / hospital', 800, 2.5, 3500, 55, 45],
      ['dental', '🦷 Dental / aligners', 700, 2.5, 18000, 30, 50],
      ['salon', '💇 Salon / spa', 600, 2.5, 2500, 55, 50],
      ['gym', '🏋️ Gym / yoga / fitness', 600, 2, 9000, 35, 55],
      ['lab', '🧪 Diagnostics / pharmacy', 900, 2, 1800, 60, 30],
    ],
  },
  {
    id: 'edu',
    label: '🎓 Education',
    items: [
      ['coaching', '🎓 Coaching / test prep', 900, 2, 15000, 18, 55],
      ['school', '🏫 School / college', 1200, 1.5, 40000, 10, 45],
      ['course', '💻 Online courses', 1500, 1.5, 5000, 20, 70],
    ],
  },
  {
    id: 'property',
    label: '🏠 Property & Travel',
    items: [
      ['realty', '🏠 Real estate / builder', 800, 1.2, 150000, 3, 20],
      ['travel', '✈️ Travel / tours', 900, 1.5, 35000, 12, 15],
      ['hotel', '🏨 Hotel / homestay', 1000, 2, 8000, 35, 40],
      ['interior', '🛋️ Interior / architecture', 500, 1.5, 120000, 8, 30],
    ],
  },
  {
    id: 'b2b',
    label: '🏭 B2B & Industry',
    items: [
      ['it', '💼 IT / agency / SaaS', 600, 1, 60000, 12, 50],
      ['mfg', '🏭 Manufacturing / exporter', 500, 1, 150000, 8, 20],
      ['contractor', '🏗️ Construction / contractor', 400, 1.5, 250000, 6, 18],
      ['solar', '☀️ Electrical / solar / EV', 500, 1.5, 90000, 12, 20],
    ],
  },
  {
    id: 'pro',
    label: '⚖️ Professional & Events',
    items: [
      ['ca', '📑 CA / legal / consultancy', 500, 2, 15000, 30, 60],
      ['event', '🎉 Events / wedding planner', 600, 1.5, 120000, 10, 25],
      ['ngo', '🤝 NGO / trust (donations)', 700, 1, 3000, 40, 100],
    ],
  },
];

export const ROI_GROUPS = [
  ['build', '🧱 Website & apps'],
  ['market', '📣 Marketing & ads'],
  ['auto', '⚙️ Automation & software'],
  ['design', '🎨 Design & content'],
];

export const ROI_SVCS = [
  { id: 'site', grp: 'build', ic: '🌐', label: 'Conversion-focused website', setup: [9999, 199], mo: [0, 0], cm: 1.4, fx: 'More visitors enquire (≈ +40%)', del: 'Mobile-first website, contact & book-a-call forms, WhatsApp button, speed & basic SEO, Google Analytics' },
  { id: 'shop', grp: 'build', ic: '🛒', label: 'Online store / booking system', setup: [12999, 249], mo: [0, 0], cm: 1.15, km: 1.1, fx: 'Customers buy or book 24×7', del: 'Product/service catalogue, cart or booking calendar, payment gateway, order alerts' },
  { id: 'app', grp: 'build', ic: '📱', label: 'Mobile app (Android + iOS)', setup: [49999, 999], mo: [0, 0], km: 1.15, fx: 'Repeat customers & loyalty', del: 'Android + iOS app, push notifications, login, admin panel, store publishing' },
  { id: 'lp', grp: 'build', ic: '🚀', label: 'Landing pages for offers', setup: [4999, 99], mo: [0, 0], cm: 1.15, fx: 'Focused pages that convert ad traffic', del: 'High-converting landing page per offer, lead form, tracking pixels' },
  { id: 'seo', grp: 'market', ic: '📈', label: 'SEO (Google ranking)', setup: [0, 0], mo: [4999, 99], t: 0.45, fx: '≈ +45% organic visitors', del: 'Keyword research, on-page fixes, technical SEO, monthly ranking report' },
  { id: 'local', grp: 'market', ic: '📍', label: 'Local SEO + Google Business', setup: [0, 0], mo: [2499, 49], t: 0.25, fx: '≈ +25% “near me” visitors', del: 'Google Business Profile optimisation, reviews strategy, local citations, Maps ranking' },
  { id: 'gads', grp: 'market', ic: '🎯', label: 'Google Ads (performance marketing)', setup: [0, 0], mo: [3499, 69], ads: 1, fx: 'Paid leads from Google search', del: 'Search & Maps campaigns, keyword research, conversion tracking, weekly report' },
  { id: 'meta', grp: 'market', ic: '📱', label: 'Meta Ads (Instagram & Facebook)', setup: [0, 0], mo: [2999, 59], ads: 1, fx: 'Paid leads from Instagram & Facebook', del: 'Lead & sales campaigns, audience targeting, retargeting, Pixel/CAPI tracking' },
  { id: 'social', grp: 'market', ic: '📣', label: 'Social media management', setup: [0, 0], mo: [5999, 119], t: 0.12, km: 1.05, fx: 'Brand trust + ≈ 12% more visits', del: 'Content calendar, 12+ posts a month, captions & hashtags, monthly report' },
  { id: 'email', grp: 'market', ic: '✉️', label: 'Email & WhatsApp marketing', setup: [0, 0], mo: [1999, 39], km: 1.1, fx: 'Repeat sales from past customers', del: 'Broadcast campaigns, offers & festive messages, list segmentation' },
  { id: 'blog', grp: 'market', ic: '✍️', label: 'Content & blogs', setup: [0, 0], mo: [2999, 59], t: 0.15, fx: '≈ +15% visitors from content', del: '4 SEO blogs a month, FAQ content, internal linking' },
  { id: 'crm', grp: 'auto', ic: '💬', label: 'WhatsApp + CRM automation', setup: [4999, 99], mo: [0, 0], km: 1.2, fx: 'Instant follow-up, ≈ +20% close rate', del: 'Every enquiry saved, instant WhatsApp reply, follow-up reminders' },
  { id: 'crmdev', grp: 'auto', ic: '📇', label: 'Custom CRM development', setup: [19999, 399], mo: [0, 0], km: 1.15, fx: 'Sales pipeline your team actually uses', del: 'Lead pipeline, tasks, quotations, team logins, sales dashboard' },
  { id: 'erp', grp: 'auto', ic: '🧩', label: 'ERP software', setup: [29999, 599], mo: [0, 0], km: 1.05, fx: 'Stock, billing & accounts in one place', del: 'Inventory, purchase, GST billing, HR & reports — designed for your workflow' },
  { id: 'ai', grp: 'auto', ic: '⚡', label: 'AI automation', setup: [14999, 299], mo: [0, 0], km: 1.1, fx: 'Repetitive work done by AI', del: 'AI agents for replies, reports and data entry, connected to Sheets/Zoho/Tally' },
  { id: 'bot', grp: 'auto', ic: '🤖', label: 'AI chatbot (24×7 replies)', setup: [7999, 159], mo: [0, 0], cm: 1.2, fx: 'Night & weekend enquiries captured', del: 'Chatbot trained on your business, lead capture, book-a-call hand-off' },
  { id: 'design', grp: 'design', ic: '🎨', label: 'Graphic design & branding', setup: [2999, 59], mo: [0, 0], cm: 1.08, fx: 'A brand customers trust', del: 'Logo/brand kit, social creatives, brochure or catalogue, print-ready files' },
  { id: 'video', grp: 'design', ic: '🎬', label: 'Reels & video marketing', setup: [0, 0], mo: [3499, 69], t: 0.1, cm: 1.05, fx: 'Short videos that get discovered', del: '4+ reels a month: scripting, editing, captions and music' },
];

export const ROI_REC = {
  retail: ['site', 'shop', 'local', 'meta', 'social', 'crm', 'design'],
  health: ['site', 'local', 'seo', 'gads', 'bot', 'crm', 'video'],
  edu: ['site', 'seo', 'meta', 'gads', 'crmdev', 'bot', 'video'],
  property: ['site', 'lp', 'seo', 'gads', 'meta', 'crmdev', 'video'],
  b2b: ['site', 'seo', 'gads', 'crmdev', 'erp', 'ai', 'design'],
  pro: ['site', 'local', 'seo', 'social', 'crmdev', 'ai', 'design'],
};

export function roiRecommended(cat) {
  const o = {};
  (ROI_REC[cat] || ROI_REC.retail).forEach((k) => {
    o[k] = true;
  });
  return o;
}

export function roiFind(id) {
  for (let i = 0; i < ROI_CATS.length; i += 1) {
    for (let j = 0; j < ROI_CATS[i].items.length; j += 1) {
      if (ROI_CATS[i].items[j][0] === id) return { cat: ROI_CATS[i], it: ROI_CATS[i].items[j] };
    }
  }
  return null;
}

export function roiCalc(R, cur) {
  const C = DDA_CONFIG.roi;
  const M = 12;
  const sel = ROI_SVCS.filter((s) => R.svcs[s.id]);
  const ix = cur === 'inr' ? 0 : 1;
  const setup = sel.reduce((a, s) => a + s.setup[ix], 0);
  const fees = sel.reduce((a, s) => a + s.mo[ix], 0);
  const hasAds = sel.some((s) => s.ads);
  const adBudget = hasAds ? R.adBudget : 0;
  const t = sel.reduce((a, s) => a + (s.t || 0), 0);
  const cm = sel.reduce((a, s) => a * (s.cm || 1), 1);
  const km = sel.reduce((a, s) => a * (s.km || 1), 1);
  const base = (R.visitors * R.conv) / 100 * (R.close / 100);
  const v2 = R.visitors * (1 + t);
  const c2 = Math.min(C.convCap, R.conv * cm);
  const k2 = Math.min(100, R.close * km);
  const leads0 = (R.visitors * R.conv) / 100;
  const leads1 = (v2 * c2) / 100;
  const organicFull = Math.max(0, (((v2 * c2) / 100) * (k2 / 100) - base) * R.value) * C.realism;
  const adsFull = adBudget * R.roas;
  const months = [];
  let cumP = 0;
  let cumS = 0;
  let payback = null;
  let totRev = 0;
  let totProfit = 0;
  let totSpend = 0;

  for (let m = 1; m <= M; m += 1) {
    const org = organicFull * Math.min(1, m / C.rampMonths);
    const ads = adsFull * (m === 1 ? 0.6 : m === 2 ? 0.85 : 1);
    const rev = org + ads;
    const profit = (rev * R.margin) / 100;
    const spend = fees + adBudget + (m === 1 ? setup : 0);
    cumP += profit;
    cumS += spend;
    totRev += rev;
    totProfit += profit;
    totSpend += spend;
    if (payback === null && cumS > 0 && cumP >= cumS) payback = m;
    months.push({ m, org, ads, rev, profit, spend });
  }

  const steady = months[M - 1];
  return {
    sel,
    setup,
    fees,
    adBudget,
    hasAds,
    leads0,
    leads1: leads0 + (leads1 - leads0) * C.realism + (hasAds && R.value ? adsFull / R.value / Math.max(0.01, R.close / 100) : 0),
    cust0: (leads0 * R.close) / 100,
    cust1: (leads0 * R.close) / 100 + (R.value ? steady.rev / R.value : 0),
    leadsYear: months.reduce((a, x) => a + (R.value ? x.rev / R.value / Math.max(0.01, R.close / 100) : 0), 0),
    monthRev: steady.rev,
    monthProfit: steady.profit,
    monthSpend: fees + adBudget,
    monthNet: steady.profit - fees - adBudget,
    orgShare: steady.rev ? steady.org / steady.rev : 0,
    months,
    totRev,
    totProfit,
    totSpend,
    net: totProfit - totSpend,
    ros: totSpend ? totRev / totSpend : 0,
    payback,
  };
}

export function stageIndex(status) {
  const s = String(status || '').toLowerCase();
  if (/deliver|complete|live/.test(s)) return 4;
  if (/won|progress|confirm|design|develop|testing/.test(s)) return 3;
  if (/proposal|meeting/.test(s)) return 2;
  if (/contact|requested|call/.test(s)) return 1;
  return 0;
}

export function buildCmdItems(st) {
  const items = [];
  const add = (g, ic, t, sub, kw, spec) => {
    items.push({ g, ic, t, sub, kw: `${t} ${sub} ${kw}`.toLowerCase(), ...spec });
  };

  add('Tools', '📄', 'Get a free proposal', 'Pick services, download your proposal PDF', 'price cost quote quotation proposal budget how much rate charges estimate services', { action: 'estimator' });
  add('Tools', '📅', 'Book a free call', '30-minute consultation · pick a slot', 'meeting appointment schedule consult talk call demo', { action: 'booking' });
  add('Tools', '📈', 'Growth & profit calculator', 'Build a plan, see revenue, profit & 3× return', 'roi revenue growth calculator leads sales return investment', { action: 'roi' });
  add('Tools', '📍', 'Track my request', 'Live status of an enquiry, quote or project', 'track status order project reference ref progress update', { action: 'track' });
  add('Tools', '🔐', 'Client Login', 'Existing clients: projects, tickets & invoices', 'login sign in client portal account dashboard invoice ticket support', { external: DDA_CONFIG.clientLogin });
  add('Tools', '🔍', 'Free website audit', 'Speed, SEO & accessibility report', 'audit scan lighthouse pagespeed check seo report', { href: '/get-your-audit' });
  add('Tools', '🎁', 'Offers & packages', 'Current deals and plans', 'offer discount deal package plan black friday christmas sale', { href: '/offers' });

  [
    ['/', 'Home', 'drdesigntech.com/'],
    ['/know-about-us-more', 'About us', 'drdesigntech.com/know-about-us-more'],
    ['/know-that-what-work-we-do', 'All services', 'drdesigntech.com/know-that-what-work-we-do'],
    ['/work-we-have-done', 'Our work & case studies', 'drdesigntech.com/work-we-have-done'],
    ['/know-answers-of-your-questions', 'FAQs', 'drdesigntech.com/know-answers-of-your-questions'],
    ['/reach-to-us', 'Contact us', 'drdesigntech.com/reach-to-us'],
  ].forEach(([href, label, sub]) => {
    add('Pages', '📄', label, sub, `page ${href}`, { href });
  });

  [
    ['/know-that-what-work-we-do/web-development', 'Website Development', 'website wordpress shopify html landing redesign'],
    ['/know-that-what-work-we-do/mobile-app', 'Mobile App Development', 'android ios flutter react mobile application'],
    ['/know-that-what-work-we-do/erp-crm', 'ERP & CRM', 'crm zoho software inventory accounts hr'],
    ['/know-that-what-work-we-do/seo-ads', 'SEO & Google Ads', 'google ranking ads ppc search keywords local'],
    ['/know-that-what-work-we-do/social-media', 'Social Media & Ads', 'instagram facebook meta reels marketing smm linkedin'],
    ['/know-that-what-work-we-do/geospatial-gis', 'Geospatial Solutions', 'gis map survey remote sensing government geospatial'],
  ].forEach(([href, title, kw]) => {
    add('Services', '⚙️', title, 'Service details & process', kw, { href });
  });

  DDA_CONFIG.services.forEach((s) => {
    add('Proposal', s.icon, `Get a proposal for ${s.label}`, s.sub, `proposal quote price ${s.route}`, { action: 'estimator', service: s.id });
  });

  [
    '+207% sales for a premium tea brand',
    '₹11.98 lakh sales for a D2C sweets brand',
    '1,000% organic traffic growth',
    '200+ consultations a month from Google Ads',
    '8X+ ROAS for a sporting goods store',
    '350+ leads from a travel funnel',
    '15.85X ROAS on course lead ads',
    '2% → 20% conversion after redesign + SEO',
    '2.95K conversions from Google Ads + local SEO',
    'Google + Meta Ads for a pet brand',
    'Meta + Google funnel for finance courses',
    'AI agents for Google + Meta lead gen',
  ].forEach((title) => {
    add('Case studies', '🏆', title, 'Case study', 'result case study portfolio project', { href: '/work-we-have-done' });
  });

  add('Contact', '💬', 'WhatsApp us', DDA_CONFIG.phone, 'whatsapp chat message', { external: waLink('Hi Dr. Design, I have a query.') });
  add('Contact', '📞', `Call ${DDA_CONFIG.phone}`, st.title, 'phone call number mobile', { external: DDA_CONFIG.tel });
  add('Contact', '✉️', 'Copy email address', DDA_CONFIG.email, 'email mail', { copyEmail: DDA_CONFIG.email });
  add('Contact', '📍', 'Office location — Dehradun', 'Near Survey Chowk, East Canal Road · open in Maps', 'address location map directions office delhi dehradun', { external: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Dr. Design ${DDA_CONFIG.address}`)}` });
  add('Contact', '🕙', 'Office hours', `Mon–Sat · 10 AM–6 PM IST · ${st.title}`, 'timing hours open close support time', { toastMsg: `${st.title} · Mon–Sat 10 AM–6 PM IST` });

  return items;
}

/* Browser Storage Helpers */
export function storeGet(key, fallback = null) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function storeSet(key, val) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

export function sessGet(key, fallback = null) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function sessSet(key, val) {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

export function getMe() {
  return storeGet('dda-me', {}) || {};
}

export function saveMe(partial) {
  const next = { ...getMe(), ...partial };
  storeSet('dda-me', next);
  return next;
}

export function saveRef(ref, kind, label) {
  const list = (storeGet('dda-refs', []) || []).filter((x) => x.ref !== ref);
  list.unshift({ ref, kind, label, at: Date.now() });
  storeSet('dda-refs', list.slice(0, 10));
}

export function getRefs() {
  return storeGet('dda-refs', []) || [];
}

export function getBooking() {
  return storeGet('dda-booking', null);
}

export function saveBooking(b) {
  storeSet('dda-booking', b);
}

export function getSavedEst() {
  return storeGet('dda-est2', null);
}

export function saveEst(st) {
  storeSet('dda-est2', st);
}

export function getSavedRoi() {
  return storeGet('dda-roi4', null);
}

export function saveRoi(r) {
  storeSet('dda-roi4', r);
}
