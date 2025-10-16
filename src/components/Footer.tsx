'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-parchment border-t border-fog">
      <div className="max-w-7xl mx-auto px-16 lg:px-16 md:px-12 py-16">
        {/* Top Tier (Main Footer) */}
        <div className="hidden md:grid grid-cols-12 gap-8 mb-12">
          
          {/* Left Zone - Brand Anchor (Column 1) */}
          <div className="col-span-1">
            <Link href="/" className="block">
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
          </div>

          {/* Air Gap (Columns 2-7) */}
          <div className="col-span-6"></div>

          {/* Right Zone - Navigation (Columns 8-11) */}
          <div className="col-span-4">
            <div className="grid grid-cols-2 gap-8">
              
              {/* Site Navigation */}
              <div>
                <nav className="space-y-3">
                  <Link 
                    href="/work"
                    className="block font-satoshi text-ink hover:text-terra transition-colors duration-300"
                    style={{ fontSize: '16px' }}
                  >
                    Work
                  </Link>
                  <Link 
                    href="/services"
                    className="block font-satoshi text-ink hover:text-terra transition-colors duration-300"
                    style={{ fontSize: '16px' }}
                  >
                    Services
                  </Link>
                  <Link 
                    href="/journal"
                    className="block font-satoshi text-ink hover:text-terra transition-colors duration-300"
                    style={{ fontSize: '16px' }}
                  >
                    Journal
                  </Link>
                  <Link 
                    href="/contact"
                    className="block font-satoshi text-ink hover:text-terra transition-colors duration-300"
                    style={{ fontSize: '16px' }}
                  >
                    Contact
                  </Link>
                </nav>
              </div>

              {/* Social Navigation */}
              <div>
                <nav className="space-y-3">
                  <a 
                    href="https://linkedin.com/company/aetier"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-satoshi text-ink hover:text-terra transition-colors duration-300"
                    style={{ fontSize: '16px' }}
                  >
                    LinkedIn
                  </a>
                  <a 
                    href="https://instagram.com/aetier"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-satoshi text-ink hover:text-terra transition-colors duration-300"
                    style={{ fontSize: '16px' }}
                  >
                    Instagram
                  </a>
                </nav>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: Single Column Stacked Layout */}
        <div className="md:hidden mb-12">
          {/* AETIER Logotype */}
          <div className="mb-8">
            <Link href="/" className="block">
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
          </div>

          {/* Combined Navigation */}
          <div className="grid grid-cols-2 gap-8">
            
            {/* Site Navigation */}
            <div>
              <nav className="space-y-3">
                <Link 
                  href="/work"
                  className="block font-satoshi text-ink hover:text-terra transition-colors duration-300"
                  style={{ fontSize: '16px' }}
                >
                  Work
                </Link>
                <Link 
                  href="/services"
                  className="block font-satoshi text-ink hover:text-terra transition-colors duration-300"
                  style={{ fontSize: '16px' }}
                >
                  Services
                </Link>
                <Link 
                  href="/journal"
                  className="block font-satoshi text-ink hover:text-terra transition-colors duration-300"
                  style={{ fontSize: '16px' }}
                >
                  Journal
                </Link>
                <Link 
                  href="/contact"
                  className="block font-satoshi text-ink hover:text-terra transition-colors duration-300"
                  style={{ fontSize: '16px' }}
                >
                  Contact
                </Link>
              </nav>
            </div>

            {/* Social Navigation */}
            <div>
              <nav className="space-y-3">
                <a 
                  href="https://linkedin.com/company/aetier"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-satoshi text-ink hover:text-terra transition-colors duration-300"
                  style={{ fontSize: '16px' }}
                >
                  LinkedIn
                </a>
                <a 
                  href="https://instagram.com/aetier"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-satoshi text-ink hover:text-terra transition-colors duration-300"
                  style={{ fontSize: '16px' }}
                >
                  Instagram
                </a>
              </nav>
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div className="border-t border-fog mb-8"></div>

        {/* Bottom Tier (Legal) */}
        <div className="text-center">
          <div className="font-satoshi text-stone" style={{ fontSize: '12px' }}>
            © AETIER 2025
            <span className="mx-2">•</span>
            <Link 
              href="/privacy"
              className="hover:text-terra transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            <span className="mx-2">•</span>
            <Link 
              href="/terms"
              className="hover:text-terra transition-colors duration-300"
            >
              Terms of Service
            </Link>
            <span className="mx-2">•</span>
            <span className="text-stone">
              Designed & Developed by{' '}
              <a 
                href="https://ctrl-build.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-terra transition-colors duration-300"
              >
                CTRL+BUILD
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
