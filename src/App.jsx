import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import SkinCollectionPage from './components/SkinCollectionPage';
import SunSafeProductPage from './components/SunSafeProductPage';
import {
  CartDrawer,
  WishlistDrawer,
  CheckoutModal,
  QuickViewModal,
  InfoModal,
} from './components/DrawersAndModals';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home'); // 'home' | 'skin' | 'sunsafe'
  const [cartItems, setCartItems] = useState([]);
  const [wishlistIds, setWishlistIds] = useState(['sunsafe']);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [activePolicy, setActivePolicy] = useState(null);
  const [activeBlog, setActiveBlog] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const handleAddToCart = (product, qty = 1, isSubscribed = false) => {
    const unitPrice = isSubscribed ? Math.round(product.price * 0.85) : product.price;
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.isSubscribed === isSubscribed
      );
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.isSubscribed === isSubscribed
            ? { ...item, qty: item.qty + qty }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          shortName: product.shortName,
          size: product.size,
          image: product.image,
          unitPrice,
          isSubscribed,
          qty,
        },
      ];
    });
    setCartOpen(true);
  };

  const handleAddBundle = (productsList) => {
    setCartItems((prev) => {
      let next = [...prev];
      productsList.forEach((prod) => {
        if (!prod) return;
        const existing = next.find((item) => item.id === prod.id && !item.isSubscribed);
        if (existing) {
          next = next.map((item) =>
            item.id === prod.id && !item.isSubscribed
              ? { ...item, qty: item.qty + 1 }
              : item
          );
        } else {
          next.push({
            id: prod.id,
            name: prod.name,
            shortName: prod.shortName,
            size: prod.size,
            image: prod.image,
            unitPrice: prod.price,
            isSubscribed: false,
            qty: 1,
          });
        }
      });
      return next;
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id, isSubscribed, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(id, isSubscribed);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.isSubscribed === isSubscribed ? { ...item, qty: newQty } : item
      )
    );
  };

  const handleRemoveItem = (id, isSubscribed) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.id === id && item.isSubscribed === isSubscribed))
    );
  };

  const handleToggleWishlist = (productId) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'Removed from Wishlist' : 'Saved to Wishlist');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const handleJumpToSection = (sectionId) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E293B]">
      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onJumpToSection={handleJumpToSection}
      />

      {/* Subtle Demo Page Switcher Pill for Easy Client Walkthrough */}
      <div className="bg-white border-b border-slate-200/70 py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-500 font-medium">
            Client Showcase Walkthrough:
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'home', label: '1. Homepage' },
              { id: 'skin', label: '2. Skin Care Collection' },
              { id: 'sunsafe', label: '3. SunSafe SPF 70 Product Page' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCurrentPage(tab.id)}
                className={`px-3 py-1 rounded-full font-semibold transition-all cursor-pointer ${
                  currentPage === tab.id
                    ? 'bg-[#034079] text-white'
                    : 'bg-[#F0F5FA] text-[#034079] hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={setCurrentPage}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            onQuickView={setQuickViewProduct}
            onReadBlog={setActiveBlog}
            onAddBundle={handleAddBundle}
          />
        )}

        {currentPage === 'skin' && (
          <SkinCollectionPage
            onNavigate={setCurrentPage}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            onQuickView={setQuickViewProduct}
            onAddBundle={handleAddBundle}
          />
        )}

        {currentPage === 'sunsafe' && (
          <SunSafeProductPage
            onNavigate={setCurrentPage}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            onAddBundle={handleAddBundle}
          />
        )}
      </main>

      <Footer
        onNavigate={setCurrentPage}
        onOpenPolicy={setActivePolicy}
        onJumpToSection={handleJumpToSection}
      />

      {/* Drawers & Modals */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onAddToCart={handleAddToCart}
        onOpenCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistIds={wishlistIds}
        onToggleWishlist={handleToggleWishlist}
        onMoveToCart={(prod) => {
          setWishlistOpen(false);
          handleAddToCart(prod, 1, false);
        }}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={() => setCartItems([])}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenSunSafe={() => {
          setQuickViewProduct(null);
          setCurrentPage('sunsafe');
        }}
      />

      <InfoModal
        policyKey={activePolicy}
        blogPost={activeBlog}
        onClose={() => {
          setActivePolicy(null);
          setActiveBlog(null);
        }}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#034079] text-white text-xs font-semibold px-5 py-2.5 rounded-full shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
