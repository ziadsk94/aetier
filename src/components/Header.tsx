'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          isScrolled
            ? 'h-20 bg-parchment/85 backdrop-blur-[10px] border-b border-fog'
            : 'h-24 lg:h-24 md:h-20 bg-transparent'
        }`}
      >
        <div className="h-full px-16 lg:px-16 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <svg
              width="120"
              height="24"
              viewBox="0 0 120 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 max-h-6"
            >
              <text
                x="0"
                y="18"
                fontFamily="var(--font-canela)"
                fontSize="20"
                fontWeight="500"
                fill="var(--ink)"
              >
                AETIER
              </text>
            </svg>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center">
            <Link
              href="/work"
              className={`relative text-base font-medium text-ink hover:text-ink transition-colors duration-250 group mr-12 ${
                pathname === '/work' ? 'active' : ''
              }`}
            >
              Work
              <span className={`absolute bottom-0 left-0 h-px bg-terra transition-all duration-250 ease-out ${
                pathname === '/work' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
            <Link
              href="/services"
              className={`relative text-base font-medium text-ink hover:text-ink transition-colors duration-250 group mr-12 ${
                pathname === '/services' ? 'active' : ''
              }`}
            >
              Services
              <span className={`absolute bottom-0 left-0 h-px bg-terra transition-all duration-250 ease-out ${
                pathname === '/services' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
            <Link
              href="/journal"
              className={`relative text-base font-medium text-ink hover:text-ink transition-colors duration-250 group mr-12 ${
                pathname === '/journal' ? 'active' : ''
              }`}
            >
              Journal
              <span className={`absolute bottom-0 left-0 h-px bg-terra transition-all duration-250 ease-out ${
                pathname === '/journal' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 border border-stone text-ink hover:border-terra hover:bg-terra hover:text-parchment transition-all duration-250 ease-out hover:-translate-y-0.5"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden flex flex-col justify-center items-center w-6 h-6 space-y-1"
            aria-label="Toggle mobile menu"
          >
            <span
              className={`block w-6 h-0.5 bg-ink transition-all duration-300 ease-out ${
                isMobileMenuOpen ? 'rotate-45 translate-y-0.5' : ''
              }`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-ink transition-all duration-300 ease-out ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-0.5' : ''
              }`}
            ></span>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-parchment"
            onClick={closeMobileMenu}
          ></div>

          {/* Navigation Links */}
          <nav className="relative z-50 flex flex-col items-center justify-center h-full space-y-8">
            <Link
              href="/work"
              onClick={closeMobileMenu}
              className={`flex items-center text-4xl font-canela transition-colors duration-300 ${
                pathname === '/work' ? 'text-terra' : 'text-ink hover:text-terra'
              }`}
            >
              {pathname === '/work' && (
                <span className="w-2 h-2 bg-terra rounded-full mr-4"></span>
              )}
              Work
            </Link>
            <Link
              href="/services"
              onClick={closeMobileMenu}
              className={`flex items-center text-4xl font-canela transition-colors duration-300 ${
                pathname === '/services' ? 'text-terra' : 'text-ink hover:text-terra'
              }`}
            >
              {pathname === '/services' && (
                <span className="w-2 h-2 bg-terra rounded-full mr-4"></span>
              )}
              Services
            </Link>
            <Link
              href="/journal"
              onClick={closeMobileMenu}
              className={`flex items-center text-4xl font-canela transition-colors duration-300 ${
                pathname === '/journal' ? 'text-terra' : 'text-ink hover:text-terra'
              }`}
            >
              {pathname === '/journal' && (
                <span className="w-2 h-2 bg-terra rounded-full mr-4"></span>
              )}
              Journal
            </Link>
            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className={`flex items-center text-4xl font-canela transition-colors duration-300 ${
                pathname === '/contact' ? 'text-terra' : 'text-ink hover:text-terra'
              }`}
            >
              {pathname === '/contact' && (
                <span className="w-2 h-2 bg-terra rounded-full mr-4"></span>
              )}
              Contact
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
