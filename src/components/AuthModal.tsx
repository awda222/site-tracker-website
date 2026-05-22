import React, { useState, useCallback, useEffect, memo } from 'react';
import { motion } from 'motion/react';
import { X, ShieldCheck, AlertTriangle, Check } from 'lucide-react';
import { User } from '../types';

interface AuthModalProps {
  onClose: () => void;
  onSuccess?: (user: User) => void;
  defaultMode?: 'signIn' | 'signUp';
}

const AuthModal = memo(function AuthModal({ onClose, onSuccess, defaultMode = 'signUp' }: AuthModalProps) {
  const [mode, setMode] = useState<'signIn' | 'signUp'>(defaultMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [company, setCompany] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');
    
    try {
      const endpoint = mode === 'signIn' ? '/api/login' : '/api/register';
      const body = mode === 'signIn' 
        ? { email, password } 
        : { email, password, company };
        
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      
      let data;
      try {
        data = await res.json();
      } catch {
        throw new Error('Unexpected error communicating with server. Please try again.');
      }
      
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed due to server protection');
      }
      
      setSuccessMsg(data.message || (mode === 'signIn' ? 'Signed in successfully!' : 'Registration successful!'));
      
      if (data.user) {
        localStorage.setItem('buildtrack_user', JSON.stringify(data.user));
      }
      
      setTimeout(() => {
        if (onSuccess && data.user) onSuccess(data.user);
        onClose();
      }, 1000);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsSubmitting(false);
    }
  }, [email, password, company, mode, onClose, onSuccess]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="relative bg-[#0E1118] border border-[#2A3441] rounded-2xl p-8 max-w-md w-full shadow-2xl"
      >
        <motion.button 
          whileHover={{ rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#FF6B00] rounded-full p-1"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </motion.button>
        <div className="w-12 h-12 bg-[#FF6B00]/10 border border-[#FF6B00]/30 rounded-xl flex items-center justify-center mb-6">
          <ShieldCheck className="w-6 h-6 text-[#FF6B00]" aria-hidden="true" />
        </div>
        <h3 id="modal-title" className="text-2xl font-bold text-white mb-2">
          {mode === 'signIn' ? 'Sign In' : 'Create Account'}
        </h3>
        <p className="text-slate-400 text-sm mb-6">
          {mode === 'signIn' 
            ? 'Sign in securely. Welcome back to BuildTrack.' 
            : 'Sign up securely. Protected by enterprise-grade backend rate limiting and validation.'}
        </p>
        
        {errorMsg && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg flex items-start gap-2" role="alert">
            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}
        
        {successMsg && (
          <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm rounded-lg flex items-center gap-2" role="status">
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signUp' && (
            <div>
              <label htmlFor="company" className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 shadow-sm">Company Name</label>
              <input 
                id="company"
                type="text" 
                required
                autoFocus={mode === 'signUp'}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Acme Corp" 
                className="w-full bg-[#151926] border border-[#2A3441] text-white px-4 py-3 rounded-xl focus:outline-none focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00] transition-colors"
                autoComplete="organization"
              />
            </div>
          )}
          <div>
            <label htmlFor="email" className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 shadow-sm">Email Address</label>
            <input 
              id="email"
              type="email" 
              required
              autoFocus={mode === 'signIn'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com" 
              className="w-full bg-[#151926] border border-[#2A3441] text-white px-4 py-3 rounded-xl focus:outline-none focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00] transition-colors"
              autoComplete="email"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 shadow-sm">Password</label>
            <input 
              id="password"
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full bg-[#151926] border border-[#2A3441] text-white px-4 py-3 rounded-xl focus:outline-none focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00] transition-colors"
              autoComplete="new-password"
            />
          </div>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#FF6B00] hover:bg-[#FF8C42] text-black font-bold uppercase tracking-widest py-3 rounded-xl transition-colors shadow-[0_0_15px_rgba(255,107,0,0.3)] disabled:opacity-50 mt-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0E1118] focus:ring-[#FF6B00]"
          >
            {isSubmitting ? (mode === 'signIn' ? 'Signing In...' : 'Registering...') : (mode === 'signIn' ? 'Sign In' : 'Sign Up')}
          </motion.button>
          
          <div className="pt-2 text-center">
            <button 
              type="button"
              onClick={() => {
                setMode(mode === 'signIn' ? 'signUp' : 'signIn');
                setErrorMsg('');
                setSuccessMsg('');
              }}
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              {mode === 'signIn' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
});

export default AuthModal;
