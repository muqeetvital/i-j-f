'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import ProductCard, { Product } from './ProductCard';
import QuickViewModal from './QuickViewModal';
import { supabase } from '@/utils/supabase';
import { Search } from 'lucide-react';

const LOCAL_FALLBACK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Imperial Bridal Necklace Set',
    referenceCode: 'IJ-N01',
    category: 'necklace',
    metalPurity: '22K Gold',
    estimatedWeight: '8.50 Tola',
    description: 'An ornate traditional Pakistani bridal necklace set. Features intricate gold filigree, drop pearls, and studded ruby accents. Ideal for brides seeking absolute heritage luxury.',
    imageUrl: '/assets/necklace.jpg',
    basePrice: 0,
    listed: true,
  },
  {
    id: '2',
    name: 'Princess Cut Solitaire Ring',
    referenceCode: 'IJ-R02',
    category: 'ring',
    metalPurity: '18K White Gold',
    estimatedWeight: '1.2 Carat Diamond',
    description: 'A timeless expression of love. Exquisite princess cut center solitaire diamond with a VVS clarity rating, hand-set on a luxurious 18K white gold band with side-channel diamonds.',
    imageUrl: '/assets/ring.jpg',
    basePrice: 0,
    listed: true,
  },
  {
    id: '3',
    name: 'Ornate Bridal Kara Set',
    referenceCode: 'IJ-B03',
    category: 'bangle',
    metalPurity: '22K Gold',
    estimatedWeight: '4.25 Tola',
    description: 'A pair of traditional gold karas featuring masterfully engraved floral patterns and antique gold finishing. Complete with safety locks and custom sizing options.',
    imageUrl: '/assets/bangles.jpg',
    basePrice: 0,
    listed: true,
  },
  {
    id: '4',
    name: 'Imperial Chandelier Jhumkas',
    referenceCode: 'IJ-E04',
    category: 'earring',
    metalPurity: '22K Gold',
    estimatedWeight: '2.10 Tola',
    description: 'Graceful traditional Pakistani chandelier earrings. Features detailed dome work (jhumki) decorated with real Basra pearl drops and sparkling micro-stone details.',
    imageUrl: '/assets/earrings.jpg',
    basePrice: 0,
    listed: true,
  },
  {
    id: '5',
    name: 'Royal Antique Gold Choker Set',
    referenceCode: 'IJ-N05',
    category: 'necklace',
    metalPurity: '22K Gold',
    estimatedWeight: '6.80 Tola',
    description: 'A stunning hand-crafted choker set featuring intricate antique gold work, semi-precious stone settings, and matching drop earrings.',
    imageUrl: '/assets/necklace2.jpg',
    basePrice: 0,
    listed: true,
  },
  {
    id: '6',
    name: 'Classic Diamond Halo Ring',
    referenceCode: 'IJ-R06',
    category: 'ring',
    metalPurity: '18K Yellow Gold',
    estimatedWeight: '0.75 Carat Diamond',
    description: 'A breathtaking halo engagement ring. Featuring a brilliant round cut center diamond surrounded by a sparkling halo of micro-pave diamonds on an 18K yellow gold band.',
    imageUrl: '/assets/ring2.jpg',
    basePrice: 0,
    listed: true,
  },
  {
    id: '7',
    name: 'Vintage Filigree Gold Kada',
    referenceCode: 'IJ-B07',
    category: 'bangle',
    metalPurity: '21K Gold',
    estimatedWeight: '3.10 Tola',
    description: 'A vintage filigree bracelet (kada) crafted in 21K gold. Showcases traditional handmade wire-work and a hidden push-lock clasp.',
    imageUrl: '/assets/bangles2.jpg',
    basePrice: 0,
    listed: true,
  },
  {
    id: '8',
    name: 'Pearl Drop Bridal Earrings',
    referenceCode: 'IJ-E08',
    category: 'earring',
    metalPurity: '22K Gold',
    estimatedWeight: '1.85 Tola',
    description: 'Exquisite bridal earrings displaying classic Pakistani craftsmanship. Perfect hanging chandelier style adorned with high-grade Basra pearls and gold tassels.',
    imageUrl: '/assets/earrings2.jpg',
    basePrice: 0,
    listed: true,
  },
];

export default function CollectionSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      // Try to fetch from Supabase
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('listed', true)
        .order('createdAt', { ascending: false });

      if (error) throw error;

      if (data && data.length > 0) {
        setProducts(data);
      } else {
        // Fallback to local data
        setProducts(LOCAL_FALLBACK_PRODUCTS);
      }
    } catch (err) {
      console.warn('Supabase fetch failed, loading local fallback data:', err);
      setProducts(LOCAL_FALLBACK_PRODUCTS);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 0);

    // Subscribe to realtime database changes
    const channel = supabase
      .channel('products_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'products' },
        () => {
          fetchProducts();
        }
      )
      .subscribe();

    return () => {
      clearTimeout(timer);
      supabase.removeChannel(channel);
    };
  }, [fetchProducts]);

  // Filter products based on active tab and search query
  const filteredProducts = useMemo(() => {
    let result = products;

    // Filter by Tab Category
    if (activeTab !== 'all') {
      result = result.filter(
        (p) => p.category?.toLowerCase() === activeTab.toLowerCase()
      );
    }

    // Filter by Search Query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.referenceCode?.toLowerCase().includes(q) ||
          p.metalPurity?.toLowerCase().includes(q)
      );
    }

    return result;
  }, [products, activeTab, searchQuery]);

  return (
    <section id="collection" className="py-24 bg-bg-primary relative border-t border-border-primary/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center flex flex-col items-center mb-16">
          <span className="text-gold-primary uppercase tracking-widest text-xs font-semibold mb-2">
            Exquisite Catalogue
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-text-primary tracking-wide">
            The Masterpiece Collection
          </h2>
          <div className="w-16 h-0.5 bg-gold-primary mt-4" />
        </div>

        {/* Filters and Search Bar Container */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 border-b border-border-primary/5 pb-8">
          {/* Tab Filters */}
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              { id: 'all', label: 'All Catalog' },
              { id: 'necklace', label: 'Necklaces' },
              { id: 'ring', label: 'Rings' },
              { id: 'bangle', label: 'Bangles & Karas' },
              { id: 'earring', label: 'Earrings' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2 text-xs font-medium tracking-wider uppercase rounded transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gold-primary text-text-dark font-semibold shadow-gold-glow'
                    : 'bg-bg-secondary text-text-secondary border border-border-primary/5 hover:border-gold-primary/20 hover:text-text-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full max-w-sm">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-secondary/60">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search by name, ref, or purity..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-bg-secondary border border-border-primary/10 rounded text-sm text-text-primary placeholder-text-secondary/50 focus:outline-hidden focus:border-gold-primary transition-all duration-300"
            />
          </div>
        </div>

        {/* Collection Grid */}
        {loading ? (
          <div className="py-24 flex flex-col items-center justify-center gap-4">
            <div className="w-10 h-10 border-4 border-gold-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-text-secondary tracking-wide uppercase">
              Loading our masterworks...
            </p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center justify-center border border-dashed border-border-primary/10 rounded-lg">
            <svg
              className="w-12 h-12 text-gold-primary/40 mb-4 stroke-current"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M12 3L2 12h3v8h14v-8h3L12 3zm0 13a3 3 0 110-6 3 3 0 010 6z"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="text-text-secondary text-sm">
              No jewelry items match your selection. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
