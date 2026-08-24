'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CollectionSection from '@/components/CollectionSection';
import AppointmentForm from '@/components/AppointmentForm';
import Footer from '@/components/Footer';
import { supabase } from '@/utils/supabase';
import { Clock, MapPin } from 'lucide-react';

interface SiteSettings {
  websiteName: string;
  logoUrl: string | null;
  brandIconUrl: string | null;
}

export default function Home() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  const fetchSiteSettings = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('settings')
        .select('*')
        .eq('key', 'site')
        .single();

      if (!error && data) {
        setSettings({
          websiteName: data.websiteName,
          logoUrl: data.logoUrl,
          brandIconUrl: data.brandIconUrl,
        });

        // Set dynamic browser tab title if available
        if (data.websiteName) {
          document.title = `${data.websiteName} | Est. 1960 | Pure Gold & Diamond Jewelry`;
        }

        // Set dynamic favicon link
        if (data.brandIconUrl) {
          let favicon = document.querySelector("link[rel*='icon']");
          if (!favicon) {
            favicon = document.createElement('link');
            (favicon as HTMLLinkElement).rel = 'shortcut icon';
            (favicon as HTMLLinkElement).type = 'image/png';
            document.head.appendChild(favicon);
          }
          (favicon as HTMLLinkElement).href = data.brandIconUrl;
        }
      }
    } catch (err) {
      console.warn('Could not load dynamic settings, using defaults:', err);
    }
  }, []);

  useEffect(() => {
    // Run fetch in next tick to avoid synchronous setState inside render loop
    const timer = setTimeout(() => {
      fetchSiteSettings();
    }, 0);

    // Subscribe to site settings updates in Realtime
    const channel = supabase
      .channel('settings_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'settings', filter: 'key=eq.site' },
        (payload) => {
          if (payload.new) {
            const data = payload.new as { websiteName?: string; logoUrl?: string; brandIconUrl?: string };
            setSettings({
              websiteName: data.websiteName || 'IKRAM JEWELLERS',
              logoUrl: data.logoUrl || null,
              brandIconUrl: data.brandIconUrl || null,
            });

            if (data.websiteName) {
              document.title = `${data.websiteName} | Est. 1960 | Pure Gold & Diamond Jewelry`;
            }

            if (data.brandIconUrl) {
              const favicon = document.querySelector("link[rel*='icon']");
              if (favicon) {
                (favicon as HTMLLinkElement).href = data.brandIconUrl;
              }
            }
          }
        }
      )
      .subscribe();

    return () => {
      clearTimeout(timer);
      supabase.removeChannel(channel);
    };
  }, [fetchSiteSettings]);

  const websiteName = settings?.websiteName || 'IKRAM JEWELLERS';

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary select-none">
      {/* Navigation Header */}
      <Navbar settings={settings} />

      {/* Hero Header Area */}
      <Hero />

      {/* Quick Info Banner */}
      <section className="bg-bg-secondary border-t border-b border-border-primary/5 py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gold-primary/10 flex items-center justify-center text-gold-primary shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-base text-text-primary font-medium">Our Location</h4>
              <p className="text-text-secondary text-xs sm:text-sm font-light mt-0.5">Chase Up Plaza, Satiyana Road, Faisalabad</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gold-primary/10 flex items-center justify-center text-gold-primary shrink-0">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.035-4.655l.388.23c1.551.921 3.426 1.408 5.54 1.409 5.56 0 10.083-4.52 10.087-10.081.002-2.694-1.045-5.228-2.951-7.136C17.25 1.859 14.72 .812 12.012.812 6.452.812 1.93 5.334 1.927 10.897c-.001 2.016.521 3.992 1.513 5.722l.248.432-1.004 3.666 3.408-.894z" />
              </svg>
            </div>
            <div>
              <h4 className="font-serif text-base text-text-primary font-medium">WhatsApp Inquiries</h4>
              <p className="text-text-secondary text-xs sm:text-sm font-light mt-0.5">+92 321 7624688</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gold-primary/10 flex items-center justify-center text-gold-primary shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-base text-text-primary font-medium">Legacy of Trust</h4>
              <p className="text-text-secondary text-xs sm:text-sm font-light mt-0.5">Serving over 6 decades</p>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Gallery */}
      <CollectionSection />

      {/* Heritage Details */}
      <section
        id="heritage"
        className="relative py-24 bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url('/assets/heritage_craft.jpg')` }}
      >
        <div className="absolute inset-0 bg-black/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text block */}
          <div className="flex flex-col">
            <span className="text-gold-primary uppercase tracking-widest text-xs font-semibold mb-2">
              Our Heritage
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-text-primary tracking-wide mb-4">
              Established Since 1960
            </h2>
            <div className="w-16 h-0.5 bg-gold-primary mb-8" />
            <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-6 font-light">
              For over six decades, {websiteName} has stood as a beacon of unmatched craftsmanship, trust, and quality. Founded in Faisalabad, our brand has dressed generations of families in pure gold and brilliant diamonds, making every wedding, celebration, and legacy moment unforgettable.
            </p>
            <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-8 font-light">
              We specialize in designing unique bespoke bridal sets, sourcing certified conflict-free diamonds, and offering accurate gold trading services. Our commitment to purity and customer satisfaction remains unchanged after 60 years of dedicated service.
            </p>
            <div className="grid grid-cols-3 gap-6 border-t border-border-primary/5 pt-8">
              <div>
                <span className="block font-serif text-2xl sm:text-3xl text-gold-light font-semibold mb-1">
                  100%
                </span>
                <span className="text-[10px] tracking-wider uppercase text-text-secondary">
                  Purity Certified
                </span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl text-gold-light font-semibold mb-1">
                  60+
                </span>
                <span className="text-[10px] tracking-wider uppercase text-text-secondary">
                  Years of Trust
                </span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl text-gold-light font-semibold mb-1">
                  Bespoke
                </span>
                <span className="text-[10px] tracking-wider uppercase text-text-secondary">
                  Custom Designs
                </span>
              </div>
            </div>
          </div>

          {/* Decorative Signature Card */}
          <div className="lg:ml-12 p-10 bg-bg-card/85 backdrop-blur-md border border-gold-primary/10 rounded-lg flex flex-col items-center text-center shadow-xl">
            <div className="w-12 h-12 rounded-full bg-gold-primary/10 flex items-center justify-center text-gold-primary mb-6">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 3L2 12h3v8h14v-8h3L12 3zm0 13a3 3 0 110-6 3 3 0 010 6z" />
              </svg>
            </div>
            <h3 className="font-serif text-xl text-text-primary mb-4 tracking-wide font-medium">
              Crafted for Generations
            </h3>
            <p className="italic text-text-secondary text-sm leading-relaxed mb-6 font-light">
              &ldquo;Quality is not an act, it is a lifelong habit. We don&apos;t just sell jewelry; we craft heritage pieces to be passed down through generations.&rdquo;
            </p>
            <span className="text-xs uppercase tracking-widest text-gold-primary font-semibold">
              Ikram Jewellers Team
            </span>
          </div>
        </div>
      </section>

      {/* Appointment and Contact Information */}
      <section id="contact" className="py-24 bg-bg-primary">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Details / Map Column */}
          <div className="flex flex-col">
            <span className="text-gold-primary uppercase tracking-widest text-xs font-semibold mb-2">
              Visit Our Showroom
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-text-primary tracking-wide mb-4">
              Connect With Us
            </h2>
            <div className="w-16 h-0.5 bg-gold-primary mb-6" />
            <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-8 font-light">
              We welcome you to visit our luxury showroom in Faisalabad for bespoke custom design consultations, live valuations, or jewelry purchases.
            </p>

            <div className="flex flex-col gap-6 mb-8">
              <div className="flex gap-4 p-5 bg-bg-secondary border border-border-primary/5 rounded-lg">
                <MapPin className="w-5 h-5 text-gold-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold tracking-wide text-text-primary uppercase mb-1">
                    Showroom Address
                  </h4>
                  <p className="text-text-secondary text-xs sm:text-sm font-light">
                    📍 Chase Up Plaza, Satiyana Road, Faisalabad, Pakistan
                  </p>
                </div>
              </div>
              <div className="flex gap-4 p-5 bg-bg-secondary border border-border-primary/5 rounded-lg">
                <svg className="w-5 h-5 text-gold-primary shrink-0 mt-0.5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.035-4.655l.388.23c1.551.921 3.426 1.408 5.54 1.409 5.56 0 10.083-4.52 10.087-10.081.002-2.694-1.045-5.228-2.951-7.136C17.25 1.859 14.72 .812 12.012.812 6.452.812 1.93 5.334 1.927 10.897c-.001 2.016.521 3.992 1.513 5.722l.248.432-1.004 3.666 3.408-.894z" />
                </svg>
                <div>
                  <h4 className="text-sm font-semibold tracking-wide text-text-primary uppercase mb-1">
                    Inquiries & Support
                  </h4>
                  <p className="text-text-secondary text-xs sm:text-sm font-light">
                    📲 +92 321 7624688 (WhatsApp Chat)
                  </p>
                </div>
              </div>
              <div className="flex gap-4 p-5 bg-bg-secondary border border-border-primary/5 rounded-lg">
                <Clock className="w-5 h-5 text-gold-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold tracking-wide text-text-primary uppercase mb-1">
                    Operating Hours
                  </h4>
                  <p className="text-text-secondary text-xs sm:text-sm font-light">
                    Monday &ndash; Saturday: 11:30 AM &ndash; 9:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Simulated Luxury Map Block */}
            <div className="relative aspect-video rounded-lg overflow-hidden border border-gold-primary/10 shadow-lg">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('/assets/showroom.jpg')` }}
              />
              <div className="absolute inset-0 bg-black/60 flex flex-col justify-end p-6">
                <strong className="text-gold-light text-base font-serif mb-1">
                  📍 {websiteName} Showroom
                </strong>
                <span className="text-text-secondary text-xs font-light mb-4">
                  Chase Up Plaza, Satiyana Rd, Faisalabad
                </span>
                <a
                  href="https://maps.google.com/?q=Chase+Up+Plaza+Satiyana+Road+Faisalabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start px-4 py-2 text-2xs uppercase tracking-wider font-semibold text-text-dark bg-gold-gradient rounded shadow-md"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="flex justify-center">
            <AppointmentForm />
          </div>
        </div>
      </section>

      {/* Footer Area */}
      <Footer settings={settings} />
    </div>
  );
}
