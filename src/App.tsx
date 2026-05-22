import React, { useState, useCallback, memo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  ArrowRight, 
  HardHat, 
  Sparkles, 
  Bot, 
  ShieldCheck, 
  Smartphone,
  ChevronRight,
  TrendingDown,
  Layers,
  Wrench,
  Truck,
  AlertTriangle,
  Activity,
  Check,
  X
} from 'lucide-react';
import CompanyLogo from './components/CompanyLogo';

const STATS_DATA = [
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
};

export default function App() {
  return <LandingPage />;
}

const RegistrationModal = memo(function RegistrationModal({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [company, setCompany] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleRegister = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');
    
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, company })
      });
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Registration failed due to server protection');
      }
      
      setSuccessMsg(data.message || 'Registration successful!');
      setTimeout(() => onClose(), 2000);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setIsSubmitting(false);
    }
  }, [email, password, company, onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative bg-[#0E1118] border border-[#2A3441] rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="w-12 h-12 bg-[#FF6B00]/10 border border-[#FF6B00]/30 rounded-xl flex items-center justify-center mb-6">
          <ShieldCheck className="w-6 h-6 text-[#FF6B00]" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Create Account</h3>
        <p className="text-slate-400 mb-6">
          Sign up securely. Protected by enterprise-grade backend rate limiting and validation.
        </p>
        
        {errorMsg && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
        
        {successMsg && (
          <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm rounded-lg flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 shadow-sm">Company Name</label>
            <input 
              type="text" 
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Acme Corp" 
              className="w-full bg-[#151926] border border-[#2A3441] text-white px-4 py-3 rounded-xl focus:outline-none focus:border-[#FF6B00]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 shadow-sm">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com" 
              className="w-full bg-[#151926] border border-[#2A3441] text-white px-4 py-3 rounded-xl focus:outline-none focus:border-[#FF6B00]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 shadow-sm">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full bg-[#151926] border border-[#2A3441] text-white px-4 py-3 rounded-xl focus:outline-none focus:border-[#FF6B00]"
            />
          </div>
          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#FF6B00] hover:bg-[#FF8C42] text-black font-bold uppercase tracking-widest py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(255,107,0,0.3)] disabled:opacity-50 mt-2"
          >
            {isSubmitting ? 'Registering...' : 'Sign Up'}
          </button>
        </form>
      </div>
    </div>
  );
});

function LandingPage() {
  const [showRegister, setShowRegister] = useState(false);

  const handleGetStarted = useCallback((e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setShowRegister(true);
  }, []);

  const handleCloseRegister = useCallback(() => {
    setShowRegister(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#06080C] text-slate-200 font-sans selection:bg-[#FF6B00]/30 overflow-x-hidden">
      {/* Registration Modal */}
      {showRegister && <RegistrationModal onClose={handleCloseRegister} />}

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
            <span className="font-display font-bold text-xl tracking-wider text-white">
              Build<span className="text-[#FF6B00]">Track</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#ai" className="hover:text-white transition-colors">AI Advisor</a>
            <a href="#community" className="hover:text-white transition-colors">Community</a>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={handleGetStarted} className="hidden md:block text-sm font-semibold text-white/80 hover:text-white transition">
              Sign In
            </button>
            <button onClick={handleGetStarted} className="hidden md:block text-sm font-semibold text-white bg-[#1C202E] hover:bg-[#2A3441] border border-[#232E48] px-5 py-2.5 rounded-lg transition-all shadow-sm">
              Sign Up
            </button>
            <button 
              onClick={handleGetStarted}
              className="bg-[#FF6B00] hover:bg-[#FF8C42] text-black text-sm font-bold uppercase tracking-widest px-6 py-2.5 rounded-lg transition-all shadow-[0_0_20px_rgba(255,107,0,0.3)] hover:shadow-[0_0_30px_rgba(255,107,0,0.5)] flex items-center gap-2 md:ml-2"
            >
              <span>View Pricing</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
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
              Next-Gen Construction Stack V2.0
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button 
              onClick={handleGetStarted}
              className="w-full sm:w-auto px-8 py-4 bg-[#FF6B00] hover:bg-[#FF8C42] text-black font-extrabold text-sm uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(255,107,0,0.4)] flex items-center justify-center gap-3 group"
            >
              <span>View Pricing</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-[#141822] hover:bg-[#1C202E] border border-[#232E48] text-white font-bold text-sm uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-3">
              <span>View Interactive Demo</span>
            </button>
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
              <div className="bg-[#151926] border border-[#232E48] rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-amber-500/10 rounded-lg"><AlertTriangle className="w-5 h-5 text-amber-500" /></div>
                  <h3 className="font-mono text-sm tracking-widest font-bold text-white uppercase">Critical Alerts</h3>
                </div>
                <div className="space-y-3">
                  <div className="h-2 w-full bg-[#1C202E] rounded-full"></div>
                  <div className="h-2 w-4/5 bg-[#1C202E] rounded-full"></div>
                </div>
              </div>
              <div className="bg-[#151926] border border-[#232E48] rounded-xl p-6 md:col-span-2">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-[#FF6B00]/10 rounded-lg"><Activity className="w-5 h-5 text-[#FF6B00]" /></div>
                  <h3 className="font-mono text-sm tracking-widest font-bold text-white uppercase">Active Site Progress</h3>
                </div>
                <div className="space-y-4">
                  <div className="h-4 w-1/3 bg-[#1C202E] rounded-md"></div>
                  <div className="w-full h-8 bg-[#1A202E] rounded-lg"></div>
                  <div className="w-full h-8 bg-[#1A202E] rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Analytics & Trust Section */}
      <section className="py-24 border-y border-white/5 bg-[#090B0E]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 tracking-tight">A broken industry running on WhatsApp & notebooks</h2>
            <p className="text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
              Builders and contractors still depend on phone calls and physical registers to manage sites. This creates delays and material shortages.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center divider-x divide-white/5">
            {STATS_DATA.map((stat, i) => (
              <div key={i} className="flex flex-col items-center justify-center">
                <div className="text-3xl md:text-5xl font-black text-[#FF6B00] font-display mb-2">
                  <span className="text-slate-500 text-2xl md:text-3xl mr-1">{stat.prefix}</span>
                  {stat.value}
                  <span className="text-slate-500 text-2xl md:text-3xl ml-1">{stat.suffix}</span>
                </div>
                <div className="text-xs uppercase font-mono tracking-widest text-slate-500">{stat.label}</div>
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
                    <div className="bg-[#151926] border border-[#1A202E] rounded-xl rounded-tl-none p-4 text-sm text-slate-300">
                      Welcome to the BuildTrack AI Advisor. I'm equipped with structural math parameters and raw material properties. How can I help with Site Alpha today?
                    </div>
                  </div>
                  
                  <div className="flex gap-4 flex-row-reverse">
                    <div className="w-6 h-6 rounded-full bg-[#2A3441] shrink-0 mt-1 flex items-center justify-center">
                      <HardHat className="w-3 h-3 text-white" />
                    </div>
                    <div className="bg-[#1C202E] border border-[#2A3441] rounded-xl rounded-tr-none p-4 text-sm text-white">
                      We're running low on M25 concrete for Sector 12's foundation. What's our fastest alternative supplier nearby?
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-[#1C202E] shrink-0 mt-1 flex items-center justify-center">
                      <Bot className="w-3 h-3 text-[#FF6B00]" />
                    </div>
                    <div className="bg-[#151926] border border-[#1A202E] border-l-2 border-l-[#FF6B00] rounded-xl rounded-tl-none p-4 text-sm text-slate-300">
                      I checked the ledger and community marketplace. <span className="text-white font-bold">Delta Masonry Supplies</span> has 25 tons available within 15 km of Site Alpha, priced at ₹4,100/ton. Would you like me to draft a purchase request for approval?
                    </div>
                  </div>
                </div>
                
                <div className="p-4 bg-[#151926] border-t border-[#1A202E]">
                  <div className="bg-[#0E1118] border border-[#2A3441] rounded-xl p-3 flex items-center">
                    <div className="text-slate-500 text-sm flex-1 font-medium">Ask for material alternatives...</div>
                    <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#1C202E]">
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                    </div>
                  </div>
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
              onLaunch={handleGetStarted}
            />
            <PricingCard 
              title="Builder Pro"
              subtitle="Most popular"
              price="3,499"
              description="Mid-size builders, up to 10 sites"
              features={PRICING.pro}
              isPopular={true}
              onLaunch={handleGetStarted}
            />
            <PricingCard 
              title="Construction Corp"
              subtitle="Enterprise"
              price="9,999"
              description="Large firms, unlimited sites"
              features={PRICING.corp}
              isPopular={false}
              onLaunch={handleGetStarted}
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
          <button 
            onClick={handleGetStarted}
            className="px-10 py-5 bg-[#FF6B00] hover:bg-white hover:text-black text-black font-black text-base uppercase tracking-widest rounded-xl transition-all shadow-[0_0_30px_rgba(255,107,0,0.5)] scale-100 hover:scale-105 active:scale-95 inline-block"
          >
            Get Started Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#06080C] py-12 px-6 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#0E1118] border border-[#232E48]">
              <CompanyLogo className="w-5 h-5 text-[#FF6B00]" />
            </div>
            <span className="font-display font-bold text-sm tracking-wider text-white">
              Build<span className="text-[#FF6B00]">Track</span>
            </span>
          </div>
          <div className="text-xs font-mono text-slate-500 uppercase tracking-widest">
            © {new Date().getFullYear()} BuildTrack Infrastructure Ltd. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

const FeatureCard = memo(function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-[#0E1118] border border-[#1A202E] hover:border-[#FF6B00]/50 hover:bg-[#151A26] rounded-2xl p-8 transition-all duration-300 group">
      <div className="w-14 h-14 bg-[#1C202E] border border-[#2A3441] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#FF6B00]/10 group-hover:border-[#FF6B00]/30 transition-all duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{title}</h3>
      <p className="text-slate-400 font-light leading-relaxed">{desc}</p>
    </div>
  );
});

const PricingCard = memo(function PricingCard({ title, subtitle, price, description, features, isPopular, onLaunch }: { title: string, subtitle: string, price: string, description: string, features: readonly string[], isPopular: boolean, onLaunch: () => void }) {
  return (
    <div className={`relative bg-[#0E1118] border ${isPopular ? 'border-[#FF6B00]' : 'border-[#1A202E]'} rounded-2xl p-8 transition-all duration-300 flex flex-col`}>
      {isPopular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FF6B00] text-black text-xs font-bold uppercase tracking-widest py-1 px-4 rounded-full">
          Most Popular
        </div>
      )}
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">{title}</h3>
        <p className="text-[#FF6B00] font-medium mb-4">{subtitle}</p>
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-slate-400 font-medium">INR</span>
          <span className="text-5xl font-black text-white">{price}</span>
          <span className="text-slate-500 font-light">/mo</span>
        </div>
        <p className="text-slate-400 text-sm">{description}</p>
      </div>

      <div className="flex-1">
        <ul className="space-y-4 mb-8">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
              <span className="text-slate-300">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <button 
        onClick={onLaunch}
        className={`w-full py-4 rounded-xl font-bold tracking-widest uppercase text-sm transition-all text-center block ${
          isPopular 
            ? 'bg-[#FF6B00] hover:bg-[#FF8C42] text-black shadow-[0_0_15px_rgba(255,107,0,0.3)]' 
            : 'bg-[#1C202E] hover:bg-[#2A3441] text-white border border-[#232E48]'
        }`}
      >
        Get Started
      </button>
    </div>
  );
});

