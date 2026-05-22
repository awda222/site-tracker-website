import React, { useState } from 'react';
import { Settings, User, Bell, Shield, Sliders, Database, Eye } from 'lucide-react';

interface DashboardSettingsProps {
  userProfile: {
    name: string;
    phone: string;
    email: string;
    company: string;
    avatarUrl: string;
  };
  setUserProfile: React.Dispatch<React.SetStateAction<{
    name: string;
    phone: string;
    email: string;
    company: string;
    avatarUrl: string;
  }>>;
  showToast: (msg: string) => void;
  onSeedDemoData: () => void;
}

export default function DashboardSettings({
  userProfile,
  setUserProfile,
  showToast,
  onSeedDemoData
}: DashboardSettingsProps) {
  const [activeSection, setActiveSection] = useState<'profile' | 'alerts' | 'themes' | 'backup'>('profile');

  // Input states
  const [name, setName] = useState(userProfile.name);
  const [phone, setPhone] = useState(userProfile.phone);
  const [email, setEmail] = useState(userProfile.email);
  const [company, setCompany] = useState(userProfile.company);

  // Toggle states
  const [stockAlerts, setStockAlerts] = useState(true);
  const [attendanceAlerts, setAttendanceAlerts] = useState(true);
  const [siteBroadcasts, setSiteBroadcasts] = useState(true);

  // Preference details
  const [accentId, setAccentId] = useState('orange');
  const [size, setSize] = useState('medium');
  const [baseTerminal, setBaseTerminal] = useState('Site Alpha (Urban Highrise)');
  const [langCode, setLangCode] = useState('English');

  const handleSaveProfile = () => {
    setUserProfile({
      name,
      phone,
      email,
      company,
      avatarUrl: userProfile.avatarUrl
    });
    showToast('Contractor profile changes saved successfully!');
  };

  const handleExportBackup = () => {
    showToast('Executing active database schema backup... Triggering ZIP/JSON assembly direct download!');
  };

  const handleRestoreBackup = () => {
    showToast('Database indexes verified. Resynced from local localStorage checkpoints.');
  };

  return (
    <div className="space-y-6 text-[#E2E8F0] font-sans text-xs">
      
      <div className="bg-[#111420] border border-[#1F2538] rounded-2xl p-6 shadow-xl flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center space-x-2.5">
            <Settings className="text-[#FF6B00] w-6 h-6" />
            <span>Settings & parameters desk</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Configure contractor profiles, subscribe to automatic low stock ledger alerts, customize accent themes, or manage localized Indian parameters.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 leading-relaxed">
        
        {/* SIDEBAR NAVIGATION */}
        <div className="md:col-span-4 bg-[#111420] border border-[#1F2538] rounded-2xl p-5 space-y-2 shrink-0">
          {[
            { id: 'profile', label: '👤 Contractor Profile' },
            { id: 'alerts', label: '🔔 Alert Notifications' },
            { id: 'themes', label: '🎨 Branding & Themes' },
            { id: 'backup', label: '💾 Database Backups' }
          ].map(sect => (
            <button
              key={sect.id}
              onClick={() => setActiveSection(sect.id as any)}
              className={`w-full text-left px-4 py-3 text-xs rounded-xl transition duration-150 cursor-pointer border ${
                activeSection === sect.id 
                  ? 'bg-[#FF6B00] text-black font-extrabold border-[#FF6B00]' 
                  : 'bg-[#121622] text-slate-300 border-slate-800 hover:bg-[#1C2232] hover:text-white'
              }`}
            >
              {sect.label}
            </button>
          ))}

          <div className="pt-4 border-t border-slate-800/80 space-y-2">
            <span className="text-[10px] uppercase text-slate-500 font-bold block tracking-wider font-mono">Demo Actions</span>
            <button
              onClick={() => {
                onSeedDemoData();
              }}
              className="w-full text-left bg-orange-950/20 text-[#FF6B00] hover:bg-[#FF6B00] hover:text-black hover:font-bold border border-[#FF6B00]/40 px-4 py-3 text-[10.5px] rounded-xl transition font-black uppercase tracking-wider"
            >
              ⚡ Load Template Demo Data
            </button>
          </div>
        </div>

        {/* DETAILS SECTION AREA */}
        <div className="md:col-span-8 bg-[#111420] border border-[#1F2538] rounded-2xl p-6">
          
          {activeSection === 'profile' && (
            <div className="space-y-5 animate-fade-in">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800/60 pb-2">
                Contractor Profile Settings
              </h3>
              
              <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-5 bg-[#121622] p-4 rounded-xl border border-slate-800">
                <img 
                  src={userProfile.avatarUrl} 
                  alt="Profile Avatar" 
                  className="w-16 h-16 rounded-full border-2 border-[#FF6B00] object-cover pointer-events-none select-none" 
                  referrerPolicy="no-referrer"
                />
                <div className="text-center sm:text-left space-y-1">
                  <span className="text-[9px] font-mono uppercase bg-[#FF6B00]/10 text-[#FF6B00] px-2.5 py-0.5 rounded border border-[#FF6B00]/30 font-bold block sm:inline-block">Site General Manager</span>
                  <h4 className="text-sm font-bold text-white mt-1">{userProfile.name}</h4>
                  <p className="text-[10px] text-slate-400 font-semibold">{userProfile.company}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Contractor Full Name</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#0E1118] border border-slate-800 roundedpx px-3 py-2 text-white focus:border-[#FF6B00] text-xs" 
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Contact Phone</label>
                  <input 
                    type="text" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#0E1118] border border-slate-800 roundedpx px-3 py-2 text-white focus:border-[#FF6B00] text-xs" 
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Registered Enterprise Email</label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#0E1118] border border-slate-800 roundedpx px-3 py-2 text-white focus:border-[#FF6B00] text-xs" 
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Infrastructure Company Ltd</label>
                  <input 
                    type="text" 
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-[#0E1118] border border-slate-800 roundedpx px-3 py-2 text-white focus:border-[#FF6B00] text-xs" 
                  />
                </div>
              </div>
              <button 
                onClick={handleSaveProfile}
                className="bg-[#FF6B00] hover:bg-[#FF8C42] text-black font-extrabold uppercase text-[10px] px-5 py-2.5 rounded transition tracking-wider cursor-pointer"
              >
                Save Profile Parameters
              </button>
            </div>
          )}

          {activeSection === 'alerts' && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800/60 pb-2">
                Alert & Notification Subscriptions
              </h3>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3.5 bg-[#121622] border border-slate-800 rounded-xl">
                  <div>
                    <p className="font-bold text-slate-100 uppercase tracking-widest text-[9px] font-mono text-[#FF8C42]">Depleted stock thresholds</p>
                    <p className="text-xs text-slate-400 mt-1 leading-normal font-sans">Notify immediately in global lists when material quantity falls below safety levels.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={stockAlerts}
                    onChange={(e) => {
                      setStockAlerts(e.target.checked);
                      showToast('Stock alert preferences saved.');
                    }}
                    className="w-4.5 h-4.5 accent-[#FF6B00] cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between p-3.5 bg-[#121622] border border-slate-800 rounded-xl">
                  <div>
                    <p className="font-bold text-slate-100 uppercase tracking-widest text-[9px] font-mono text-[#FF8C42]">On-site shifts stamps</p>
                    <p className="text-xs text-slate-400 mt-1 leading-normal font-sans">Trigger alerts during workforce check-in stamps or project report submittals.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={attendanceAlerts}
                    onChange={(e) => {
                      setAttendanceAlerts(e.target.checked);
                      showToast('Roster logs alert preferences saved.');
                    }}
                    className="w-4.5 h-4.5 accent-[#FF6B00] cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between p-3.5 bg-[#121622] border border-slate-805 rounded-xl">
                  <div>
                    <p className="font-bold text-slate-100 uppercase tracking-widest text-[9px] font-mono text-[#FF8C42]">Site-wide system bulletins</p>
                    <p className="text-xs text-slate-400 mt-1 leading-normal font-sans">Display material refitting or supervisor re-assignments logs instantly.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={siteBroadcasts}
                    onChange={(e) => {
                      setSiteBroadcasts(e.target.checked);
                      showToast('System broadcasts saved.');
                    }}
                    className="w-4.5 h-4.5 accent-[#FF6B00] cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {activeSection === 'themes' && (
            <div className="space-y-6 animate-fade-in font-sans">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
                Client Brand Styling Configuration
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-bold block mb-2 font-mono">Core Theme Accents</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    {[
                      { id: 'orange', label: '🟠 Classic Orange' },
                      { id: 'amber', label: '🟡 Yellow Gold' },
                      { id: 'emerald', label: '🟢 Safety Green' },
                      { id: 'blue', label: '🔵 Steel Blue' }
                    ].map(acc => (
                      <button
                        key={acc.id}
                        onClick={() => {
                          setAccentId(acc.id);
                          showToast(`Theme changed to matching brand color accent!`);
                        }}
                        className={`p-3 rounded-lg border text-xs font-bold transition duration-150 cursor-pointer flex items-center justify-center ${
                          accentId === acc.id 
                            ? 'bg-[#121622] border-[#FF6B00] text-[#FF6B00] font-bold border-2' 
                            : 'bg-[#0E1118] border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        {acc.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 text-xs">
                  <div>
                    <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1.5 font-mono">Custom Display Scale</label>
                    <select 
                      value={size} 
                      onChange={(e) => {
                        setSize(e.target.value);
                        showToast(`Size scaling set: ${e.target.value}`);
                      }}
                      className="w-full bg-[#0E1118] border border-slate-800 px-3 py-2 rounded-lg text-white"
                    >
                      <option value="small">Condensed (90%)</option>
                      <option value="medium">Standard (100%)</option>
                      <option value="large">Comfort (110%)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1.5 font-mono">System lighting</label>
                    <div className="bg-[#0e1118] p-2.5 rounded-lg text-slate-300 font-mono text-[10.5px] border border-slate-800 flex items-center justify-between">
                      <span>Slate Midnight Theme</span>
                      <span className="text-[#FF6B05] font-bold">Standard</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                  <div>
                    <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1.5 font-mono">Primary Site Sector</label>
                    <select 
                      value={baseTerminal} 
                      onChange={(e) => {
                        setBaseTerminal(e.target.value);
                        showToast(`Default sector set to ${e.target.value}`);
                      }}
                      className="w-full bg-[#0E1118] border border-slate-800 px-3 py-2 rounded-lg text-white"
                    >
                      <option value="Site Alpha (Urban Highrise)">Sect-12 Highrise Alpha</option>
                      <option value="Site Beta (Suburban Complex)">Suburban Complex Beta</option>
                      <option value="Site Gamma (Transit Expressway)">Expressway Hub Gamma</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1.5 font-mono">Interface Language</label>
                    <select 
                      value={langCode} 
                      onChange={(e) => {
                        setLangCode(e.target.value);
                        showToast(`Language set to ${e.target.value}`);
                      }}
                      className="w-full bg-[#0E1118] border border-slate-800 px-3 py-2 text-white rounded-lg"
                    >
                      <option value="English">English</option>
                      <option value="Hindi">Hindi Translate</option>
                      <option value="Tamil">Tamil Translate</option>
                      <option value="Marathi">Marathi Translate</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 font-sans">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1.5 font-mono font-bold">DEFAULT SITE VALUATION CURRENCY</label>
                    <div className="bg-[#0e1118] border border-slate-800 p-2.5 rounded-lg text-emerald-400 font-mono font-bold text-[10px] tracking-wide">
                      Indian Rupee (₹) • Localized Default
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'backup' && (
            <div className="space-y-6 animate-fade-in font-sans text-xs">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
                Database Backup Logs Roster
              </h3>

              <div className="bg-[#121622] p-4 rounded-xl border border-slate-800 space-y-3 font-mono">
                <div className="flex justify-between text-[#FF6B00] font-bold">
                  <span>Last Automated Checkpoint:</span>
                  <span>Just Now (Clean)</span>
                </div>
                <div className="flex justify-between">
                  <span>Local Caches Weight:</span>
                  <span>4.2 MB (Offline Cache)</span>
                </div>
                <div className="flex justify-between">
                  <span>Persistence Provider:</span>
                  <span>HTML5 LocalStorage / IndexedDB</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={handleExportBackup}
                  className="flex-1 bg-[#1F2636] hover:bg-[#FF6B00] hover:text-black hover:font-bold border border-slate-800 text-slate-200 py-3 rounded-xl transition duration-150 uppercase font-bold"
                >
                  📥 Export JSON records
                </button>
                <button 
                  onClick={handleRestoreBackup}
                  className="flex-1 bg-[#1F2636] hover:bg-emerald-600 hover:text-white border border-slate-800 text-slate-200 py-3 rounded-xl transition duration-150 uppercase font-bold"
                >
                  🔄 Restore cache checks
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
