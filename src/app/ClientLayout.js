'use client';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import FunFactPopup from '@/components/FunFactPopup';
import DonutLoader from '@/components/DonutLoader';

const bgImages = [
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=600&fit=crop',
];

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [bgIndex, setBgIndex] = useState(0);
  const showFunFacts = !['/','/ auth','/onboarding'].includes(pathname);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  // Change background on route change
  useEffect(() => {
    const pathHash = pathname.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    setBgIndex(pathHash % bgImages.length);
  }, [pathname]);

  if (loading) {
    return <DonutLoader text="Preparing your healthy feast" />;
  }

  return (
    <>
      <div
        className="page-bg-image"
        style={{ backgroundImage: `url(${bgImages[bgIndex]})` }}
      />
      <Navbar />
      <main style={{ paddingBottom: '80px' }}>
        {children}
      </main>
      {showFunFacts && <FunFactPopup />}
    </>
  );
}
