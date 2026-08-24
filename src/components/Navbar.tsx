'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface SiteSettings {
  websiteName: string;
  logoUrl: string | null;
  brandIconUrl: string | null;
}

interface NavbarProps {
  settings: SiteSettings | null;
}

export default function Navbar({ settings }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const websiteName = settings?.websiteName || 'IKRAM JEWELLERS';
  const logoUrl = settings?.logoUrl || '/assets/logo.png';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-2.5 bg-bg-primary/95 border-b border-gold-primary/10 backdrop-blur-md'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo Area */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 overflow-hidden flex items-center justify-center">
              <img
                src={logoUrl}
                alt={`${websiteName} Logo`}
                className="object-contain w-full h-full"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/logo.png';
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="logo-main font-serif text-lg tracking-wider text-gold-light group-hover:text-gold-primary transition-colors font-semibold">
                {websiteName}
              </span>
              <span className="text-[9px] tracking-widest text-text-secondary uppercase">
                EST. 1960 • GOLD & DIAMOND
              </span>
            </div>
          </a>

          {/* Desktop Nav Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {['Home', 'Collection', 'Heritage', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium tracking-wide text-text-secondary hover:text-gold-light transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-gold-primary after:transition-all hover:after:w-full"
              >
                {item === 'Heritage' ? 'Our Heritage' : item}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/923217624688"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-text-dark bg-gold-gradient rounded border border-gold-light/20 hover:shadow-gold-glow transition-all duration-300"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.035-4.655l.388.23c1.551.921 3.426 1.408 5.54 1.409 5.56 0 10.083-4.52 10.087-10.081.002-2.694-1.045-5.228-2.951-7.136C17.25 1.859 14.72 .812 12.012.812 6.452.812 1.93 5.334 1.927 10.897c-.001 2.016.521 3.992 1.513 5.722l.248.432-1.004 3.666 3.408-.894z" />
              </svg>
              <span>Enquire</span>
            </a>
            <button
              onClick={toggleMenu}
              className="p-2 md:hidden text-text-primary hover:text-gold-primary transition-colors"
              aria-label="Toggle Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-72 bg-bg-secondary border-l border-gold-primary/10 shadow-2xl p-6 flex flex-col gap-6 transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-gold-primary/10 pb-4">
          <span className="font-serif text-gold-light tracking-wide font-semibold">Menu</span>
          <button
            onClick={toggleMenu}
            className="p-1 text-text-secondary hover:text-gold-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex flex-col gap-4">
          {['Home', 'Collection', 'Heritage', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-text-secondary hover:text-gold-light transition-colors py-2 border-b border-gold-primary/5"
            >
              {item === 'Heritage' ? 'Our Heritage' : item}
            </a>
          ))}
        </nav>

        <a
          href="https://wa.me/923217624688"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto flex items-center justify-center gap-2 w-full py-3 text-sm font-semibold uppercase tracking-wider text-text-dark bg-gold-gradient rounded hover:shadow-gold-glow transition-all duration-300"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.035-4.655l.388.23c1.551.921 3.426 1.408 5.54 1.409 5.56 0 10.083-4.52 10.087-10.081.002-2.694-1.045-5.228-2.951-7.136C17.25 1.859 14.72 .812 12.012.812 6.452.812 1.93 5.334 1.927 10.897c-.001 2.016.521 3.992 1.513 5.722l.248.432-1.004 3.666 3.408-.894z" />
          </svg>
          <span>Chat on WhatsApp</span>
        </a>
      </div>
      {/* Drawer Overlay */}
      {isOpen && (
        <div
          onClick={toggleMenu}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs md:hidden"
        />
      )}
    </>
  );
}
