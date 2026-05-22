import React, { useState } from 'react';
import { Truck, Sliders, Users, AlertTriangle } from 'lucide-react';
import { Worker, MaterialItem, MaterialRequest } from '../initialData';

interface DashboardOversightProps {
  workers: Worker[];
  setWorkers: React.Dispatch<React.SetStateAction<Worker[]>>;
  inventory: MaterialItem[];
  setInventory: React.Dispatch<React.SetStateAction<MaterialItem[]>>;
  requests: MaterialRequest[];
  setRequests: React.Dispatch<React.SetStateAction<MaterialRequest[]>>;
  showToast: (msg: string) => void;
}

export default function DashboardOversight({
  workers,
  setWorkers,
  inventory,
  setInventory,
  requests,
  setRequests,
  showToast
}: DashboardOversightProps) {
  const [workerInputTask, setWorkerInputTask] = useState<{ [wName: string]: string }>({});

  const handleApproveRequisition = (req: MaterialRequest) => {
    // Locate in inventory
    const target = inventory.find(inv => inv.name.toLowerCase() === req.materialName.toLowerCase());
    if (target) {
      setInventory(prev => prev.map(inv => inv.id === target.id ? { ...inv, qty: inv.qty + req.qty } : inv));
    } else {
      // Append temporary item
      const newItem: MaterialItem = {
        id: `mat-req-${Date.now()}`,
        name: req.materialName,
        category: 'Structural',
        subcategory: req.category || 'General',
        qty: req.qty,
        unit: req.unit,
        costPerUnit: 250,
        threshold: 10,
        supplier: 'Immediate Dispatch Partner'
      };
      setInventory(prev => [newItem, ...prev]);
    }
    // Remove approved request
    setRequests(prev => prev.filter(r => r.id !== req.id));
    showToast(`Authorized & refit: Dispatched ${req.qty} ${req.unit} of ${req.materialName} successfully!`);
  };

  const handleDeclineRequisition = (id: string) => {
    setRequests(prev => prev.filter(r => r.id !== id));
    showToast('Requisition denied and archived.');
  };

  const handleAssignTask = (workerName: string) => {
    const taskText = workerInputTask[workerName]?.trim();
    if (!taskText) {
      showToast('Please type a duty statement task first!');
      return;
    }
    setWorkers(prev => prev.map(w => {
      if (w.name === workerName) {
        return {
          ...w,
          currentTask: taskText,
          status: 'active',
          dailyProgress: [taskText, ...w.dailyProgress]
        };
      }
      return w;
    }));
    showToast(`Reassigned ${workerName} -> "${taskText}". Status set to Active.`);
    setWorkerInputTask(prev => ({ ...prev, [workerName]: '' }));
  };

  const handleUpdateWorkerStatus = (workerName: string, status: 'active' | 'stalled' | 'off-site') => {
    setWorkers(prev => prev.map(w => {
      if (w.name === workerName) {
        let taskMsg = w.currentTask;
        if (status === 'stalled') {
          if (!taskMsg.includes('STALLED')) {
            taskMsg += " (STALLED awaiting supply-chain resolution)";
          }
        } else if (status === 'off-site') {
          taskMsg = "Logged off shift.";
        } else {
          taskMsg = taskMsg.replace(" (STALLED awaiting supply-chain resolution)", "");
        }
        return { ...w, status, currentTask: taskMsg };
      }
      return w;
    }));
    showToast(`Roster Update: ${workerName} set to ${status.toUpperCase()}`);
  };

  return (
    <div className="space-y-6 text-[#E2E8F0] font-sans text-xs">
      
      {/* HEADER DESK */}
      <div className="bg-[#111420] border border-[#1F2538] rounded-2xl p-6 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 animate-fade-in">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Project Manager Oversight
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Authorize dynamic aggregate requisitions, direct active on-site equipment allocation ratios, and manage supervisor task statements.
          </p>
        </div>
      </div>

      {/* REQUISITION COMPONENT */}
      <div className="bg-[#111420] border border-[#1F2538] rounded-2xl p-5">
        <span className="text-[10px] uppercase tracking-widest font-bold text-amber-500 block mb-3 font-mono">
          ACTIVE CREWS MATERIAL REQUISITIONS ({requests.length})
        </span>
        
        {requests.length === 0 ? (
          <p className="text-xs text-slate-500 italic py-2">No pending materials requests submitted from crews.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {requests.map(req => (
              <div key={req.id} className="bg-[#151924] border border-slate-800 p-4 rounded-xl flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono text-[#FF6B00] font-bold block">{req.site.split(' (')[0]}</span>
                    <span className={`text-[8px] uppercase font-bold px-1.5 py-0.5 rounded ${
                      req.criticality === 'High' ? 'bg-red-950 text-red-400' : 'bg-slate-800 text-slate-450'
                    }`}>
                      {req.criticality} priority
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-white uppercase mt-2 tracking-wide leading-tight">{req.materialName}</h4>
                  <p className="text-[11px] text-slate-400 mt-1">Order Volume: <strong className="text-white font-mono">{req.qty} {req.unit}</strong></p>
                  <p className="text-[10px] text-slate-550 italic mt-0.5">requested: {req.workerName}</p>
                </div>

                <div className="flex gap-2 pt-2 border-t border-slate-800/80">
                  <button
                    onClick={() => handleApproveRequisition(req)}
                    className="flex-1 bg-emerald-950/80 hover:bg-[#FF6B00] hover:text-black border border-emerald-900 text-emerald-400 px-2.5 py-1 text-[10px] rounded uppercase font-bold cursor-pointer transition duration-150"
                  >
                    Approve Ship
                  </button>
                  <button
                    onClick={() => handleDeclineRequisition(req.id)}
                    className="bg-red-950/65 hover:bg-red-900 border border-red-900 text-red-450 hover:text-white px-2.5 py-1 text-[10px] rounded uppercase font-bold cursor-pointer transition duration-150"
                  >
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ROSTER ASSIGNMENT MONITOR */}
      <div className="space-y-4">
        <span className="text-[10px] tracking-widest uppercase font-extrabold text-slate-450 font-mono block">Site Assignment Oversight Roster</span>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {workers.map(w => {
            const lowProd = w.productivity < 85;
            return (
              <div key={w.name} className="bg-[#111420] border border-[#1F2538] rounded-2xl p-5 space-y-4 shadow-md hover:border-[#FF6B00]/30 transition duration-150 flex flex-col justify-between">
                
                <div className="space-y-3">
                  <div className="flex justify-between items-start gap-3 pb-3 border-b border-slate-805">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-slate-900 border border-slate-800 flex items-center justify-center rounded-xl text-white font-black text-xs">
                        {w.avatar}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase">{w.name}</h4>
                        <span className="text-[10.5px] text-slate-450 block font-semibold">{w.role}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className={`text-[8.5px] uppercase px-2 py-0.5 rounded font-extrabold block border ${
                        w.status === 'stalled' 
                          ? 'bg-amber-950 text-amber-400 border-amber-900 animate-pulse' 
                          : w.status === 'off-site'
                            ? 'bg-slate-900 text-slate-500 border-slate-800'
                            : 'bg-green-950 text-green-400 border-green-900/40'
                      }`}>
                        {w.status}
                      </span>
                      <span className="text-[10px] text-[#FF6B00] block mt-1.5 font-bold">{w.assignedProject.split(' (')[0]}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 text-center font-mono">
                    <div className="bg-[#0A0D15] p-2 rounded-xl border border-slate-850">
                      <span className="text-[9px] text-slate-500 uppercase block font-bold">Productivity</span>
                      <strong className={`text-xs block mt-0.5 ${lowProd ? 'text-amber-400' : 'text-green-400'}`}>{w.productivity}%</strong>
                    </div>
                    <div className="bg-[#0A0D15] p-2 rounded-xl border border-slate-850">
                      <span className="text-[9px] text-slate-500 uppercase block font-bold">Tasks closed</span>
                      <strong className="text-white text-xs block mt-0.5">{w.completedTasks}</strong>
                    </div>
                    <div className="bg-[#0A0D15] p-2 rounded-xl border border-slate-850">
                      <span className="text-[9px] text-slate-500 uppercase block font-bold">OSHA Compl</span>
                      <strong className="text-green-400 text-xs block mt-0.5">100% OK</strong>
                    </div>
                  </div>

                  <div className="bg-[#151926] border border-[#232E48]/50 p-3 rounded-lg space-y-1">
                    <span className="text-[9px] uppercase text-[#FF6B00] font-bold block font-mono">Active Duty Statement</span>
                    <p className="text-slate-200 leading-normal text-xs font-sans">
                      {w.currentTask}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-850">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wide block font-mono">Modify Assignment Statements</span>
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      value={workerInputTask[w.name] || ''}
                      onChange={(e) => setWorkerInputTask({ ...workerInputTask, [w.name]: e.target.value })}
                      placeholder="e.g., Run excavations vectors clearances analysis..."
                      className="flex-1 bg-[#10131B] border border-slate-850 text-xs px-2.5 py-1.5 rounded text-white focus:outline-none focus:border-[#FF6B00]"
                    />
                    <button 
                      onClick={() => handleAssignTask(w.name)}
                      className="bg-[#1F2636] hover:bg-[#FF6B00] hover:text-black font-extrabold px-3 rounded uppercase text-[10px] transition duration-150"
                    >
                      assign
                    </button>
                  </div>

                  <div className="flex items-center space-x-2.5 pt-1">
                    <span className="text-[10px] text-slate-500 uppercase font-bold font-mono">Status Shift:</span>
                    <button 
                      onClick={() => handleUpdateWorkerStatus(w.name, 'active')}
                      className="px-2.5 py-1 bg-green-950 hover:bg-green-900 border border-green-900 text-green-400 rounded-md transition font-bold"
                    >
                      Active
                    </button>
                    <button 
                      onClick={() => handleUpdateWorkerStatus(w.name, 'stalled')}
                      className="px-2.5 py-1 bg-amber-950 hover:bg-amber-900 border border-amber-900 text-[#FF8C42] rounded-md transition font-bold"
                    >
                      Stalled
                    </button>
                    <button 
                      onClick={() => handleUpdateWorkerStatus(w.name, 'off-site')}
                      className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 rounded-md transition font-bold"
                    >
                      Off
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
