'use client';
import { useState, useEffect } from 'react';

export default function DonutLoader({ text = 'Cooking up something delicious...' }) {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(d => d.length >= 3 ? '' : d + '.');
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="donut-loader-overlay">
      <div className="donut-loader">
        <svg viewBox="0 0 100 100" width="80" height="80">
          {/* Donut body */}
          <circle cx="50" cy="50" r="40" fill="#D2691E" />
          <circle cx="50" cy="50" r="18" fill="#fefdf8" />
          {/* Icing */}
          <path
            d="M 10 50 Q 10 15, 50 10 Q 90 15, 90 50 Q 88 35, 75 28 Q 60 20, 50 25 Q 40 20, 25 28 Q 12 35, 10 50 Z"
            fill="#ec4899"
          />
          {/* Sprinkles */}
          <rect x="30" y="18" width="6" height="2.5" rx="1" fill="#f59e0b" transform="rotate(-20 33 19)" />
          <rect x="55" y="15" width="6" height="2.5" rx="1" fill="#22c55e" transform="rotate(15 58 16)" />
          <rect x="42" y="13" width="6" height="2.5" rx="1" fill="#3b82f6" transform="rotate(-10 45 14)" />
          <rect x="65" y="22" width="6" height="2.5" rx="1" fill="#ef4444" transform="rotate(30 68 23)" />
          <rect x="22" y="25" width="6" height="2.5" rx="1" fill="#a855f7" transform="rotate(-35 25 26)" />
          <rect x="48" y="22" width="5" height="2.5" rx="1" fill="#f97316" transform="rotate(5 50 23)" />
          {/* Bite taken out */}
          <circle cx="85" cy="55" r="14" fill="#fefdf8" />
        </svg>
      </div>
      <p className="donut-loader-text">{text}{dots}</p>
    </div>
  );
}
