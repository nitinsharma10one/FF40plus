import React, { useState, useEffect } from 'react';
import {
  Star,
  Heart,
  ShoppingBag,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Sparkles,
  ShieldCheck,
  Plus,
  Minus,
  FlaskConical,
} from 'lucide-react';
import { PRODUCTS } from '../data/storeData';

export default function SunSafeProductPage({
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onAddBundle,
}) {
  const product = PRODUCTS.find((p) => p.id === 'sunsafe');
  const cleanso = PRODUCTS.find((p) => p.id === 'cleanso');
  const neverage = PRODUCTS.find((p) => p.id === 'neverage');

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [purchaseMode, setPurchaseMode] = useState('onetime'); // 'onetime' | 'subscribe'
  const [quantity, setQuantity] = useState(1);
  const [activeIngredientIdx, setActiveIngredientIdx] = useState(0);
  const [openAccordion, setOpenAccordion] = useState('benefits');
  const [showStickyBar, setShowStickyBar] = useState(false);

  const isSaved = wishlistIds.includes(product.id);
  const unitPrice = purchaseMode === 'subscribe' ? Math.round(product.price * 0.85) : product.price;
  const activeIngredient = product.ingredientsDecoded[activeIngredientIdx];

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 560);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const accordions = [
    {
      id: 'benefits',
      title: '7 Key Benefits for 40+ Skin',
      content: (
        <ul className="space-y-2 text-sm text-slate-600">
          {product.benefits.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#DA9100] shrink-0 mt-0.5" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'usage',
      title: 'How to Apply & Layer',
      content: <p className="text-sm text-slate-600 leading-relaxed">{product.usage}</p>,
    },
    {
      id: 'ingredients',
      title: 'Full Transparent Ingredient List',
      content: <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{product.fullIngredients}</p>,
    },
    {
      id: 'faq',
      title: 'Frequently Asked Questions',
      content: (
        <div className="space-y-4">
          {product.faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-slate-100 pb-3 last:border-b-0 last:pb-0">
              <p className="font-semibold text-sm text-[#034079]">{faq.q}</p>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="pb-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="text-xs uppercase tracking-[0.16em] text-slate-500 font-semibold flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => onNavigate('home')} className="hover:text-[#034079] cursor-pointer">
            Home
          </button>
          <span>/</span>
          <button type="button" onClick={() => onNavigate('skin')} className="hover:text-[#034079] cursor-pointer">
            Skin Care
          </button>
          <span>/</span>
          <span className="text-[#034079]">{product.name}</span>
        </div>
      </div>

      {/* Main Product Hero Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: 5-Angle Real Gallery */}
        <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-28">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-[#F0F5FA] border border-slate-200 shadow-sm group">
            <img
              src={product.gallery[activeImageIdx]}
              alt={`${product.name} angle ${activeImageIdx + 1}`}
              className="w-full h-full object-cover group-hover:scale-105 luxury-transition"
            />
            <span className="absolute top-4 left-4 bg-[#034079] text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm">
              80% Blue Spirulina • SPF 70
            </span>
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label="Save to Wishlist"
              className={`absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center shadow-sm cursor-pointer transition-colors ${
                isSaved ? 'bg-[#DA9100] text-white' : 'bg-white/95 text-slate-700 hover:text-[#034079]'
              }`}
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>

          <div className="grid grid-cols-5 gap-3">
            {product.gallery.map((imgUrl, idx) => (
              <button
                key={imgUrl}
                type="button"
                onClick={() => setActiveImageIdx(idx)}
                className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all cursor-pointer bg-white ${
                  activeImageIdx === idx
                    ? 'border-[#034079] ring-2 ring-[#034079]/20'
                    : 'border-slate-200 opacity-75 hover:opacity-100'
                }`}
              >
                <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Digital Dermatologist Purchase & Info Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#DA9100] bg-[#DA9100]/10 px-3 py-1 rounded-full">
                <Star className="w-3.5 h-3.5 fill-current" />
                5.0 ({product.reviewCount} Verified Reviews)
              </span>
              <span className="text-xs font-semibold text-[#143D4B] bg-[#F0F5FA] px-3 py-1 rounded-full">
                Net Weight: {product.size}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-semibold text-[#034079] leading-tight">
              {product.name}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{product.tagline}</p>
          </div>

          {/* Highlight Pills (All Typos Fixed!) */}
          <div className="grid grid-cols-2 gap-2.5">
            {product.highlights.map((h) => (
              <div
                key={h}
                className="flex items-center gap-2 bg-white border border-slate-200/80 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#034079]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#DA9100] shrink-0" />
                <span>{h}</span>
              </div>
            ))}
          </div>

          {/* Purchase Mode Selector: One-Time vs Auto-Replenish */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Choose Purchase Option
            </label>

            <button
              type="button"
              onClick={() => setPurchaseMode('onetime')}
              className={`w-full text-left p-4 rounded-2xl border-2 flex items-center justify-between transition-all cursor-pointer ${
                purchaseMode === 'onetime'
                  ? 'border-[#034079] bg-[#F0F5FA]/70'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    purchaseMode === 'onetime' ? 'border-[#034079]' : 'border-slate-300'
                  }`}
                >
                  {purchaseMode === 'onetime' && <span className="w-2 h-2 rounded-full bg-[#034079]" />}
                </span>
                <div>
                  <p className="font-semibold text-sm text-[#034079]">One-Time Purchase</p>
                  <p className="text-xs text-slate-500">Standard single 50 ml bottle</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-[#034079]">₹{product.price}</span>
                <span className="block text-xs text-slate-400 line-through">₹{product.mrp}</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPurchaseMode('subscribe')}
              className={`w-full text-left p-4 rounded-2xl border-2 flex items-center justify-between transition-all cursor-pointer ${
                purchaseMode === 'subscribe'
                  ? 'border-[#DA9100] bg-[#FEF9EC]'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    purchaseMode === 'subscribe' ? 'border-[#DA9100]' : 'border-slate-300'
                  }`}
                >
                  {purchaseMode === 'subscribe' && <span className="w-2 h-2 rounded-full bg-[#DA9100]" />}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm text-[#034079]">Auto-Replenish Every 45 Days</p>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#DA9100] text-white px-2 py-0.5 rounded-full">
                      Save 15%
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">Never run out of UV defense • Pause or skip anytime</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-[#034079]">
                  ₹{Math.round(product.price * 0.85)}
                </span>
                <span className="block text-xs text-slate-400 line-through">₹{product.price}</span>
              </div>
            </button>
          </div>

          {/* Quantity + Primary Add to Bag + WhatsApp Concierge */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-slate-300 rounded-full bg-white h-13 px-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[#034079] hover:bg-[#F0F5FA] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-semibold text-sm">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[#034079] hover:bg-[#F0F5FA] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onAddToCart(product, quantity, purchaseMode === 'subscribe')}
                className="flex-1 h-13 rounded-full bg-[#034079] hover:bg-[#022B54] text-white font-semibold text-sm inline-flex items-center justify-center gap-2.5 shadow-lg shadow-[#034079]/20 cursor-pointer transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Bag — ₹{(unitPrice * quantity).toLocaleString('en-IN')}
              </button>
            </div>

            <a
              href="https://wa.me/919010744779"
              target="_blank"
              rel="noreferrer"
              className="w-full h-11 rounded-full border border-[#034079]/25 bg-white hover:bg-[#F0F5FA] text-[#034079] font-semibold text-xs inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#DA9100]" />
              Have sensitive skin? Ask our Ayurvedic Advisor on WhatsApp
            </a>
          </div>

          {/* Discreet Trust Signals */}
          <div className="bg-[#F0F5FA] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#034079] font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#DA9100]" />
              AYUSH Licensed
            </span>
            <span>•</span>
            <span>Dermatologically Reviewed</span>
            <span>•</span>
            <span>Free Express Delivery &gt; ₹2,499</span>
          </div>

          {/* Tactile Performance Bars */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3.5">
            <h3 className="text-lg font-semibold text-[#034079]">Clinical &amp; Finish Profile</h3>
            {product.performance.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <span>{metric.label}</span>
                  <span className="font-semibold text-[#034079]">{metric.score}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#034079] to-[#DA9100]"
                    style={{ width: `${metric.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive "Decode the Science" Ingredient Explorer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-[#143D4B] text-white rounded-3xl p-7 sm:p-12 shadow-xl">
          <div className="max-w-2xl space-y-2 mb-8">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#94CCDF]">
              <FlaskConical className="w-4 h-4" />
              Ingredient Transparency
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold">
              Decode the Science Behind SunSafe
            </h2>
            <p className="text-sm text-slate-200">
              Tap any bio-active below to see why it is included specifically for 40+ skin.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-wrap gap-3">
              {product.ingredientsDecoded.map((ing, idx) => (
                <button
                  key={ing.name}
                  type="button"
                  onClick={() => setActiveIngredientIdx(idx)}
                  className={`px-4 py-3 rounded-2xl text-left border transition-all cursor-pointer ${
                    activeIngredientIdx === idx
                      ? 'bg-[#DA9100] border-[#DA9100] text-white shadow-md'
                      : 'bg-white/10 border-white/15 text-slate-100 hover:bg-white/20'
                  }`}
                >
                  <p className="font-semibold text-sm">{ing.name}</p>
                  <p className="text-[11px] opacity-85">{ing.origin}</p>
                </button>
              ))}
            </div>

            <div className="lg:col-span-5 bg-white text-[#1E293B] rounded-2xl p-6 sm:p-7 space-y-3 shadow-lg">
              <span className="text-xs font-bold uppercase tracking-widest text-[#DA9100]">
                {activeIngredient.origin}
              </span>
              <h3 className="text-2xl font-semibold text-[#034079]">{activeIngredient.name}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{activeIngredient.role}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Your 40+ Morning Ritual (3-Step Cross-Sell) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA9100]">
                Higher Efficacy Together
              </span>
              <h2 className="text-3xl font-semibold text-[#034079]">
                Complete Your 40+ Morning Ritual
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onAddBundle([cleanso, neverage, product])}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#DA9100] hover:bg-[#C58300] text-white font-semibold text-sm cursor-pointer shadow-sm"
            >
              <Sparkles className="w-4 h-4" />
              Add All 3 Steps — ₹2,399 (Save ₹248)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { step: 'Step 1 • Cleanse', prod: cleanso },
              { step: 'Step 2 • Treat', prod: neverage },
              { step: 'Step 3 • Shield', prod: product },
            ].map(({ step, prod }) => (
              <div
                key={prod.id}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#FAF8F5] border border-slate-200/80"
              >
                <img
                  src={prod.image}
                  alt={prod.shortName}
                  className="w-20 h-20 rounded-xl object-cover bg-white shrink-0"
                />
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#DA9100]">
                    {step}
                  </span>
                  <h4 className="font-semibold text-sm text-[#034079]">{prod.name}</h4>
                  <p className="text-xs font-bold text-slate-700">₹{prod.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accordions & Customer Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Accordions */}
        <div className="lg:col-span-7 space-y-3">
          <h2 className="text-3xl font-semibold text-[#034079] mb-4">
            Formula Details &amp; Questions
          </h2>
          {accordions.map((acc) => {
            const isOpen = openAccordion === acc.id;
            return (
              <div
                key={acc.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left font-semibold text-[#034079] cursor-pointer"
                >
                  <span>{acc.title}</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && <div className="px-6 pb-5 pt-1 border-t border-slate-100">{acc.content}</div>}
              </div>
            );
          })}
        </div>

        {/* Verified Reviews */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-semibold text-[#034079]">Verified Reviews</h2>
            <span className="text-sm font-bold text-[#DA9100] flex items-center gap-1">
              <Star className="w-4 h-4 fill-current" /> 5.0 / 5
            </span>
          </div>

          <div className="space-y-4">
            {product.reviews.map((rev, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-[#DA9100]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-slate-400">{rev.date}</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">“{rev.text}”</p>
                <p className="text-xs font-semibold text-[#034079]">
                  {rev.author} <span className="text-slate-400 font-normal">• {rev.age}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Add-to-Bag Bar on Scroll */}
      {showStickyBar && (
        <div className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] py-3 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={product.image}
                alt={product.shortName}
                className="w-11 h-11 rounded-xl object-cover shrink-0 hidden sm:block"
              />
              <div className="min-w-0">
                <p className="font-semibold text-sm text-[#034079] truncate sm:hidden">{product.shortName} SPF 70</p>
                <p className="font-semibold text-sm text-[#034079] truncate hidden sm:block">{product.name}</p>
                <p className="text-xs text-slate-500">
                  ₹{unitPrice} • {purchaseMode === 'subscribe' ? 'Auto-Replenish (15% Off)' : product.size}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onAddToCart(product, 1, purchaseMode === 'subscribe')}
              className="px-6 py-3 rounded-full bg-[#034079] hover:bg-[#DA9100] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0"
            >
              Add to Bag — ₹{unitPrice}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
