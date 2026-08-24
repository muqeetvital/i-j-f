'use client';

import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '@/utils/supabase';
import { Image as ImageIcon, Loader2 } from 'lucide-react';

interface SettingsPanelProps {
  onToast: (text: string, type: 'success' | 'error') => void;
}

export default function SettingsPanel({ onToast }: SettingsPanelProps) {
  const [siteName, setSiteName] = useState('IKRAM JEWELLERS');
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [iconPreview, setIconPreview] = useState<string | null>(null);
  const [iconFile, setIconFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const logoInputRef = useRef<HTMLInputElement>(null);
  const iconInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('settings')
          .select('*')
          .eq('key', 'site')
          .single();

        if (error && error.code !== 'PGRST116') throw error;

        if (data) {
          setSiteName(data.websiteName || 'IKRAM JEWELLERS');
          setLogoPreview(data.logoUrl || null);
          setIconPreview(data.brandIconUrl || null);
        }
      } catch (err) {
        console.error('Fetch settings error:', err);
        onToast('Failed to load website settings.', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, [onToast]);

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleIconChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIconFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setIconPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      let finalLogoUrl = logoPreview;
      let finalIconUrl = iconPreview;

      // Upload Logo if selected
      if (logoFile) {
        const fileExt = logoFile.name.split('.').pop();
        const logoName = `logo_${Date.now()}.${fileExt}`;
        const logoPath = `brand/${logoName}`;

        const { error: logoUploadError } = await supabase.storage
          .from('jewellery-images')
          .upload(logoPath, logoFile, {
            cacheControl: '3600',
            upsert: false,
          });

        if (logoUploadError) throw logoUploadError;

        const { data: urlData } = supabase.storage
          .from('jewellery-images')
          .getPublicUrl(logoPath);

        if (urlData) finalLogoUrl = urlData.publicUrl;
      }

      // Upload Icon if selected
      if (iconFile) {
        const fileExt = iconFile.name.split('.').pop();
        const iconName = `icon_${Date.now()}.${fileExt}`;
        const iconPath = `brand/${iconName}`;

        const { error: iconUploadError } = await supabase.storage
          .from('jewellery-images')
          .upload(iconPath, iconFile, {
            cacheControl: '3600',
            upsert: false,
          });

        if (iconUploadError) throw iconUploadError;

        const { data: urlData } = supabase.storage
          .from('jewellery-images')
          .getPublicUrl(iconPath);

        if (urlData) finalIconUrl = urlData.publicUrl;
      }

      // Save Settings to Database
      const payload = {
        key: 'site',
        websiteName: siteName,
        logoUrl: finalLogoUrl,
        brandIconUrl: finalIconUrl,
        updatedAt: new Date().toISOString(),
      };

      const { error } = await supabase
        .from('settings')
        .upsert(payload, { onConflict: 'key' });

      if (error) throw error;

      onToast('Website settings updated successfully.', 'success');
      setLogoFile(null);
      setIconFile(null);
    } catch (err: unknown) {
      console.error('Save settings error:', err);
      const message = err instanceof Error ? err.message : 'Error occurred while saving settings.';
      onToast(message, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 flex flex-col items-center justify-center gap-3">
        <div className="w-8 h-8 border-4 border-gold-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-xs text-text-secondary uppercase tracking-wider">
          Loading configurations...
        </p>
      </div>
    );
  }

  return (
    <div className="bg-bg-secondary border border-border-primary/5 rounded-lg p-8 shadow-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-xs font-light max-w-xl">
        {/* Site Name */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="settingsSiteName" className="font-semibold uppercase tracking-wider text-text-secondary">
            Website Brand Name
          </label>
          <input
            type="text"
            id="settingsSiteName"
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
            placeholder="e.g. IKRAM JEWELLERS"
            required
            className="w-full px-4 py-2.5 bg-bg-primary border border-border-primary/10 rounded text-text-primary focus:outline-hidden focus:border-gold-primary transition-colors"
          />
        </div>

        {/* Logo Upload */}
        <div className="flex flex-col gap-1.5 border-t border-border-primary/5 pt-6">
          <label className="font-semibold uppercase tracking-wider text-text-secondary">
            Website Logo Image
          </label>
          <div className="flex items-center gap-5">
            <div
              onClick={() => logoInputRef.current?.click()}
              className="w-24 h-24 rounded border border-border-primary/10 bg-bg-primary flex items-center justify-center cursor-pointer overflow-hidden group shrink-0 relative"
            >
              {logoPreview ? (
                <img
                  src={logoPreview}
                  alt="Logo Preview"
                  className="object-contain w-full h-full p-2"
                />
              ) : (
                <ImageIcon className="w-6 h-6 text-text-secondary group-hover:text-gold-primary transition-colors" />
              )}
            </div>
            <div>
              <button
                type="button"
                onClick={() => logoInputRef.current?.click()}
                className="px-4 py-2 bg-bg-primary hover:bg-zinc-800 border border-border-primary/10 rounded font-medium text-text-primary transition-colors cursor-pointer"
              >
                Upload New Logo
              </button>
              <input
                type="file"
                ref={logoInputRef}
                onChange={handleLogoChange}
                accept="image/*"
                className="hidden"
              />
              <p className="text-[10px] text-text-secondary font-light mt-1.5">
                Upload high-quality PNG or JPG brand logo.
              </p>
            </div>
          </div>
        </div>

        {/* Favicon Upload */}
        <div className="flex flex-col gap-1.5 border-t border-border-primary/5 pt-6 pb-6 border-b">
          <label className="font-semibold uppercase tracking-wider text-text-secondary">
            Brand Tab Icon / Favicon
          </label>
          <div className="flex items-center gap-5">
            <div
              onClick={() => iconInputRef.current?.click()}
              className="w-16 h-16 rounded border border-border-primary/10 bg-bg-primary flex items-center justify-center cursor-pointer overflow-hidden group shrink-0 relative"
            >
              {iconPreview ? (
                <img
                  src={iconPreview}
                  alt="Icon Preview"
                  className="object-contain w-full h-full p-2"
                />
              ) : (
                <ImageIcon className="w-5 h-5 text-text-secondary group-hover:text-gold-primary transition-colors" />
              )}
            </div>
            <div>
              <button
                type="button"
                onClick={() => iconInputRef.current?.click()}
                className="px-4 py-2 bg-bg-primary hover:bg-zinc-800 border border-border-primary/10 rounded font-medium text-text-primary transition-colors cursor-pointer"
              >
                Upload New Icon
              </button>
              <input
                type="file"
                ref={iconInputRef}
                onChange={handleIconChange}
                accept="image/*"
                className="hidden"
              />
              <p className="text-[10px] text-text-secondary font-light mt-1.5">
                Upload 1:1 square icon (under 2MB).
              </p>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-start mt-2">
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
              <span>Save Changes</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
