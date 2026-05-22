import React, { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import { AnimatePresence } from 'motion/react';
import LandingPage from './components/LandingPage';
import { User } from './types';
import { Loader2 } from 'lucide-react';

// Lazy-load the heavy dashboard and auth structures to reduce initial bundle size,
// resulting in faster page loads, higher Lighthouse scores, and speedier interactions.
const Dashboard = lazy(() => import('./components/Dashboard'));
const AuthModal = lazy(() => import('./components/AuthModal'));

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authModalConfig, setAuthModalConfig] = useState<{ show: boolean; mode: 'signIn' | 'signUp' }>({
    show: false,
    mode: 'signUp',
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('buildtrack_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        // Clear corrupt storage safely to avoid crashes
        localStorage.removeItem('buildtrack_user');
      }
    }
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('buildtrack_user');
    setUser(null);
  }, []);

  const handleOpenAuth = useCallback((mode: 'signIn' | 'signUp') => {
    setAuthModalConfig({ show: true, mode });
  }, []);

  const handleCloseAuth = useCallback(() => {
    setAuthModalConfig((prev) => ({ ...prev, show: false }));
  }, []);

  const handleAuthSuccess = useCallback((userObj: User) => {
    setUser(userObj);
  }, []);

  if (user) {
    return (
      <Suspense 
        fallback={
          <div className="min-h-screen bg-[#06080C] text-slate-200 flex flex-col items-center justify-center p-6">
            <Loader2 className="w-8 h-8 text-[#FF6B00] animate-spin" />
          </div>
        }
      >
        <Dashboard user={user} onLogout={handleLogout} />
      </Suspense>
    );
  }

  return (
    <>
      <LandingPage onAuthSuccess={handleAuthSuccess} onOpenAuth={handleOpenAuth} />
      
      <AnimatePresence>
        {authModalConfig.show && (
          <Suspense fallback={null}>
            <AuthModal 
              onSuccess={handleAuthSuccess} 
              onClose={handleCloseAuth} 
              defaultMode={authModalConfig.mode} 
            />
          </Suspense>
        )}
      </AnimatePresence>
    </>
  );
}
