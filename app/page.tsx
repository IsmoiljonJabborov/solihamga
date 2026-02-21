// app/page.tsx or components/RomanticHero.tsx
'use client';

import { useEffect, useState } from 'react';

// Custom hook for dark mode
function useDarkMode() {
  const [theme, setTheme] = useState(() =>
    typeof window !== 'undefined'
      ? localStorage.theme || 'light'
      : 'light'
  );

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  return { theme, setTheme };
}

// Heart SVG as a React component
function HeartIcon({ className = '' }) {
  return (
    <svg
      className={`w-8 h-8 ${className}`}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 
      2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 
      3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 
      3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export default function RomanticHero() {
  const { theme, setTheme } = useDarkMode();
  const [kisses, setKisses] = useState<string[]>([]);

  const sendKisses = () => {
    // Generate thousands of kisses
    const newKisses = Array.from({ length: 200 }, () => '💋');
    setKisses(newKisses);
    // Clear after a while
    setTimeout(() => setKisses([]), 4000);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-gradient-to-br from-pink-100 via-orange-100 to-yellow-100 dark:from-rose-950 dark:via-pink-900 dark:to-yellow-900 transition-colors duration-500 relative overflow-hidden">
      {/* Theme Toggle */}
      <button
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        aria-label="Toggle dark mode"
        className="absolute top-6 right-6 p-2 rounded-full border border-rose-200 dark:border-rose-700 bg-white/80 dark:bg-slate-800/80 text-rose-500 dark:text-rose-200 hover:bg-rose-50 dark:hover:bg-rose-900 transition"
      >
        {theme === 'dark' ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="5" stroke="currentColor" />
            <path strokeLinecap="round" d="M12 1v2m0 18v2m11-11h-2M3 12H1m16.95 7.07l-1.41-1.41M6.46 6.46L5.05 5.05m12.02 0l-1.41 1.41M6.46 17.54l-1.41 1.41" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" />
          </svg>
        )}
      </button>

      {/* Decorative Heart */}
      <div className="mb-4 animate-pulse">
        <HeartIcon className="text-rose-400 dark:text-rose-300" />
      </div>

      {/* Sally's Avatar */}
      <img
         src="/Soliham.png"
          alt="Sally's radiant smile"
          className="w-1/2 h-1/2 md:w-50 md:h- rounded-full border-2 border-rose-200 dark:border-rose-700 shadow-lg object-cover mb-6"
        />
      {/* Glassmorphism Card */}
      <section className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 dark:border-slate-700 px-8 py-10 max-w-2xl w-full text-center transition">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-rose-600 dark:text-rose-400 mb-4">
          Soliham, qalbimning eng yoqimli kuyi
        </h1>
        <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 leading-relaxed mb-8">
          Soliham, every moment with you is a poem I never want to end. Your laughter is my favorite melody, your kindness the light that guides me home. In your eyes, I find galaxies of hope, and in your embrace, I discover the meaning of forever. My love for you is endless—a journey written in the stars, cherished in every heartbeat.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <button
            className="bg-gradient-to-r from-pink-400 via-rose-400 to-yellow-300 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition focus:outline-none focus:ring-4 focus:ring-pink-200 dark:focus:ring-rose-900"
          >
            Read My Love Letter
          </button>
          <button
            onClick={sendKisses}
            className="bg-white/80 dark:bg-slate-700/80 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-700 px-8 py-3 rounded-full shadow hover:bg-rose-50 dark:hover:bg-rose-900 transition focus:outline-none focus:ring-4 focus:ring-rose-100 dark:focus:ring-rose-900"
          >
            Send a Kiss
          </button>
        </div>
      </section>

      {/* Kiss Emojis Overlay */}
      {kisses.length > 0 && (
        <div className="absolute inset-0 flex flex-wrap items-center justify-center pointer-events-none">
          {kisses.map((kiss, i) => (
            <span
              key={i}
              className="text-4xl animate-bounce m-2"
              style={{
                animationDuration: `${1 + Math.random() * 2}s`,
                transform: `translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px)`
              }}
            >
              {kiss}
            </span>
          ))}
        </div>
      )}
    </main>
  );
}