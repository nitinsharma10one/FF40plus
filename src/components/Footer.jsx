import React from 'react';
import { ShieldCheck, Truck, RotateCcw, Mail, MessageCircle, Award } from 'lucide-react';

export default function Footer({ onNavigate, onOpenPolicy, onJumpToSection }) {
  return (
    <footer className="mt-16">
      {/* 3-Column Trust Strip */}
      <div className="bg-[#F0F5FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-4 bg-white p-5 rounded-2xl border border-slate-200/70 shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-[#034079]/10 text-[#034079] flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-[#034079] text-base">Free Express Delivery</h4>
              <p className="text-sm text-slate-600 mt-0.5">
                Complimentary tracked shipping across India on orders over ₹2,499.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 bg-white p-5 rounded-2xl border border-slate-200/70 shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-[#034079]/10 text-[#034079] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-[#034079] text-base">100% Secure Payment</h4>
              <p className="text-sm text-slate-600 mt-0.5">
                Protected Indian checkout via UPI, Visa, Mastercard, RuPay &amp; Cash on Delivery.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 bg-white p-5 rounded-2xl border border-slate-200/70 shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-[#034079]/10 text-[#034079] flex items-center justify-center shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-[#034079] text-base">Shop with Confidence</h4>
              <p className="text-sm text-slate-600 mt-0.5">
                7-day sealed returns &amp; 48-hr damage replacement.{' '}
                <button
                  type="button"
                  onClick={() => onOpenPolicy('returns')}
                  className="text-[#DA9100] font-semibold underline underline-offset-2 cursor-pointer"
                >
                  Read Return Policy
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Deep-Navy Footer */}
      <div className="bg-[#034079] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="inline-block bg-white px-3.5 py-2 rounded-xl shadow-xs">
              <img
                src="./images/logo.png"
                alt="Fabulous Forties+"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              Advanced 40+ skincare, haircare &amp; Ayurvedic supplements—rooted in classical herbs and refined with clean nano-science. Proudly made in India.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FDE68A] bg-white/10 px-3 py-1.5 rounded-full">
              <Award className="w-3.5 h-3.5" />
              AYUSH Licensed • COSMOS Botanicals
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#94CCDF] mb-4">
              Explore Store
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className="hover:text-[#FDE68A] cursor-pointer">
                  Homepage Showcase
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('skin')} className="hover:text-[#FDE68A] cursor-pointer">
                  Skin Care Collection
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('sunsafe')} className="hover:text-[#FDE68A] cursor-pointer">
                  SunSafe Daily Shield SPF 70
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onJumpToSection('ritual-quiz')} className="hover:text-[#FDE68A] cursor-pointer">
                  30-Second Ritual Finder
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onJumpToSection('spirulina-science')} className="hover:text-[#FDE68A] cursor-pointer">
                  Inside + Outside Spirulina Science
                </button>
              </li>
            </ul>
          </div>

          {/* Policies & Legal (All Clean, Zero Shopify Leftovers) */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#94CCDF] mb-4">
              Policies &amp; Legal
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>
                <button type="button" onClick={() => onOpenPolicy('privacy')} className="hover:text-[#FDE68A] cursor-pointer">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenPolicy('returns')} className="hover:text-[#FDE68A] cursor-pointer">
                  Return &amp; Refund Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenPolicy('shipping')} className="hover:text-[#FDE68A] cursor-pointer">
                  Shipping &amp; Delivery Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenPolicy('terms')} className="hover:text-[#FDE68A] cursor-pointer">
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenPolicy('disclaimer')} className="hover:text-[#FDE68A] cursor-pointer">
                  Wellness Disclaimer
                </button>
              </li>
            </ul>
          </div>

          {/* Concierge & Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#94CCDF] mb-4">
              Customer Concierge
            </h4>
            <div className="space-y-3 text-sm text-slate-200">
              <a
                href="mailto:care@fabulous40splus.com"
                className="flex items-center gap-2.5 hover:text-[#FDE68A] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#DA9100] shrink-0" />
                care@fabulous40splus.com
              </a>
              <a
                href="https://wa.me/919010744779"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#DA9100] hover:bg-[#C58300] text-white font-semibold text-xs uppercase tracking-wider transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Advisor (+91 90107 44779)
              </a>
              <p className="text-xs text-slate-300 leading-relaxed">
                Mon–Sat, 10:00 AM – 6:30 PM IST • Personalized 40+ skincare guidance.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-2">
              {['UPI', 'Visa', 'Mastercard', 'RuPay', 'COD'].map((method) => (
                <span
                  key={method}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded bg-white/10 text-slate-100 border border-white/15"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 py-5 px-4 text-center text-xs text-slate-300">
          © 2026 Fabulous40sPlus. All rights reserved. Designed for women in their Fabulous 40s &amp; beyond.
        </div>
      </div>
    </footer>
  );
}
