import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  Truck,
  ShieldCheck,
  Heart,
  ShoppingBag,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, PRODUCTS, POLICIES } from '../data/storeData';

export function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemove,
  onAddToCart,
  onOpenCheckout,
}) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const upsellProd = PRODUCTS.find(
    (p) => p.id === 'neverage' && !cartItems.some((c) => c.id === 'neverage')
  ) || PRODUCTS.find((p) => p.id === 'balanceher' && !cartItems.some((c) => c.id === 'balanceher'));

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-[#034079]">Your Ritual Bag</h2>
            <p className="text-xs text-slate-500">
              {cartItems.reduce((s, i) => s + i.qty, 0)} item(s) selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="px-6 py-4 bg-[#F0F5FA] border-b border-slate-200 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#034079]">
            <Truck className="w-4 h-4 text-[#DA9100] shrink-0" />
            {remaining === 0 ? (
              <span className="text-emerald-700">
                Unlocked! Free Express Delivery across India.
              </span>
            ) : (
              <span>
                Add <strong>₹{remaining.toLocaleString('en-IN')}</strong> more for{' '}
                <strong>Free Express Delivery</strong>
              </span>
            )}
          </div>
          <div className="h-2 rounded-full bg-white overflow-hidden border border-slate-200">
            <div
              className="h-full bg-gradient-to-r from-[#034079] to-[#DA9100] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-14 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#F0F5FA] text-[#034079] mx-auto flex items-center justify-center">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="text-slate-600 text-sm">Your ritual bag is currently empty.</p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#034079] text-white text-xs font-semibold cursor-pointer"
              >
                Explore 40+ Care
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={`${item.id}-${item.isSubscribed}`}
                className="flex gap-4 p-3.5 rounded-2xl border border-slate-200 bg-[#FAF8F5]"
              >
                <img
                  src={item.image}
                  alt={item.shortName}
                  className="w-20 h-20 rounded-xl object-cover bg-white shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-sm text-[#034079] leading-snug">
                      {item.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id, item.isSubscribed)}
                      aria-label="Remove item"
                      className="text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {item.size}
                    {item.isSubscribed && ' • Auto-Replenish (15% Off)'}
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <div className="inline-flex items-center border border-slate-300 rounded-full bg-white px-1.5 h-8">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.isSubscribed, item.qty - 1)}
                        className="w-6 h-6 flex items-center justify-center text-[#034079] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-semibold">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.isSubscribed, item.qty + 1)}
                        className="w-6 h-6 flex items-center justify-center text-[#034079] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-bold text-sm text-[#034079]">
                      ₹{(item.unitPrice * item.qty).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}

          {/* Smart Upsell inside Cart */}
          {upsellProd && cartItems.length > 0 && (
            <div className="mt-4 p-4 rounded-2xl bg-[#F0F5FA] border border-[#034079]/15 space-y-2.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#DA9100]">
                <Sparkles className="w-3 h-3" />
                Pair With Your Routine
              </span>
              <div className="flex items-center gap-3">
                <img
                  src={upsellProd.image}
                  alt={upsellProd.shortName}
                  className="w-12 h-12 rounded-xl object-cover bg-white shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-xs text-[#034079] truncate">
                    {upsellProd.name}
                  </p>
                  <p className="text-xs text-slate-600">₹{upsellProd.price}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onAddToCart(upsellProd, 1, false)}
                  className="px-3.5 py-2 rounded-full bg-[#034079] hover:bg-[#DA9100] text-white text-xs font-semibold cursor-pointer shrink-0"
                >
                  + Add
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Checkout CTA */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-slate-200 bg-white space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Subtotal</span>
              <span className="font-bold text-lg text-[#034079]">
                ₹{subtotal.toLocaleString('en-IN')}
              </span>
            </div>
            <button
              type="button"
              onClick={onOpenCheckout}
              className="w-full py-4 rounded-full bg-[#DA9100] hover:bg-[#C58300] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-center text-slate-500 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#034079]" />
              Working UPI, Card, Netbanking &amp; COD Preview
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function WishlistDrawer({
  isOpen,
  onClose,
  wishlistIds,
  onToggleWishlist,
  onMoveToCart,
}) {
  if (!isOpen) return null;
  const savedProducts = wishlistIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Saved Wishlist">
      <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10">
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-[#034079]">Saved Wishlist</h2>
            <p className="text-xs text-slate-500">
              Your saved Fabulous40sPlus essentials ({savedProducts.length})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {savedProducts.length === 0 ? (
            <div className="text-center py-14 space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#F0F5FA] text-[#DA9100] mx-auto flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </div>
              <p className="text-sm text-slate-600">
                Tap the heart icon on any product to save it here for later.
              </p>
            </div>
          ) : (
            savedProducts.map((prod) => (
              <div
                key={prod.id}
                className="flex gap-4 p-3.5 rounded-2xl border border-slate-200 bg-[#FAF8F5]"
              >
                <img
                  src={prod.image}
                  alt={prod.shortName}
                  className="w-20 h-20 rounded-xl object-cover bg-white shrink-0"
                />
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-start justify-between">
                    <p className="font-semibold text-sm text-[#034079]">{prod.name}</p>
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(prod.id)}
                      className="text-xs text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                  <p className="text-sm font-bold text-[#034079]">
                    ₹{prod.price.toLocaleString('en-IN')}
                  </p>
                  <button
                    type="button"
                    onClick={() => onMoveToCart(prod)}
                    className="px-4 py-1.5 rounded-full bg-[#034079] hover:bg-[#DA9100] text-white text-xs font-semibold cursor-pointer"
                  >
                    Move to Bag
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export function CheckoutModal({ isOpen, onClose, cartItems, onClearCart }) {
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 99;
  const total = subtotal + shipping;

  const handleConfirm = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    onClearCart();
  };

  const handleResetAndClose = () => {
    setOrderPlaced(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={handleResetAndClose} />
      <div className="relative bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl z-10 p-6 sm:p-8">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close checkout"
          className="absolute top-5 right-5 w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {orderPlaced ? (
          <div className="text-center py-10 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#DA9100]">
              Interactive Checkout Demo
            </span>
            <h2 className="text-3xl font-semibold text-[#034079]">
              Demo Order Confirmed!
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              This interactive preview shows how smooth the new Fabulous40sPlus checkout flow feels—replacing the live site’s broken 404 checkout page with transparent Indian payment options.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="px-7 py-3 rounded-full bg-[#034079] text-white text-sm font-semibold cursor-pointer"
            >
              Return to Storefront
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA9100]">
                Secure Storefront Preview
              </span>
              <h2 className="text-3xl font-semibold text-[#034079]">Express Checkout</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                defaultValue="Meera Nair"
                required
                placeholder="Full Name"
                className="px-4 py-3 rounded-xl border border-slate-300 text-sm focus:border-[#034079] focus:outline-none"
              />
              <input
                type="tel"
                defaultValue="+91 98201 55432"
                required
                placeholder="Mobile (for WhatsApp tracking)"
                className="px-4 py-3 rounded-xl border border-slate-300 text-sm focus:border-[#034079] focus:outline-none"
              />
              <input
                type="text"
                defaultValue="Bandra West, Mumbai, Maharashtra 400050"
                required
                placeholder="Delivery Address & PIN Code"
                className="sm:col-span-2 px-4 py-3 rounded-xl border border-slate-300 text-sm focus:border-[#034079] focus:outline-none"
              />
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Select Payment Method
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'upi', label: 'UPI / GPay' },
                  { id: 'card', label: 'Cards' },
                  { id: 'netbanking', label: 'Netbanking' },
                  { id: 'cod', label: 'Cash on Delivery' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`py-3 px-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                      paymentMethod === m.id
                        ? 'border-[#034079] bg-[#F0F5FA] text-[#034079]'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#FAF8F5] rounded-2xl p-4 border border-slate-200 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Items Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Express Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
              </div>
              <div className="flex justify-between font-bold text-[#034079] text-base pt-2 border-t border-slate-200">
                <span>Total Payable</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-full bg-[#DA9100] hover:bg-[#C58300] text-white font-semibold text-sm shadow-lg cursor-pointer"
            >
              Complete Demo Order — ₹{total.toLocaleString('en-IN')}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function QuickViewModal({ product, onClose, onAddToCart, onOpenSunSafe }) {
  if (!product) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={onClose} />
      <div className="relative bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl z-10 grid grid-cols-1 sm:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-slate-100 flex items-center justify-center text-slate-700 z-10 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
        <div className="bg-[#F0F5FA] aspect-square">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div className="p-6 sm:p-7 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#DA9100]">
              {product.concern} • {product.size}
            </span>
            <h3 className="text-2xl font-semibold text-[#034079]">{product.name}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{product.shortDesc}</p>
            <div className="space-y-1 pt-2">
              {product.highlights.map((h) => (
                <p key={h} className="text-xs font-medium text-[#034079] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#DA9100]" /> {h}
                </p>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-[#034079]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-slate-400 line-through">
                ₹{product.mrp.toLocaleString('en-IN')}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, 1, false);
                onClose();
              }}
              className="w-full py-3 rounded-full bg-[#034079] hover:bg-[#DA9100] text-white text-xs font-semibold cursor-pointer"
            >
              Add to Bag
            </button>
            {product.id === 'sunsafe' && (
              <button
                type="button"
                onClick={onOpenSunSafe}
                className="w-full text-center text-xs font-semibold text-[#034079] underline cursor-pointer"
              >
                Open Full SunSafe Experience
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function InfoModal({ policyKey, blogPost, onClose }) {
  if (!policyKey && !blogPost) return null;
  const policy = policyKey ? POLICIES[policyKey] : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={onClose} />
      <div className="relative bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl z-10 space-y-4 max-h-[85vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {policy && (
          <>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#DA9100]">
              Fabulous40sPlus Store Policy
            </span>
            <h3 className="text-3xl font-semibold text-[#034079]">{policy.title}</h3>
            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              {policy.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </>
        )}

        {blogPost && (
          <>
            <img
              src={blogPost.image}
              alt={blogPost.title}
              className="w-full h-48 object-cover rounded-2xl"
            />
            <p className="text-xs text-slate-500">
              {blogPost.date} • {blogPost.readTime}
            </p>
            <h3 className="text-2xl font-semibold text-[#034079]">{blogPost.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{blogPost.excerpt}</p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Women entering their 40s experience natural shifts in skin lipid production, collagen bounce, and sun sensitivity. By combining gentle amino cleansing, deep-delivery nano-peptides, and high-protection mineral SPF enriched with 80% Blue Spirulina, daily skincare stays effortless and noticeably effective.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
