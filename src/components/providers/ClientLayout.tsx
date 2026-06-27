'use client';

import { useState } from 'react';
import Loader from '@/components/common/Loader';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import CustomCursor from '@/components/common/CustomCursor';
import SmoothScroll from '@/components/common/SmoothScroll';
import { AppProvider } from '@/context/AppContext';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);

  return (
    <AppProvider>
      <Loader onComplete={() => setLoading(false)} />
      <SmoothScroll>
        <CustomCursor />
        <div 
          className="flex flex-col min-h-screen"
          style={{ 
            opacity: loading ? 0 : 1, 
            transition: 'opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
            visibility: loading ? 'hidden' : 'visible'
          }}
        >
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </SmoothScroll>
    </AppProvider>
  );
}
