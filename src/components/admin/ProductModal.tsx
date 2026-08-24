'use client';

import React, { useState, useRef } from 'react';
import { supabase } from '@/utils/supabase';
import { X, Image as ImageIcon, Loader2 } from 'lucide-react';
import { Product } from '../ProductCard';

interface ProductModalProps {
  product: Product | null; // Null means adding a new product
  isOpen: boolean;
  onClose: () => void;
  onSaveSuccess: () => void;
  onToast: (text: string, type: 'success' | 'error') => void;
}

export default function ProductModal({
  product,
  isOpen,
  onClose,
  onSaveSuccess,
  onToast,
}: ProductModalProps) {
  const [name, setName] = useState(product?.name || '');
  const [referenceCode, setReferenceCode] = useState(product?.referenceCode || '');
  const [basePrice, setBasePrice] = useState(product?.basePrice || 0);
  const [estimatedWeight, setEstimatedWeight] = useState(product?.estimatedWeight || '');
  const [metalPurity, setMetalPurity] = useState(product?.metalPurity || '22K Gold');
  const [category, setCategory] = useState(product?.category || 'necklace');
  const [listed, setListed] = useState(product ? product.listed : true);
  const [description, setDescription] = useState(product?.description || '');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(product?.imageUrl || null);

  const [saving, setSaving] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showProgress, setShowProgress] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setShowProgress(true);
    setUploadProgress(10);

    try {
      let finalImageUrl = product ? product.imageUrl : '/assets/necklace.jpg';

      // Upload file to Supabase Storage if selected
      if (imageFile) {
        setUploadProgress(30);
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
        const filePath = `products/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('jewellery-images')
          .upload(filePath, imageFile, {
            cacheControl: '3600',
            upsert: false,
          });

        if (uploadError) throw uploadError;

        setUploadProgress(70);

        const { data: urlData } = supabase.storage
          .from('jewellery-images')
          .getPublicUrl(filePath);

        if (urlData) {
          finalImageUrl = urlData.publicUrl;
        }
      }

      setUploadProgress(90);

      const productPayload = {
        name,
        referenceCode: referenceCode || 'IJ-Custom',
        basePrice,
        estimatedWeight,
        metalPurity,
        category,
        description,
        listed,
        imageUrl: finalImageUrl,
        updatedAt: new Date().toISOString(),
      };

      if (product) {
        // Edit existing
        const { error } = await supabase
          .from('products')
          .update(productPayload)
          .eq('id', product.id);

        if (error) throw error;
        onToast('Product updated successfully.', 'success');
      } else {
        // Add new
        const { error } = await supabase.from('products').insert([
          {
            ...productPayload,
            createdAt: new Date().toISOString(),
          },
        ]);

        if (error) throw error;
        onToast('Product created successfully.', 'success');
      }

      setUploadProgress(100);
      onSaveSuccess();
      onClose();
    } catch (err: unknown) {
      console.error('Save product error:', err);
      const message = err instanceof Error ? err.message : 'Error occurred while saving product.';
      onToast(message, 'error');
    } finally {
      setSaving(false);
      setShowProgress(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl bg-bg-secondary border border-gold-primary/10 rounded-lg p-8 shadow-2xl max-h-[90vh] overflow-y-auto animate-fade-in-up">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-text-secondary hover:text-gold-primary transition-colors rounded-full"
          aria-label="Cancel"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="font-serif text-xl text-text-primary tracking-wide mb-6">
          {product ? 'Edit Jewellery details' : 'Add New Jewellery'}
        </h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-xs font-light">
          {/* Name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="prodName" className="font-semibold uppercase tracking-wider text-text-secondary">
              Jewellery Name
            </label>
            <input
              type="text"
              id="prodName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Imperial Bridal Choker Set"
              required
              className="w-full px-4 py-2.5 bg-bg-primary border border-border-primary/10 rounded text-text-primary focus:outline-hidden focus:border-gold-primary transition-colors"
            />
          </div>

          {/* Reference & Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="prodRef" className="font-semibold uppercase tracking-wider text-text-secondary">
                Reference Code
              </label>
              <input
                type="text"
                id="prodRef"
                value={referenceCode}
                onChange={(e) => setReferenceCode(e.target.value)}
                placeholder="e.g. IJ-N09"
                required
                className="w-full px-4 py-2.5 bg-bg-primary border border-border-primary/10 rounded text-text-primary focus:outline-hidden focus:border-gold-primary transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="prodPrice" className="font-semibold uppercase tracking-wider text-text-secondary">
                Base Price (PKR) <span className="lowercase font-light text-[10px] text-text-secondary/70">(0 = Request)</span>
              </label>
              <input
                type="number"
                id="prodPrice"
                value={basePrice}
                onChange={(e) => setBasePrice(Number(e.target.value))}
                placeholder="e.g. 150000"
                min="0"
                className="w-full px-4 py-2.5 bg-bg-primary border border-border-primary/10 rounded text-text-primary focus:outline-hidden focus:border-gold-primary transition-colors"
              />
            </div>
          </div>

          {/* Weight & Purity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="prodWeight" className="font-semibold uppercase tracking-wider text-text-secondary">
                Estimated Weight
              </label>
              <input
                type="text"
                id="prodWeight"
                value={estimatedWeight}
                onChange={(e) => setEstimatedWeight(e.target.value)}
                placeholder="e.g. 3.50 Tola or 25 Grams"
                required
                className="w-full px-4 py-2.5 bg-bg-primary border border-border-primary/10 rounded text-text-primary focus:outline-hidden focus:border-gold-primary transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="prodPurity" className="font-semibold uppercase tracking-wider text-text-secondary">
                Metal Purity
              </label>
              <select
                id="prodPurity"
                value={metalPurity}
                onChange={(e) => setMetalPurity(e.target.value)}
                className="w-full px-4 py-2.5 bg-bg-primary border border-border-primary/10 rounded text-text-primary focus:outline-hidden focus:border-gold-primary transition-colors"
              >
                <option value="24K Gold">24K Gold (Pure Bar)</option>
                <option value="22K Gold">22K Gold (Standard)</option>
                <option value="21K Gold">21K Gold (Ornate)</option>
                <option value="18K Gold">18K Gold (Setting)</option>
                <option value="18K White Gold">18K White Gold</option>
                <option value="Diamond Solitaire">Diamond Settings</option>
              </select>
            </div>
          </div>

          {/* Category & Visibility */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="prodCategory" className="font-semibold uppercase tracking-wider text-text-secondary">
                Category Group
              </label>
              <select
                id="prodCategory"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 bg-bg-primary border border-border-primary/10 rounded text-text-primary focus:outline-hidden focus:border-gold-primary transition-colors"
              >
                <option value="necklace">Necklace</option>
                <option value="ring">Ring</option>
                <option value="bangle">Bangle & Kara</option>
                <option value="earring">Earring</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-semibold uppercase tracking-wider text-text-secondary block mb-1">
                Public Visibility
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setListed(!listed)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${
                    listed ? 'bg-gold-primary' : 'bg-zinc-700'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-bg-secondary shadow-sm ring-0 transition duration-200 ease-in-out ${
                      listed ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded ${
                    listed
                      ? 'bg-emerald-500/10 text-emerald-400'
                      : 'bg-zinc-800 text-text-secondary'
                  }`}
                >
                  {listed ? 'Listed' : 'Hidden'}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="prodDesc" className="font-semibold uppercase tracking-wider text-text-secondary">
              Detailed Craftsmanship Description
            </label>
            <textarea
              id="prodDesc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe diamond clarity, filigree styles, or precious stone details..."
              required
              rows={3}
              className="w-full px-4 py-2.5 bg-bg-primary border border-border-primary/10 rounded text-text-primary placeholder-text-secondary/20 focus:outline-hidden focus:border-gold-primary transition-colors resize-none"
            />
          </div>

          {/* Image Upload */}
          <div className="flex flex-col gap-1.5">
            <span className="font-semibold uppercase tracking-wider text-text-secondary">
              Jewellery Image Asset
            </span>
            <div className="flex items-center gap-5 p-4 bg-bg-primary border border-border-primary/10 rounded-lg">
              {/* Preview Box */}
              <div
                onClick={triggerFileSelect}
                className="w-20 h-20 rounded border border-border-primary/15 bg-bg-secondary flex items-center justify-center cursor-pointer overflow-hidden group shrink-0 relative"
              >
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <ImageIcon className="w-6 h-6 text-text-secondary group-hover:text-gold-primary transition-colors" />
                )}
              </div>
              <div>
                <button
                  type="button"
                  onClick={triggerFileSelect}
                  className="px-4 py-2 bg-bg-secondary hover:bg-zinc-800 border border-border-primary/10 rounded font-medium text-text-primary transition-colors cursor-pointer"
                >
                  Choose Image File
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />
                <p className="text-[10px] text-text-secondary font-light mt-1.5">
                  Upload high-quality PNG or JPG square image (under 5MB).
                </p>
              </div>
            </div>
          </div>

          {/* Progress container */}
          {showProgress && (
            <div className="w-full bg-bg-primary rounded h-1.5 overflow-hidden border border-border-primary/5 mt-2">
              <div
                className="bg-gold-primary h-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          )}

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 border-t border-border-primary/5 pt-6 mt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="px-6 py-2.5 border border-border-primary/10 rounded text-text-secondary hover:text-text-primary hover:bg-bg-primary transition-colors cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-gold-gradient hover:shadow-gold-glow text-text-dark border border-gold-light/20 rounded font-semibold uppercase tracking-wider flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <span>Save Product</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
