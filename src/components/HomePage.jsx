import React, { useState } from 'react';
import {
  ArrowRight,
  Sparkles,
  Heart,
  Star,
  CheckCircle2,
  FlaskConical,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  BookOpen,
  MessageCircle,
  Clock,
  Users,
} from 'lucide-react';
import {
  PRODUCTS,
  CATEGORIES,
  CRAFT_STRIP,
  PROOF_PILLARS,
  BUYER_DOUBTS,
  TESTIMONIALS,
  BLOG_POSTS,
} from '../data/storeData';

const CONCERN_OPTIONS = [
  {
    id: 'sunsafe',
    label: 'Sun sensitivity & lingering dark marks',
    sub: 'Skin reacts faster or holds onto spots longer',
  },
  {
    id: 'neverage',
    label: 'Sudden shifts in firmness & texture',
    sub: 'Familiar moisturizers no longer feel enough',
  },
  {
    id: 'reviva',
    label: 'Hair dryness, coarseness, or shedding',
    sub: 'Usual shampoo suddenly stopped keeping up',
  },
  {
    id: 'balanceher',
    label: 'Active perimenopause & gut transitions',
    sub: 'Hot flashes, sleep, mood, or midlife shifts',
  },
];

const READINESS_OPTIONS = [
  {
    id: 'needs_one',
    label: 'My old routine stopped keeping up—I want 1 focused starting point',
    sub: 'Match me to the single product that fits today',
  },
  {
    id: 'happy_home',
    label: 'My home remedies or current bottles are still working fine',
    sub: 'Just exploring for later',
  },
  {
    id: 'seeing_doctor',
    label: 'I’m already on dermatologist/doctor care (GFC, minoxidil, iron)',
    sub: 'Not sure if adding something new makes sense',
  },
];

export default function HomePage({
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onQuickView,
  onReadBlog,
}) {
  const [spirulinaTab, setSpirulinaTab] = useState('topical');
  const [finderStep, setFinderStep] = useState(0);
  const [selectedConcern, setSelectedConcern] = useState(null);
  const [readiness, setReadiness] = useState(null);
  const [openDoubtIdx, setOpenDoubtIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const bestsellers = ['sunsafe', 'neverage', 'reviva', 'balanceher']
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  const matchedProduct = PRODUCTS.find((p) => p.id === selectedConcern) || PRODUCTS[0];
  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  const handleCategoryClick = (catId) => {
    if (catId === 'skin') {
      onNavigate('skin');
    } else if (catId === 'hair') {
      onQuickView(PRODUCTS.find((p) => p.id === 'reviva'));
    } else {
      onQuickView(PRODUCTS.find((p) => p.id === 'balanceher'));
    }
  };

  return (
    <div className="overflow-x-hidden">
      {/* 1. CINEMATIC HERO — RETIRED OLD TAGLINE, NEW BRAND STRATEGY VOICE */}
      <section className="relative bg-[#071D2B] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="./images/hero-luxury.jpg"
            alt="Ayurvedic saffron, botanical herbs and blue spirulina extract"
            className="w-full h-full object-cover object-center opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#041524]/95 via-[#041524]/78 to-[#041524]/15" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs uppercase tracking-[0.18em] text-[#FDE68A] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Purposeful Care for a Changing Body
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-semibold leading-[1.06] tracking-tight text-white">
              Care that keeps up with you.{' '}
              <span className="italic font-normal text-[#94CCDF] block sm:inline">
                Midlife isn’t a body failing.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Your body just changed the rules. You don’t need a 10-step overhaul or five open browser tabs of conflicting advice—just stability-tested essentials and honest guidance so sudden skin and body shifts don’t slow you down.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#ritual-quiz"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#DA9100] hover:bg-[#C58300] text-white font-semibold text-sm tracking-wide shadow-lg shadow-black/25 luxury-transition"
              >
                Find Your 1 Starting Point
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => onNavigate('skin')}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold text-sm tracking-wide luxury-transition cursor-pointer"
              >
                Explore Skin Care
              </button>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#DA9100]" />
                Listening Before Recommending
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#DA9100]" />
                No Mandatory Multi-Bottle Bundles
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#DA9100]" />
                Telangana AYUSH Licensed
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND PRINCIPLES MARQUEE */}
      <div className="bg-[#034079] text-[#FFEEE1] py-3.5 border-y border-[#94CCDF]/20 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 text-xs sm:text-sm font-medium tracking-wider uppercase">
          {[...CRAFT_STRIP, ...CRAFT_STRIP].map((item, i) => (
            <span key={i} className="flex items-center gap-3 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DA9100]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 3. LISTENING-FIRST FINDER ("ONE PERSON, ONE VARIANT" — HONESTLY TELLS YOU WHEN NOT TO BUY) */}
      <section id="ritual-quiz" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="bg-white rounded-3xl border border-[#034079]/15 shadow-lg overflow-hidden">
          <div className="bg-[#F0F5FA] px-6 sm:px-10 py-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA9100]">
                Listening First • One Person, One Variant
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#034079]">
                Find What Actually Fits Today (Or Keep What Works)
              </h2>
            </div>
            {finderStep > 0 && (
              <button
                type="button"
                onClick={() => {
                  setFinderStep(0);
                  setSelectedConcern(null);
                  setReadiness(null);
                }}
                className="text-xs font-semibold text-[#034079] underline cursor-pointer self-start sm:self-center"
              >
                Start Over
              </button>
            )}
          </div>

          <div className="p-6 sm:p-10">
            {finderStep === 0 && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-semibold text-slate-900">
                    1. Which change interrupted your usual routine recently?
                  </h3>
                  <span className="text-xs font-semibold bg-[#034079] text-white px-3 py-1 rounded-full shrink-0">
                    Step 1 of 2
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {CONCERN_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setSelectedConcern(opt.id);
                        setFinderStep(1);
                      }}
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
            )}

            {finderStep === 1 && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-semibold text-slate-900">
                    2. Before we suggest anything—where are you right now?
                  </h3>
                  <span className="text-xs font-semibold bg-[#034079] text-white px-3 py-1 rounded-full shrink-0">
                    Step 2 of 2
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {READINESS_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setReadiness(opt.id);
                        setFinderStep(2);
                      }}
                      className="text-left p-5 rounded-2xl border-2 border-slate-200 hover:border-[#034079] hover:bg-[#F0F5FA]/60 transition-all cursor-pointer group"
                    >
                      <p className="font-semibold text-[#034079] group-hover:text-[#DA9100] text-sm sm:text-base">
                        {opt.label}
                      </p>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{opt.sub}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {finderStep === 2 && readiness === 'happy_home' && (
              <div className="bg-[#FAF8F5] rounded-2xl p-6 sm:p-8 border border-[#DA9100]/40 space-y-4">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#DA9100]">
                  Honest Guidance • We’ll Tell You When Not to Buy
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#034079]">
                  Keep what is already working for you!
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed max-w-2xl">
                  We respect home remedies and existing products that work. We would much rather you finish what’s on your shelf today than crowd it with another bottle. Come back only if your current routine stops keeping up.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="#real-doubts"
                    className="px-5 py-2.5 rounded-full bg-[#034079] text-white text-xs font-semibold"
                  >
                    Read Honest FAQs
                  </a>
                  <a
                    href="https://wa.me/919010744779"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#034079] text-[#034079] text-xs font-semibold"
                  >
                    <MessageCircle className="w-4 h-4 text-[#DA9100]" />
                    Ask a Quick Question Instead
                  </a>
                </div>
              </div>
            )}

            {finderStep === 2 && readiness === 'seeing_doctor' && (
              <div className="bg-[#FAF8F5] rounded-2xl p-6 sm:p-8 border border-[#034079]/25 space-y-4">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#034079]">
                  Safety First • Doctor Check Recommended
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#034079]">
                  Check with your doctor before adding anything new.
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed max-w-2xl">
                  If you are already on dermatologist procedures (like GFC, minoxidil, or iron supplementation), your safety and wallet matter more than a quick sale. Review our full ingredient list with your physician first before pairing anything new.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      matchedProduct.id === 'sunsafe'
                        ? onNavigate('sunsafe')
                        : onQuickView(matchedProduct)
                    }
                    className="px-5 py-2.5 rounded-full bg-[#034079] text-white text-xs font-semibold cursor-pointer"
                  >
                    Inspect {matchedProduct.shortName} Ingredients to Share With Doctor
                  </button>
                </div>
              </div>
            )}

            {finderStep === 2 && readiness === 'needs_one' && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#FAF8F5] rounded-2xl p-5 sm:p-7 border border-slate-200">
                <div className="md:col-span-4">
                  <img
                    src={matchedProduct.image}
                    alt={matchedProduct.name}
                    className="w-full aspect-square object-cover rounded-2xl bg-white shadow-xs"
                  />
                </div>
                <div className="md:col-span-8 space-y-3">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                    One Focused Starting Point (No Mandatory Bundle)
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#034079]">
                    {matchedProduct.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{matchedProduct.whoItsFor}</p>
                  <p className="text-xs text-slate-500 bg-white p-3 rounded-xl border border-slate-200">
                    <strong>When to skip:</strong> {matchedProduct.whoCanSkip}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onAddToCart(matchedProduct, 1, false)}
                      className="px-6 py-3 rounded-full bg-[#DA9100] hover:bg-[#C58300] text-white text-xs sm:text-sm font-semibold cursor-pointer shadow-sm"
                    >
                      Add This 1 Essential — ₹{matchedProduct.price.toLocaleString('en-IN')}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        matchedProduct.id === 'sunsafe'
                          ? onNavigate('sunsafe')
                          : onQuickView(matchedProduct)
                      }
                      className="px-5 py-3 rounded-full border border-[#034079] text-[#034079] text-xs sm:text-sm font-semibold cursor-pointer"
                    >
                      Read Full Details
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. CARE CATEGORIES */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA9100]">
              Focused Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#034079]">
              Start With One Shift, Not a Cluttered Shelf
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Every category serves a distinct purpose—combining Ayurveda-based ingredient selection with modern encapsulation so you know exactly why something belongs in your day.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('skin')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#034079] hover:text-[#DA9100] cursor-pointer shrink-0"
          >
            View Skin Care Collection <ArrowRight className="w-4 h-4" />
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

      {/* 5. BRAND STORY + PROOF THROUGH PATIENCE ("STOP TELLING WOMEN IN THEIR 40s TO FIND THEMSELVES") */}
      <section id="proof-patience" className="bg-[#034079] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#FDE68A]">
                Our Perspective
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
                Stop Telling Women in Their 40s to “Find Themselves.”
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                By 40, you aren’t lost. You are building a career, managing a home, showing up for everyone, and refusing to sit idle. What frustrates you isn’t your age—it’s when trusted routines suddenly stop keeping up, pulling you into five open browser tabs of trial-and-error.
              </p>
              <p className="text-sm sm:text-base text-[#FFEEE1] leading-relaxed">
                You don’t need another “self-discovery” lecture. We did the patient formulation work upfront—so you can skip the miracle hype and get back to the life you’re already building.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
                <img
                  src="./images/blog-2.webp"
                  alt="Stop Telling Women in Their 40s to Find Themselves"
                  className="w-full h-[340px] object-cover object-center"
                />
                <div className="p-5 bg-[#022B54] flex items-center justify-between text-xs text-[#94CCDF]">
                  <span>Formulated for stability, not loud D2C hype</span>
                  <span className="text-[#FDE68A] font-semibold">Proof Through Patience</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {PROOF_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 flex flex-col justify-between border border-white/15"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-[#FDE68A] flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-[#94CCDF] font-semibold">
                    {pillar.subtitle}
                  </span>
                  <h3 className="text-xl font-semibold leading-snug">{pillar.title}</h3>
                  <p className="text-sm text-slate-200 leading-relaxed">{pillar.desc}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/10 flex items-center gap-2 text-xs text-[#FDE68A] font-medium">
                  <ShieldCheck className="w-4 h-4" />
                  Documented Care Discipline
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLOSE THE FIVE BROWSER TABS (REAL BUYER DOUBTS ANSWERED STRAIGHT) */}
      <section id="real-doubts" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA9100]">
            Clarity Over Complexity
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#034079]">
            Close the Five Browser Tabs
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Your doubts are smart. Here are straight, honest answers to the five questions women ask us most—without any sales pressure.
          </p>
        </div>

        <div className="space-y-3">
          {BUYER_DOUBTS.map((doubt, idx) => {
            const isOpen = openDoubtIdx === idx;
            return (
              <div
                key={doubt.question}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenDoubtIdx(isOpen ? -1 : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left font-semibold text-[#034079] cursor-pointer gap-4"
                >
                  <span className="text-base sm:text-lg">{doubt.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                    {doubt.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. INSIDE + OUTSIDE CARE (EXPLORER WITH CLEAR SUITABILITY BOUNDARIES) */}
      <section id="spirulina-science" className="bg-[#143D4B] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#94CCDF]">
              <FlaskConical className="w-4 h-4" />
              External + Internal Roles Explained Plainly
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
              Know What Belongs Where—Without Taking Everything at Once.
            </h2>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Topical skincare and internal supplements serve distinct roles. You never have to take both at once—explore how each works so you can choose only what fits:
            </p>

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
                External: Blue Spirulina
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
                Internal: Targeted Supplements
              </button>
            </div>

            {spirulinaTab === 'topical' ? (
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-3">
                <h3 className="text-2xl font-semibold text-[#94CCDF]">
                  Topical Phycocyanin (Sourced Over ~1 Year)
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Used inside <strong>Daily Shield SPF 70 · SunSafe</strong> to help soothe skin that reacts faster to heat, UV, and lingering dark marks—without requiring you to replace your existing cleanser or moisturizer.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('sunsafe')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#FDE68A] hover:underline cursor-pointer pt-1"
                >
                  Inspect SunSafe Suitability &amp; Formula <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-3">
                <h3 className="text-2xl font-semibold text-[#94CCDF]">
                  4 Purpose-Built Supplements (Never Lifetime Autopilot)
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Kept intentionally to four specific roles—including <strong>Menopause 40+ · BalanceHer</strong>—only when your personal transitions call for internal support, paired with everyday food habits and a 2–3 week check-in.
                </p>
                <button
                  type="button"
                  onClick={() => onQuickView(PRODUCTS.find((p) => p.id === 'balanceher'))}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#FDE68A] hover:underline cursor-pointer pt-1"
                >
                  See Who BalanceHer Is For <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-[#0D2C36]">
              <img
                src="./images/spirulina.png"
                alt="Blue Spirulina topical and oral care"
                className="w-full h-auto object-cover"
              />
              <div className="p-4 bg-[#0B2630]/90 flex items-center justify-between text-xs text-[#94CCDF] tracking-wider uppercase font-semibold">
                <span>Ayurveda-Based Selection + Modern Encapsulation</span>
                <span className="text-[#FDE68A]">Only What Fits</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PROVEN REPEAT STAPLES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA9100]">
              Clear Roles • Transparent Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#034079] mt-1">
              Proven Everyday Essentials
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
                        Suitability
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. INDIVIDUAL CUSTOMER EXPERIENCES & FAMILY UNDERSTANDING */}
      <section className="bg-[#F0F5FA] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* For Partners & Gen Z Kids Card (Goal #5 from PDF) */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-7 sm:p-8 border border-[#034079]/15 shadow-sm space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-[#034079]/10 text-[#034079] flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#DA9100]">
                For Partners &amp; Gen Z Kids
              </span>
              <h2 className="text-3xl font-semibold text-[#034079]">
                Help Her Family Understand Without Blame
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                When sleep, temperature, or mood shifts during perimenopause, she shouldn’t have to carry that invisible load alone. We share warm, everyday guides that help husbands, daughters, and sons separate who she is from shifting body chemistry.
              </p>
              <button
                type="button"
                onClick={() => onReadBlog(BLOG_POSTS[2])}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#034079] hover:text-[#DA9100] cursor-pointer pt-1"
              >
                <BookOpen className="w-4 h-4" />
                Read Family Guide »
              </button>
            </div>
          </div>

          {/* Individual Experiences Carousel */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA9100]">
                  Individual Experiences (Results Vary)
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold text-[#034079]">
                  Real Conversations, Real Feedback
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
                  {activeTestimonial.product}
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
          </div>
        </div>
      </section>

      {/* 10. EDITORIAL JOURNAL (ONE REAL QUESTION AT A TIME) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-6">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA9100]">
            Plain-English Answers
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#034079]">
            One Question at a Time
          </h2>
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
                  {post.tag}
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
