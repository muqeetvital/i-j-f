'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Product } from './ProductCard';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [product]);

  if (!product) return null;

  const purity = product.metalPurity || '22K Gold';
  const weight = product.estimatedWeight || 'Custom Weight';
  const imageUrl = product.imageUrl || '/assets/necklace.jpg';
  const referenceCode = product.referenceCode || 'IJ-Custom';
  const categoryName = product.category ? product.category.toUpperCase() : 'NECKLACE';

  const whatsappMessage =
    `Hi Ikram Jewellers, I'm interested in viewing or ordering the following catalogue item:\n\n` +
    `• Product Name: ${product.name}\n` +
    `• Reference Ref: ${referenceCode}\n` +
    `• Metal Purity: ${purity}\n` +
    `• Weight: ${weight}\n\n` +
    `Please let me know availability and pricing details.`;

  const whatsappUrl = `https://wa.me/923217624688?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
      <div className="relative w-full max-w-4xl bg-bg-secondary border border-gold-primary/10 rounded-lg overflow-hidden max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-text-secondary hover:text-gold-primary transition-colors bg-black/40 rounded-full"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image Area */}
          <div className="relative aspect-square md:aspect-auto md:h-full min-h-[300px] bg-neutral-900 flex items-center justify-center overflow-hidden">
            <img
              src={imageUrl}
              alt={product.name}
              className="object-cover w-full h-full"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/assets/necklace.jpg';
              }}
            />
          </div>

          {/* Info Area */}
          <div className="p-8 flex flex-col justify-center">
            <span className="text-xs uppercase tracking-widest text-gold-primary font-semibold mb-2">
              {purity} • {categoryName}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-text-primary mb-4 leading-tight">
              {product.name}
            </h2>
            <div className="w-12 h-0.5 bg-gold-primary mb-6" />

            <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-6 font-light">
              {product.description ||
                'Exquisite bespoke handcrafted jewelry piece from Ikram Jewellers.'}
            </p>

            {/* Spec list */}
            <div className="flex flex-col gap-3 mb-8 border-t border-b border-border-primary/5 py-4">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary font-light">Reference Code:</span>
                <strong className="text-text-primary font-semibold">{referenceCode}</strong>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary font-light">Estimated Weight:</span>
                <strong className="text-text-primary font-semibold">{weight}</strong>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary font-light">Metal Purity:</span>
                <strong className="text-text-primary font-semibold">{purity}</strong>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary font-light">Availability:</span>
                <strong className="text-gold-primary font-semibold">Made to Order</strong>
              </div>
            </div>

            {/* CTA Action */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold uppercase tracking-wider text-text-dark bg-gold-gradient rounded border border-gold-light/20 hover:shadow-gold-glow transition-all duration-300"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.035-4.655l.388.23c1.551.921 3.426 1.408 5.54 1.409 5.56 0 10.083-4.52 10.087-10.081.002-2.694-1.045-5.228-2.951-7.136C17.25 1.859 14.72 .812 12.012.812 6.452.812 1.93 5.334 1.927 10.897c-.001 2.016.521 3.992 1.513 5.722l.248.432-1.004 3.666 3.408-.894z" />
              </svg>
              <span>Order / Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 -z-10" />
    </div>
  );
}
