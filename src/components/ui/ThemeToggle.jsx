import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  // Use localStorage so the app remembers your choice on refresh!
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || !('theme' in localStorage);
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="p-3 rounded-2xl bg-surface border border-primary/10 text-primary hover:bg-primary/10 transition-all active:scale-90 shadow-sm"
    >
      {isDark ? <Sun size={24} /> : <Moon size={24} />}
    </button>
  );
}