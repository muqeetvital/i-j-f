'use client';

import React from 'react';
import { MapPin, Mail, ArrowUpRight } from 'lucide-react';

interface SiteSettings {
  websiteName: string;
  logoUrl: string | null;
  brandIconUrl: string | null;
}

interface FooterProps {
  settings: SiteSettings | null;
}

export default function Footer({ settings }: FooterProps) {
  const websiteName = settings?.websiteName || 'IKRAM JEWELLERS';
  const logoUrl = settings?.logoUrl || '/assets/logo.png';

  return (
    <footer className="bg-bg-secondary border-t border-border-primary/5 py-16 text-text-secondary">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand Details */}
        <div className="flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <img
              src={logoUrl}
              alt={`${websiteName} Logo`}
              className="w-10 h-10 object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/assets/logo.png';
              }}
            />
            <span className="font-serif text-xl tracking-wider text-gold-light font-semibold">
              {websiteName}
            </span>
          </div>
          <p className="text-sm font-light leading-relaxed mb-6">
            Pure Gold & Diamonds. Sourcing luxury and trust since 1960. Located in the heart of Faisalabad.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://www.threads.net/@ikram.jewellers"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-bg-card border border-border-primary/10 hover:border-gold-primary/30 flex items-center justify-center hover:text-gold-light transition-all"
              title="Threads"
            >
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/ikram.jewellers"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-bg-card border border-border-primary/10 hover:border-gold-primary/30 flex items-center justify-center hover:text-gold-light transition-all"
              title="Instagram"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a
              href="https://wa.me/923217624688"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-bg-card border border-border-primary/10 hover:border-gold-primary/30 flex items-center justify-center hover:text-gold-light transition-all"
              title="WhatsApp"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.035-4.655l.388.23c1.551.921 3.426 1.408 5.54 1.409 5.56 0 10.083-4.52 10.087-10.081.002-2.694-1.045-5.228-2.951-7.136C17.25 1.859 14.72 .812 12.012.812 6.452.812 1.93 5.334 1.927 10.897c-.001 2.016.521 3.992 1.513 5.722l.248.432-1.004 3.666 3.408-.894z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col">
          <h4 className="font-serif text-lg text-text-primary tracking-wide mb-6">
            Quick Links
          </h4>
          <ul className="flex flex-col gap-3.5 text-sm font-light">
            <li>
              <a href="#home" className="hover:text-gold-light transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#collection" className="hover:text-gold-light transition-colors">
                Showcase Gallery
              </a>
            </li>
            <li>
              <a href="#heritage" className="hover:text-gold-light transition-colors">
                Our History
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-gold-light transition-colors">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Direct Contact */}
        <div className="flex flex-col">
          <h4 className="font-serif text-lg text-text-primary tracking-wide mb-6">
            Direct Contact
          </h4>
          <ul className="flex flex-col gap-4 text-sm font-light">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-gold-primary mt-1 shrink-0" />
              <span>Chase Up Plaza, Satiyana Road, Faisalabad</span>
            </li>
            <li className="flex items-start gap-3">
              <svg className="w-4 h-4 text-gold-primary mt-1 shrink-0 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.035-4.655l.388.23c1.551.921 3.426 1.408 5.54 1.409 5.56 0 10.083-4.52 10.087-10.081.002-2.694-1.045-5.228-2.951-7.136C17.25 1.859 14.72 .812 12.012.812 6.452.812 1.93 5.334 1.927 10.897c-.001 2.016.521 3.992 1.513 5.722l.248.432-1.004 3.666 3.408-.894z" />
              </svg>
              <span>+92 321 7624688</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-gold-primary mt-1 shrink-0" />
              <span>contact@ikram-jewellers.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-border-primary/5 mt-12 pt-8 text-center text-xs font-light tracking-wide">
        <p>&copy; {new Date().getFullYear()} {websiteName}. All Rights Reserved. Established 1960. Designed with luxury.</p>
      </div>
    </footer>
  );
}
