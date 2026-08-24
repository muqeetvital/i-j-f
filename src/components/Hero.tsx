'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Image with Parallax-like Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
        style={{ backgroundImage: `url('/assets/hero.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-bg-primary" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        <span className="text-gold-primary uppercase tracking-widest text-xs sm:text-sm font-semibold mb-4 animate-fade-in-up duration-700">
          Crafting Masterpieces Since 1960
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-text-primary tracking-wide leading-tight mb-6 max-w-3xl">
          Exquisite Gold & <br />
          <span className="text-gold-light">Diamond Jewelry</span>
        </h1>
        <p className="text-text-secondary text-sm sm:text-base md:text-lg max-w-2xl mb-10 leading-relaxed font-light">
          Discover a legacy of pure gold bars, traditional craftsmanship, and timeless designs at Faisalabad&apos;s premier jewelry destination.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#collection"
            className="px-8 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-text-dark bg-gold-gradient rounded border border-gold-light/20 hover:shadow-gold-glow hover:-translate-y-0.5 transition-all duration-300"
          >
            Explore Collection
          </a>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 animate-bounce">
        <span className="text-[10px] tracking-widest uppercase text-text-secondary">
          Scroll Down
        </span>
        <ChevronDown className="w-4 h-4 text-gold-primary" />
      </div>
    </section>
  );
}
