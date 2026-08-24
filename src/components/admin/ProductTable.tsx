'use client';

import React, { useState, useMemo } from 'react';
import { Product } from '../ProductCard';
import { Search, Edit, Trash2, Eye, EyeOff } from 'lucide-react';

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  onToggleVisibility: (product: Product) => void;
}

export default function ProductTable({
  products,
  onEdit,
  onDelete,
  onToggleVisibility,
}: ProductTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredProducts = useMemo(() => {
    let result = products;

    // Category Filter
    if (categoryFilter !== 'all') {
      result = result.filter(
        (p) => p.category?.toLowerCase() === categoryFilter.toLowerCase()
      );
    }

    // Search Query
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
  }, [products, categoryFilter, searchQuery]);

  return (
    <div className="bg-bg-secondary border border-border-primary/5 rounded-lg overflow-hidden shadow-md flex flex-col">
      {/* Table Filters Toolbar */}
      <div className="p-6 border-b border-border-primary/5 flex flex-col sm:flex-row items-center justify-between gap-4 bg-bg-card/30">
        <h2 className="font-serif text-lg text-text-primary">Showcase Inventory Log</h2>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          {/* Search bar */}
          <div className="relative w-full sm:w-64">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-secondary/50">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search inventory..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-bg-primary border border-border-primary/10 rounded text-xs text-text-primary placeholder-text-secondary/45 focus:outline-hidden focus:border-gold-primary transition-colors"
            />
          </div>

          {/* Category Dropdown */}
          <div className="w-full sm:w-auto">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 bg-bg-primary border border-border-primary/10 rounded text-xs text-text-primary focus:outline-hidden focus:border-gold-primary transition-colors"
            >
              <option value="all">All Categories</option>
              <option value="necklace">Necklaces</option>
              <option value="ring">Rings</option>
              <option value="bangle">Bangles & Karas</option>
              <option value="earring">Earrings</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto w-full">
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center flex flex-col items-center justify-center gap-3">
            <svg
              className="w-10 h-10 text-gold-primary/30 stroke-current"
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
            <p className="text-text-secondary text-sm font-light">
              No jewelry items found in inventory.
            </p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-border-primary/5 text-text-secondary font-semibold uppercase tracking-wider bg-bg-card/20 select-none">
                <th className="px-6 py-4">Image</th>
                <th className="px-6 py-4">Ref Code</th>
                <th className="px-6 py-4">Title Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Weight</th>
                <th className="px-6 py-4">Base Price</th>
                <th className="px-6 py-4 text-center">Visibility</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-primary/5 font-light">
              {filteredProducts.map((prod) => (
                <tr
                  key={prod.id}
                  className="hover:bg-bg-card/30 transition-colors"
                >
                  {/* Image */}
                  <td className="px-6 py-4">
                    <div className="relative w-10 h-10 rounded overflow-hidden bg-neutral-900 border border-border-primary/10">
                      <img
                        src={prod.imageUrl || '/assets/necklace.jpg'}
                        alt={prod.name}
                        className="object-cover w-full h-full"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            '/assets/necklace.jpg';
                        }}
                      />
                    </div>
                  </td>

                  {/* Ref Code */}
                  <td className="px-6 py-4 font-mono font-medium text-text-primary">
                    {prod.referenceCode || 'IJ-Custom'}
                  </td>

                  {/* Title Name */}
                  <td className="px-6 py-4 text-text-primary font-medium text-sm line-clamp-1 max-w-[200px] mt-2.5">
                    {prod.name}
                  </td>

                  {/* Category */}
                  <td className="px-6 py-4 capitalize">{prod.category}</td>

                  {/* Weight */}
                  <td className="px-6 py-4">{prod.estimatedWeight}</td>

                  {/* Base Price */}
                  <td className="px-6 py-4">
                    {prod.basePrice > 0
                      ? `Rs. ${new Intl.NumberFormat('en-US').format(
                          prod.basePrice
                        )}`
                      : 'Request'}
                  </td>

                  {/* Visibility */}
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => onToggleVisibility(prod)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider cursor-pointer transition-all duration-300 ${
                        prod.listed
                          ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                          : 'bg-zinc-800 text-text-secondary hover:bg-zinc-700'
                      }`}
                      title={prod.listed ? 'Hide from public' : 'List to public'}
                    >
                      {prod.listed ? (
                        <>
                          <Eye className="w-3 h-3" />
                          <span>Listed</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3 h-3" />
                          <span>Hidden</span>
                        </>
                      )}
                    </button>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => onEdit(prod)}
                        className="p-1.5 rounded hover:bg-gold-primary/10 text-gold-light hover:text-gold-primary transition-colors cursor-pointer"
                        title="Edit product details"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDelete(prod.id)}
                        className="p-1.5 rounded hover:bg-red-500/10 text-red-400 hover:text-red-500 transition-colors cursor-pointer"
                        title="Delete product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
