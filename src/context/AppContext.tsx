'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

// Product Interface
export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'coffee' | 'cars' | 'travel';
  image: string;
  gallery: string[];
  description: string;
  details: string;
  specs: { [key: string]: string };
  rating: number;
  reviews: { id: string; author: string; rating: number; text: string; date: string }[];
  inStock: boolean;
}

// Cart Item Interface
export interface CartItem {
  product: Product;
  quantity: number;
}

// Order Interface
export interface Order {
  id: string;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  total: number;
  items: CartItem[];
  shippingAddress: Address;
}

// Address Interface
export interface Address {
  fullName: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

interface AppContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  isLoggedIn: boolean;
  userProfile: { name: string; email: string; phone: string; address: Address };
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  login: (email: string) => void;
  logout: () => void;
  updateProfile: (profile: Partial<AppContextType['userProfile']>) => void;
  addOrder: (order: Order) => void;
}

const mockProducts: Product[] = [
  {
    id: 'blend-house',
    name: 'Atelier House Blend',
    price: 32,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1559056131-05a9f0651803?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1559056131-05a9f0651803?q=80&w=1200',
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200'
    ],
    description: 'Our signature espresso blend, roasted in small batches to capture bold cocoa, hazelnut, and citrus notes.',
    details: 'The Atelier House Blend represents our commitment to exceptional daily coffee. Sourced from organic estates in Brazil and Guatemala, we slow-roast this blend to medium profile to bring out rich, dark chocolate undertones balanced by a soft, fruit-forward acidity.',
    specs: {
      'Roast Level': 'Medium',
      'Origin': 'Brazil (50%), Guatemala (50%)',
      'Elevation': '1,200m - 1,650m',
      'Process': 'Washed & Natural',
      'Tasting Notes': 'Dark Chocolate, Roasted Hazelnut, Orange Zest'
    },
    rating: 4.8,
    reviews: [
      { id: 'r1', author: 'Sebastian V.', rating: 5, text: 'This coffee defines my mornings. The chocolate note is distinct, and it produces an incredible crema in my espresso machine.', date: 'May 12, 2026' },
      { id: 'r2', author: 'Elena R.', rating: 4, text: 'Smooth, rich, and works beautifully with pour-over too. A staple in my kitchen.', date: 'June 3, 2026' }
    ],
    inStock: true
  },
  {
    id: 'ethiopia-yirg',
    name: 'Ethiopia Yirgacheffe Single-Origin',
    price: 38,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1200',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200'
    ],
    description: 'An elegant, tea-like body featuring vibrant floral jasmine aromas, bergamot, and sweet honey notes.',
    details: 'Grown at high altitudes, our single-origin Ethiopia Yirgacheffe is hand-picked and wet-processed to ensure maximum purity of flavor. Ideal for pour-over, it reveals complex layers of jasmine flowers and sweet bergamot as it cools.',
    specs: {
      'Roast Level': 'Light',
      'Origin': 'Yirgacheffe Region, Ethiopia',
      'Elevation': '1,850m - 2,100m',
      'Process': 'Fully Washed',
      'Tasting Notes': 'Jasmine, Bergamot, Earl Grey, Raw Honey'
    },
    rating: 4.9,
    reviews: [
      { id: 'r3', author: 'Amelia L.', rating: 5, text: 'Simply stellar. Complex, floral, and incredibly clean finish. Best light roast I have had this year.', date: 'April 20, 2026' }
    ],
    inStock: true
  },
  {
    id: 'driving-gloves',
    name: 'Vintage Leather Driving Gloves',
    price: 185,
    category: 'cars',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200',
      'https://images.unsplash.com/photo-1533681904393-9ab6eba7b4d3?q=80&w=1200'
    ],
    description: 'Handcrafted sheepskin leather gloves, designed for optimal steering wheel feel and vintage aesthetic.',
    details: 'These classic driving gloves are meticulously sewn by artisans in Italy. Using selected premium grain sheepskin, they features a snap-closure tab, knuckle vents, and perforated fingers to ensure breathability and a precise grip during long, scenic tours.',
    specs: {
      'Material': '100% Full-Grain Italian Sheepskin Leather',
      'Closure': 'Polished Metal Snap Button',
      'Origin': 'Handcrafted in Florence, Italy',
      'Care': 'Specialist Leather Clean Only'
    },
    rating: 4.7,
    reviews: [
      { id: 'r4', author: 'Julian D.', rating: 5, text: 'Perfect fit. They feel like a second skin and pair wonderfully with the wood-rimmed wheel of my vintage sports car.', date: 'May 28, 2026' }
    ],
    inStock: true
  },
  {
    id: 'classic-key-fob',
    name: 'Atelier Classic Key Fob - Silver',
    price: 75,
    category: 'cars',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200'
    ],
    description: 'A solid sterling silver key chain with a hand-stitched leather strap, detailed with the Atelier emblem.',
    details: 'Engineered for simplicity and durability, this key fob uses robust solid 925 sterling silver, cast and hand-polished by master jewelers. The loop is made of vegetable-tanned leather that gains character and a rich patina with use.',
    specs: {
      'Metal': 'Solid 925 Sterling Silver',
      'Strap': 'Vegetable-Tanned Cowhide Leather',
      'Dimensions': '80mm x 25mm',
      'Weight': '32g'
    },
    rating: 4.5,
    reviews: [
      { id: 'r5', author: 'Marcus K.', rating: 4, text: 'Substantial weight. Simple, utilitarian, yet extremely sophisticated.', date: 'June 15, 2026' }
    ],
    inStock: true
  },
  {
    id: 'weekender-duffle',
    name: 'Atelier Utility Weekender Duffle',
    price: 450,
    category: 'travel',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1200',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=1200'
    ],
    description: 'Durable, heavy-duty waxed canvas duffle bag with brass hardware and vegetable-tanned leather handles.',
    details: 'Designed for rugged journeys and slow travel, the Atelier Utility Weekender is constructed from water-resistant 18oz waxed cotton canvas and reinforced with top-grain leather straps. Its spacious main compartment accommodates all essentials for a 48-hour escape.',
    specs: {
      'Material': '18oz Waxed Cotton Canvas & Bridle Leather',
      'Hardware': 'Solid Sandcast Brass',
      'Capacity': '42 Liters',
      'Dimensions': '52cm x 28cm x 30cm',
      'Origin': 'Made in Portland, USA'
    },
    rating: 5.0,
    reviews: [
      { id: 'r6', author: 'Jonathan P.', rating: 5, text: 'Absolutely spectacular bag. Took it to Scotland for a weekend road trip. The wax finish handles mist and rain perfectly, and it holds so much.', date: 'June 22, 2026' }
    ],
    inStock: true
  },
  {
    id: 'brass-compass',
    name: 'Atelier Brass Pocket Compass',
    price: 110,
    category: 'travel',
    image: 'https://images.unsplash.com/photo-1531315630201-bb15abeb1653?q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1531315630201-bb15abeb1653?q=80&w=1200'
    ],
    description: 'A pocket-sized magnetic compass made from hand-polished raw brass, with a luminous dial and clasp lid.',
    details: 'This pocket compass is inspired by early 20th-century maritime gear. It is housed in a heavy, solid brass casing that tarnishes naturally over time, telling the story of your travels. Features a manual needle lock and a precision crystal lens.',
    specs: {
      'Housing': 'Raw Solid Brass',
      'Dial': 'Luminous Points, Cardinal Markings',
      'Diameter': '55mm',
      'Weight': '115g'
    },
    rating: 4.6,
    reviews: [
      { id: 'r7', author: 'William H.', rating: 5, text: 'Beautiful piece of machinery. The lid mechanism has a solid, satisfying snap.', date: 'May 1, 2026' }
    ],
    inStock: true
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [userProfile, setUserProfile] = useState({
    name: 'Julian Sterling',
    email: 'julian@sterling.co',
    phone: '+1 (555) 019-2834',
    address: {
      fullName: 'Julian Sterling',
      street: '428 Heritage Trail',
      city: 'Monterey',
      state: 'CA',
      zip: '93940',
      country: 'United States'
    }
  });

  // Load state from localStorage on client side
  useEffect(() => {
    const savedCart = localStorage.getItem('atelier_cart');
    const savedWishlist = localStorage.getItem('atelier_wishlist');
    const savedOrders = localStorage.getItem('atelier_orders');
    const savedLogin = localStorage.getItem('atelier_is_logged_in');
    const savedProfile = localStorage.getItem('atelier_profile');

    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
    if (savedLogin) setIsLoggedIn(JSON.parse(savedLogin));
    if (savedProfile) setUserProfile(JSON.parse(savedProfile));
  }, []);

  // Sync state to localStorage helper
  const syncCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('atelier_cart', JSON.stringify(newCart));
  };

  const syncWishlist = (newWish: string[]) => {
    setWishlist(newWish);
    localStorage.setItem('atelier_wishlist', JSON.stringify(newWish));
  };

  const syncOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    localStorage.setItem('atelier_orders', JSON.stringify(newOrders));
  };

  const addToCart = (product: Product, quantity = 1) => {
    const existingIndex = cart.findIndex((item) => item.product.id === product.id);
    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += quantity;
      syncCart(updated);
    } else {
      syncCart([...cart, { product, quantity }]);
    }
  };

  const removeFromCart = (productId: string) => {
    syncCart(cart.filter((item) => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const updated = cart.map((item) =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    syncCart(updated);
  };

  const clearCart = () => {
    syncCart([]);
  };

  const toggleWishlist = (productId: string) => {
    if (wishlist.includes(productId)) {
      syncWishlist(wishlist.filter((id) => id !== productId));
    } else {
      syncWishlist([...wishlist, productId]);
    }
  };

  const login = (email: string) => {
    setIsLoggedIn(true);
    localStorage.setItem('atelier_is_logged_in', JSON.stringify(true));
    // update email in profile
    const updatedProfile = { ...userProfile, email };
    setUserProfile(updatedProfile);
    localStorage.setItem('atelier_profile', JSON.stringify(updatedProfile));
  };

  const logout = () => {
    setIsLoggedIn(false);
    localStorage.setItem('atelier_is_logged_in', JSON.stringify(false));
  };

  const updateProfile = (profile: Partial<typeof userProfile>) => {
    const updated = { ...userProfile, ...profile };
    setUserProfile(updated);
    localStorage.setItem('atelier_profile', JSON.stringify(updated));
  };

  const addOrder = (order: Order) => {
    const newOrders = [order, ...orders];
    syncOrders(newOrders);
  };

  return (
    <AppContext.Provider
      value={{
        products: mockProducts,
        cart,
        wishlist,
        orders,
        isLoggedIn,
        userProfile,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        login,
        logout,
        updateProfile,
        addOrder
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
