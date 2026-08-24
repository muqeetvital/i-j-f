'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/utils/supabase';
import ProductTable from './ProductTable';
import ProductModal from './ProductModal';
import SettingsPanel from './SettingsPanel';
import { Product } from '../ProductCard';
import { Gem, Eye, EyeOff, Sliders, LogOut, Database, Plus, CheckCircle, AlertCircle } from 'lucide-react';

const SEED_CATALOG_DATA = [
  {
    name: "Imperial Bridal Necklace Set",
    referenceCode: "IJ-N01",
    category: "necklace",
    metalPurity: "22K Gold",
    estimatedWeight: "8.50 Tola",
    description: "An ornate traditional Pakistani bridal necklace set. Features intricate gold filigree, drop pearls, and studded ruby accents. Ideal for brides seeking absolute heritage luxury.",
    imageUrl: "/assets/necklace.jpg",
    basePrice: 0,
    listed: true
  },
  {
    name: "Princess Cut Solitaire Ring",
    referenceCode: "IJ-R02",
    category: "ring",
    metalPurity: "18K White Gold",
    estimatedWeight: "1.2 Carat Diamond",
    description: "A timeless expression of love. Exquisite princess cut center solitaire diamond with a VVS clarity rating, hand-set on a luxurious 18K white gold band with side-channel diamonds.",
    imageUrl: "/assets/ring.jpg",
    basePrice: 0,
    listed: true
  },
  {
    name: "Ornate Bridal Kara Set",
    referenceCode: "IJ-B03",
    category: "bangle",
    metalPurity: "22K Gold",
    estimatedWeight: "4.25 Tola",
    description: "A pair of traditional gold karas featuring masterfully engraved floral patterns and antique gold finishing. Complete with safety locks and custom sizing options.",
    imageUrl: "/assets/bangles.jpg",
    basePrice: 0,
    listed: true
  },
  {
    name: "Imperial Chandelier Jhumkas",
    referenceCode: "IJ-E04",
    category: "earring",
    metalPurity: "22K Gold",
    estimatedWeight: "2.10 Tola",
    description: "Graceful traditional Pakistani chandelier earrings. Features detailed dome work (jhumki) decorated with real Basra pearl drops and sparkling micro-stone details.",
    imageUrl: "/assets/earrings.jpg",
    basePrice: 0,
    listed: true
  },
  {
    name: "Royal Antique Gold Choker Set",
    referenceCode: "IJ-N05",
    category: "necklace",
    metalPurity: "22K Gold",
    estimatedWeight: "6.80 Tola",
    description: "A stunning hand-crafted choker set featuring intricate antique gold work, semi-precious stone settings, and matching drop earrings.",
    imageUrl: "/assets/necklace2.jpg",
    basePrice: 0,
    listed: true
  },
  {
    name: "Classic Diamond Halo Ring",
    referenceCode: "IJ-R06",
    category: "ring",
    metalPurity: "18K Yellow Gold",
    estimatedWeight: "0.75 Carat Diamond",
    description: "A breathtaking halo engagement ring. Featuring a brilliant round cut center diamond surrounded by a sparkling halo of micro-pave diamonds on an 18K yellow gold band.",
    imageUrl: "/assets/ring2.jpg",
    basePrice: 0,
    listed: true
  },
  {
    name: "Vintage Filigree Gold Kada",
    referenceCode: "IJ-B07",
    category: "bangle",
    metalPurity: "21K Gold",
    estimatedWeight: "3.10 Tola",
    description: "A vintage filigree bracelet (kada) crafted in 21K gold. Showcases traditional handmade wire-work and a hidden push-lock clasp.",
    imageUrl: "/assets/bangles2.jpg",
    basePrice: 0,
    listed: true
  },
  {
    name: "Pearl Drop Bridal Earrings",
    referenceCode: "IJ-E08",
    category: "earring",
    metalPurity: "22K Gold",
    estimatedWeight: "1.85 Tola",
    description: "Exquisite bridal earrings displaying classic Pakistani craftsmanship. Perfect hanging chandelier style adorned with high-grade Basra pearls and gold tassels.",
    imageUrl: "/assets/earrings2.jpg",
    basePrice: 0,
    listed: true
  }
];

interface DashboardProps {
  adminEmail: string;
  onLogout: () => void;
}

export default function Dashboard({ adminEmail, onLogout }: DashboardProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activePanel, setActivePanel] = useState<'all' | 'listed' | 'hidden' | 'settings'>('all');
  const [websiteName, setWebsiteName] = useState('IKRAM JEWELLERS');
  const [logoUrl, setLogoUrl] = useState('/assets/logo.png');

  // Modal Control
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Toast Control
  const [toast, setToast] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const triggerToast = (text: string, type: 'success' | 'error') => {
    setToast({ text, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('createdAt', { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (err: unknown) {
      console.error('Fetch products error:', err);
      triggerToast('Error loading inventory products.', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchSiteSettings = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('settings')
        .select('*')
        .eq('key', 'site')
        .single();

      if (!error && data) {
        setWebsiteName(data.websiteName || 'IKRAM JEWELLERS');
        setLogoUrl(data.logoUrl || '/assets/logo.png');
      }
    } catch (err) {
      console.warn('Settings fetch err:', err);
    }
  }, []);

  useEffect(() => {
    // Run asynchronous fetches in next tick to avoid synchronous setState inside render loop
    const timer = setTimeout(() => {
      fetchProducts();
      fetchSiteSettings();
    }, 0);

    // Settings realtime changes
    const settingsChannel = supabase
      .channel('admin_settings_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'settings', filter: 'key=eq.site' },
        (payload) => {
          if (payload.new) {
            const data = payload.new as { websiteName?: string; logoUrl?: string };
            setWebsiteName(data.websiteName || 'IKRAM JEWELLERS');
            setLogoUrl(data.logoUrl || '/assets/logo.png');
          }
        }
      )
      .subscribe();

    // Products realtime changes
    const productsChannel = supabase
      .channel('admin_products_changes')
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
      supabase.removeChannel(settingsChannel);
      supabase.removeChannel(productsChannel);
    };
  }, [fetchProducts, fetchSiteSettings]);

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this jewelry item?')) return;

    try {
      // Find item first to delete storage image if applicable
      const prod = products.find((p) => p.id === id);
      const imageUrl = prod?.imageUrl;

      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw error;

      triggerToast('Product deleted from database.', 'success');

      // Attempt to clean up storage image if it was hosted in Supabase Storage
      if (imageUrl && imageUrl.includes('/storage/v1/object/public/jewellery-images/')) {
        try {
          const pathSegments = imageUrl.split('/jewellery-images/');
          if (pathSegments.length > 1) {
            const storagePath = pathSegments[1];
            await supabase.storage.from('jewellery-images').remove([storagePath]);
            console.log('Associated storage image removed.');
          }
        } catch (storageErr) {
          console.warn('Failed to delete storage file:', storageErr);
        }
      }
      fetchProducts();
    } catch (err: unknown) {
      console.error('Delete error:', err);
      const message = err instanceof Error ? err.message : 'Error occurred while deleting.';
      triggerToast(message, 'error');
    }
  };

  const handleToggleVisibility = async (product: Product) => {
    try {
      const { error } = await supabase
        .from('products')
        .update({ listed: !product.listed })
        .eq('id', product.id);

      if (error) throw error;
      triggerToast(
        `Product visibility updated to ${!product.listed ? 'Listed' : 'Hidden'}.`,
        'success'
      );
      fetchProducts();
    } catch (err: unknown) {
      console.error('Toggle visibility error:', err);
      const message = err instanceof Error ? err.message : 'Error updating visibility.';
      triggerToast(message, 'error');
    }
  };

  const handleSeedDatabase = async () => {
    if (products.length > 0) {
      if (
        !confirm(
          'Your database has products. Seeding will insert duplicate entries. Do you want to proceed?'
        )
      )
        return;
    }

    try {
      setLoading(true);
      const seedRecords = SEED_CATALOG_DATA.map((item) => ({
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }));

      const { error } = await supabase.from('products').insert(seedRecords);
      if (error) throw error;

      triggerToast('Database seeded with standard catalog records.', 'success');
      fetchProducts();
    } catch (err: unknown) {
      console.error('Seed database error:', err);
      const message = err instanceof Error ? err.message : 'Database seeding failed.';
      triggerToast(message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    onLogout();
  };

  // Helper stats calculation
  const totalItems = products.length;
  const listedItems = products.filter((p) => p.listed).length;
  const hiddenItems = totalItems - listedItems;

  const getFilteredProductsList = () => {
    if (activePanel === 'listed') {
      return products.filter((p) => p.listed);
    }
    if (activePanel === 'hidden') {
      return products.filter((p) => !p.listed);
    }
    return products;
  };

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col font-sans select-none pb-12">
      {/* Header / Navbar */}
      <header className="bg-bg-secondary border-b border-border-primary/10 py-3.5 sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={logoUrl}
              alt="Logo"
              className="w-10 h-10 object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/assets/logo.png';
              }}
            />
            <div className="flex flex-col">
              <span className="font-serif text-base tracking-wider text-gold-light font-semibold">
                {websiteName}
              </span>
              <span className="text-[9px] tracking-widest text-text-secondary uppercase">
                Inventory Console
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs font-light">
            <span className="hidden sm:inline text-text-secondary">{adminEmail}</span>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-1.5 px-4 py-2 border border-red-500/20 rounded hover:bg-red-500 hover:text-white transition-all text-red-400 cursor-pointer font-semibold uppercase tracking-wider"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto px-6 mt-8 grid grid-cols-1 md:grid-cols-[250px_1fr] gap-8 items-start flex-grow w-full">
        {/* Sidebar Nav */}
        <aside className="bg-bg-secondary border border-border-primary/10 rounded-lg p-5 flex flex-col gap-6 sticky top-24">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-gold-primary flex items-center gap-1.5 mb-1">
              <Gem className="w-3.5 h-3.5" />
              Jewellery
            </span>
            <button
              onClick={() => setActivePanel('all')}
              className={`w-full text-left px-3.5 py-2.5 rounded text-xs transition-colors flex items-center gap-2 cursor-pointer ${
                activePanel === 'all'
                  ? 'bg-gold-primary/15 text-gold-light border-l-2 border-gold-primary font-medium'
                  : 'text-text-secondary hover:bg-bg-primary hover:text-text-primary'
              }`}
            >
              <span>All Jewellery</span>
            </button>
            <button
              onClick={() => setActivePanel('listed')}
              className={`w-full text-left px-3.5 py-2.5 rounded text-xs transition-colors flex items-center gap-2 cursor-pointer ${
                activePanel === 'listed'
                  ? 'bg-gold-primary/15 text-gold-light border-l-2 border-gold-primary font-medium'
                  : 'text-text-secondary hover:bg-bg-primary hover:text-text-primary'
              }`}
            >
              <span>Listed (Public)</span>
            </button>
            <button
              onClick={() => setActivePanel('hidden')}
              className={`w-full text-left px-3.5 py-2.5 rounded text-xs transition-colors flex items-center gap-2 cursor-pointer ${
                activePanel === 'hidden'
                  ? 'bg-gold-primary/15 text-gold-light border-l-2 border-gold-primary font-medium'
                  : 'text-text-secondary hover:bg-bg-primary hover:text-text-primary'
              }`}
            >
              <span>Hidden (Drafts)</span>
            </button>
          </div>

          <div className="flex flex-col gap-2 border-t border-border-primary/5 pt-4">
            <span className="text-[10px] uppercase font-bold tracking-wider text-gold-primary flex items-center gap-1.5 mb-1">
              <Sliders className="w-3.5 h-3.5" />
              Settings
            </span>
            <button
              onClick={() => setActivePanel('settings')}
              className={`w-full text-left px-3.5 py-2.5 rounded text-xs transition-colors flex items-center gap-2 cursor-pointer ${
                activePanel === 'settings'
                  ? 'bg-gold-primary/15 text-gold-light border-l-2 border-gold-primary font-medium'
                  : 'text-text-secondary hover:bg-bg-primary hover:text-text-primary'
              }`}
            >
              <span>Website Identity</span>
            </button>
          </div>
        </aside>

        {/* Content Container */}
        <div className="flex flex-col gap-8 w-full">
          {activePanel !== 'settings' ? (
            <>
              {/* Header Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-text-secondary">
                    Console Overview
                  </span>
                  <h1 className="font-serif text-2xl text-text-primary font-medium">
                    Jewellery Showcase Dashboard
                  </h1>
                </div>
                <button
                  onClick={handleAddProduct}
                  className="px-5 py-2.5 bg-gold-gradient hover:shadow-gold-glow text-text-dark border border-gold-light/20 rounded font-semibold uppercase tracking-wider text-xs flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Jewellery</span>
                </button>
              </div>

              {/* Summary Stats Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-bg-secondary border border-border-primary/10 rounded-lg p-5 flex items-center justify-between shadow-xs">
                  <div>
                    <h3 className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
                      Total Items
                    </h3>
                    <span className="block text-2xl font-semibold text-text-primary mt-1">
                      {totalItems}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gold-primary/10 flex items-center justify-center text-gold-primary">
                    <Gem className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-bg-secondary border border-border-primary/10 rounded-lg p-5 flex items-center justify-between shadow-xs">
                  <div>
                    <h3 className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
                      Listed (Public)
                    </h3>
                    <span className="block text-2xl font-semibold text-text-primary mt-1">
                      {listedItems}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <Eye className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-bg-secondary border border-border-primary/10 rounded-lg p-5 flex items-center justify-between shadow-xs">
                  <div>
                    <h3 className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
                      Hidden (Drafts)
                    </h3>
                    <span className="block text-2xl font-semibold text-text-primary mt-1">
                      {hiddenItems}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-text-secondary">
                    <EyeOff className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-bg-secondary border border-border-primary/10 rounded-lg p-5 flex flex-col justify-between shadow-xs min-h-[90px]">
                  <div className="flex items-center justify-between w-full">
                    <div>
                      <h3 className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
                        Database Seeder
                      </h3>
                      <span className="block text-[10px] text-emerald-400 font-semibold mt-1">
                        System Connected
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                      <Database className="w-4 h-4" />
                    </div>
                  </div>
                  <button
                    onClick={handleSeedDatabase}
                    className="mt-2 w-full py-1 text-[9px] font-semibold uppercase tracking-wider text-gold-primary hover:text-text-dark bg-transparent hover:bg-gold-primary border border-gold-primary/30 hover:border-transparent rounded transition-colors cursor-pointer"
                  >
                    Seed Starter Dataset
                  </button>
                </div>
              </div>

              {/* Table list */}
              {loading ? (
                <div className="py-24 flex flex-col items-center justify-center gap-3">
                  <div className="w-8 h-8 border-4 border-gold-primary border-t-transparent rounded-full animate-spin" />
                  <p className="text-xs text-text-secondary uppercase tracking-wider">
                    Loading inventory records...
                  </p>
                </div>
              ) : (
                <ProductTable
                  products={getFilteredProductsList()}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onToggleVisibility={handleToggleVisibility}
                />
              )}
            </>
          ) : (
            <>
              {/* Settings Panel */}
              <div>
                <span className="text-[10px] uppercase tracking-wider text-text-secondary">
                  Customization Settings
                </span>
                <h1 className="font-serif text-2xl text-text-primary font-medium mb-6">
                  Website Identity Settings
                </h1>
                <SettingsPanel onToast={triggerToast} />
              </div>
            </>
          )}
        </div>
      </main>

      {/* Product Edit / Add Modal */}
      {isModalOpen && (
        <ProductModal
          key={selectedProduct ? selectedProduct.id : 'new'}
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSaveSuccess={fetchProducts}
          onToast={triggerToast}
        />
      )}

      {/* Toast Alert */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-lg shadow-xl text-xs font-medium border animate-fade-in-up duration-300 ${
            toast.type === 'success'
              ? 'bg-emerald-950/80 border-emerald-500/30 text-emerald-300'
              : 'bg-red-950/80 border-red-500/30 text-red-300'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          )}
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}
