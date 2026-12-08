import React, { useState, useMemo } from 'react';
import {
  Heart,
  Star,
  Sparkles,
  ArrowRight,
  SlidersHorizontal,
  CheckCircle2,
  ShoppingBag,
} from 'lucide-react';
import { PRODUCTS, COMBO_BUNDLE } from '../data/storeData';

const CONCERNS = [
  'All Skin Care',
  'Sun & Blue-Light Defense',
  'Anti-Aging & Firmness',
  'Purifying Cleanser',
  'Primer & Glow',
];

export default function SkinCollectionPage({
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onQuickView,
  onAddBundle,
}) {
  const [selectedConcern, setSelectedConcern] = useState('All Skin Care');
  const [sortBy, setSortBy] = useState('featured');

  const skinProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => p.category === 'skin');
    if (selectedConcern !== 'All Skin Care') {
      list = list.filter((p) => p.concern === selectedConcern);
    }
    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedConcern, sortBy]);

  return (
    <div>
      {/* Editorial Collection Banner */}
      <section className="bg-gradient-to-br from-[#034079] via-[#0B3963] to-[#143D4B] text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs text-[#94CCDF] uppercase tracking-[0.18em] font-semibold mb-4 flex items-center gap-2">
            <button type="button" onClick={() => onNavigate('home')} className="hover:text-white cursor-pointer">
              Home
            </button>
            <span>/</span>
            <span className="text-[#FDE68A]">Skin Care Collection</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">
                40+ Skin Care Collection
              </h1>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                Designed specifically for mature skin experiencing collagen slowdown, sun-triggered pigmentation, and barrier dryness. Every formula pairs soothing Ayurvedic extracts with targeted nano-peptides—with transparent pricing and zero heavy cast.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-xs text-[#FFEEE1]">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#DA9100]" />
                  AYUSH Licensed Formulations
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#DA9100]" />
                  COSMOS &amp; ECOCERT Botanicals
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#DA9100]" />
                  Free Express Delivery over ₹2,499
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 flex items-center gap-4">
              <img
                src="./images/sunsafe-1.jpg"
                alt="SunSafe SPF 70"
                className="w-20 h-20 rounded-xl object-cover shrink-0 bg-white"
              />
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#FDE68A]">
                  Collection Hero
                </span>
                <p className="font-semibold text-base leading-snug">SunSafe Daily Shield SPF 70</p>
                <button
                  type="button"
                  onClick={() => onNavigate('sunsafe')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#94CCDF] hover:text-white cursor-pointer"
                >
                  Open Full Formula Page <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Sort Toolbar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 mr-2">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Concern:
            </span>
            {CONCERNS.map((concern) => (
              <button
                key={concern}
                type="button"
                onClick={() => setSelectedConcern(concern)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedConcern === concern
                    ? 'bg-[#034079] text-white shadow-xs'
                    : 'bg-[#F0F5FA] text-slate-700 hover:bg-slate-200'
                }`}
              >
                {concern}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 self-end lg:self-center">
            <span className="text-xs text-slate-500">
              {skinProducts.length} {skinProducts.length === 1 ? 'product' : 'products'}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="text-xs font-semibold text-[#034079] bg-[#F0F5FA] border border-slate-200 rounded-xl px-3 py-2 focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      {/* Collection Product Grid (Prices Always Visible!) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {skinProducts.map((prod) => {
            const saved = wishlistIds.includes(prod.id);
            const isFlagship = prod.id === 'sunsafe';
            return (
              <div
                key={prod.id}
                className={`group bg-white rounded-3xl overflow-hidden border transition-all flex flex-col ${
                  isFlagship
                    ? 'border-[#DA9100]/60 shadow-md ring-1 ring-[#DA9100]/20'
                    : 'border-slate-200/80 shadow-xs hover:shadow-xl'
                }`}
              >
                <div className="relative aspect-square bg-[#F0F5FA] overflow-hidden">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    onClick={() => (isFlagship ? onNavigate('sunsafe') : onQuickView(prod))}
                    className="w-full h-full object-cover group-hover:scale-105 luxury-transition cursor-pointer"
                  />
                  <span
                    className={`absolute top-3.5 left-3.5 text-[11px] font-bold px-3 py-1 rounded-full shadow-xs ${
                      isFlagship ? 'bg-[#DA9100] text-white' : 'bg-white/95 text-[#034079]'
                    }`}
                  >
                    {prod.badge}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(prod.id)}
                    aria-label={`Save ${prod.shortName} to wishlist`}
                    className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center shadow-xs transition-colors cursor-pointer ${
                      saved ? 'bg-[#DA9100] text-white' : 'bg-white/95 text-slate-600 hover:text-[#034079]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{prod.concern}</span>
                      <span className="inline-flex items-center gap-1 text-[#DA9100] font-semibold">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {prod.rating.toFixed(1)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => (isFlagship ? onNavigate('sunsafe') : onQuickView(prod))}
                      className="text-left font-semibold text-xl text-[#034079] hover:text-[#DA9100] transition-colors cursor-pointer leading-snug"
                    >
                      {prod.name}
                    </button>

                    <p className="text-xs text-slate-500 font-medium">{prod.size}</p>
                    <p className="text-xs text-slate-600 leading-relaxed pt-1">{prod.shortDesc}</p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-slate-100">
                    {/* Visible Price Row (fixing hidden prices on live site) */}
                    <div className="flex items-baseline justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-bold text-[#034079]">
                          ₹{prod.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          ₹{prod.mrp.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        Save ₹{(prod.mrp - prod.price).toLocaleString('en-IN')}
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
                        onClick={() => (isFlagship ? onNavigate('sunsafe') : onQuickView(prod))}
                        className={`py-2.5 px-3.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          isFlagship
                            ? 'bg-[#F0F5FA] text-[#034079] hover:bg-[#DA9100] hover:text-white'
                            : 'border border-slate-300 text-slate-700 hover:border-[#034079]'
                        }`}
                      >
                        {isFlagship ? 'Full Page' : 'Quick View'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Complete Radiance Shield Ritual Bundle (Accurate Items Checklist) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-[#034079] to-[#143D4B] text-white rounded-3xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-lg">
          <div className="lg:col-span-8 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#FDE68A] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Complete 3-Step Morning System
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold">{COMBO_BUNDLE.name}</h2>
            <p className="text-sm text-slate-200 max-w-2xl">
              Not sure where to begin? Pair our gentle barrier cleanser, deep-renewal peptide serum, and SPF 70 blue-spirulina shield together—with instant savings and fast India shipping.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              {COMBO_BUNDLE.itemsIncluded.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 text-xs bg-white/10 border border-white/15 px-3 py-1.5 rounded-full text-[#FFEEE1]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#DA9100]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-4">
            <div className="flex items-baseline justify-between">
              <div>
                <p className="text-xs text-slate-300">Bundle Price</p>
                <p className="text-3xl font-bold text-white">
                  ₹{COMBO_BUNDLE.price.toLocaleString('en-IN')}
                </p>
              </div>
              <span className="text-xs font-semibold bg-[#DA9100] text-white px-3 py-1 rounded-full">
                Save ₹248
              </span>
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
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#DA9100] hover:bg-[#C58300] text-white font-semibold text-sm cursor-pointer shadow-md"
            >
              <ShoppingBag className="w-4 h-4" />
              Add 3-Step Ritual to Bag
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
