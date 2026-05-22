import React, { useState, useCallback, memo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  HardHat, 
  Sparkles, 
  Bot, 
  ShieldCheck, 
  ChevronRight,
  Layers,
  Truck,
  AlertTriangle,
  Activity,
  Check,
  X,
  Menu,
  ArrowUp,
  Building2
} from 'lucide-react';
import CompanyLogo from './CompanyLogo';
import AnimatedCounter from './AnimatedCounter';
import FeatureCard from './FeatureCard';
import PricingCard from './PricingCard';
import { StatItem } from '../types';

interface LandingPageProps {
  onAuthSuccess: (user: any) => void;
  onOpenAuth: (mode: 'signIn' | 'signUp') => void;
}

const STATS_DATA: readonly StatItem[] = [
  { label: "Major projects delayed", value: "821", prefix: "" },
  { label: "Cost overrun caused", value: "4.55L", prefix: "INR ", suffix: " Cr" },
  { label: "Projects suffer delays", value: "40%", prefix: "", suffix: "+" },
  { label: "SME contractors unserved", value: "2.5M", prefix: "~", suffix: "" }
];

const AI_FEATURES = [
  "Draft technical specifications and memos",
  "Verify structural code compliance",
  "Suggest affordable material alternatives",
  "Calculate payload and load-bearing estimates"
];

const PRICING = {
  starter: [
    "Worker attendance tracking",
    "Basic material tracking",
    "Daily progress reports",
    "Up to 2 active sites"
  ],
  pro: [
    "Everything in Starter",
    "Supplier comparison module",
    "Expense & budget tracking",
    "Real-time site dashboards",
    "Multi-role team access"
  ],
  corp: [
    "Everything in Builder Pro",
    "API & ERP integrations",
    "Advanced analytics & BI",
    "Dedicated account manager",
    "Custom onboarding & SLA",
    "White-label available"
  ]
} as const;

export default function LandingPage({ onAuthSuccess, onOpenAuth }: LandingPageProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleOpenAuthHandler = useCallback((mode: 'signIn' | 'signUp') => (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    onOpenAuth(mode);
    setIsMenuOpen(false);
  }, [onOpenAuth]);

  return (
    <div className="min-h-screen bg-[#06080C] text-slate-200 font-sans selection:bg-[#FF6B00]/30 overflow-x-hidden">
      {/* Dynamic Background Noise & Gradients */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#FF6B00]/10 rounded-full blur-[150px] opacity-50 -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] opacity-40 translate-y-1/3 -translate-x-1/3"></div>
      </div>

      {/* Navigation Layer */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#06080C]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#1C202E] to-[#0E1118] border border-[#232E48]/65 shadow-[0_0_15px_rgba(255,107,0,0.15)]">
              <CompanyLogo className="w-6 h-6 text-[#FF6B00]" />
            </div>
            <span className="font-bold text-xl tracking-wider text-white">
              Build<span className="text-[#FF6B00]">Track</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <motion.a whileHover={{ y: -2, color: "#fff" }} href="#features" className="transition-colors focus:outline-none focus:text-white rounded px-2 py-1">Features</motion.a>
            <motion.a whileHover={{ y: -2, color: "#fff" }} href="#ai" className="transition-colors focus:outline-none focus:text-white rounded px-2 py-1">AI Advisor</motion.a>
            <motion.a whileHover={{ y: -2, color: "#fff" }} href="#pricing" className="transition-colors focus:outline-none focus:text-white rounded px-2 py-1">Pricing</motion.a>
          </div>

          <div className="flex items-center gap-4">
            <motion.button 
              whileHover={{ y: -2, color: "#fff" }}
              onClick={handleOpenAuthHandler('signIn')} 
              className="hidden md:block text-sm font-semibold text-white/80 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF6B00] rounded-lg px-3 py-2"
            >
              Sign In
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
              onClick={handleOpenAuthHandler('signUp')} 
              className="hidden md:block text-sm font-semibold text-white bg-[#1C202E] border border-[#232E48] px-5 py-2.5 rounded-lg transition-colors shadow-sm hover:bg-[#2A3441] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#06080C]"
            >
              Sign Up
            </motion.button>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#pricing"
              className="hidden md:flex bg-[#FF6B00] text-black text-sm font-bold uppercase tracking-widest px-6 py-2.5 rounded-lg transition-colors shadow-[0_0_20px_rgba(255,107,0,0.3)] items-center gap-2 md:ml-2 hover:bg-[#FF8C42] focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:ring-offset-2 focus:ring-offset-[#06080C]"
            >
              <span>View Pricing</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="md:hidden p-2 text-slate-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#FF6B00] rounded-lg"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu Content */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/5 bg-[#06080C]/95 backdrop-blur-xl overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-6">
                <a href="#features" onClick={() => setIsMenuOpen(false)} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Features</a>
                <a href="#ai" onClick={() => setIsMenuOpen(false)} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">AI Advisor</a>
                <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Pricing</a>
                
                <div className="h-px w-full bg-white/10 my-2"></div>
                
                <button onClick={handleOpenAuthHandler('signIn')} className="text-left text-sm font-semibold text-white/80 hover:text-white transition-colors">
                  Sign In
                </button>
                <button onClick={handleOpenAuthHandler('signUp')} className="w-full text-center text-sm font-semibold text-white bg-[#1C202E] border border-[#232E48] px-5 py-3 rounded-lg transition-colors hover:bg-[#2A3441]">
                  Sign Up
                </button>
                <a onClick={() => setIsMenuOpen(false)} href="#pricing" className="w-full justify-center bg-[#FF6B00] text-black text-sm font-bold uppercase tracking-widest px-6 py-3 rounded-lg transition-colors flex items-center gap-2 hover:bg-[#FF8C42]">
                  <span>View Pricing</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-48 pb-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1C202E]/60 border border-[#2A3441] mb-8"
          >
            <Sparkles className="w-4 h-4 text-[#FF6B00]" />
            <span className="text-xs font-mono font-medium tracking-widest text-[#FF6B00] uppercase">
              Next-Gen Construction Stack V2.1
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[1.05]"
          >
            The Operating System for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#FFB067]">Modern</span> Construction.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="mt-8 text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed"
          >
            Manage your materials, track real-time workforce analytics, and utilize advanced Gemini AI to prevent critical supply shortages before they stall your job site.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleOpenAuthHandler('signUp')}
              className="w-full sm:w-auto px-8 py-4 bg-[#FF6B00] text-black font-extrabold text-sm uppercase tracking-widest rounded-xl transition-colors hover:bg-[#FF8C42] shadow-[0_0_20px_rgba(255,107,0,0.4)] flex items-center justify-center gap-3 group focus:outline-none focus:ring-4 focus:ring-[#FF6B00] focus:ring-offset-4 focus:ring-offset-[#06080C]"
            >
              <span>Get Started</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                const element = document.getElementById('features');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="w-full sm:w-auto px-8 py-4 bg-[#141822] border border-[#232E48] text-white font-bold text-sm uppercase tracking-widest rounded-xl transition-colors hover:bg-[#1C202E] flex items-center justify-center gap-3 focus:outline-none focus:ring-4 focus:ring-white focus:ring-offset-4 focus:ring-offset-[#06080C]"
            >
              <span>Explore Features</span>
            </motion.button>
          </motion.div>
        </div>

        {/* Hero Visual App Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="max-w-6xl mx-auto mt-24 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#06080C] via-transparent to-transparent z-20 h-full w-full pointer-events-none"></div>
          <div className="relative rounded-2xl md:rounded-[2rem] border border-[#2A3441] bg-[#0E1118] p-2 md:p-4 shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-[#1C2130] to-transparent opacity-20 pointer-events-none"></div>
            
            {/* Fake App Header inside preview */}
            <div className="h-12 border-b border-[#1F2538] flex items-center px-4 gap-2 mb-4 bg-[#090B0E] rounded-xl">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/50"></div>
              <div className="flex-1"></div>
              <div className="h-6 w-48 bg-[#1A202E] rounded-md hidden md:block"></div>
            </div>
            
            {/* Fake App Data */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-12">
              <motion.div 
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-[#151926] border border-[#232E48] rounded-xl p-6 hover:border-[#FF6B00]/40 hover:bg-[#FF6B00]/5 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-amber-500/10 rounded-lg"><AlertTriangle className="w-5 h-5 text-amber-500" /></div>
                  <h3 className="font-mono text-xs tracking-widest font-bold text-white uppercase">Critical Alerts</h3>
                </div>
                <div className="space-y-3">
                  <div className="h-2 w-full bg-[#1C202E] rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 w-[90%]" />
                  </div>
                  <div className="h-2 w-4/5 bg-[#1C202E] rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500/50 w-[70%]" />
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -5, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-[#151926] border border-[#232E48] rounded-xl p-6 md:col-span-2 hover:border-[#FF6B00]/40 hover:bg-[#FF6B00]/5 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-[#FF6B00]/10 rounded-lg"><Activity className="w-5 h-5 text-[#FF6B00]" /></div>
                  <h3 className="font-mono text-xs tracking-widest font-bold text-white uppercase">Active Site Progress</h3>
                </div>
                <div className="space-y-4">
                  <div className="h-4 w-1/3 bg-[#1C202E] rounded-md overflow-hidden">
                    <div className="h-full bg-[#FF6B00] w-[65%]" />
                  </div>
                  <div className="w-full h-8 bg-[#1A202E] rounded-lg overflow-hidden flex items-center px-3 gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <div className="h-2 w-1/4 bg-[#2A3441] rounded-full" />
                  </div>
                  <div className="w-full h-8 bg-[#1A202E] rounded-lg overflow-hidden flex items-center px-3 gap-2">
                    <div className="w-2 h-2 rounded-full bg-amber-500" />
                    <div className="h-2 w-1/2 bg-[#2A3441] rounded-full" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Analytics & Trust Section */}
      <section className="py-24 border-y border-white/5 bg-[#090B0E]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 tracking-tight">An industry running on chaotic channels</h2>
            <p className="text-slate-400 max-w-2xl mx-auto font-light leading-relaxed text-sm md:text-base">
              Builders and contractors routinely face material overspending and delays from manual logs. We structure operations systematically.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center divide-x divide-white/5">
            {STATS_DATA.map((stat, i) => (
              <div key={i} className="flex flex-col items-center justify-center">
                <div className="text-3xl md:text-5xl font-black text-[#FF6B00] font-display mb-2">
                  <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <div className="text-[10px] uppercase font-mono tracking-widest text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Everything you need to <span className="text-[#FF6B00]">build faster</span>.</h2>
            <p className="text-slate-400 text-lg font-light leading-relaxed">
              We replaced isolated spreadsheets, chaotic group chats, and guesswork with a highly precise, centrally managed operating system.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
              icon={<Bot className="w-8 h-8 text-[#FF6B00]" />}
              title="Gemini AI Engineering"
              desc="Draft technical specifications, receive code-compliant material alternatives, and ask structural questions instantly via our integrated AI assistant."
            />
            <FeatureCard 
              icon={<Layers className="w-8 h-8 text-[#FF6B00]" />}
              title="Global Material Ledger"
              desc="Real-time multi-site inventory synchronization. Stop shortages before they occur with predictive low-stock threshold triggers."
            />
            <FeatureCard 
              icon={<Building2 className="w-8 h-8 text-[#FF6B00]" />}
              title="Site-Level Orchestration"
              desc="Update project progress dynamically. Monitor sector-by-sector analytics from foundation grading to structural framing."
            />
            <FeatureCard 
              icon={<HardHat className="w-8 h-8 text-[#FF6B00]" />}
              title="Worker Deployment Portal"
              desc="Live attendance, task delegation, and hazard checks. Assign direct supervisor comments seamlessly to on-site foremen."
            />
            <FeatureCard 
              icon={<Truck className="w-8 h-8 text-[#FF6B00]" />}
              title="Trade Communication Layer"
              desc="Connect directly with verified local suppliers. Request urgent logistics delivery in isolated vendor-specific community channels."
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-8 h-8 text-[#FF6B00]" />}
              title="Rigorous Compliance Tracking"
              desc="Monitor personal protective equipment (PPE) signatures. Standardized safety checks to maintain enterprise-grade compliance."
            />
          </div>
        </div>
      </section>

      {/* AI Advisor Showcase Section */}
      <section id="ai" className="py-24 px-6 relative z-10 bg-[#090B0E] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/30">
                <Bot className="w-4 h-4 text-[#FF6B00]" />
                <span className="text-xs font-mono font-bold tracking-widest text-[#FF6B00] uppercase">
                  BuildTrack Central AI
                </span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
                Your on-demand <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#FFB067]">engineering assistant</span>.
              </h2>
              
              <p className="text-slate-400 text-lg font-light leading-relaxed">
                Connect instantly with a Gemini-powered AI trained on structural parameters, local compliance standards, and real-time ledger data. Prevent shortages before they happen and draft instant technical memos for the foreman.
              </p>
              
              <ul className="space-y-4">
                {AI_FEATURES.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
                    <span className="text-slate-300 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex-1 w-full max-w-lg mx-auto">
              <div className="bg-[#0E1118] border border-[#2A3441] rounded-2xl overflow-hidden shadow-2xl relative">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#FF6B00] to-transparent opacity-50"></div>
                <div className="p-4 border-b border-[#1A202E] bg-[#151926] flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#1C202E] flex items-center justify-center border border-[#2A3441]">
                    <Bot className="w-4 h-4 text-[#FF6B00]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Central AI Advisor</h3>
                    <p className="text-[10px] text-[#FF6B00] uppercase tracking-widest font-mono">Gemini Powered • Online</p>
                  </div>
                </div>
                
                <div className="p-6 space-y-6 bg-[#06080C] min-h-[300px]">
                  <div className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-[#1C202E] shrink-0 mt-1 flex items-center justify-center">
                      <Bot className="w-3 h-3 text-[#FF6B00]" />
                    </div>
                    <div className="bg-[#151926] border border-[#1A202E] rounded-xl rounded-tl-none p-4 text-xs text-slate-300">
                      Welcome to the BuildTrack AI Advisor. I'm equipped with structural math parameters and raw material properties. How can I help with Site Alpha today?
                    </div>
                  </div>
                  
                  <div className="flex gap-4 flex-row-reverse">
                    <div className="w-6 h-6 rounded-full bg-[#2A3441] shrink-0 mt-1 flex items-center justify-center">
                      <HardHat className="w-3 h-3 text-white" />
                    </div>
                    <div className="bg-[#1C202E] border border-[#2A3441] rounded-xl rounded-tr-none p-4 text-xs text-white">
                      We're running low on M25 concrete for Sector 12. What's our fastest alternative supplier nearby?
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-[#1C202E] shrink-0 mt-1 flex items-center justify-center">
                      <Bot className="w-3 h-3 text-[#FF6B00]" />
                    </div>
                    <div className="bg-[#151926] border border-[#1A202E] border-l-2 border-l-[#FF6B00] rounded-xl rounded-tl-none p-4 text-xs text-slate-300">
                      Delta Masonry Supplies has 25 tons available within 15 km with an estimated transit time of 2 hours.
                    </div>
                  </div>
                </div>
                
                <div className="p-4 bg-[#151926] border-t border-[#1A202E]">
                  <button 
                    onClick={handleOpenAuthHandler('signUp')}
                    className="w-full bg-[#0E1118] border border-[#2A3441] hover:border-[#FF6B00] rounded-xl p-3 flex items-center justify-between text-xs transition-colors"
                  >
                    <span className="text-slate-500 font-medium">Ask for material alternatives...</span>
                    <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#1C202E]">
                      <ArrowRight className="w-4 h-4 text-[#FF6B00]" />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 relative z-10 bg-[#06080C] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Simple pricing for <span className="text-[#FF6B00]">Indian builders</span>.</h2>
            <p className="text-slate-400 text-lg font-light leading-relaxed">
              10x cheaper than global alternatives. Offline mode built in. Priced for small and mid-size contractors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PricingCard 
              title="Starter"
              subtitle="Site Manager"
              price="999"
              description="Small contractors, 1-2 sites"
              features={PRICING.starter}
              isPopular={false}
              onLaunch={handleOpenAuthHandler('signUp')}
            />
            <PricingCard 
              title="Builder Pro"
              subtitle="Most popular"
              price="3,499"
              description="Mid-size builders, up to 10 sites"
              features={PRICING.pro}
              isPopular={true}
              onLaunch={handleOpenAuthHandler('signUp')}
            />
            <PricingCard 
              title="Construction Corp"
              subtitle="Enterprise"
              price="9,999"
              description="Large firms, unlimited sites"
              features={PRICING.corp}
              isPopular={false}
              onLaunch={handleOpenAuthHandler('signUp')}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#FF6B00]/5 z-0"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#FF6B00]/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">Ready to break ground?</h2>
          <p className="text-xl text-slate-300 font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            Join the leading infrastructure enterprises that have migrated their supply chains and site analytics to BuildTrack Central.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpenAuthHandler('signUp')}
            className="px-10 py-5 bg-[#FF6B00] text-black font-black text-base uppercase tracking-widest rounded-xl transition-colors shadow-[0_0_30px_rgba(255,107,0,0.5)] hover:bg-white inline-block focus:outline-none focus:ring-4 focus:ring-[#FF6B00] focus:ring-offset-4 focus:ring-offset-[#06080C]"
          >
            Get Started Today
          </motion.button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#06080C] py-12 px-6 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#0E1118] border border-[#232E48]">
                <CompanyLogo className="w-5 h-5 text-[#FF6B00]" />
              </div>
              <span className="font-bold text-sm tracking-wider text-white">
                Build<span className="text-[#FF6B00]">Track</span>
              </span>
            </div>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="md:ml-4 text-slate-500 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF6B00] rounded-lg p-2 flex items-center justify-center bg-[#151926] hover:bg-[#1C202E]"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
          <div className="text-xs font-mono text-slate-500 uppercase tracking-widest text-center md:text-right flex flex-col gap-2">
            <span>© {new Date().getFullYear()} BuildTrack Infrastructure Ltd. All rights reserved.</span>
            <span className="text-[10px] text-emerald-500 font-bold bg-emerald-500/10 px-2 py-1 rounded inline-block self-center md:self-end">Systems Online • 100% Healthy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
