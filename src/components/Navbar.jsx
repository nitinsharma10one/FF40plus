import React, { useState } from 'react';
import { Heart, ShoppingBag, Menu, X, Sparkles } from 'lucide-react';

export default function Navbar({
  currentPage,
  onNavigate,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onJumpToSection,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', action: () => onNavigate('home'), active: currentPage === 'home' },
    { label: 'Skin Care', action: () => onNavigate('skin'), active: currentPage === 'skin' },
    { label: 'SunSafe SPF 70', action: () => onNavigate('sunsafe'), active: currentPage === 'sunsafe' },
    { label: 'Hair & Supplements', action: () => onJumpToSection('categories'), active: false },
    { label: 'Ritual Quiz', action: () => onJumpToSection('ritual-quiz'), active: false },
    { label: 'Our Science', action: () => onJumpToSection('spirulina-science'), active: false },
  ];

  const handleMobileClick = (fn) => {
    setMobileMenuOpen(false);
    fn();
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Announcement Bar */}
      <div className="bg-[#034079] text-white text-[11px] sm:text-[13px] py-1.5 sm:py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-0.5 sm:gap-1 text-center">
          <span className="tracking-wide text-[#FFEEE1] font-medium hidden sm:inline">
            Rooted in Ayurveda. Refined by Modern Science.
          </span>
          <span className="flex items-center gap-1.5 text-[#FDE68A] font-medium whitespace-nowrap">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            Free Delivery on orders over ₹2,499
          </span>
        </div>
      </div>

      {/* Main Sticky Glass Header — stays full desktop bar on md/lg+ */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_4px_24px_rgba(3,64,121,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
          {/* Official Logo */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 focus:outline-none group cursor-pointer shrink-0"
            aria-label="Fabulous40sPlus Home"
          >
            <img
              src="./images/logo.png"
              alt="Fabulous Forties+ Official Logo"
              className="h-11 sm:h-13 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </button>

          {/* Desktop Navigation — never collapses on laptop/desktop */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className={`text-[13px] uppercase tracking-[0.12em] font-semibold transition-colors cursor-pointer py-1 border-b-2 ${
                  item.active
                    ? 'text-[#034079] border-[#DA9100]'
                    : 'text-slate-700 border-transparent hover:text-[#034079] hover:border-[#DA9100]/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOpenWishlist}
              className="relative inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-[#F0F5FA] text-[#034079] transition-colors cursor-pointer"
              aria-label="Open Saved Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#DA9100] text-white text-[11px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-2 px-3.5 sm:px-4 h-11 rounded-full bg-[#034079] hover:bg-[#022B54] text-white text-sm font-semibold transition-all cursor-pointer shadow-sm"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#DA9100] text-white text-xs font-bold flex items-center justify-center">
                {cartCount}
              </span>
            </button>

            {/* Mobile Menu Toggle (mobile/tablet only) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-200 text-[#034079] hover:bg-[#F0F5FA] cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Clean Mobile Slide-Down Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1 shadow-lg">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleMobileClick(item.action)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
                  item.active
                    ? 'bg-[#F0F5FA] text-[#034079]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
