'use client';

import { useState, useEffect, Suspense } from 'react';
import { useApp, Product } from '@/context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { User, ShoppingBag, Heart, MapPin, Settings, LogOut, ArrowRight, Trash2, Mail, Phone, Calendar } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

function AccountContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { 
    isLoggedIn, 
    login, 
    logout, 
    orders, 
    wishlist, 
    products, 
    userProfile, 
    updateProfile, 
    toggleWishlist 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'wishlist' | 'addresses' | 'settings'>('dashboard');
  
  // Login flow inputs
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Address editor inputs
  const [editAddress, setEditAddress] = useState({
    fullName: userProfile.address.fullName,
    street: userProfile.address.street,
    city: userProfile.address.city,
    state: userProfile.address.state,
    zip: userProfile.address.zip,
    country: userProfile.address.country,
  });

  const [profileSuccess, setProfileSuccess] = useState(false);
  const [addressSuccess, setAddressSuccess] = useState(false);

  // Sync state if profile changes
  useEffect(() => {
    setEditAddress({
      fullName: userProfile.address.fullName,
      street: userProfile.address.street,
      city: userProfile.address.city,
      state: userProfile.address.state,
      zip: userProfile.address.zip,
      country: userProfile.address.country,
    });
  }, [userProfile]);

  // Read URL query parameters to switch tabs (like wishlist)
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'wishlist') {
      setActiveTab('wishlist');
    }
  }, [searchParams]);

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginEmail.includes('@')) {
      setAuthError('Please enter a valid email address');
      return;
    }
    setAuthError('');
    login(loginEmail);
  };

  // Save profile settings
  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccess(true);
    setTimeout(() => setProfileSuccess(false), 2000);
  };

  // Save address settings
  const handleAddressSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      address: { ...editAddress }
    });
    setAddressSuccess(true);
    setTimeout(() => setAddressSuccess(false), 2000);
  };

  // Filter wishlist items
  const wishlistedItems = products.filter((p) => wishlist.includes(p.id));

  // 1. If not logged in, render a luxury login screen
  if (!isLoggedIn) {
    return (
      <div className="bg-bg-dark pt-32 pb-24 px-6 lg:px-12 flex items-center justify-center min-h-screen">
        <motion.div
          className="bg-graphite border border-warm-white/5 p-8 w-full max-w-md shadow-2xl flex flex-col gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center flex flex-col gap-2">
            <span className="text-[10px] tracking-[0.25em] text-stone uppercase font-bold">ATELIER JOURNAL</span>
            <h1 className="text-2xl font-serif text-warm-white font-light tracking-wide">Client Access</h1>
          </div>

          {authError && (
            <div className="bg-accent-red/10 border border-accent-red/30 p-3 text-xs text-accent-red text-center font-mono">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <label className="text-[9px] uppercase tracking-widest text-stone">Email Address</label>
              <input
                type="email"
                placeholder="JULIAN@STERLING.CO"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white uppercase tracking-widest font-sans"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[9px] uppercase tracking-widest text-stone">Password</label>
              <input
                type="password"
                placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
              />
            </div>
            <button type="submit" className="btn-premium btn-premium-accent w-full py-3 mt-4">
              Enter Account
            </button>
          </form>

          <p className="text-[10px] text-stone leading-relaxed text-center">
            New client? Checkout is open to guests. Accessing your account logs your purchase history, rewards tracking, and slow travel custom itinerary lists.
          </p>
        </motion.div>
      </div>
    );
  }

  // Navigation menu tabs list
  const tabLinks = [
    { id: 'dashboard', label: 'Dashboard', icon: User },
    { id: 'orders', label: 'Order History', icon: ShoppingBag },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="bg-bg-dark pt-32 pb-24 px-6 lg:px-12 min-h-screen">
      <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-12">
        
        {/* Left Side: Navigation Links */}
        <aside className="w-full lg:w-1/4 flex flex-col gap-6">
          <div className="border-b border-warm-white/10 pb-6 mb-2">
            <h1 className="text-xl font-serif text-warm-white font-light tracking-wide">{userProfile.name}</h1>
            <span className="text-[10px] tracking-widest text-stone uppercase block mt-1">Client Member</span>
          </div>

          <nav className="flex flex-col gap-2">
            {tabLinks.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-3 py-3 px-4 text-xs uppercase tracking-widest border transition-all ${
                    activeTab === tab.id
                      ? 'border-warm-white bg-warm-white text-dark font-medium'
                      : 'border-transparent text-stone hover:text-warm-white hover:bg-graphite/40'
                  }`}
                >
                  <Icon className="w-4 h-4" /> {tab.label}
                </button>
              );
            })}
            <button
              onClick={logout}
              className="flex items-center gap-3 py-3 px-4 text-xs uppercase tracking-widest border border-transparent text-stone hover:text-accent-red hover:bg-accent-red/5 transition-all mt-4"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </nav>
        </aside>

        {/* Right Side: Tab Panel Content */}
        <main className="w-full lg:w-3/4 bg-graphite border border-warm-white/5 p-8 min-h-[500px]">
          <AnimatePresence mode="wait">
            
            {/* Tab 1: Dashboard */}
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-6"
              >
                <div className="border-b border-warm-white/5 pb-4">
                  <h2 className="text-base text-warm-white font-medium">Dashboard Overview</h2>
                  <p className="text-xs text-stone font-light leading-relaxed mt-1">
                    Manage profiles, watch purchase receipts, download itineraries, and configure addresses.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-stone font-light">
                  <div className="p-6 bg-charcoal/40 border border-warm-white/5 flex flex-col gap-3">
                    <span className="text-[10px] uppercase tracking-widest text-stone font-bold">Contact Profile</span>
                    <div className="space-y-1.5 font-sans">
                      <p className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-stone" /> {userProfile.email}</p>
                      <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-stone" /> {userProfile.phone}</p>
                    </div>
                  </div>
                  <div className="p-6 bg-charcoal/40 border border-warm-white/5 flex flex-col gap-3">
                    <span className="text-[10px] uppercase tracking-widest text-stone font-bold">Default Delivery Address</span>
                    <p className="font-sans leading-relaxed">
                      {userProfile.address.fullName}<br />
                      {userProfile.address.street}<br />
                      {userProfile.address.city}, {userProfile.address.state} {userProfile.address.zip}<br />
                      {userProfile.address.country}
                    </p>
                  </div>
                </div>

                <div className="mt-4 p-6 bg-charcoal/40 border border-warm-white/5 flex flex-col gap-2">
                  <span className="text-[10px] uppercase tracking-widest text-stone font-bold">Member Level</span>
                  <p className="text-xs leading-relaxed font-light text-stone">
                    Atelier levels reflect early allocation access to roasting harvests and direct bookings for mechanics bays in California. You have <strong>Level I Access</strong>.
                  </p>
                </div>
              </motion.div>
            )}

            {/* Tab 2: Orders */}
            {activeTab === 'orders' && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-6"
              >
                <div className="border-b border-warm-white/5 pb-4">
                  <h2 className="text-base text-warm-white font-medium">Order History</h2>
                </div>

                {orders.length === 0 ? (
                  <div className="py-12 text-center text-stone text-xs font-light leading-relaxed">
                    No orders have been recorded on this account yet.
                  </div>
                ) : (
                  <div className="space-y-6">
                    {orders.map((order) => (
                      <div key={order.id} className="border border-warm-white/10 p-6 bg-charcoal/30 flex flex-col gap-4">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-warm-white/5 pb-4 text-xs font-light text-stone gap-2">
                          <div className="flex flex-col sm:flex-row gap-4 font-mono">
                            <span>ORDER ID: <strong className="text-warm-white">{order.id}</strong></span>
                            <span className="hidden sm:inline">&bull;</span>
                            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {order.date}</span>
                          </div>
                          <span className="px-2 py-0.5 bg-accent-green/20 text-accent-green font-semibold uppercase tracking-wider text-[10px]">
                            {order.status}
                          </span>
                        </div>

                        <div className="space-y-3">
                          {order.items.map((item) => (
                            <div key={item.product.id} className="flex justify-between items-center text-xs font-light text-stone">
                              <span className="text-warm-white font-medium">{item.product.name} (x{item.quantity})</span>
                              <span className="font-mono tabular-nums">${item.product.price * item.quantity}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex justify-between border-t border-warm-white/5 pt-4 text-xs text-stone">
                          <span>Total Paid</span>
                          <span className="text-sm font-medium font-mono text-warm-white tabular-nums">${order.total}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* Tab 3: Wishlist */}
            {activeTab === 'wishlist' && (
              <motion.div
                key="wishlist"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-6"
              >
                <div className="border-b border-warm-white/5 pb-4">
                  <h2 className="text-base text-warm-white font-medium">Your Wishlist</h2>
                </div>

                {wishlistedItems.length === 0 ? (
                  <div className="py-12 text-center text-stone text-xs font-light">
                    Your wishlist is currently empty.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {wishlistedItems.map((item) => (
                      <div key={item.id} className="group bg-charcoal/40 border border-warm-white/5 p-4 flex gap-4 items-center justify-between">
                        <div className="flex gap-4 items-center">
                          <div className="w-16 h-16 bg-charcoal overflow-hidden flex-shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale" />
                          </div>
                          <div>
                            <h3 className="text-xs font-sans tracking-wide text-warm-white font-medium hover:underline">
                              <Link href={`/shop/product/${item.id}`}>{item.name}</Link>
                            </h3>
                            <span className="text-xs text-stone font-mono">${item.price}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => toggleWishlist(item.id)}
                          className="text-stone hover:text-accent-red transition-colors p-2"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* Tab 4: Addresses */}
            {activeTab === 'addresses' && (
              <motion.div
                key="addresses"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-6"
              >
                <div className="border-b border-warm-white/5 pb-4">
                  <h2 className="text-base text-warm-white font-medium">Delivery Address</h2>
                </div>

                {addressSuccess && (
                  <div className="bg-accent-green/10 border border-accent-green/30 p-3 text-xs text-accent-green text-center font-mono">
                    ADDRESS SUCCESSFULLY SAVED
                  </div>
                )}

                <form onSubmit={handleAddressSave} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] uppercase tracking-widest text-stone">Full Name</label>
                      <input
                        type="text"
                        value={editAddress.fullName}
                        onChange={(e) => setEditAddress({ ...editAddress, fullName: e.target.value })}
                        className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] uppercase tracking-widest text-stone">Street Address</label>
                      <input
                        type="text"
                        value={editAddress.street}
                        onChange={(e) => setEditAddress({ ...editAddress, street: e.target.value })}
                        className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] uppercase tracking-widest text-stone">City</label>
                      <input
                        type="text"
                        value={editAddress.city}
                        onChange={(e) => setEditAddress({ ...editAddress, city: e.target.value })}
                        className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] uppercase tracking-widest text-stone">State / Province</label>
                      <input
                        type="text"
                        value={editAddress.state}
                        onChange={(e) => setEditAddress({ ...editAddress, state: e.target.value })}
                        className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] uppercase tracking-widest text-stone">ZIP / Postal Code</label>
                      <input
                        type="text"
                        value={editAddress.zip}
                        onChange={(e) => setEditAddress({ ...editAddress, zip: e.target.value })}
                        className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] uppercase tracking-widest text-stone">Country</label>
                      <input
                        type="text"
                        value={editAddress.country}
                        onChange={(e) => setEditAddress({ ...editAddress, country: e.target.value })}
                        className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                      />
                    </div>
                  </div>
                  
                  <button type="submit" className="btn-premium btn-premium-accent self-start py-2.5">
                    Save Address Changes
                  </button>
                </form>
              </motion.div>
            )}

            {/* Tab 5: Settings */}
            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-6"
              >
                <div className="border-b border-warm-white/5 pb-4">
                  <h2 className="text-base text-warm-white font-medium">Account Settings</h2>
                </div>

                {profileSuccess && (
                  <div className="bg-accent-green/10 border border-accent-green/30 p-3 text-xs text-accent-green text-center font-mono">
                    PROFILE SUCCESSFULLY UPDATED
                  </div>
                )}

                <form onSubmit={handleProfileSave} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] uppercase tracking-widest text-stone">Client Name</label>
                      <input
                        type="text"
                        defaultValue={userProfile.name}
                        className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] uppercase tracking-widest text-stone">Email Address</label>
                      <input
                        type="email"
                        defaultValue={userProfile.email}
                        className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] uppercase tracking-widest text-stone">Phone Number</label>
                      <input
                        type="text"
                        defaultValue={userProfile.phone}
                        className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white"
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-premium btn-premium-accent self-start py-2.5">
                    Save Profile Changes
                  </button>
                </form>
              </motion.div>
            )}

          </AnimatePresence>
        </main>

      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={
      <div className="bg-bg-dark pt-32 pb-24 text-center text-warm-white flex items-center justify-center min-h-screen">
        <p className="text-sm font-light text-stone tracking-wide">Loading account dashboard...</p>
      </div>
    }>
      <AccountContent />
    </Suspense>
  );
}
