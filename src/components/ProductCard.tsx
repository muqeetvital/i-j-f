'use client';

import React from 'react';

export interface Product {
  id: string;
  name: string;
  referenceCode: string | null;
  basePrice: number;
  estimatedWeight: string | null;
  metalPurity: string | null;
  category: string | null;
  description: string | null;
  imageUrl: string | null;
  listed: boolean;
}

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const purity = product.metalPurity || '22K Gold';
  const weight = product.estimatedWeight || 'Custom Weight';
  const imageUrl = product.imageUrl || '/assets/necklace.jpg';
  const referenceCode = product.referenceCode || 'IJ-Custom';

  const priceText =
    product.basePrice && product.basePrice > 0
      ? `Rs. ${new Intl.NumberFormat('en-US').format(product.basePrice)}`
      : 'Price on Request';

  const whatsappMessage = `Hi Ikram Jewellers, I am interested in the ${product.name} (Ref: ${referenceCode}).`;
  const whatsappUrl = `https://wa.me/923217624688?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="flex flex-col bg-bg-card rounded-lg overflow-hidden border border-border-primary/5 hover:border-gold-primary/20 transition-all duration-300 group hover:shadow-lg">
      {/* Image Area */}
      <div
        onClick={() => onQuickView(product)}
        className="relative aspect-square bg-neutral-900 cursor-pointer overflow-hidden"
      >
        <img
          src={imageUrl}
          alt={product.name}
          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/assets/necklace.jpg';
          }}
        />
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="px-5 py-2 text-xs font-semibold tracking-wider uppercase border border-gold-light text-gold-light bg-black/20 rounded hover:bg-gold-primary hover:text-text-dark transition-colors duration-300">
            Quick View
          </span>
        </div>
      </div>

      {/* Info Area */}
      <div className="p-5 flex flex-col flex-grow">
        <span className="text-[10px] uppercase tracking-widest text-gold-primary font-semibold mb-1.5">
          {purity}
        </span>
        <h3
          onClick={() => onQuickView(product)}
          className="font-serif text-lg text-text-primary mb-2 line-clamp-1 hover:text-gold-light cursor-pointer transition-colors"
        >
          {product.name}
        </h3>
        <p className="text-xs text-text-secondary flex items-center gap-1.5 mb-4 font-light">
          <svg className="w-3.5 h-3.5 text-gold-primary/60 fill-current" viewBox="0 0 24 24">
            <path d="M12 3a3 3 0 00-3 3v1H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-4V6a3 3 0 00-3-3zm1 4v-1a1 1 0 00-2 0v1h2z" />
          </svg>
          Est. Weight: {weight}
        </p>

        {/* Bottom Section */}
        <div className="mt-auto pt-3 border-t border-border-primary/5 flex items-center justify-between">
          <span className="text-sm font-semibold tracking-wide text-gold-light">
            {priceText}
          </span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full bg-emerald-500/10 hover:bg-emerald-500 text-emerald-500 hover:text-white flex items-center justify-center transition-colors duration-300"
            aria-label="Inquire on WhatsApp"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.035-4.655l.388.23c1.551.921 3.426 1.408 5.54 1.409 5.56 0 10.083-4.52 10.087-10.081.002-2.694-1.045-5.228-2.951-7.136C17.25 1.859 14.72 .812 12.012.812 6.452.812 1.93 5.334 1.927 10.897c-.001 2.016.521 3.992 1.513 5.722l.248.432-1.004 3.666 3.408-.894z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
