'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/utils/supabase';
import Login from '@/components/admin/Login';
import Dashboard from '@/components/admin/Dashboard';

export default function AdminPage() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');

  const checkUserSession = useCallback(async (forceLoading = false) => {
    try {
      if (forceLoading) {
        setLoading(true);
      }
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        // Double check admin status in database
        const { data: userData, error: userError } = await supabase
          .from('users')
          .select('isAdmin')
          .eq('id', user.id)
          .single();

        if (!userError && userData && userData.isAdmin === true) {
          setAdminEmail(user.email || 'admin@ikram-jewellers.com');
          setAuthenticated(true);
        } else {
          // Lacks admin permission or error loading user profile roles
          await supabase.auth.signOut();
          setAuthenticated(false);
        }
      } else {
        setAuthenticated(false);
      }
    } catch (err) {
      console.error('Session validation error:', err);
      setAuthenticated(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      checkUserSession(true);
    }, 0);

    // Listen to changes in auth state
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        checkUserSession(false);
      } else if (event === 'SIGNED_OUT') {
        setAuthenticated(false);
        setAdminEmail('');
        setLoading(false);
      }
    });

    return () => {
      clearTimeout(timer);
      subscription.unsubscribe();
    };
  }, [checkUserSession]);

  const handleLoginSuccess = (email: string) => {
    setAdminEmail(email);
    setAuthenticated(true);
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setAdminEmail('');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-primary flex flex-col items-center justify-center gap-4 text-center select-none font-sans">
        <div className="w-10 h-10 border-4 border-gold-primary border-t-transparent rounded-full animate-spin" />
        <h3 className="font-serif text-lg text-text-primary tracking-wide">
          Security Validation...
        </h3>
        <p className="text-xs text-text-secondary font-light">
          Verifying admin credentials
        </p>
      </div>
    );
  }

  if (authenticated) {
    return (
      <Dashboard
        adminEmail={adminEmail}
        onLogout={handleLogout}
      />
    );
  }

  return <Login onLoginSuccess={handleLoginSuccess} />;
}
