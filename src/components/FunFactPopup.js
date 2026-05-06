'use client';
import { useState, useEffect } from 'react';
import { getRandomFunFact } from '@/data/funFacts';

export default function FunFactPopup() {
  const [visible, setVisible] = useState(false);
  const [fact, setFact] = useState(null);

  useEffect(() => {
    // Show a fun fact after 8 seconds, then every 60 seconds
    const initialTimer = setTimeout(() => {
      setFact(getRandomFunFact());
      setVisible(true);
    }, 8000);

    const interval = setInterval(() => {
      setFact(getRandomFunFact());
      setVisible(true);
    }, 60000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  // Auto-hide after 8 seconds
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => setVisible(false), 8000);
      return () => clearTimeout(timer);
    }
  }, [visible, fact]);

  if (!visible || !fact) return null;

  return (
    <div className="fun-fact-popup">
      <button className="fun-fact-close" onClick={() => setVisible(false)}>×</button>
      <div className="fun-fact-header">
        <span>{fact.emoji}</span>
        <span>Did You Know?</span>
      </div>
      <p className="fun-fact-text">{fact.fact}</p>
    </div>
  );
}
