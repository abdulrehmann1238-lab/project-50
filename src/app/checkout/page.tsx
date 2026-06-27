'use client';

import { useState } from 'react';
import { useApp, Order } from '@/context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Lock, CreditCard, CheckCircle, ChevronLeft, CreditCard as CardIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart, addOrder, userProfile } = useApp();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form Fields
  const [shippingAddress, setShippingAddress] = useState({
    fullName: userProfile.name,
    street: userProfile.address.street,
    city: userProfile.address.city,
    state: userProfile.address.state,
    zip: userProfile.address.zip,
    country: userProfile.address.country,
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '4111 2222 3333 4444',
    expiry: '12/28',
    cvc: '382',
    nameOnCard: userProfile.name,
  });

  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Computations
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingFee = cartSubtotal > 150 ? 0 : 15;
  const estimatedTax = Math.round(cartSubtotal * 0.08);
  const cartTotal = cartSubtotal + shippingFee + estimatedTax;

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: string[] = [];
    if (!shippingAddress.fullName) errors.push('Full Name is required');
    if (!shippingAddress.street) errors.push('Street address is required');
    if (!shippingAddress.city) errors.push('City is required');
    if (!shippingAddress.zip) errors.push('ZIP/Postal Code is required');

    if (errors.length > 0) {
      setValidationErrors(errors);
      return;
    }

    setValidationErrors([]);
    setStep(2);
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: string[] = [];
    if (!paymentInfo.cardNumber || paymentInfo.cardNumber.length < 12) errors.push('Invalid Card Number');
    if (!paymentInfo.expiry) errors.push('Expiry is required');
    if (!paymentInfo.cvc || paymentInfo.cvc.length < 3) errors.push('Invalid CVC');
    if (!paymentInfo.nameOnCard) errors.push('Name on Card is required');

    if (errors.length > 0) {
      setValidationErrors(errors);
      return;
    }

    setValidationErrors([]);
    setIsLoading(true);

    // Simulate Payment processing
    setTimeout(() => {
      setIsLoading(false);
      
      // Save order to Mock DB
      const newOrder: Order = {
        id: `ATL-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        status: 'Processing',
        total: cartTotal,
        items: [...cart],
        shippingAddress: { ...shippingAddress },
      };

      addOrder(newOrder);
      clearCart();
      setStep(4);
    }, 2000);
  };

  if (cart.length === 0 && step !== 4) {
    return (
      <div className="bg-bg-dark pt-32 pb-24 text-center text-warm-white flex flex-col items-center gap-4">
        <p className="text-sm font-light text-stone tracking-wide">No items in cart for checkout.</p>
        <Link href="/shop" className="btn-premium">Browse Shop</Link>
      </div>
    );
  }

  // Slide Animation Variants
  const slideVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.4 } },
  } as const;

  return (
    <div className="bg-bg-dark pt-32 pb-24 px-6 lg:px-12 min-h-screen">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Left Columns: Forms */}
        <div className="lg:col-span-2 bg-graphite border border-warm-white/5 p-8 relative min-h-[500px]">
          
          {/* Form Header */}
          <div className="flex items-center justify-between border-b border-warm-white/10 pb-6 mb-8 select-none">
            <h1 className="text-xl font-serif text-warm-white font-light tracking-wide uppercase">
              Secure Checkout
            </h1>
            <div className="flex gap-2 text-[10px] text-stone font-mono uppercase tracking-widest">
              <span className={step >= 1 ? 'text-warm-white' : ''}>INFO</span>
              <span>&rarr;</span>
              <span className={step >= 2 ? 'text-warm-white' : ''}>SHIPPING</span>
              <span>&rarr;</span>
              <span className={step >= 3 ? 'text-warm-white' : ''}>PAYMENT</span>
            </div>
          </div>

          {/* Validation Banner */}
          {validationErrors.length > 0 && (
            <div className="mb-6 bg-accent-red/10 border border-accent-red/30 p-4">
              <ul className="text-xs text-accent-red space-y-1 list-disc pl-4 font-mono">
                {validationErrors.map((err, idx) => <li key={idx}>{err}</li>)}
              </ul>
            </div>
          )}

          <AnimatePresence mode="wait">
            
            {/* STEP 1: Address Details */}
            {step === 1 && (
              <motion.form
                key="step1"
                onSubmit={handleInfoSubmit}
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col gap-6"
              >
                <h2 className="text-base text-warm-white font-medium border-b border-warm-white/5 pb-2">
                  Shipping Address
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase tracking-widest text-stone">Full Name</label>
                    <input
                      type="text"
                      value={shippingAddress.fullName}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, fullName: e.target.value })}
                      className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase tracking-widest text-stone">Street Address</label>
                    <input
                      type="text"
                      value={shippingAddress.street}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                      className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase tracking-widest text-stone">City</label>
                    <input
                      type="text"
                      value={shippingAddress.city}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                      className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase tracking-widest text-stone">State / Province</label>
                    <input
                      type="text"
                      value={shippingAddress.state}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                      className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase tracking-widest text-stone">ZIP / Postal Code</label>
                    <input
                      type="text"
                      value={shippingAddress.zip}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, zip: e.target.value })}
                      className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase tracking-widest text-stone">Country</label>
                    <input
                      type="text"
                      value={shippingAddress.country}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                      className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                    />
                  </div>
                </div>

                <button type="submit" className="btn-premium btn-premium-accent self-end mt-4">
                  Continue To Shipping Method &rarr;
                </button>
              </motion.form>
            )}

            {/* STEP 2: Shipping Options */}
            {step === 2 && (
              <motion.form
                key="step2"
                onSubmit={handleShippingSubmit}
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col gap-6"
              >
                <h2 className="text-base text-warm-white font-medium border-b border-warm-white/5 pb-2">
                  Shipping Method
                </h2>

                <div className="flex flex-col gap-4">
                  <div className="p-4 bg-charcoal/40 border border-warm-white/20 flex justify-between items-center select-none">
                    <div className="flex items-center gap-3">
                      <input type="radio" defaultChecked className="text-accent-green" />
                      <div>
                        <span className="text-xs font-semibold text-warm-white block">Atelier Curated Delivery</span>
                        <span className="text-[10px] text-stone font-light">Custom wood wrapped box packaging. 3-5 business days.</span>
                      </div>
                    </div>
                    <span className="text-xs text-warm-white font-mono uppercase tracking-widest">
                      {shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between mt-8 select-none">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs uppercase tracking-widest text-stone hover:text-warm-white flex items-center gap-1"
                  >
                    <ChevronLeft className="w-4 h-4" /> Go Back
                  </button>
                  <button type="submit" className="btn-premium btn-premium-accent">
                    Continue To Payment &rarr;
                  </button>
                </div>
              </motion.form>
            )}

            {/* STEP 3: Payment */}
            {step === 3 && (
              <motion.form
                key="step3"
                onSubmit={handlePaymentSubmit}
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col gap-6"
              >
                <h2 className="text-base text-warm-white font-medium border-b border-warm-white/5 pb-2">
                  Payment Details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1 col-span-2">
                    <label className="text-[9px] uppercase tracking-widest text-stone flex items-center gap-1">
                      <Lock className="w-3 h-3" /> Card Number
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={paymentInfo.cardNumber}
                        onChange={(e) => setPaymentInfo({ ...paymentInfo, cardNumber: e.target.value })}
                        className="w-full bg-transparent border-b border-warm-white/20 py-2 pl-8 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                      />
                      <CardIcon className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-stone" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase tracking-widest text-stone">Expiration Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={paymentInfo.expiry}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, expiry: e.target.value })}
                      className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase tracking-widest text-stone">Security Code (CVC)</label>
                    <input
                      type="text"
                      value={paymentInfo.cvc}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, cvc: e.target.value })}
                      className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                    />
                  </div>
                  <div className="flex flex-col gap-1 col-span-2">
                    <label className="text-[9px] uppercase tracking-widest text-stone">Name On Card</label>
                    <input
                      type="text"
                      value={paymentInfo.nameOnCard}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, nameOnCard: e.target.value })}
                      className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                    />
                  </div>
                </div>

                <div className="flex justify-between mt-8 select-none">
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => setStep(2)}
                    className="text-xs uppercase tracking-widest text-stone hover:text-warm-white flex items-center gap-1 disabled:opacity-50"
                  >
                    <ChevronLeft className="w-4 h-4" /> Go Back
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn-premium btn-premium-accent font-semibold flex items-center gap-2"
                  >
                    {isLoading ? (
                      <>
                        <motion.div
                          className="w-4 h-4 border border-warm-white/30 border-t-warm-white rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                        />
                        PROCESSING ORDER...
                      </>
                    ) : (
                      `AUTHORIZE $${cartTotal}`
                    )}
                  </button>
                </div>
              </motion.form>
            )}

            {/* STEP 4: Success confirmation */}
            {step === 4 && (
              <motion.div
                key="step4"
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col items-center justify-center text-center py-12 gap-6"
              >
                <CheckCircle className="w-16 h-16 text-accent-green" />
                <div className="flex flex-col gap-2">
                  <h2 className="text-2xl font-serif text-warm-white font-light tracking-wide">
                    Expedition Confirmed.
                  </h2>
                  <p className="text-xs text-stone font-light leading-relaxed max-w-sm">
                    Thank you for shopping with Atelier. A simulated order details summary has been updated inside your Account Dashboard under Order History.
                  </p>
                </div>
                
                <div className="flex gap-4 mt-6">
                  <Link href="/account" className="btn-premium">
                    View Orders
                  </Link>
                  <Link href="/shop" className="btn-premium btn-premium-accent">
                    Browse More
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Sidebar Cart Recap */}
        {step !== 4 && (
          <div className="bg-graphite border border-warm-white/5 p-8 flex flex-col gap-6 h-fit select-none">
            <h2 className="text-base tracking-[0.2em] font-light uppercase text-warm-white border-b border-warm-white/10 pb-4">
              Your Order
            </h2>

            <div className="max-h-60 overflow-y-auto space-y-4 border-b border-warm-white/5 pb-4 pr-1">
              {cart.map((item) => (
                <div key={item.product.id} className="flex justify-between items-center gap-4 text-xs font-light text-stone">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-warm-white bg-charcoal px-1.5 py-0.5">{item.quantity}x</span>
                    <span className="truncate max-w-[120px] text-warm-white font-medium">{item.product.name}</span>
                  </div>
                  <span className="font-mono tabular-nums">${item.product.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3 text-xs font-light text-stone border-b border-warm-white/5 pb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono text-warm-white tabular-nums">${cartSubtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-mono text-warm-white uppercase tracking-widest text-[10px]">
                  {shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (8%)</span>
                <span className="font-mono text-warm-white tabular-nums">${estimatedTax}</span>
              </div>
            </div>

            <div className="flex justify-between text-sm font-medium text-warm-white">
              <span>Total</span>
              <span className="text-lg font-light font-mono tabular-nums">${cartTotal}</span>
            </div>

            <div className="flex items-center gap-2 text-[10px] tracking-widest text-accent-green uppercase font-bold mt-2">
              <ShieldCheck className="w-4 h-4" /> SECURE STRIPE CHECKOUT ACTIVE
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
