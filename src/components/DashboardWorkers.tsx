import React, { useState } from 'react';
import { 
  Sliders, User, Shield, AlertTriangle, Play, CheckCircle, 
  Clock, CheckCircle2, ChevronRight, Camera, Trash 
} from 'lucide-react';
import { Worker, SitePhoto } from '../initialData';

interface DashboardWorkersProps {
  workers: Worker[];
  setWorkers: React.Dispatch<React.SetStateAction<Worker[]>>;
  attendance: { [workerName: string]: { checkIn?: string; checkOut?: string; status: 'Checked In' | 'Checked Out' | 'Not Checked In' } };
  setAttendance: React.Dispatch<React.SetStateAction<{ [workerName: string]: { checkIn?: string; checkOut?: string; status: 'Checked In' | 'Checked Out' | 'Not Checked In' } }>>;
  workerTaskStatus: { [workerName: string]: 'Pending' | 'In Progress' | 'Completed' };
  setWorkerTaskStatus: React.Dispatch<React.SetStateAction<{ [workerName: string]: 'Pending' | 'In Progress' | 'Completed' }>>;
  supervisorComments: { [workerName: string]: string[] };
  setSupervisorComments: React.Dispatch<React.SetStateAction<{ [workerName: string]: string[] }>>;
  photos: SitePhoto[];
  setPhotos: React.Dispatch<React.SetStateAction<SitePhoto[]>>;
  showToast: (msg: string) => void;
}

export default function DashboardWorkers({
  workers,
  setWorkers,
  attendance,
  setAttendance,
  workerTaskStatus,
  setWorkerTaskStatus,
  supervisorComments,
  setSupervisorComments,
  photos,
  setPhotos,
  showToast
}: DashboardWorkersProps) {
  const [workerSubTab, setWorkerSubTab] = useState<'builder' | 'worker'>('builder');
  const [selectedWorkerName, setSelectedWorkerName] = useState('David Chen');
  
  // Input fields
  const [newCommentInput, setNewCommentInput] = useState<{ [wName: string]: string }>({});
  const [shiftLogText, setShiftLogText] = useState('');
  
  // Custom photo upload state
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoDesc, setPhotoDesc] = useState('');

  // Forms
  const [hoursWorked, setHoursWorked] = useState('8');
  const [safetyPledge, setSafetyPledge] = useState(false);
  const [formWorkDone, setFormWorkDone] = useState('');

  const currentWorker = workers.find(w => w.name === selectedWorkerName) || workers[0];

  const handlePostSupervisorComment = (wName: string) => {
    const comment = newCommentInput[wName]?.trim();
    if (!comment) {
      showToast('Please type a comment directive first!');
      return;
    }
    setSupervisorComments(prev => ({
      ...prev,
      [wName]: [...(prev[wName] || []), comment]
    }));
    setNewCommentInput(prev => ({ ...prev, [wName]: '' }));
    showToast(`Added supervisory directive for ${wName}.`);
  };

  const handleDeleteComment = (wName: string, index: number) => {
    setSupervisorComments(prev => {
      const list = [...(prev[wName] || [])];
      list.splice(index, 1);
      return { ...prev, [wName]: list };
    });
    showToast('Deleted directive.');
  };

  const handleWorkerCheckIn = () => {
    const timeText = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAttendance(prev => ({
      ...prev,
      [selectedWorkerName]: { status: 'Checked In', checkIn: timeText }
    }));
    // Also mark worker active
    setWorkers(prev => prev.map(w => w.name === selectedWorkerName ? { ...w, status: 'active' } : w));
    showToast(`Roster Stamp: ${selectedWorkerName} registered CHECKED-IN at ${timeText}`);
  };

  const handleWorkerCheckOut = () => {
    const timeText = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAttendance(prev => ({
      ...prev,
      [selectedWorkerName]: { status: 'Checked Out', checkOut: timeText }
    }));
    // Also mark worker off-site
    setWorkers(prev => prev.map(w => w.name === selectedWorkerName ? { ...w, status: 'off-site' } : w));
    showToast(`Roster Stamp: ${selectedWorkerName} registered CHECKED-OUT at ${timeText}`);
  };

  const handlePostShiftAccomplishment = () => {
    if (!shiftLogText.trim()) {
      showToast('accomplishment log text is blank.');
      return;
    }
    setWorkers(prev => prev.map(w => {
      if (w.name === selectedWorkerName) {
        return {
          ...w,
          completedTasks: w.completedTasks + 1,
          productivity: Math.min(w.productivity + 2, 100),
          dailyProgress: [shiftLogText, ...w.dailyProgress]
        };
      }
      return w;
    }));
    showToast(`Accomplishment logged under ${selectedWorkerName}.`);
    setShiftLogText('');
  };

  const handleSubmitDailyWorkSummary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formWorkDone.trim()) {
      showToast('Please summarize what was achieved today.');
      return;
    }
    if (!safetyPledge) {
      showToast('Please verify and check the Safety Compliance Pledge box.');
      return;
    }
    showToast(`Roster report registered for ${selectedWorkerName}: ${hoursWorked} Hrs - Summary logged!`);
    setFormWorkDone('');
    setSafetyPledge(false);
  };

  const handleWorkerPhotoUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoUrl.trim()) {
      showToast('Please type or paste an image URL reference!');
      return;
    }
    const newPh: SitePhoto = {
      id: `photo-${Date.now()}`,
      site: currentWorker.assignedProject,
      uploadedBy: currentWorker.name,
      comment: photoDesc || `${currentWorker.role} accomplishment screenshot`,
      time: 'Just Now',
      imgUrl: photoUrl
    };
    setPhotos(prev => [newPh, ...prev]);
    showToast('Snapshot posted to general stream!');
    setPhotoUrl('');
    setPhotoDesc('');
  };

  return (
    <div className="space-y-6 text-[#E2E8F0] font-sans text-xs">
      
      {/* SECTION TABS ROSTER HEAD */}
      <div className="bg-[#111420] border border-[#1F2538] rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 animate-fade-in">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B00] animate-ping inline-block" />
            <span>Worker Portal Desk</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            Audit team status, logs daily checklists safety indicators, stamp card checkpoints, or re-task specialist team anchors from this workspace.
          </p>
        </div>

        <div className="flex p-1 bg-[#0A0D15] border border-[#1F2538] rounded-xl self-start md:self-center font-bold uppercase shrink-0">
          <button
            onClick={() => setWorkerSubTab('builder')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
              workerSubTab === 'builder'
                ? 'bg-[#FF6B00] text-black font-extrabold shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Supervisor desk</span>
          </button>
          <button
            onClick={() => {
              setWorkerSubTab('worker');
              // Ensure we fallback safely
              if (!selectedWorkerName && workers[0]) {
                setSelectedWorkerName(workers[0].name);
              }
            }}
            className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
              workerSubTab === 'worker'
                ? 'bg-[#FF6B00] text-black font-extrabold shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Team member View</span>
          </button>
        </div>
      </div>

      {/* SUB-TAB: BUILDER VIEW */}
      {workerSubTab === 'builder' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in leading-relaxed">
          
          {/* LEFT SIDEBAR Attendance and statistics */}
          <div className="lg:col-span-4 space-y-6 shrink-0">
            <div className="bg-[#111420] border border-[#1F2538] rounded-2xl p-5 space-y-4">
              <span className="text-[10px] font-mono font-bold text-[#FF6B00] uppercase tracking-widest block">Roster Presentee Indicators</span>
              
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="bg-[#090C12] border border-slate-800 p-3 rounded-lg text-center">
                  <span className="text-[9px] text-slate-550 uppercase font-bold block">Present Leads</span>
                  <strong className="text-md font-bold text-green-400 block mt-1">
                    {Object.values(attendance).filter(a => a.status === 'Checked In').length} / {workers.length}
                  </strong>
                </div>
                <div className="bg-[#090C12] border border-slate-800 p-3 rounded-lg text-center">
                  <span className="text-[9px] text-slate-550 uppercase font-bold block">Safety level</span>
                  <strong className="text-md font-bold text-[#FF6B00] block mt-1">100% SECURE</strong>
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-800/60 text-[11px]">
                <span className="text-[9px] uppercase font-bold text-slate-450 block font-mono">Check Stamp Ledger</span>
                <div className="space-y-1.5">
                  {workers.map(w => {
                    const statusRow = attendance[w.name] || { status: 'Not Checked In' };
                    return (
                      <div key={w.name} className="flex justify-between items-center text-xs bg-[#090C12] p-2.5 rounded-lg border border-slate-850">
                        <span className="font-semibold text-slate-205">{w.name}</span>
                        <span className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase ${
                          statusRow.status === 'Checked In'
                            ? 'bg-green-950 text-green-400'
                            : 'bg-red-950/80 text-red-400'
                        }`}>
                          {statusRow.status === 'Checked In' ? `In (${statusRow.checkIn || '08:00 AM'})` : 'Absent'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="bg-[#111420] border border-[#1F2538] rounded-2xl p-5 space-y-3.5">
              <span className="text-[10px] font-mono font-bold text-[#FF6B00] uppercase tracking-widest block">Roster Achievements Scale</span>
              <div className="space-y-3">
                {workers.map(w => (
                  <div key={w.name} className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-400">
                      <span>{w.name} ({w.role.split(' • ')[0]})</span>
                      <span className="font-semibold text-slate-200">{w.productivity}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-850">
                      <div 
                        className="bg-[#FF6B00] h-full rounded-full" 
                        style={{ width: `${w.productivity}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR TEAM LEADS DIRECTIVES BOARD */}
          <div className="lg:col-span-8 space-y-5">
            <span className="text-[10px] tracking-widest uppercase font-extrabold text-slate-450 font-mono block">Specialist Leads Board</span>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {workers.map(w => {
                const specTask = workerTaskStatus[w.name] || 'Pending';
                const comments = supervisorComments[w.name] || [];

                return (
                  <div key={w.name} className="bg-[#111420] border border-slate-805 p-5 rounded-xl flex flex-col justify-between space-y-4 shadow-lg hover:border-[#FF6B00]/40 transition duration-150">
                    
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-lg bg-orange-950/40 text-[#FF6B00] font-black flex items-center justify-center text-sm border border-[#FF6B00]/20 font-mono">
                            {w.avatar}
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-sm font-bold text-slate-100 truncate">{w.name}</h4>
                            <p className="text-[10px] text-slate-400 truncate font-semibold">{w.role}</p>
                          </div>
                        </div>

                        <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded ${
                          specTask === 'Completed' ? 'bg-green-950 text-green-400' : 'bg-amber-950 text-amber-400'
                        }`}>
                          {specTask}
                        </span>
                      </div>

                      <div className="mt-3.5 bg-[#151926] p-3 rounded-lg border border-slate-850 text-xs">
                        <span className="text-[9px] uppercase text-[#FF8C42] font-bold block mb-1">Active assignment</span>
                        <p className="text-slate-200 leading-normal">{w.currentTask}</p>
                      </div>

                      <div className="mt-3.5 space-y-1.5">
                        <span className="text-[9px] uppercase text-slate-400 font-bold block font-mono">Site Directives checklist</span>
                        <div className="bg-[#090C12] border border-slate-850 p-2.5 rounded-lg space-y-2 text-[11px]">
                          {comments.map((comment, cIndex) => (
                            <div key={cIndex} className="flex justify-between items-start leading-relaxed text-slate-300">
                              <span className="flex-1">🗹 {comment}</span>
                              <button 
                                onClick={() => handleDeleteComment(w.name, cIndex)}
                                className="text-slate-600 hover:text-red-400 ml-2 border border-transparent hover:border-slate-800 rounded p-0.5 shrink-0"
                              >
                                ✕
                              </button>
                            </div>
                          ))}
                          {comments.length === 0 && <span className="text-[10px] text-slate-500 block italic">No specific directives assigned.</span>}
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-850">
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          placeholder="Assign on-site task directive..."
                          value={newCommentInput[w.name] || ''}
                          onChange={(e) => setNewCommentInput(prev => ({ ...prev, [w.name]: e.target.value }))}
                          className="flex-1 bg-[#090C12] border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 text-[11px]"
                        />
                        <button 
                          onClick={() => handlePostSupervisorComment(w.name)}
                          className="bg-[#1F2636] hover:bg-[#FF6B00] hover:text-black hover:font-bold px-3 py-1.5 rounded transition text-[10px]"
                        >
                          Submit
                        </button>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* SUB-TAB: WORKER VIEW */}
      {workerSubTab === 'worker' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in text-xs leading-relaxed">
          
          {/* SELECTOR PANEL */}
          <div className="lg:col-span-4 bg-[#111420] border border-[#1F2538] rounded-2xl p-5 space-y-4 shrink-0 font-sans">
            <span className="text-[10px] uppercase font-bold text-red-500 block tracking-widest font-mono">Identity Selector Desk</span>
            
            <div className="space-y-1.5">
              {workers.map(w => (
                <button
                  key={w.name}
                  onClick={() => setSelectedWorkerName(w.name)}
                  className={`w-full text-left p-3 rounded-xl transition-all border flex items-center justify-between cursor-pointer ${
                    selectedWorkerName === w.name 
                      ? 'bg-[#FF6B00]/15 border-[#FF6B00] text-[#FF6B00] font-bold' 
                      : 'bg-[#151924] border-[#20293F] text-slate-300 hover:bg-[#1E253A]'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded bg-[#090C12] flex items-center justify-center font-bold text-slate-200">
                      {w.avatar}
                    </div>
                    <div>
                      <strong className="block text-slate-100">{w.name}</strong>
                      <span className="text-[10px] text-slate-450 block font-semibold">{w.role.split(' • ')[0]}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ))}
            </div>

            <div className="bg-[#090C12] border border-slate-850 p-4 rounded-xl space-y-3 mt-4">
              <span className="text-[10px] uppercase font-bold text-red-500 tracking-wider block font-mono">Safety Rules</span>
              <ul className="text-slate-300 list-disc list-inside space-y-1 mt-1 text-[11px]">
                <li>PPE safety gear must be worn at all active sites.</li>
                <li>Keep scaffold load bounds strictly respected.</li>
                <li>Ensure clearing logs entries before leaving shift stations.</li>
              </ul>
            </div>
          </div>

          {/* ACTIVE WORKER DESK */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* WORKER ATTENDANCE STAMP */}
            <div className="bg-[#111420] border border-[#232E48] rounded-xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-[#FF6B00]/10 text-[#FF6B00] flex items-center justify-center font-black rounded-xl text-md border border-[#FF6B00]/30 font-mono">
                  {currentWorker.avatar}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white uppercase">{currentWorker.name} Station</h3>
                  <p className="text-slate-400 mt-0.5 font-semibold text-[11px]">{currentWorker.role} • {currentWorker.assignedProject}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                <button 
                  onClick={handleWorkerCheckIn}
                  className="bg-green-950 hover:bg-green-900 text-green-400 px-4 py-2.5 rounded-xl border border-green-900 transition font-bold uppercase tracking-wider"
                >
                  Check In
                </button>
                <button 
                  onClick={handleWorkerCheckOut}
                  className="bg-red-950 hover:bg-red-900 text-red-400 px-4 py-2.5 rounded-xl border border-red-900 transition font-bold uppercase tracking-wider"
                >
                  Check Out
                </button>
              </div>
            </div>

            {/* DIRECTIVES LIST */}
            <div className="bg-gradient-to-r from-[#FF6B00]/5 to-transparent border border-[#FF6B00]/20 p-5 rounded-xl space-y-2.5 text-[11px]">
              <span className="text-xs uppercase font-extrabold text-[#FF6B00] flex items-center space-x-2 font-mono">
                <AlertTriangle className="w-4 h-4 animate-pulse" />
                <span>Supervisory task instructions</span>
              </span>
              <div className="bg-[#0E1118]/80 p-3 rounded-lg border border-slate-850 space-y-1.5 leading-relaxed font-sans text-xs">
                {(supervisorComments[currentWorker.name] || []).map((cmt, idx) => (
                  <p key={idx} className="text-slate-200">
                    <strong className="text-[#FF6B00] mr-2 text-xs">#{idx+1}</strong>{cmt}
                  </p>
                ))}
                {(supervisorComments[currentWorker.name] || []).length === 0 && (
                  <p className="text-slate-500 italic">No instructions logged for today.</p>
                )}
              </div>
            </div>

            {/* QUICK SHIFT ACCOMPLISHMENTS LOGS STATUS */}
            <div className="bg-[#111420] border border-slate-805 p-5 rounded-xl space-y-3 text-xs font-sans animate-fade-in">
              <span className="text-[10px] uppercase font-bold text-[#FF6B00] block tracking-wider font-mono">Verify Shift accomplishments logs</span>
              <div className="flex gap-2.5">
                <input 
                  type="text" 
                  value={shiftLogText}
                  onChange={e => setShiftLogText(e.target.value)}
                  placeholder="e.g., Finished aggregate gravel mix sector B block layout..."
                  className="flex-1 bg-[#090C12] border border-slate-800 text-slate-100 placeholder-slate-500 text-xs px-3 py-2.5 rounded-lg focus:outline-none focus:border-[#FF6B00]"
                />
                <button 
                  onClick={handlePostShiftAccomplishment}
                  className="bg-[#FF6B00] hover:bg-[#FF8C42] text-black font-extrabold uppercase text-xs px-5 rounded-lg transition"
                >
                  Confirm Activity
                </button>
              </div>
            </div>

            {/* SIGN OFF COMPLIANCE SHEETS SUMMARY */}
            <form onSubmit={handleSubmitDailyWorkSummary} className="bg-[#111420] border border-slate-805 p-5 rounded-xl space-y-4 font-sans animate-fade-in text-[11px]">
              <span className="text-[10px] uppercase font-bold text-[#FF6B00] block tracking-wider font-mono">Stamp Daily Shifts Summary</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-450 block font-bold mb-1">TOTAL HOURS WORKED</label>
                  <input 
                    required 
                    type="number" 
                    step="0.5" 
                    value={hoursWorked}
                    onChange={e => setHoursWorked(e.target.value)}
                    placeholder="8.5" 
                    className="w-full bg-[#090C12] border border-slate-800 rounded px-2.5 py-1.5 text-slate-200" 
                  />
                </div>
                <div className="flex items-center pl-1 pt-4">
                  <label className="flex items-center space-x-2.5 cursor-pointer text-slate-300">
                    <input 
                      type="checkbox" 
                      checked={safetyPledge}
                      onChange={e => setSafetyPledge(e.target.checked)}
                      className="w-4.5 h-4.5 rounded text-[#FF6B00] accent-[#FF6B00]" 
                    />
                    <span className="font-bold text-slate-350">Confirm 100% On-Site Safety Audit</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="text-slate-450 block font-bold mb-1">DAILY WORK REPORT BRIEF STATEMENT</label>
                <input 
                  required 
                  type="text" 
                  value={formWorkDone}
                  onChange={e => setFormWorkDone(e.target.value)}
                  placeholder="Completed main concrete column plastering on level 8, zero defects." 
                  className="w-full bg-[#090C12] border border-slate-800 rounded px-2.5 py-1.5 text-slate-200" 
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#FF6B00] hover:bg-[#FF8C42] text-black font-black uppercase tracking-wider py-3 rounded-xl shadow-md transition duration-150"
              >
                Sign Off & Register Shift Log
              </button>
            </form>

            {/* PHOTOS SUBMISSIONS BLOCK */}
            <form onSubmit={handleWorkerPhotoUpload} className="bg-[#111420] border border-slate-805 p-5 rounded-xl space-y-3 font-sans animate-fade-in text-xs">
              <span className="text-[10px] uppercase font-bold text-[#FF6B00] block tracking-wide font-mono">Upload site screenshot visual proof</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-1">
                <input 
                  required 
                  type="text" 
                  value={photoUrl}
                  onChange={e => setPhotoUrl(e.target.value)}
                  placeholder="Paste Unsplash Snapshot URL..." 
                  className="w-full bg-[#090C12] border border-slate-850 rounded px-3 py-2 text-slate-100" 
                />
                <input 
                  type="text" 
                  value={photoDesc}
                  onChange={e => setPhotoDesc(e.target.value)}
                  placeholder="Describe snap accomplishments..." 
                  className="w-full bg-[#090C12] border border-slate-850 rounded px-3 py-2 text-slate-100" 
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-slate-800 hover:bg-[#FF6B00] hover:text-black font-extrabold uppercase py-2 rounded-xl text-[10px] transition duration-150 cursor-pointer"
              >
                Upload site photo proof
              </button>
            </form>

          </div>

        </div>
      )}

    </div>
  );
}
