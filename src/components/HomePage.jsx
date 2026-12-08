import React, { useState } from 'react';
import {
  ArrowRight,
  Sparkles,
  Heart,
  ShoppingBag,
  Star,
  CheckCircle2,
  FlaskConical,
  Leaf,
  ChevronLeft,
  ChevronRight,
  Award,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';
import {
  PRODUCTS,
  CATEGORIES,
  INGREDIENT_PROMISES,
  TESTIMONIALS,
  BLOG_POSTS,
  UNIQUE_PILLARS,
  COMBO_BUNDLE,
} from '../data/storeData';

const QUIZ_STEPS = [
  {
    key: 'concern',
    question: 'What is your top priority for your skin & body right now?',
    options: [
      { id: 'sun', label: 'Sun Protection & Pigmentation', sub: 'Prevent dark spots & blue-light aging' },
      { id: 'lines', label: 'Fine Lines & Loss of Firmness', sub: 'Restore bounce, hydration & glow' },
      { id: 'holistic', label: 'Hormonal Balance, Hair & Radiance', sub: 'Care for skin + scalp from inside out' },
    ],
  },
  {
    key: 'lifestyle',
    question: 'How does your typical weekday look?',
    options: [
      { id: 'outdoors', label: 'Outdoors, Commuting or Humid Climate', sub: 'Needs sweat-resistant SPF 70 shield' },
      { id: 'screens', label: 'Indoors on Laptop & Mobile Screens', sub: 'Needs blue-light & antioxidant defense' },
      { id: 'busy', label: 'Zero Time for a 10-Step Routine', sub: 'Needs a fast 3-step morning ritual' },
    ],
  },
];

export default function HomePage({
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onQuickView,
  onReadBlog,
  onAddBundle,
}) {
  const [spirulinaTab, setSpirulinaTab] = useState('topical');
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const bestsellers = ['sunsafe', 'neverage', 'reviva', 'balanceher']
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  const handleQuizOption = (optionId) => {
    const key = QUIZ_STEPS[quizStep].key;
    const nextAnswers = { ...quizAnswers, [key]: optionId };
    setQuizAnswers(nextAnswers);
    setQuizStep((s) => s + 1);
  };

  const getQuizRecommendation = () => {
    if (quizAnswers.concern === 'holistic') {
      return {
        title: 'Your 360° Inside-Out Radiance Ritual',
        desc: 'Pairs gentle amino cleansing and SPF 70 blue-spirulina shielding with oral BalanceHer support.',
        items: ['cleanso', 'sunsafe', 'balanceher'],
      };
    }
    if (quizAnswers.concern === 'lines') {
      return {
        title: 'Your 40+ Firmness & Cellular Renewal Ritual',
        desc: 'Targets fine lines and barrier dryness with deep-delivery NeverAge peptides locked in by SunSafe SPF 70.',
        items: ['cleanso', 'neverage', 'sunsafe'],
      };
    }
    return {
      title: 'Your Daily Photoaging & Blue-Light Defense Ritual',
      desc: 'Stops UV and screen-triggered pigmentation while keeping mature skin supple and calm all day.',
      items: ['cleanso', 'sunsafe', 'retouch'],
    };
  };

  const quizDone = quizStep >= QUIZ_STEPS.length;
  const recommendation = getQuizRecommendation();
  const recommendedProducts = recommendation.items
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  const handleCategoryClick = (catId) => {
    if (catId === 'skin') {
      onNavigate('skin');
    } else if (catId === 'hair') {
      onQuickView(PRODUCTS.find((p) => p.id === 'reviva'));
    } else {
      onQuickView(PRODUCTS.find((p) => p.id === 'balanceher'));
    }
  };

  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <div className="overflow-x-hidden">
      {/* 1. CINEMATIC HIGH-CONTRAST HERO */}
      <section className="relative bg-[#071D2B] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="./images/hero-luxury.jpg"
            alt="Ayurvedic saffron, botanical herbs and blue spirulina serum dropper"
            className="w-full h-full object-cover object-center opacity-95"
          />
          {/* Protective directional gradient guarantees effortless contrast on left text */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#041524]/95 via-[#041524]/75 to-[#041524]/15" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs uppercase tracking-[0.18em] text-[#FDE68A] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              AYUSH Licensed • COSMOS &amp; ECOCERT Botanicals
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-semibold leading-[1.06] tracking-tight text-white">
              Your skin remembers balance.{' '}
              <span className="italic font-normal text-[#94CCDF]">We simply remind it.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Clean, dermatologically reviewed Ayurvedic skincare, haircare, and wellness supplements crafted specifically for women in their 40s and beyond—powered by Nano Blue Spirulina and plant stem cells.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('skin')}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#DA9100] hover:bg-[#C58300] text-white font-semibold text-sm tracking-wide shadow-lg shadow-black/25 luxury-transition cursor-pointer"
              >
                Shop Skin Care
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#ritual-quiz"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold text-sm tracking-wide luxury-transition"
              >
                Take 30-Sec Ritual Quiz
              </a>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#DA9100]" />
                Zero White-Cast Nano SPF 70
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#DA9100]" />
                360° Inside + Outside Care
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#DA9100]" />
                Made in India
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INGREDIENT PROMISE MARQUEE */}
      <div className="bg-[#034079] text-[#FFEEE1] py-3.5 border-y border-[#94CCDF]/20 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 text-xs sm:text-sm font-medium tracking-wider uppercase">
          {[...INGREDIENT_PROMISES, ...INGREDIENT_PROMISES].map((item, i) => (
            <span key={i} className="flex items-center gap-3 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DA9100]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 3. CARE CATEGORIES (ALL 3 CARDS WITH WORKING BUTTONS) */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA9100]">
              Fabulous40sPlus Care
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#034079]">
              Clean, Effective, and Science-Backed Beauty
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Every category pairs traditional forest-sourced botanicals with targeted nanotechnology—built for changing skin, hair density, and hormonal wellness after 40.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('skin')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#034079] hover:text-[#DA9100] cursor-pointer shrink-0"
          >
            View All Skin Care <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl luxury-transition flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F0F5FA] relative">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 luxury-transition"
                />
                <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs text-[#034079] text-xs font-bold px-3 py-1 rounded-full shadow-xs">
                  {cat.count}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-2xl font-semibold text-[#034079]">{cat.title}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{cat.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCategoryClick(cat.id)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#034079] hover:bg-[#DA9100] text-white text-sm font-semibold luxury-transition cursor-pointer"
                >
                  {cat.cta}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. INTERACTIVE "INSIDE + OUTSIDE" 360° SPIRULINA SCIENCE EXPLORER */}
      <section id="spirulina-science" className="bg-[#143D4B] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#94CCDF]">
              <FlaskConical className="w-4 h-4" />
              360° Integrative Skin Wellness
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
              Clinically Backed, Holistic Skin Nourishment.
            </h2>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Real radiance after 40 starts from within and shows on the surface. Toggle below to explore how our dual Spirulina system shields and repairs simultaneously:
            </p>

            {/* Interactive Mode Toggle */}
            <div className="inline-flex p-1.5 rounded-full bg-white/10 border border-white/15">
              <button
                type="button"
                onClick={() => setSpirulinaTab('topical')}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  spirulinaTab === 'topical'
                    ? 'bg-[#DA9100] text-white shadow-sm'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                Outside: Blue Spirulina
              </button>
              <button
                type="button"
                onClick={() => setSpirulinaTab('oral')}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  spirulinaTab === 'oral'
                    ? 'bg-[#DA9100] text-white shadow-sm'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                Inside: Green Spirulina
              </button>
            </div>

            {spirulinaTab === 'topical' ? (
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-3">
                <h3 className="text-2xl font-semibold text-[#94CCDF]">
                  Topical Phycocyanin (80% Bio-Active)
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Found in flagship <strong>SunSafe Daily Shield SPF 70</strong>. Acts as a cellular antioxidant umbrella—neutralizing digital blue light, calming sun-triggered redness, and supporting natural DNA repair without clogging pores.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('sunsafe')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#FDE68A] hover:underline cursor-pointer pt-1"
                >
                  Inspect SunSafe SPF 70 Formula <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-3">
                <h3 className="text-2xl font-semibold text-[#94CCDF]">
                  Oral Protein, Iron &amp; Chlorophyll Complex
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Delivered through daily wellness capsules like <strong>BalanceHer</strong>. Replenishes amino acids, supports gut-skin calmness, and stabilizes perimenopausal energy dips that otherwise show up as dullness.
                </p>
                <button
                  type="button"
                  onClick={() => onQuickView(PRODUCTS.find((p) => p.id === 'balanceher'))}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#FDE68A] hover:underline cursor-pointer pt-1"
                >
                  Explore BalanceHer Capsules <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-[#0D2C36]">
              <img
                src="./images/spirulina.png"
                alt="Blue Spirulina topical and oral skin wellness"
                className="w-full h-auto object-cover"
              />
              <div className="p-4 bg-[#0B2630]/90 flex items-center justify-between text-xs text-[#94CCDF] tracking-wider uppercase font-semibold">
                <span>Blue Spirulina (Topical) + Green Spirulina (Oral)</span>
                <span className="text-[#FDE68A]">360° Skin Wellness</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE 30-SECOND "40+ RITUAL FINDER" QUIZ */}
      <section id="ritual-quiz" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl border border-[#034079]/15 shadow-lg overflow-hidden">
          <div className="bg-[#F0F5FA] px-6 sm:px-10 py-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA9100]">
                Personalized Concierge
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#034079]">
                30-Second 40+ Ritual Finder
              </h2>
            </div>
            {quizDone ? (
              <button
                type="button"
                onClick={() => {
                  setQuizStep(0);
                  setQuizAnswers({});
                }}
                className="text-xs font-semibold text-[#034079] underline cursor-pointer self-start sm:self-center"
              >
                Retake Quiz
              </button>
            ) : (
              <span className="text-xs font-semibold bg-[#034079] text-white px-3 py-1 rounded-full self-start sm:self-center">
                Step {quizStep + 1} of {QUIZ_STEPS.length}
              </span>
            )}
          </div>

          <div className="p-6 sm:p-10">
            {!quizDone ? (
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-slate-900">
                  {QUIZ_STEPS[quizStep].question}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {QUIZ_STEPS[quizStep].options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleQuizOption(opt.id)}
                      className="text-left p-5 rounded-2xl border-2 border-slate-200 hover:border-[#034079] hover:bg-[#F0F5FA]/60 transition-all cursor-pointer group"
                    >
                      <p className="font-semibold text-[#034079] group-hover:text-[#DA9100] text-base">
                        {opt.label}
                      </p>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{opt.sub}</p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full mb-2">
                      Your Tailored Routine
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-[#034079]">
                      {recommendation.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">{recommendation.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddBundle(recommendedProducts)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#DA9100] hover:bg-[#C58300] text-white font-semibold text-sm shadow-md cursor-pointer shrink-0"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Add Complete Ritual to Bag
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {recommendedProducts.map((prod, idx) => (
                    <div
                      key={prod.id}
                      className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#FAF8F5] border border-slate-200"
                    >
                      <img
                        src={prod.image}
                        alt={prod.shortName}
                        className="w-16 h-16 rounded-xl object-cover shrink-0 bg-white"
                      />
                      <div className="min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#DA9100]">
                          Step {idx + 1}
                        </span>
                        <p className="font-semibold text-sm text-[#034079] truncate">
                          {prod.shortName}
                        </p>
                        <p className="text-xs text-slate-600">₹{prod.price.toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. OUR BESTSELLERS (TRANSPARENT PRICES, ZERO FAKE CLUTTER) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA9100]">
              Trusted, Loved &amp; Recommended
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#034079] mt-1">
              Our 40+ Bestsellers
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('skin')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#034079] hover:text-[#DA9100] cursor-pointer"
          >
            Browse Skin Care Collection <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((prod) => {
            const saved = wishlistIds.includes(prod.id);
            return (
              <div
                key={prod.id}
                className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl luxury-transition flex flex-col"
              >
                <div className="relative aspect-square bg-[#F0F5FA] overflow-hidden">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    onClick={() => (prod.id === 'sunsafe' ? onNavigate('sunsafe') : onQuickView(prod))}
                    className="w-full h-full object-cover group-hover:scale-105 luxury-transition cursor-pointer"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-white/95 text-[#034079] text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                    {prod.badge}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(prod.id)}
                    aria-label={`Save ${prod.shortName} to Wishlist`}
                    className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center shadow-xs transition-colors cursor-pointer ${
                      saved ? 'bg-[#DA9100] text-white' : 'bg-white/95 text-slate-600 hover:text-[#034079]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                      <span>{prod.size}</span>
                      <span className="inline-flex items-center gap-1 text-[#DA9100] font-semibold">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {prod.rating.toFixed(1)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => (prod.id === 'sunsafe' ? onNavigate('sunsafe') : onQuickView(prod))}
                      className="text-left font-semibold text-lg text-[#034079] hover:text-[#DA9100] transition-colors cursor-pointer"
                    >
                      {prod.name}
                    </button>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{prod.shortDesc}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-bold text-[#034079]">
                        ₹{prod.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        ₹{prod.mrp.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => onAddToCart(prod, 1, false)}
                        className="flex-1 py-2.5 px-4 rounded-full bg-[#034079] hover:bg-[#022B54] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Add to Bag
                      </button>
                      <button
                        type="button"
                        onClick={() => (prod.id === 'sunsafe' ? onNavigate('sunsafe') : onQuickView(prod))}
                        className="py-2.5 px-3.5 rounded-full border border-slate-300 hover:border-[#034079] text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. "GRACE IN EVERY LINE" EDITORIAL + SKU-SPECIFIC TESTIMONIALS */}
      <section className="bg-[#F0F5FA] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-xl bg-[#034079]">
              <img
                src="./images/blog-2.webp"
                alt="Grace in Every Line - Skincare for Women Over 40"
                className="w-full h-[380px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#034079]/95 via-[#034079]/35 to-transparent flex flex-col justify-end p-7 text-white">
                <span className="text-xs uppercase tracking-[0.2em] text-[#FDE68A] font-semibold">
                  Our Philosophy
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold mt-1">
                  Grace in Every Line. Strength in Every Glow.
                </h2>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA9100]">
                  Good Words
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold text-[#034079]">
                  Real Stories From Women 40+
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                  }
                  aria-label="Previous Testimonial"
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#034079] hover:bg-[#034079] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)}
                  aria-label="Next Testimonial"
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#034079] hover:bg-[#034079] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-7 sm:p-9 border border-[#DA9100]/25 shadow-sm space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex gap-1 text-[#DA9100]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#034079] bg-[#F0F5FA] px-3 py-1 rounded-full">
                  Reviewed: {activeTestimonial.product}
                </span>
              </div>

              <p className="text-lg sm:text-xl font-editorial italic text-slate-800 leading-relaxed">
                “{activeTestimonial.quote}”
              </p>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-[#034079]">{activeTestimonial.name}</p>
                  <p className="text-xs text-slate-500">{activeTestimonial.age}</p>
                </div>
                <div className="flex gap-1.5">
                  {TESTIMONIALS.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setTestimonialIdx(i)}
                      aria-label={`Testimonial ${i + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        i === testimonialIdx ? 'w-6 bg-[#034079]' : 'w-2 bg-slate-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Radiance Shield Ritual Callout */}
            <div className="bg-[#034079] text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#FDE68A] font-semibold">
                  Complete Morning System • Save ₹248
                </p>
                <p className="font-semibold text-base mt-0.5">{COMBO_BUNDLE.name}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onAddBundle(
                    ['cleanso', 'neverage', 'sunsafe'].map((id) =>
                      PRODUCTS.find((p) => p.id === id)
                    )
                  )
                }
                className="px-5 py-2.5 rounded-full bg-[#DA9100] hover:bg-[#C58300] text-white text-xs font-semibold cursor-pointer shrink-0"
              >
                Add Ritual — ₹{COMBO_BUNDLE.price.toLocaleString('en-IN')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. WHAT MAKES US UNIQUE (EQUAL-HEIGHT CARDS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA9100]">
            The Formulation Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#034079]">
            What Makes Us Unique?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {UNIQUE_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="bg-[#034079] text-white rounded-3xl p-6 flex flex-col justify-between border border-[#94CCDF]/20 shadow-md"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-[#FDE68A] flex items-center justify-center">
                  {idx % 2 === 0 ? <Award className="w-5 h-5" /> : <Leaf className="w-5 h-5" />}
                </div>
                <span className="block text-[11px] uppercase tracking-[0.16em] text-[#94CCDF] font-semibold">
                  {pillar.subtitle}
                </span>
                <h3 className="text-2xl font-semibold leading-snug">{pillar.title}</h3>
                <p className="text-sm text-slate-200 leading-relaxed">{pillar.desc}</p>
              </div>
              <div className="pt-5 mt-5 border-t border-white/10 flex items-center gap-2 text-xs text-[#FDE68A] font-medium">
                <ShieldCheck className="w-4 h-4" />
                Verified Clean Standard
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. OUR LATEST NEWS (UNIQUE SUMMARIES PER ARTICLE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA9100]">
              Editorial Journal
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#034079]">
              Our Latest Wellness Guides
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.title}
              className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg luxury-transition flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3.5 left-3.5 bg-[#143D4B] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  Journal
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs text-slate-500 mb-2">
                    {post.date} • {post.readTime}
                  </p>
                  <h3 className="text-xl font-semibold text-[#034079] leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{post.excerpt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onReadBlog(post)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#DA9100] hover:text-[#034079] cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Read Article »
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
