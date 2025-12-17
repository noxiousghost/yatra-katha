'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-black/80 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text text-transparent hover:from-gray-100 hover:to-gray-300 transition-all duration-300"
        >
          Portfolio
        </Link>

        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium"
          >
            Home
          </Link>
          <Link
            href="/blog"
            className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium"
          >
            Blog
          </Link>
          <Link
            href="/about"
            className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="px-5 py-2 rounded-full bg-gradient-to-r from-gray-700 to-gray-900 hover:from-gray-600 hover:to-gray-800 text-white font-medium transition-all duration-300 transform hover:scale-105"
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
