import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, HardHat, AlertTriangle, Layers, 
  Plus, Trash2, Camera, Clock, CheckCircle2 
} from 'lucide-react';
import { Project, SitePhoto, DailyReport, Worker } from '../initialData';

interface DashboardHomeProps {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  workers: Worker[];
  photos: SitePhoto[];
  setPhotos: React.Dispatch<React.SetStateAction<SitePhoto[]>>;
  reports: DailyReport[];
  requestsCount: number;
  totalAssetsValue: number;
  showToast: (msg: string) => void;
}

export default function DashboardHome({
  projects,
  setProjects,
  workers,
  photos,
  setPhotos,
  reports,
  requestsCount,
  totalAssetsValue,
  showToast
}: DashboardHomeProps) {
  // New site form states
  const [showAddSite, setShowAddSite] = useState(false);
  const [siteName, setSiteName] = useState('');
  const [siteLocation, setSiteLocation] = useState('');
  const [siteLead, setSiteLead] = useState('');
  const [siteDesc, setSiteDesc] = useState('');

  // New Photo post states
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoComment, setPhotoComment] = useState('');
  const [photoSite, setPhotoSite] = useState('');

  const handleAddSite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!siteName || !siteLocation || !siteLead) {
      showToast('Please fill out all mandatory fields for the site!');
      return;
    }
    const newSite: Project = {
      id: `site-${Date.now()}`,
      name: siteName,
      location: siteLocation,
      progress: 0,
      status: 'Site layout initialized. Materials being cataloged.',
      color: '#FF6B00',
      targetDate: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      lead: siteLead,
      description: siteDesc || 'No extended description logged.'
    };
    setProjects(prev => [...prev, newSite]);
    showToast(`Successfully registered ${siteName}!`);
    setSiteName('');
    siteLocation && setSiteLocation('');
    setSiteLead('');
    setSiteDesc('');
    setShowAddSite(false);
  };

  const handlePostPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoUrl) {
      showToast('Please enter an image URL reference!');
      return;
    }
    const newPhoto: SitePhoto = {
      id: `photo-${Date.now()}`,
      site: photoSite || 'General on-site snap',
      uploadedBy: 'Me (Project lead)',
      comment: photoComment || 'No commentary provided.',
      time: 'Just Now',
      imgUrl: photoUrl
    };
    setPhotos(prev => [newPhoto, ...prev]);
    showToast('Photo posted to active site stream feed!');
    setPhotoUrl('');
    setPhotoComment('');
    setPhotoSite('');
  };

  const handleDeleteProject = (id: string, name: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    showToast(`Removed project site: ${name}`);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* 4 DYNAMIC STATS CARD ELEMENTS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#111420] border border-[#1F2538] p-4 rounded-xl flex items-center space-x-3">
          <div className="bg-[#FF6B00]/10 p-3 rounded-lg text-[#FF6B00]">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold block">Active Projects</span>
            <strong className="text-xl font-bold font-mono text-white">{projects.length} Sites</strong>
          </div>
        </div>

        <div className="bg-[#111420] border border-[#1F2538] p-4 rounded-xl flex items-center space-x-3">
          <div className="bg-emerald-500/10 p-3 rounded-lg text-emerald-400">
            <HardHat className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold block">Workers Roster</span>
            <strong className="text-xl font-bold font-mono text-slate-200">6 Leads Present</strong>
          </div>
        </div>

        <div className="bg-[#111420] border border-[#1F2538] p-4 rounded-xl flex items-center space-x-3">
          <div className="bg-amber-500/10 p-3 rounded-lg text-amber-400">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold block">Requisitions</span>
            <strong className="text-xl font-bold font-mono text-white">{requestsCount} Pending</strong>
          </div>
        </div>

        <div className="bg-[#111420] border border-[#1F2538] p-4 rounded-xl flex items-center space-x-3">
          <div className="bg-green-500/10 p-3 rounded-lg text-green-400">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold block">Storage Assets</span>
            <strong className="text-xl font-bold font-mono text-green-400">₹{totalAssetsValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* PROJECTS SECTION (LEFT PANEL 7 COLUMNS) */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex justify-between items-center">
            <h3 className="text-sm uppercase tracking-wider font-extrabold text-[#FF6B00] font-mono">
              Registered Enterprise Sites
            </h3>
            <button 
              onClick={() => setShowAddSite(!showAddSite)}
              className="bg-[#1C2232] text-[#FF6B00] hover:bg-[#FF6B00] hover:text-black hover:font-bold border border-[#FF6B00]/40 text-xs px-3.5 py-1.5 rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer font-bold"
            >
              <Plus className="w-4 h-4" />
              <span>{showAddSite ? 'Close Form' : 'Add New Site'}</span>
            </button>
          </div>

          {showAddSite && (
            <form onSubmit={handleAddSite} className="bg-[#111420] border border-[#FF6B00]/30 p-5 rounded-xl space-y-4 animate-fade-in text-xs">
              <h4 className="font-bold text-white uppercase tracking-wider">Configure New Project Site</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-slate-400 font-bold block mb-1">PROJECT / SITE NAME *</label>
                  <input 
                    required 
                    type="text" 
                    value={siteName} 
                    onChange={e => setSiteName(e.target.value)}
                    placeholder="e.g., Site Delta (Express Highway)" 
                    className="w-full bg-[#0E1118] border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-[#FF6B00] text-xs" 
                  />
                </div>
                <div>
                  <label className="text-slate-400 font-bold block mb-1">LOCATION TARGET *</label>
                  <input 
                    required 
                    type="text" 
                    value={siteLocation} 
                    onChange={e => setSiteLocation(e.target.value)}
                    placeholder="e.g., Sector-18 Greater Noida" 
                    className="w-full bg-[#0E1118] border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-[#FF6B00] text-xs" 
                  />
                </div>
                <div>
                  <label className="text-slate-400 font-bold block mb-1">ASSIGNED LEAD SUPERVISOR *</label>
                  <input 
                    required 
                    type="text" 
                    value={siteLead} 
                    onChange={e => setSiteLead(e.target.value)}
                    placeholder="e.g., Liam Gallagher" 
                    className="w-full bg-[#0E1118] border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-[#FF6B00] text-xs" 
                  />
                </div>
                <div>
                  <label className="text-slate-400 font-bold block mb-1">BRIEF DESCRIPTION</label>
                  <input 
                    type="text" 
                    value={siteDesc} 
                    onChange={e => setSiteDesc(e.target.value)}
                    placeholder="e.g. Low-rise commercial infrastructure layout." 
                    className="w-full bg-[#0E1118] border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-[#FF6B00] text-xs" 
                  />
                </div>
              </div>
              <button 
                type="submit" 
                className="w-full bg-[#FF6B00] hover:bg-[#FF8C42] text-black font-extrabold uppercase py-2.5 rounded-xl text-xs transition duration-200"
              >
                Create and Authorize Project Site
              </button>
            </form>
          )}

          <div className="space-y-4">
            {projects.map(proj => (
              <div key={proj.id} className="bg-[#111420] border border-[#1F2538] rounded-xl p-5 hover:border-[#FF6B00]/40 transition duration-300 relative">
                <button 
                  onClick={() => handleDeleteProject(proj.id, proj.name)}
                  className="absolute top-4 right-4 text-slate-600 hover:text-red-400 p-1 rounded transition shrink-0"
                  title="Remove Project Site"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div className="space-y-1 pr-8">
                  <span className="text-[10px] font-mono bg-orange-950/40 text-[#FF6B00] px-2.5 py-0.5 rounded border border-[#FF6B00]/20 font-bold">
                    Target: {proj.targetDate}
                  </span>
                  <h4 className="text-base font-extrabold text-white uppercase tracking-tight mt-2">{proj.name}</h4>
                  <p className="text-xs text-[#FF6B00] font-semibold flex items-center space-x-1 mt-1">
                    <span>📍</span>
                    <span>{proj.location} • supervisor: {proj.lead}</span>
                  </p>
                </div>

                <p className="text-xs text-slate-350 mt-3 leading-relaxed bg-[#151926] p-3 rounded-lg border border-slate-850/50">
                  {proj.description}
                </p>

                <div className="mt-4 space-y-1.5 text-xs font-semibold">
                  <div className="flex justify-between text-slate-400">
                    <span>Execution Margin Progress</span>
                    <span className="text-[#FF6B00] font-mono font-bold">{proj.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-805">
                    <div 
                      className="bg-gradient-to-r from-[#FF6B00] to-orange-400 h-full rounded-full transition-all duration-300" 
                      style={{ width: `${proj.progress}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3 text-xs text-slate-400 flex items-start space-x-1.5 italic">
                  <span className="text-[#FF6B00]">⚠</span>
                  <span>Latest Status Update: {proj.status}</span>
                </div>
              </div>
            ))}
            
            {projects.length === 0 && (
              <div className="text-center py-12 bg-slate-900/25 rounded-2xl border border-dashed border-slate-800 p-5">
                <p className="text-sm text-slate-400">No active construction sites registered.</p>
                <p className="text-xs text-slate-500 mt-1">Click "Add New Site" above to initialize your first active workspace!</p>
              </div>
            )}
          </div>
        </div>

        {/* SITE PHOTOS STREAM & REPORTS FEED (RIGHT 5 COLUMNS) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* DAILY STATS STREAM */}
          <div className="bg-[#111420] border border-[#1F2538] rounded-xl p-5 space-y-4">
            <span className="text-xs uppercase tracking-wider font-extrabold text-[#FF6B00] font-mono block">Site Images Stream</span>
            
            <form onSubmit={handlePostPhoto} className="space-y-2 text-xs">
              <div className="grid grid-cols-1 gap-2">
                <input 
                  required 
                  type="text" 
                  value={photoUrl}
                  onChange={e => setPhotoUrl(e.target.value)}
                  placeholder="Paste Unsplash Image URL..." 
                  className="w-full bg-[#0E1118] border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-[#FF6B00] text-[11px]" 
                />
                <input 
                  type="text" 
                  value={photoComment}
                  onChange={e => setPhotoComment(e.target.value)}
                  placeholder="Add Description (e.g. Laid 5 tons steel rebar)..." 
                  className="w-full bg-[#0E1118] border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-[#FF6B00] text-[11px]" 
                />
                <select
                  value={photoSite}
                  onChange={e => setPhotoSite(e.target.value)}
                  className="w-full bg-[#0E1118] border border-slate-800 rounded-lg px-3 py-1.5 text-slate-300 text-[11px]"
                >
                  <option value="">General Site Info</option>
                  {projects.map(p => <option key={p.id} value={p.name}>{p.name.split(' (')[0]}</option>)}
                </select>
              </div>
              <button 
                type="submit" 
                className="w-full bg-slate-800 hover:bg-[#FF6B00] hover:text-black font-extrabold uppercase py-2 rounded-lg text-[10px] tracking-wide transition duration-150"
              >
                Post Snapshot Record
              </button>
            </form>

            <div className="space-y-3 pt-3 border-t border-slate-800/80 max-h-[300px] overflow-y-auto pr-1">
              {photos.map(p => (
                <div key={p.id} className="bg-[#151924] border border-slate-805 rounded-lg overflow-hidden text-xs">
                  <div className="relative h-28 overflow-hidden bg-slate-900">
                    <img 
                      src={p.imgUrl} 
                      alt={p.comment} 
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=500&q=80';
                      }}
                      className="w-full h-full object-cover select-none pointer-events-none" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                      <span className="text-[10px] font-bold text-[#FF6B00] uppercase block">{p.site.split(' (')[0]}</span>
                    </div>
                  </div>
                  <div className="p-3 space-y-1">
                    <p className="text-slate-200 font-sans leading-relaxed">{p.comment}</p>
                    <div className="flex justify-between text-[10px] text-slate-500 font-semibold pt-1 border-t border-slate-800/50">
                      <span>uploaded: {p.uploadedBy}</span>
                      <span>{p.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* REPORTS LISTING */}
          <div className="bg-[#111420] border border-[#1F2538] rounded-xl p-5 space-y-4">
            <span className="text-xs uppercase tracking-wider font-extrabold text-[#FF6B00] font-mono block">Daily Supervisor Audits</span>
            <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
              {reports.map(rep => (
                <div key={rep.id} className="bg-[#151924] border border-slate-800 p-3 rounded-lg text-xs space-y-1.5">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-bold text-[#FF6B00] uppercase">{rep.site.split(' (')[0]}</span>
                    <span className="text-slate-500 font-semibold">{rep.date}</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed font-sans">{rep.workDone}</p>
                  <div className="flex justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-800/40">
                    <span>Leads: {rep.workerName}</span>
                    <span>Shift hours: <strong className="text-slate-350">{rep.hoursWorked} hrs</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
