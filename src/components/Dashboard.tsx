import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, HardHat, AlertTriangle, Layers, MessageSquare, 
  Bot, Settings, Sparkles, LogOut, Bell, X, ShieldCheck 
} from 'lucide-react';
import CompanyLogo from './CompanyLogo';
import { User } from '../types';

// Import our modular subcomponents
import DashboardHome from './DashboardHome';
import DashboardMaterials from './DashboardMaterials';
import DashboardAI from './DashboardAI';
import DashboardCommunity from './DashboardCommunity';
import DashboardWorkers from './DashboardWorkers';
import DashboardOversight from './DashboardOversight';
import DashboardSettings from './DashboardSettings';

// Baseline fallback datasets
import { 
  Project, Worker, MaterialItem, MaterialRequest, SitePhoto, DailyReport,
  INITIAL_PROJECTS, INITIAL_WORKERS, INITIAL_INVENTORY, INITIAL_REQUESTS, INITIAL_PHOTOS, INITIAL_REPORTS 
} from '../initialData';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [currentTab, setCurrentTab] = useState<'home' | 'materials' | 'workers' | 'ai' | 'community' | 'oversight' | 'settings'>('home');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Email-scoped storage keys for double compliance
  const emailSuffix = user.email.replace(/[@.]/g, '_');
  const PROJECTS_KEY = `bt_projects_${emailSuffix}`;
  const WORKERS_KEY = `bt_workers_${emailSuffix}`;
  const INVENTORY_KEY = `bt_inventory_${emailSuffix}`;
  const REQUESTS_KEY = `bt_requests_${emailSuffix}`;
  const PHOTOS_KEY = `bt_photos_${emailSuffix}`;
  const REPORTS_KEY = `bt_reports_${emailSuffix}`;
  const ATTENDANCE_KEY = `bt_attendance_${emailSuffix}`;
  const TASK_STATUS_KEY = `bt_task_status_${emailSuffix}`;
  const DIRECTIVES_KEY = `bt_directives_${emailSuffix}`;

  // State definitions matching the requested schema exactly
  const [projects, setProjects] = useState<Project[]>([]);
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [inventory, setInventory] = useState<MaterialItem[]>([]);
  const [requests, setRequests] = useState<MaterialRequest[]>([]);
  const [photos, setPhotos] = useState<SitePhoto[]>([]);
  const [reports, setReports] = useState<DailyReport[]>([]);

  // Workforce helpers
  const [attendance, setAttendance] = useState<{ [workerName: string]: { checkIn?: string; checkOut?: string; status: 'Checked In' | 'Checked Out' | 'Not Checked In' } }>({});
  const [workerTaskStatus, setWorkerTaskStatus] = useState<{ [workerName: string]: 'Pending' | 'In Progress' | 'Completed' }>({});
  const [supervisorComments, setSupervisorComments] = useState<{ [workerName: string]: string[] }>({});

  // 1-Click toast utility helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Seed demo baseline action handler
  const handleSeedDemokit = () => {
    setProjects(INITIAL_PROJECTS);
    setWorkers(INITIAL_WORKERS);
    setInventory(INITIAL_INVENTORY);
    setRequests(INITIAL_REQUESTS);
    setPhotos(INITIAL_PHOTOS);
    setReports(INITIAL_REPORTS);

    // Default workforce status seeds
    const defaultAttendance: typeof attendance = {};
    const defaultStatus: typeof workerTaskStatus = {};
    const defaultDirectives: typeof supervisorComments = {};

    INITIAL_WORKERS.forEach(w => {
      defaultAttendance[w.name] = { status: 'Checked In', checkIn: '08:00 AM' };
      defaultStatus[w.name] = 'In Progress';
      defaultDirectives[w.name] = [
        `Ensure ${w.role.toLowerCase()} operations are compliant with local standards.`,
        'Log shift clearances before check-out.'
      ];
    });

    setAttendance(defaultAttendance);
    setWorkerTaskStatus(defaultStatus);
    setSupervisorComments(defaultDirectives);

    showToast('Loaded pre-staged sandbox demo dataset!');
  };

  // On entry, read localStorage
  useEffect(() => {
    try {
      const sp = localStorage.getItem(PROJECTS_KEY);
      const sw = localStorage.getItem(WORKERS_KEY);
      const si = localStorage.getItem(INVENTORY_KEY);
      const sr = localStorage.getItem(REQUESTS_KEY);
      const s_photos = localStorage.getItem(PHOTOS_KEY);
      const s_reports = localStorage.getItem(REPORTS_KEY);
      const s_attendance = localStorage.getItem(ATTENDANCE_KEY);
      const s_task_status = localStorage.getItem(TASK_STATUS_KEY);
      const s_directives = localStorage.getItem(DIRECTIVES_KEY);

      // If user is brand new or explicitly wants clear state, we preserve EMPTY arrays!
      setProjects(sp ? JSON.parse(sp) : []);
      setWorkers(sw ? JSON.parse(sw) : []);
      setInventory(si ? JSON.parse(si) : []);
      setRequests(sr ? JSON.parse(sr) : []);
      setPhotos(s_photos ? JSON.parse(s_photos) : []);
      setReports(s_reports ? JSON.parse(s_reports) : []);
      setAttendance(s_attendance ? JSON.parse(s_attendance) : {});
      setWorkerTaskStatus(s_task_status ? JSON.parse(s_task_status) : {});
      setSupervisorComments(s_directives ? JSON.parse(s_directives) : {});

      // If absolutely everything is empty, notify the user that they can load demo benchmarks if desired
      if (!sp && !sw && !si) {
        showToast('Fresh Secure Workspace initialized! You have a 100% clean-slate.');
      }
    } catch (e) {
      console.error('Failed reading user state from localStorage:', e);
    }
  }, [user.email]);

  // Synchronize state outputs to localStorage on updates
  useEffect(() => {
    if (projects.length > 0) localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    if (workers.length > 0) localStorage.setItem(WORKERS_KEY, JSON.stringify(workers));
  }, [workers]);

  useEffect(() => {
    if (inventory.length > 0) localStorage.setItem(INVENTORY_KEY, JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    if (requests.length > 0) localStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    if (photos.length > 0) localStorage.setItem(PHOTOS_KEY, JSON.stringify(photos));
  }, [photos]);

  useEffect(() => {
    if (reports.length > 0) localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    if (Object.keys(attendance).length > 0) localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    if (Object.keys(workerTaskStatus).length > 0) localStorage.setItem(TASK_STATUS_KEY, JSON.stringify(workerTaskStatus));
  }, [workerTaskStatus]);

  useEffect(() => {
    if (Object.keys(supervisorComments).length > 0) localStorage.setItem(DIRECTIVES_KEY, JSON.stringify(supervisorComments));
  }, [supervisorComments]);

  // Derived state math parameters
  const totalAssetsValue = inventory.reduce((acc, item) => acc + (item.qty * item.costPerUnit), 0);
  const lowMaterialsCount = inventory.filter(p => p.qty < p.threshold).length;
  const pendingRequestsCount = requests.length;

  return (
    <div className="min-h-screen bg-[#070911] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,107,0,0.05),rgba(0,0,0,0))] text-[#E2E8F0] flex flex-col font-sans">
      
      {/* GLOBAL TOAST BANNER ACTION */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 bg-[#1C1F2E] border border-[#FF6B00] text-[#FF6B00] px-5 py-3 rounded-xl shadow-2xl z-50 text-xs font-bold uppercase tracking-wider flex items-center space-x-2"
          >
            <span>✨</span>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DASHBOARD MASTER NAV HEADER */}
      <nav className="border-b border-slate-800 bg-[#070911]/90 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-gradient-to-br from-[#1C202E] to-[#0E1118] border border-[#232E48]/60">
              <CompanyLogo className="w-5 h-5 text-[#FF6B00]" />
            </div>
            <strong className="font-extrabold text-base tracking-wider text-white">
              BUILDTRACK<span className="text-[#FF6B00]">.AI</span>
            </strong>
            <span className="text-[10px] font-mono bg-orange-950/40 text-[#FF6B00] border border-[#FF6B00]/25 px-1.5 py-0.5 rounded font-bold tracking-widest uppercase hidden sm:inline-block">
              ROSTER SECURED
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 text-xs font-mono text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-green-450 animate-pulse bg-emerald-400 inline-block" />
              <span>{user.company || 'Enterprise partner'} ({user.email})</span>
            </div>
            
            <button 
              onClick={onLogout}
              className="text-slate-400 hover:text-red-400 p-2 border border-slate-805 bg-slate-900 rounded-lg transition duration-150 flex items-center space-x-1 cursor-pointer font-bold text-xs"
              title="Sign Out of Portal"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline-block">Sign Out</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* SIDEBAR TABS NAV RAIL */}
        <aside className="lg:w-64 space-y-4 shrink-0 font-sans">
          <div className="bg-[#111420] border border-[#1F2538] rounded-2xl p-5 space-y-3 shadow-xl">
            <div className="flex items-center space-x-2 text-[10px] uppercase font-bold text-slate-400 font-mono">
              <ShieldCheck className="w-4.5 h-4.5 text-[#FF6B00]" />
              <span>Identity Profile</span>
            </div>
            <div className="pt-2 border-t border-slate-800/65">
              <p className="font-bold text-white text-xs tracking-tight truncate" title={user.email}>{user.email}</p>
              <p className="text-[10px] text-[#FF6B00] uppercase font-bold mt-0.5">{user.company || 'Contractor Org'}</p>
            </div>
          </div>

          <div className="bg-[#111420] border border-[#1F2538] rounded-2xl p-3 shadow-xl space-y-1">
            {[
              { id: 'home', label: '🏟️ Home office desk', icon: Building2 },
              { id: 'materials', label: '🏗️ Materials Ledger', icon: Layers, count: lowMaterialsCount ? `${lowMaterialsCount} low` : null },
              { id: 'workers', label: '👷 Workforce Portal', icon: HardHat },
              { id: 'ai', label: '🤖 AI Advisor support', icon: Bot },
              { id: 'community', label: '💬 Builders channel Forums', icon: MessageSquare },
              { id: 'oversight', label: '⚡ PM Oversight desk', icon: Sparkles, count: pendingRequestsCount ? `${pendingRequestsCount} req` : null },
              { id: 'settings', label: '⚙️ Settings Hub', icon: Settings }
            ].map(tab => {
              const IconComp = tab.icon;
              const matches = currentTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setCurrentTab(tab.id as any)}
                  className={`w-full text-left px-4 py-3 text-xs rounded-xl transition duration-150 flex justify-between items-center cursor-pointer border ${
                    matches 
                      ? 'bg-[#FF6B00]/15 text-[#FF6B00] border-[#FF6B00]/30 font-bold' 
                      : 'text-slate-350 hover:text-white border-transparent hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <IconComp className={`w-4 h-4 ${matches ? 'text-[#FF6B00]' : 'text-slate-400'}`} />
                    <span>{tab.label}</span>
                  </div>
                  {tab.count && (
                    <span className="text-[9px] font-bold font-mono px-2 py-0.5 rounded-full bg-orange-950/50 text-[#FF6B00] border border-[#FF6B00]/20 uppercase">
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* COMPONENT DESK PANELS */}
        <main className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              {currentTab === 'home' && (
                <DashboardHome 
                  projects={projects}
                  setProjects={setProjects}
                  workers={workers}
                  photos={photos}
                  setPhotos={setPhotos}
                  reports={reports}
                  requestsCount={pendingRequestsCount}
                  totalAssetsValue={totalAssetsValue}
                  showToast={showToast}
                />
              )}

              {currentTab === 'materials' && (
                <DashboardMaterials 
                  inventory={inventory}
                  setInventory={setInventory}
                  showToast={showToast}
                />
              )}

              {currentTab === 'workers' && (
                <DashboardWorkers 
                  workers={workers}
                  setWorkers={setWorkers}
                  attendance={attendance}
                  setAttendance={setAttendance}
                  workerTaskStatus={workerTaskStatus}
                  setWorkerTaskStatus={setWorkerTaskStatus}
                  supervisorComments={supervisorComments}
                  setSupervisorComments={setSupervisorComments}
                  photos={photos}
                  setPhotos={setPhotos}
                  showToast={showToast}
                />
              )}

              {currentTab === 'ai' && (
                <DashboardAI 
                  showToast={showToast}
                />
              )}

              {currentTab === 'community' && (
                <DashboardCommunity 
                  showToast={showToast}
                />
              )}

              {currentTab === 'oversight' && (
                <DashboardOversight 
                  workers={workers}
                  setWorkers={setWorkers}
                  inventory={inventory}
                  setInventory={setInventory}
                  requests={requests}
                  setRequests={setRequests}
                  showToast={showToast}
                />
              )}

              {currentTab === 'settings' && (
                <DashboardSettings 
                  userProfile={{
                    name: 'Constructor Manager',
                    phone: '+91 98765-43210',
                    email: user.email,
                    company: user.company || 'BuildTrack Dev',
                    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'
                  }}
                  setUserProfile={() => {}}
                  showToast={showToast}
                  onSeedDemoData={handleSeedDemokit}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

      </div>

    </div>
  );
}
