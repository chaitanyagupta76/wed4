"use client";
import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeOut(true), 2000);
    const hideTimer = setTimeout(() => setVisible(false), 2800);
    return () => { clearTimeout(timer); clearTimeout(hideTimer); };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center transition-opacity duration-700 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}
      style={{ background: 'linear-gradient(135deg, #091321 0%, #0d1b2a 50%, #1b3a5c 100%)' }}
    >
      {/* Decorative ring */}
      <div className="relative mb-8">
        <div className="w-32 h-32 rounded-full border-4 animate-spin"
          style={{
            borderColor: 'transparent',
            borderTopColor: '#d4af37',
            borderRightColor: '#d4af37',
            animationDuration: '2s',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl" style={{ color: '#d4af37' }}>💍</span>
        </div>
      </div>

      <h1
        className="text-3xl md:text-5xl font-bold italic mb-4 animate-pulse"
        style={{
          color: '#d4af37',
          fontFamily: 'var(--font-playfair), Georgia, serif',
          textShadow: '0 0 30px rgba(212,175,55,0.3)',
        }}
      >
        Vikram & Anjali
      </h1>
      <p className="text-base md:text-lg tracking-[0.3em] uppercase"
        style={{ color: '#f3e5ab' }}>
        Loading...
      </p>
    </div>
  );
}
