export const FREE_SHIPPING_THRESHOLD = 2499;

export const PRODUCTS = [
  {
    id: 'sunsafe',
    name: 'Daily Shield SPF 70 · SunSafe',
    shortName: 'SunSafe',
    category: 'skin',
    concern: 'Sun & Lingering Marks',
    price: 749,
    mrp: 1399,
    size: '50 ml (1.69 oz)',
    rating: 5.0,
    reviewCount: 42,
    badge: 'Focused Entry Point',
    tagline:
      'Everyday mineral UV & blue-light shield with 80% Blue Spirulina Phycocyanin—built for 40+ skin that reacts faster and holds onto dark marks longer.',
    shortDesc:
      'Weightless daily protection that fits straight into your existing routine with zero white cast or heavy grease.',
    highlights: [
      'Broad-Spectrum UVA/UVB (SPF 70)',
      'Zero White Cast on Indian Skin',
      'Calms Reactive 40+ Skin',
      '80-Min Sweat & Water Resistant',
    ],
    whoItsFor:
      'Ideal if you notice skin reacting faster to sun, lingering pigmentation marks, or heat sensitivity—and want one effortless daily step without overhauling your whole routine.',
    whoCanSkip:
      'You can skip this if you already have a broad-spectrum SPF 50+ sunscreen that sits comfortably on your skin without stinging or leaving a grey cast.',
    image: './images/sunsafe-1.jpg',
    gallery: [
      './images/sunsafe-1.jpg',
      './images/sunsafe-2.jpg',
      './images/sunsafe-3.jpg',
      './images/sunsafe-4.jpg',
      './images/sunsafe-5.jpg',
    ],
    performance: [
      { label: 'UVA / UVB Broad-Spectrum Shield (SPF 70)', score: 98 },
      { label: 'Blue-Light & Urban Exposure Support', score: 94 },
      { label: 'Sheer Blend (Zero White Cast)', score: 96 },
      { label: '80-Min Sweat & Humidity Resistance', score: 92 },
    ],
    ingredientsDecoded: [
      {
        name: 'Blue Spirulina Phycocyanin (80%)',
        origin: '~1 Year Sourcing Research',
        role: 'Selected after nearly a year of evaluating sources; helps calm oxidative stress from daily UV and screen exposure.',
      },
      {
        name: 'Nano Zinc Oxide & Nano TiO₂',
        origin: 'Fine-Milled Mineral Filters',
        role: 'Reflects UVA & UVB rays cleanly on the surface without the chalky cast common in mineral sunscreens.',
      },
      {
        name: '24Kt Gold & Botanical Extracts',
        origin: 'Ayurveda-Inspired Base',
        role: 'Combined with Licorice Root, Green Tea, and Chamomile in a balanced emulsion designed to soothe reactive skin.',
      },
      {
        name: 'Arabian Cotton & Lithops Stem Cells',
        origin: 'Plant Bio-Actives',
        role: 'Supports surface moisture resilience during outdoor heat and indoor air-conditioning shifts.',
      },
      {
        name: 'Kokum Butter & Aloe Base',
        origin: 'Comfort Emulsion',
        role: 'Keeps skin cushioned and comfortable all day without heavy stickiness in humid Indian weather.',
      },
      {
        name: 'Nano Sodium Hyaluronate',
        origin: 'Multi-Depth Hydration',
        role: 'Holds light surface hydration under sunscreen so dry patches don’t feel tight by midday.',
      },
    ],
    fullIngredients:
      'Aqua, Aloe Vera Extract, Extra Virgin Coconut Oil, Castor Oil, Hemp Seed Oil, Rapeseed Oil, Cocoa Butter, Kokum Butter, Carrot Seed Oil, Olive Oil Polyglyceryl-6 Esters, Sodium Stearoyl Lactylate, Cetearyl Alcohol, Linoleamidopropyl PG-Dimonium Chloride Phosphate, Nano ZnO, Nano TiO₂, Nano Blue Spirulina Phycocyanin Extract, Nano Gold 24Kt, Nano Methyl Glucose Ether, Nano Sodium Hyaluronate, Nano Arabian Cotton Stem Cell Extract, Nano Lithops Stem Cell Extract, Nano Green Tea Extract, Nano Chamomile Extract, Nano Licorice Root Extract, Vitamin E (Tocopherol), Sodium Levulinate, Sodium Anisate.',
    benefits: [
      'Provides everyday broad-spectrum SPF 70 protection against UVA and UVB rays.',
      'Designed specifically for 40+ skin that flushes faster or holds onto dark marks longer.',
      'Blends sheer across Indian skin tones with minimal white cast.',
      'Helps defend against daily screen exposure and outdoor environmental stress.',
      'Water- and sweat-resistant for up to 80 minutes in humid conditions.',
      'Fits smoothly over your existing serum or moisturizer without demanding extra steps.',
    ],
    usage:
      'Apply two finger-lengths evenly over face, neck, and exposed areas 15–20 minutes before stepping out. Make it an easy daily repetition—no complicated 10-step prep needed. Reapply every 2–3 hours outdoors or after swimming.',
    faqs: [
      {
        q: 'Does SunSafe erase existing dark spots or sun damage?',
        a: 'No sunscreen erases old sun damage overnight—and we will never promise miracles. SunSafe protects against new UV triggers so existing pigmentation does not keep darkening.',
      },
      {
        q: 'Does it leave a white cast on Indian skin tones?',
        a: 'No. The mineral filters are finely dispersed in a lightweight Aloe and Kokum butter emulsion that settles sheer across medium to deep skin tones.',
      },
      {
        q: 'I already have a moisturizer I love—do I need to replace my whole routine?',
        a: 'Not at all. SunSafe is built to slot right over whatever already works for you today.',
      },
      {
        q: 'Is it comfortable for sensitive or humid-weather skin?',
        a: 'Yes—formulated without harsh chemical UV filters or synthetic dyes, and tested for 80-minute sweat resistance.',
      },
    ],
    reviews: [
      {
        author: 'Lakshmi R.',
        age: 'Age 44 • Verified Buyer',
        date: 'April 30, 2026',
        rating: 5,
        text: 'Very light on skin and gives good protection while keeping it hydrated. Individual results vary, and for me there was zero chalkiness in Chennai humidity.',
      },
      {
        author: 'Meenakshi V.',
        age: 'Age 47 • Verified Buyer',
        date: 'March 18, 2026',
        rating: 5,
        text: 'Finally an SPF 70 that doesn’t sting around my eyes or force me to change my morning cleanser. Shared with consent.',
      },
      {
        author: 'Anjali K.',
        age: 'Age 41 • Verified Buyer',
        date: 'February 11, 2026',
        rating: 5,
        text: 'Appreciated the founder answering my questions first—she told me to skip extra steps and start with just SunSafe over my existing moisturizer.',
      },
    ],
  },
  {
    id: 'neverage',
    name: 'Firm & Lift Serum · NeverAge',
    shortName: 'NeverAge',
    category: 'skin',
    concern: 'Firmness & Texture',
    price: 1099,
    mrp: 1399,
    size: '30 ml',
    rating: 4.9,
    reviewCount: 31,
    badge: 'Targeted Skincare',
    tagline: 'Focused support for skin firmness and texture—never framed as a flaw to fix.',
    shortDesc:
      'Lightweight encapsulated botanical serum for women specifically seeking targeted firmness and smooth hydration.',
    highlights: ['Targeted Firmness Support', 'Deep Surface Hydration', 'Stability-Tested Formula'],
    whoItsFor:
      'For women noticing sudden texture dryness or looking specifically for targeted firmness support in their existing routine.',
    whoCanSkip:
      'Skip if your current serum already leaves your skin comfortable and hydrated.',
    image: './images/neverage.png',
    gallery: ['./images/neverage.png'],
    reviews: [],
  },
  {
    id: 'cleanso',
    name: 'Clarifying Face Wash · Cleanso',
    shortName: 'Cleanso',
    category: 'skin',
    concern: 'Gentle Cleansing',
    price: 799,
    mrp: 1399,
    size: '100 ml',
    rating: 4.8,
    reviewCount: 24,
    badge: 'Everyday Basic',
    tagline: 'Mild amino cleanser that fits smoothly without irritating sensitive 40+ skin.',
    shortDesc:
      'Removes daily sunscreen and city grime gently without leaving mature skin feeling tight or stripped.',
    highlights: ['Ultra-Mild Amino Cleanse', 'Respects Skin Barrier', 'Non-Stripping Comfort'],
    whoItsFor:
      'For women whose old foaming cleanser suddenly feels too drying or harsh.',
    whoCanSkip:
      'Finish your current face wash first if it already cleanses comfortably without tightness.',
    image: './images/cleanso.jpg',
    gallery: ['./images/cleanso.jpg'],
    reviews: [],
  },
  {
    id: 'retouch',
    name: 'Dewy Glow Primer · Retouch',
    shortName: 'Retouch',
    category: 'skin',
    concern: 'Breathable Prep',
    price: 830,
    mrp: 1330,
    size: '50 g',
    rating: 4.9,
    reviewCount: 19,
    badge: 'Optional Everyday Step',
    tagline: 'Breathable soft-focus primer with SPF 15 for comfortable everyday wear.',
    shortDesc:
      'Preps skin smoothly with weightless hydration—never a mandatory add-on, simply an option when you want soft blur.',
    highlights: ['Soft-Focus Finish', 'Weightless Hydration', 'Everyday Comfort SPF 15'],
    whoItsFor:
      'For days you want subtle pore-smoothing and hydration under light makeup or bare skin.',
    whoCanSkip:
      'Completely optional—skip if you prefer going straight from moisturizer or SunSafe SPF 70.',
    image: './images/retouch.jpg',
    gallery: ['./images/retouch.jpg'],
    reviews: [],
  },
  {
    id: 'reviva',
    name: 'Strength & Shine Shampoo · Reviva',
    shortName: 'Reviva',
    category: 'hair',
    concern: 'Hair Texture & Dryness',
    price: 999,
    mrp: 1499,
    size: '200 ml',
    rating: 5.0,
    reviewCount: 28,
    badge: 'Proven Repeat Staple',
    tagline: 'Effortless upgrade for sudden shifts in hair texture, dryness, or breakage.',
    shortDesc:
      'Gentle botanical cleanse designed for hair that suddenly behaves differently. Note: always check blood reports if shedding persists.',
    highlights: ['Gentle Scalp Cleanse', 'Supports Softness & Shine', 'Fits Existing Wash Routine'],
    whoItsFor:
      'For women whose usual shampoo suddenly leaves hair dry, dull, or brittle.',
    whoCanSkip:
      'If you have sudden medical hair loss or are on dermatologist treatments (like minoxidil or iron), consult your doctor first.',
    image: './images/reviva.png',
    gallery: ['./images/reviva.png'],
    reviews: [],
  },
  {
    id: 'balanceher',
    name: 'Menopause 40+ · BalanceHer',
    shortName: 'BalanceHer',
    category: 'supplement',
    concern: 'Midlife Transitions',
    price: 899,
    mrp: 1499,
    size: '30 Capsules',
    rating: 4.9,
    reviewCount: 36,
    badge: 'Guided Midlife Support',
    tagline: 'Targeted internal support only when active perimenopause or gut shifts call for it.',
    shortDesc:
      'Not assumed for every woman over 40—built for those navigating active midlife transitions alongside everyday habits.',
    highlights: ['Intended for Active Midlife Shifts', '2–3 Week Check-In Guidance', 'Never Lifetime Autopilot'],
    whoItsFor:
      'Only for women actively navigating perimenopause comfort or gut-balance shifts who want clear internal support.',
    whoCanSkip:
      'Skip if you have not entered perimenopause, feel fine with home food habits, or already take physician-prescribed supplements.',
    image: './images/balanceher.jpg',
    gallery: ['./images/balanceher.jpg'],
    reviews: [],
  },
];

export const CATEGORIES = [
  {
    id: 'skin',
    title: 'Skin Care',
    subtitle: 'Focused daily protection and targeted texture care when familiar routines fall behind.',
    count: '4 Formulas',
    image: './images/cat-skin.png',
    cta: 'Explore Skin Care',
  },
  {
    id: 'hair',
    title: 'Hair Care',
    subtitle: 'Gentle botanical wash & deep repair support for sudden shifts in dryness or manageability.',
    count: '3 Formulas',
    image: './images/cat-hair.png',
    cta: 'Explore Hair Care',
  },
  {
    id: 'supplement',
    title: 'Supplements',
    subtitle: 'Four purposeful formulas—recommended only when your body genuinely calls for internal support.',
    count: '4 Formulas',
    image: './images/cat-supplement.png',
    cta: 'Explore Supplements',
  },
];

export const CRAFT_STRIP = [
  'Formulated for Stability',
  'Listening Before Recommending',
  'No Mandatory Multi-Bottle Bundles',
  'Plain-English Suitability Notes',
  'Telangana AYUSH Licensed Facility',
  '2–3 Week Check-In Support',
];

export const PROOF_PILLARS = [
  {
    title: '~1 Year Sourcing Phycocyanin',
    subtitle: 'Patience Over Shortcuts',
    desc: 'Spent nearly a full year researching the right source of Blue Spirulina Phycocyanin instead of picking whatever trended online.',
  },
  {
    title: 'Reworked & Rejected Batches',
    subtitle: 'Quality Discipline',
    desc: 'Early batches that fell short on texture, absorption, or stability expectations were rejected and reformulated before release.',
  },
  {
    title: 'Delayed Launches Until Stable',
    subtitle: 'Extended Observation',
    desc: 'Launch timelines were intentionally held back until extended stability observations and small-group feedback proved consistent.',
  },
  {
    title: 'Honest Guidance & Check-Ins',
    subtitle: 'Care Before Selling',
    desc: 'We ask what you already use first, advise when a doctor makes more sense, and follow up 2–3 weeks later to see if you even need more.',
  },
];

export const BUYER_DOUBTS = [
  {
    question: '“I’ll just stick with home remedies.”',
    answer:
      'We respect home remedies deeply. If haldi, besan, or kitchen oils are still working well for you, keep them! Our formulas are simply here for the moment familiar remedies stop keeping up and you want measured, stability-tested support.',
  },
  {
    question: '“Are supplements safe? Will I have to take them for life?”',
    answer:
      'No one should take a supplement forever on autopilot. We disclose every ingredient clearly, pair internal support with real food and daily habits, and check in with you after 2–3 weeks to reassess whether continued use is even needed.',
  },
  {
    question: '“I might not be in perimenopause yet.”',
    answer:
      'Turning 40 does not automatically mean you are in perimenopause—and we never treat all women over 40 as identical. Skip menopause-specific capsules unless your actual daily experiences call for them.',
  },
  {
    question: '“I’m already on dermatologist treatments (GFC, minoxidil, or iron).”',
    answer:
      'Please check with your doctor or dermatologist first before adding anything new. Your safety and your wallet matter far more to us than a quick sale.',
  },
  {
    question: '“I already have plenty of products at home.”',
    answer:
      'Finish what is already working on your shelf! We would much rather earn your trust and welcome you back when a bottle stops keeping up than crowd your bathroom counter today.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Lakshmi R.',
    age: 'Age 44',
    product: 'Daily Shield SPF 70 · SunSafe',
    quote:
      'Very light on my skin and gives comfortable daily protection without leaving any grey cast in humid weather. Individual experiences vary; shared with consent.',
  },
  {
    name: 'Aparna D.',
    age: 'Age 42',
    product: 'Firm & Lift Serum · NeverAge',
    quote:
      'I appreciated that nobody pushed a 5-step combo on me. I added just NeverAge to my night routine and my skin feels much more cushioned.',
  },
  {
    name: 'Preeti T.',
    age: 'Age 39',
    product: 'Strength & Shine · Reviva',
    quote:
      'My hair suddenly turned dry and coarse this year even though my diet hadn’t changed. Reviva slotted straight into my wash routine effortlessly.',
  },
  {
    name: 'Haritha K.',
    age: 'Age 45',
    product: 'Menopause 40+ · BalanceHer',
    quote:
      'Having a 2–3 week follow-up message asking how I actually felt—instead of automated upsell spam—made all the difference in trusting the brand.',
  },
];

export const BLOG_POSTS = [
  {
    title: 'Close the Five Browser Tabs: Why Familiar Routines Shift in Your 40s',
    date: 'February 24, 2026',
    readTime: '3 min read',
    tag: 'Understand Your Body',
    image: './images/blog-2.webp',
    excerpt:
      'Your body didn’t fail—its playbook just changed. One plain-English answer on why trusted creams suddenly feel different, without the 10-step lecture.',
    body: 'By 40, you already know who you are—you are building a career, running a home, and refusing to sit idle. When your trusted moisturizer or shampoo suddenly stops keeping up, the internet often hands you five conflicting articles and a 10-step routine. Instead of adding ten new bottles, start by noticing the single shift that interrupted your day—and test only what fills that gap.',
  },
  {
    title: 'Inside SunSafe: Why We Spent a Year Researching One Ingredient Source',
    date: 'January 29, 2026',
    readTime: '4 min read',
    tag: 'What Goes Into Care',
    image: './images/blog-1.webp',
    excerpt:
      'Behind the scenes of rejecting early batches, running extended stability observations, and pairing Blue Spirulina Phycocyanin with sheer mineral UV filters.',
    body: 'Most brands pick an active ingredient because it is trending. For SunSafe, our team spent roughly a year evaluating sources of 80% Blue Spirulina Phycocyanin, reworking batches that didn’t hold smooth texture, and delaying release until long-term stability observations held steady. Real trust comes from patience before launch—not loud overnight promises.',
  },
  {
    title: 'For Partners & Gen Z Kids: Understanding Midlife Shifts Without Blame',
    date: 'October 29, 2025',
    readTime: '3 min read',
    tag: 'For Families',
    image: './images/blog-3.png',
    excerpt:
      'A warm, everyday guide helping husbands, daughters, and sons separate who she is from shifting body chemistry—so she doesn’t carry it alone.',
    body: 'When sleep, energy, or skin suddenly shifts during perimenopause, the hardest part is often carrying it quietly while trying not to disrupt everyone else’s day. Simple family awareness helps partners and Gen Z kids recognize that a sudden wave of exhaustion or heat isn’t a personality change—it’s shifting biology that deserves calm, everyday understanding.',
  },
];

export const POLICIES = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'At Fabulous 40 Plus, protecting your personal and wellness preferences is fundamental to how we serve you across India.',
      'We collect only the information needed to fulfill your orders, offer listening-first care via care@fabulous40splus.com, and follow up on your experience if you request guidance.',
      'All online payments are processed securely through encrypted Indian payment partners supporting UPI, Cards, and Netbanking. We never sell your personal information to third-party brokers.',
      'For any privacy questions or data deletion requests, please email care@fabulous40splus.com.',
    ],
  },
  returns: {
    title: 'Return, Replacement & Satisfaction Policy',
    body: [
      'At Fabulous 40 Plus, honest customer care and product hygiene come first.',
      'Unopened & Sealed Products: Eligible for an easy return or exchange within 7 days of delivery in original packaging.',
      'Damaged, Leaked, or Incorrect Orders: Report within 48 hours of delivery to care@fabulous40splus.com or WhatsApp +91 90107 44779 with a photo for an immediate free replacement or full refund.',
    ],
  },
  shipping: {
    title: 'Shipping & Delivery Policy',
    body: [
      'Complimentary Express Delivery is automatically unlocked on all orders above ₹2,499 across India.',
      'Orders are dispatched within 1–2 business days and typically arrive within 3–6 business days depending on your city.',
      'Live tracking updates are shared via WhatsApp and email the moment your order ships.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'Welcome to Fabulous 40 Plus. By browsing or placing an order on our storefront, you agree to these terms governing product use, pricing in Indian Rupees (INR), and order fulfillment.',
      'Our skincare, haircare, and supplements are crafted for adult personal care. We do not diagnose medical conditions or replace physician advice—if you are under active medical or dermatological care, please consult your doctor before adding new products.',
      'Individual experiences vary, and all content, brand marks, and formulations remain the property of Fabulous 40 Plus.',
    ],
  },
  disclaimer: {
    title: 'Wellness & Suitability Disclaimer',
    body: [
      'Fabulous 40 Plus products are crafted under Telangana AYUSH licensing and modern encapsulation practices. Mentioning Ayurveda, encapsulation, or an AYUSH licence explains our sourcing and manufacturing discipline—not guaranteed clinical cures.',
      'Always review ingredient disclosures, perform a quick patch test for topical products, and consult your healthcare provider if you have deficiencies or ongoing prescriptions.',
    ],
  },
};
