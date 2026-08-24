'use client';

import React, { useState } from 'react';
import { supabase } from '@/utils/supabase';
import { Lock } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: (email: string) => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        // Query the database to check if user is admin
        const { data: userData, error: userError } = await supabase
          .from('users')
          .select('isAdmin')
          .eq('id', data.user.id)
          .single();

        if (userError || !userData || userData.isAdmin !== true) {
          // Sign them out immediately if they are not admin
          await supabase.auth.signOut();
          throw new Error('Access Denied: This account is not whitelisted as an administrator.');
        }

        onLoginSuccess(data.user.email || 'admin@ikram-jewellers.com');
      }
    } catch (err: unknown) {
      console.error('Login error:', err);
      const message = err instanceof Error ? err.message : 'Authentication failed. Please verify credentials.';
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-bg-secondary border border-gold-primary/15 rounded-lg p-8 shadow-2xl relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-12 -left-12 w-24 h-24 bg-gold-primary/5 rounded-full blur-xl" />
        <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-gold-primary/5 rounded-full blur-xl" />

        {/* Header / Logo */}
        <div className="flex flex-col items-center text-center mb-8 border-b border-border-primary/5 pb-6">
          <img
            src="/assets/logo.png"
            alt="Ikram Jewellers Logo"
            className="w-12 h-12 object-contain mb-3"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/assets/logo.png';
            }}
          />
          <span className="font-serif text-xl tracking-wider text-gold-light font-semibold">
            IKRAM JEWELLERS
          </span>
          <span className="text-[10px] tracking-widest text-text-secondary uppercase mt-0.5">
            Inventory Console
          </span>
        </div>

        <h2 className="font-serif text-xl text-center text-text-primary tracking-wide mb-2 font-medium">
          Admin Login
        </h2>
        <p className="text-center text-xs text-text-secondary font-light mb-6">
          Access inventory tracking and site configurations.
        </p>

        {errorMsg && (
          <div className="mb-6 p-4 rounded bg-red-500/10 border border-red-500/25 flex items-start gap-2.5 text-xs text-red-400 font-light">
            <svg className="w-4 h-4 shrink-0 mt-0.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
            </svg>
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="loginEmail"
              className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary"
            >
              Email Address
            </label>
            <input
              type="email"
              id="loginEmail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@ikram-jewellers.com"
              required
              autoComplete="email"
              className="w-full px-4 py-2.5 bg-bg-primary border border-border-primary/10 rounded text-sm text-text-primary placeholder-text-secondary/20 focus:outline-hidden focus:border-gold-primary transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="loginPassword"
              className="text-[10px] font-semibold uppercase tracking-wider text-text-secondary"
            >
              Password
            </label>
            <input
              type="password"
              id="loginPassword"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              autoComplete="current-password"
              className="w-full px-4 py-2.5 bg-bg-primary border border-border-primary/10 rounded text-sm text-text-primary placeholder-text-secondary/20 focus:outline-hidden focus:border-gold-primary transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 mt-4 py-3 text-sm font-semibold uppercase tracking-wider text-text-dark bg-gold-gradient rounded border border-gold-light/20 hover:shadow-gold-glow hover:-translate-y-0.5 transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-text-dark border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Authenticate Console</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
