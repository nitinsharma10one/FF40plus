export const FREE_SHIPPING_THRESHOLD = 2499;

export const PRODUCTS = [
  {
    id: 'sunsafe',
    name: 'SunSafe Daily Shield SPF 70',
    shortName: 'SunSafe',
    category: 'skin',
    concern: 'Sun & Blue-Light Defense',
    price: 749,
    mrp: 1399,
    size: '50 ml (1.69 oz)',
    rating: 5.0,
    reviewCount: 42,
    badge: 'Flagship SPF 70',
    tagline: 'Weightless Nano-Mineral Broad Spectrum Shield with 80% Blue Spirulina Phycocyanin',
    shortDesc:
      'Defends mature 40+ skin against UVA, UVB, digital blue light, and urban pollution with zero white cast.',
    highlights: [
      'Photoaging Prevention',
      'DNA Repair Support',
      'Calms Inflammation',
      '80-Min Sweat & Water Resistant',
    ],
    image: './images/sunsafe-1.jpg',
    gallery: [
      './images/sunsafe-1.jpg',
      './images/sunsafe-2.jpg',
      './images/sunsafe-3.jpg',
      './images/sunsafe-4.jpg',
      './images/sunsafe-5.jpg',
    ],
    performance: [
      { label: 'UVA / UVB Broad Spectrum (SPF 70)', score: 98 },
      { label: 'Blue-Light & Pollution Defense', score: 94 },
      { label: 'Zero White Cast & Breathable Finish', score: 96 },
      { label: '80-Min Water & Humidity Resistance', score: 92 },
    ],
    ingredientsDecoded: [
      {
        name: 'Blue Spirulina Phycocyanin (80%)',
        origin: 'Bio-Active Microalgae',
        role: 'Neutralizes free radicals triggered by UV and screen blue light, visibly calming redness.',
      },
      {
        name: '24Kt Nano Gold',
        origin: 'Precision Ayurvedic Bhasma Tech',
        role: 'Enhances micro-circulation and skin luminosity while supporting collagen firmness.',
      },
      {
        name: 'Arabian Cotton Stem Cell',
        origin: 'COSMOS Plant Stem Cell',
        role: 'Shields dermal cells from photoaging and strengthens natural DNA repair pathways.',
      },
      {
        name: 'Lithops Stem Cell',
        origin: 'Desert Living Stone Extract',
        role: 'Boosts vitamin-D receptor synthesis and locks deep hydration into thinning 40+ skin.',
      },
      {
        name: 'Nano Zinc Oxide & Nano TiO₂',
        origin: 'Ultra-Fine Mineral Filters',
        role: 'Reflects UVA & UVB rays smoothly without chalky residue or clogged pores.',
      },
      {
        name: 'Nano Sodium Hyaluronate',
        origin: 'Multi-Depth Humectant',
        role: 'Plumps fine dehydration lines beneath sunscreen for a supple, dewy cushion.',
      },
    ],
    fullIngredients:
      'Aqua, Aloe Vera Extract, Extra Virgin Coconut Oil, Castor Oil, Hemp Seed Oil, Rapeseed Oil, Cocoa Butter, Kokum Butter, Carrot Seed Oil, Olive Oil Polyglyceryl-6 Esters, Sodium Stearoyl Lactylate, Cetearyl Alcohol, Linoleamidopropyl PG-Dimonium Chloride Phosphate, Nano ZnO, Nano TiO₂, Nano Blue Spirulina Phycocyanin Extract, Nano Gold 24Kt, Nano Methyl Glucose Ether, Nano Sodium Hyaluronate, Nano Arabian Cotton Stem Cell Extract, Nano Lithops Stem Cell Extract, Nano Green Tea Extract, Nano Chamomile Extract, Nano Licorice Root Extract, Vitamin E (Tocopherol), Sodium Levulinate, Sodium Anisate.',
    benefits: [
      'Provides broad-spectrum SPF 70 protection against UVA and UVB rays.',
      'Rich in Blue Spirulina antioxidants to calm oxidative stress in mature skin.',
      'Nano Zinc Oxide and Titanium Dioxide deliver high UV defense with zero white cast.',
      'Arabian Cotton stem cells defend against digital screen blue light and city pollution.',
      'Lithops stem cells reinforce moisture barrier resilience under harsh sunlight.',
      'Lightweight Kokum & Aloe emulsion prevents sunburn, dark spots, and photoaging.',
    ],
    usage:
      'Apply two finger-lengths evenly over face, neck, and exposed areas 15–20 minutes before sun exposure. Wear alone or layered smoothly over NeverAge Nano Face Serum. Reapply every 2–3 hours outdoors or after swimming and towel drying.',
    faqs: [
      {
        q: 'Does SunSafe leave a white cast on Indian skin tones?',
        a: 'No. SunSafe uses nano-dispersed mineral Zinc Oxide and Titanium Dioxide suspended in an airy Kokum butter & Aloe base, blending sheer across medium to deep Indian skin tones.',
      },
      {
        q: 'Is it safe for sensitive, menopausal, or rosacea-prone skin?',
        a: 'Yes. It is free from harsh chemical UV filters, parabens, and synthetic dyes, and uses Blue Spirulina, Chamomile, and Licorice Root to calm reactive skin.',
      },
      {
        q: 'Can I wear makeup or Retouch Primer over SunSafe?',
        a: 'Yes! Allow SunSafe 60 seconds to settle, then layer Retouch Dewy Glow Primer or your daily foundation without pilling.',
      },
      {
        q: 'Is it sweat- and humidity-resistant?',
        a: 'Yes, SunSafe provides up to 80 minutes of water and sweat resistance, ideal for humid Indian summers.',
      },
    ],
    reviews: [
      {
        author: 'Lakshmi R.',
        age: 'Age 44 • Verified Buyer',
        date: 'April 30, 2026',
        rating: 5,
        text: 'Very light on skin and gives good protection while keeping it hydrated all day. Zero chalkiness even in Chennai humidity.',
      },
      {
        author: 'Meenakshi V.',
        age: 'Age 47 • Verified Buyer',
        date: 'March 18, 2026',
        rating: 5,
        text: 'Finally an SPF 70 that does not sting around my eyes or feel greasy under foundation. My pigmentation has visibly calmed down.',
      },
      {
        author: 'Anjali K.',
        age: 'Age 41 • Verified Buyer',
        date: 'February 11, 2026',
        rating: 5,
        text: 'Paired SunSafe with NeverAge Serum in the morning—my skin looks supple, rested, and protected even during long drives.',
      },
    ],
  },
  {
    id: 'neverage',
    name: 'NeverAge Nano Face Serum',
    shortName: 'NeverAge',
    category: 'skin',
    concern: 'Anti-Aging & Firmness',
    price: 1099,
    mrp: 1399,
    size: '30 ml',
    rating: 4.9,
    reviewCount: 31,
    badge: 'Bestseller',
    tagline: 'Cellular Renewal & Elasticity Peptide Serum with Plant Stem Cells',
    shortDesc:
      'Targets fine lines, dullness, and loss of firmness in 40+ skin using deep-delivery nanotechnology.',
    highlights: ['Cellular Renewal', 'Elasticity Restoration', 'Hydro-Plumping Effect'],
    image: './images/neverage.png',
    gallery: ['./images/neverage.png'],
    reviews: [],
  },
  {
    id: 'cleanso',
    name: 'Cleanso Purifying Face Wash',
    shortName: 'Cleanso',
    category: 'skin',
    concern: 'Purifying Cleanser',
    price: 799,
    mrp: 1399,
    size: '100 ml',
    rating: 4.8,
    reviewCount: 24,
    badge: 'pH-Balanced',
    tagline: 'Probiotic & Plant Stem Cell Gentle Detox Cleanser for Mature Skin',
    shortDesc:
      'Clears pores and daily pollutants using ultra-mild amino surfactants that never strip essential lipids.',
    highlights: ['Purifying Detox', 'Barrier-Safe Amino Cleanse', 'Radiance Enhancement'],
    image: './images/cleanso.jpg',
    gallery: ['./images/cleanso.jpg'],
    reviews: [],
  },
  {
    id: 'retouch',
    name: 'Retouch Dewy Glow Primer SPF 15',
    shortName: 'Retouch',
    category: 'skin',
    concern: 'Primer & Glow',
    price: 830,
    mrp: 1330,
    size: '50 g',
    rating: 4.9,
    reviewCount: 19,
    badge: 'Soft-Focus Finish',
    tagline: 'Breathable Pore-Blurring Serum Primer with Weightless Hydration',
    shortDesc:
      'Smooths the look of open pores and fine lines while leaving a luminous, velvety daytime glow.',
    highlights: ['Broad-Spectrum SPF 15', 'Weightless Hydration', 'Pore-Blur Velvet Finish'],
    image: './images/retouch.jpg',
    gallery: ['./images/retouch.jpg'],
    reviews: [],
  },
  {
    id: 'reviva',
    name: 'Reviva Scalp & Hair Elixir',
    shortName: 'Reviva',
    category: 'hair',
    concern: 'Hair Density & Strength',
    price: 999,
    mrp: 1499,
    size: '200 ml',
    rating: 5.0,
    reviewCount: 28,
    badge: 'Hair Care Hero',
    tagline: 'Botanical Follicle Nourishment for Hormonal Hair Thinning',
    shortDesc:
      'Revitalizes dormant roots, reduces breakage, and restores bounce to 40+ hair with zero heavy silicones.',
    highlights: ['Reduces Shedding', 'Strengthens Roots', 'Silicone-Free Shine'],
    image: './images/reviva.png',
    gallery: ['./images/reviva.png'],
    reviews: [],
  },
  {
    id: 'balanceher',
    name: 'BalanceHer 40+ Wellness Capsules',
    shortName: 'BalanceHer',
    category: 'supplement',
    concern: 'Hormonal & Gut Balance',
    price: 899,
    mrp: 1499,
    size: '30 Capsules',
    rating: 4.9,
    reviewCount: 36,
    badge: 'Inside-Out Care',
    tagline: 'Ayurvedic Adaptogens & Bio-Active Spirulina for Perimenopause Harmony',
    shortDesc:
      'Supports calm energy, digestive ease, and hormonal equilibrium from within so your skin glows naturally.',
    highlights: ['Hormone Equilibrium', 'Digestive Comfort', 'Steady Daily Energy'],
    image: './images/balanceher.jpg',
    gallery: ['./images/balanceher.jpg'],
    reviews: [],
  },
];

export const COMBO_BUNDLE = {
  id: 'radiance-ritual',
  name: 'Radiance Shield Ritual (3-Step Morning System)',
  shortName: 'Radiance Shield Ritual',
  category: 'combo',
  price: 2399,
  mrp: 2647,
  size: '3 Full-Size Essentials (Cleanso + NeverAge + SunSafe)',
  image: './images/sunsafe-1.jpg',
  itemsIncluded: ['Cleanso Face Wash (100 ml)', 'NeverAge Serum (30 ml)', 'SunSafe SPF 70 (50 ml)'],
};

export const CATEGORIES = [
  {
    id: 'skin',
    title: 'Skin Care',
    subtitle: 'Barrier repair, SPF 70 shield & nano-peptide renewal for radiant 40+ skin.',
    count: '4 Essentials',
    image: './images/cat-skin.png',
    cta: 'Shop Skin Care',
  },
  {
    id: 'hair',
    title: 'Hair Care',
    subtitle: 'Follicle-strengthening Ayurvedic botanicals for fuller, resilient strands.',
    count: '3 Essentials',
    image: './images/cat-hair.png',
    cta: 'Explore Hair Care',
  },
  {
    id: 'supplement',
    title: 'Supplements',
    subtitle: 'Oral Green Spirulina & adaptogens for hormone, gut & cellular vitality.',
    count: '4 Formulas',
    image: './images/cat-supplement.png',
    cta: 'Shop Supplements',
  },
];

export const INGREDIENT_PROMISES = [
  'Nourishing Plant-Based Waxes',
  'Pure Food-Grade Ingredients',
  'Exotic Herbs & Natural Preservatives',
  'Botanical Plant-Based Colors',
  'Ultra-Mild Amino Surfactants',
  'Cold-Pressed Oils & Kokum Butter',
];

export const TESTIMONIALS = [
  {
    name: 'Aparna D.',
    age: 'Age 42',
    product: 'NeverAge Nano Face Serum',
    quote:
      'I have been using NeverAge Nano Face Serum for five weeks now and my skin feels noticeably bouncier. Fine lines around my eyes look softer without any heaviness.',
  },
  {
    name: 'Preeti T.',
    age: 'Age 39',
    product: 'Reviva Hair Care',
    quote:
      'After years of post-35 hair thinning, switching to Reviva made my scalp feel calm and brought back real fullness and shine within a month.',
  },
  {
    name: 'Haritha K.',
    age: 'Age 44',
    product: 'BalanceHer Capsules',
    quote:
      'BalanceHer completely changed how steady my energy feels through the afternoon—and when my digestion settled, my skin cleared up right alongside it.',
  },
  {
    name: 'Nilofar S.',
    age: 'Age 41',
    product: 'SunSafe Daily Shield SPF 70',
    quote:
      'Living in Mumbai, every high-SPF cream felt sticky or grey on my skin. SunSafe blends sheer in seconds and my melasma spots have not darkened all summer.',
  },
  {
    name: 'Shalini B.',
    age: 'Age 43',
    product: 'Cleanso + Retouch Duo',
    quote:
      'Cleanso removes sunscreen without leaving my face tight, and Retouch gives the prettiest soft-focus blur on Zoom calls without needing heavy makeup.',
  },
];

export const BLOG_POSTS = [
  {
    title: '7 Benefits of SunSafe Daily Shield SPF 70 for Mature Skin',
    date: 'February 24, 2026',
    readTime: '4 min read',
    image: './images/blog-1.webp',
    excerpt:
      'Why 40+ skin loses collagen faster under blue light and Indian UV—and how 80% Blue Spirulina Phycocyanin pairs with mineral zinc for zero-cast protection.',
  },
  {
    title: 'The 4 Essential Skincare Steps Every Woman Over 40 Needs',
    date: 'January 29, 2026',
    readTime: '5 min read',
    image: './images/blog-2.webp',
    excerpt:
      'Skip the complicated 10-step shelf. Discover how amino cleansing, nano-peptides, broad-spectrum SPF, and barrier priming simplify morning care.',
  },
  {
    title: 'Inside + Outside Wellness: Simplifying Life in Your Fabulous 40s',
    date: 'October 29, 2025',
    readTime: '3 min read',
    image: './images/blog-3.png',
    excerpt:
      'How pairing topical botanical actives with targeted hormonal and gut nourishment helps busy women feel luminous without clutter.',
  },
];

export const UNIQUE_PILLARS = [
  {
    title: 'Ayurvedic Doctor Verified',
    subtitle: 'AYUSH Licensed',
    desc: 'Every formula is clinically reviewed and manufactured under strict AYUSH standards for safety on mature skin.',
  },
  {
    title: 'COSMOS & ECOCERT Actives',
    subtitle: 'Clean Botanicals',
    desc: 'Plant stem cells and bio-ferments sourced to global organic certification standards—zero parabens or sulfates.',
  },
  {
    title: 'Non-GMO Nano Phospholipids',
    subtitle: 'Deep Delivery',
    desc: 'Encapsulated actives penetrate past surface dryness so ingredients actually reach where 40+ skin repairs itself.',
  },
  {
    title: 'Soxhlet Forest Extraction',
    subtitle: 'Pure Potency',
    desc: 'Herbs sustainably harvested, shade-dried, hand-pounded, and slow-extracted to preserve delicate antioxidants.',
  },
];

export const POLICIES = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'At Fabulous40sPlus, protecting your personal and health-related wellness preferences is fundamental to how we serve you across India.',
      'We collect only the information needed to fulfill your WooCommerce orders, provide customer care via care@fabulous40splus.com, and improve your shopping experience (such as your delivery address, contact number, and order history).',
      'All online payments are processed securely through encrypted Indian payment partners supporting UPI, Cards, and Netbanking. We never sell your personal information to third-party brokers.',
      'For any privacy questions or data deletion requests, please email care@fabulous40splus.com.',
    ],
  },
  returns: {
    title: 'Return, Replacement & Satisfaction Policy',
    body: [
      'At Fabulous40sPlus, customer satisfaction and product hygiene are our highest priorities.',
      'Unopened & Sealed Products: Eligible for an easy return or exchange within 7 days of delivery in original packaging.',
      'Damaged, Leaked, or Incorrect Orders: Report within 48 hours of delivery to care@fabulous40splus.com or WhatsApp +91 90107 44779 with a photo for an immediate free replacement or full refund.',
    ],
  },
  shipping: {
    title: 'Shipping & Delivery Policy',
    body: [
      'Complimentary Express Delivery is automatically unlocked on all orders above ₹2,499 across India.',
      'Orders are dispatched within 1–2 business days from our facility and typically arrive within 3–6 business days depending on your city.',
      'Live tracking updates are sent via WhatsApp and email the moment your ritual ships.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'Welcome to Fabulous40sPlus. By browsing or placing an order on our storefront, you agree to these terms governing product use, pricing in Indian Rupees (INR), and order fulfillment.',
      'Our skincare, haircare, and Ayurvedic wellness supplements are formulated for adult personal care. If you have specific medical conditions or allergies, please review the full ingredient disclosure on each product page or consult your physician.',
      'All content, brand marks, and product formulations remain the intellectual property of Fabulous40sPlus.',
    ],
  },
  disclaimer: {
    title: 'Wellness Disclaimer',
    body: [
      'All Fabulous40sPlus formulations are crafted under AYUSH licensing using botanical extracts and nano-science technology.',
      'Individual skin and hair results vary based on consistency, sun exposure, lifestyle, and hormonal stage. Always perform a quick patch test before introducing any new active skincare product.',
    ],
  },
};
