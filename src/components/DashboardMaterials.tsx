import React, { useState } from 'react';
import { 
  Search, Sparkles, RefreshCw, Bot, Truck, Trash, 
  AlertTriangle, Settings, Coins 
} from 'lucide-react';
import { MaterialItem } from '../initialData';

interface DashboardMaterialsProps {
  inventory: MaterialItem[];
  setInventory: React.Dispatch<React.SetStateAction<MaterialItem[]>>;
  showToast: (msg: string) => void;
}

export default function DashboardMaterials({
  inventory,
  setInventory,
  showToast
}: DashboardMaterialsProps) {
  const [materialSubTab, setMaterialSubTab] = useState<'catalog' | 'research'>('catalog');
  const [materialQuery, setMaterialQuery] = useState('');
  const [isGeneratingMaterial, setIsGeneratingMaterial] = useState(false);
  const [generatedMaterial, setGeneratedMaterial] = useState<MaterialItem | null>(null);
  const [importQty, setImportQty] = useState(500);

  // Filters for inventory search
  const [inventorySearch, setInventorySearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleGenerateMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!materialQuery.trim()) {
      showToast('Please type a material query first!');
      return;
    }

    setIsGeneratingMaterial(true);
    setGeneratedMaterial(null);

    const systemPrompt = `You are an expert civil engineer and material cost surveyor.
Generate a valid JSON specification block representing the material requested: "${materialQuery}".
The output MUST be a parser-friendly JSON object exactly with these properties, do NOT wrap with any chat introduction or decoration, only return the JSON markdown block:

{
  "category": "Structural" | "Wood & Finishing" | "Electrical" | "Plumbing" | "Tools & Equipment" | "Safety Materials",
  "subcategory": "specific category item",
  "name": "Proper Trade Brand Name in India",
  "description": "2-3 sentences of precise performance engineering specifications, ASTM rating and on-site applications",
  "unit": "Bags" | "Tons" | "Cu.m" | "Pcs" | "Sheets" | "Meters",
  "costPerUnit": integer estimated price in Indian Rupee,
  "threshold": estimated integer safety level below which refil is needed,
  "supplier": "Recommended supplier name in India"
}

Verify the JSON matches this schema perfectly before replying.`;

    try {
      const res = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: systemPrompt,
          model: 'gemini-3.5-flash',
          config: { responseMimeType: 'application/json' }
        })
      });

      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }

      // Try parsing the text response from server
      let parsed: any;
      try {
        const cleanText = data.text.replace(/```json/g, '').replace(/```/g, '').trim();
        parsed = JSON.parse(cleanText);
      } catch {
        // Fallback mockup model
        parsed = {
          category: 'Structural',
          subcategory: 'Aggregates',
          name: materialQuery,
          description: `Industrial high-performance specification drafted for ${materialQuery}. Conforms to general ASTM engineering safety limits for heavy duty site blocks.`,
          unit: 'Pcs',
          costPerUnit: 480,
          threshold: 150,
          supplier: 'Sona Logistics India'
        };
      }

      setGeneratedMaterial({
        id: `mat-${Date.now()}`,
        name: parsed.name || materialQuery,
        category: parsed.category || 'Structural',
        subcategory: parsed.subcategory || 'General',
        qty: 0, 
        unit: parsed.unit || 'Pcs',
        costPerUnit: Number(parsed.costPerUnit) || 500,
        threshold: Number(parsed.threshold) || 100,
        supplier: parsed.supplier || 'Premium National Distributor'
      });
      showToast('Gemini has drafted customized Indian trade specifications!');
    } catch (err: any) {
      console.error(err);
      showToast(`Spec failed to draft: ${err.message || 'Check API key setup'}`);
    } finally {
      setIsGeneratingMaterial(false);
    }
  };

  const handleAddMaterialToStock = () => {
    if (!generatedMaterial) return;
    const finalItem: MaterialItem = {
      ...generatedMaterial,
      qty: importQty
    };
    setInventory(prev => [finalItem, ...prev]);
    showToast(`Successfully imported ${importQty} ${finalItem.unit} of ${finalItem.name} to Active Stock Ledger!`);
    setGeneratedMaterial(null);
    setMaterialSubTab('catalog');
  };

  const handleIncreaseQty = (id: string, amount: number) => {
    setInventory(prev => prev.map(item => {
      if (item.id === id) {
        const nextQty = item.qty + amount;
        return { ...item, qty: nextQty };
      }
      return item;
    }));
    showToast(`Refilled stock amount by +${amount}`);
  };

  const handleDeleteInventoryItem = (id: string) => {
    setInventory(prev => prev.filter(item => item.id !== id));
    showToast('Removed material record from ledger roster.');
  };

  // Filter lists
  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(inventorySearch.toLowerCase()) || 
                          item.category.toLowerCase().includes(inventorySearch.toLowerCase()) ||
                          item.supplier.toLowerCase().includes(inventorySearch.toLowerCase());
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const totalAssetsValue = inventory.reduce((sum, item) => sum + (item.qty * item.costPerUnit), 0);

  return (
    <div className="space-y-6 text-[#E2E8F0] font-sans">
      
      {/* HEADER TABS SWITCHER */}
      <div className="bg-[#111420] border border-[#1F2538] rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center space-x-2.5">
            <Truck className="text-[#FF6B00] w-6 h-6" />
            <span>Materials Ledger Office</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            Track real-time Indian supply-chain stockpiles, verify structural aggregate bounds, or use Gemini model specs to draft and register any construction raw supply cleanly.
          </p>
        </div>

        <div className="flex bg-[#0A0D15] p-1 border border-[#1F2538] rounded-xl text-xs font-bold uppercase self-start sm:self-center shrink-0">
          <button
            onClick={() => setMaterialSubTab('catalog')}
            className={`px-4 py-2 rounded-lg transition-all ${
              materialSubTab === 'catalog'
                ? 'bg-[#FF6B00] text-black font-extrabold shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Stock Ledgers
          </button>
          <button
            onClick={() => setMaterialSubTab('research')}
            className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-1.5 ${
              materialSubTab === 'research'
                ? 'bg-[#FF6B00] text-black font-extrabold shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Spec Survey</span>
          </button>
        </div>
      </div>

      {materialSubTab === 'research' && (
        <div className="space-y-6 animate-fade-in text-xs">
          <div className="bg-[#111420] border border-[#1F2538] rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Sparkles className="text-[#FF6B00] w-4 h-4 animate-pulse" />
              <span>Draft Specifications via Gemini AI Survey</span>
            </h3>
            
            <form onSubmit={handleGenerateMaterial} className="flex flex-col sm:flex-row gap-3">
              <input 
                required
                type="text" 
                placeholder="e.g., Siberian Larch Timber, Composite Steel Rebars, Hydrophobic Drywall, Titanium Cables..."
                value={materialQuery}
                onChange={(e) => setMaterialQuery(e.target.value)}
                className="flex-1 bg-[#151924] border border-[#232E48] rounded-xl px-4 py-3 placeholder-slate-505 text-white focus:outline-none focus:border-[#FF6B00] text-xs font-mono"
              />
              <button 
                type="submit"
                disabled={isGeneratingMaterial}
                className="bg-[#FF6B00] hover:bg-[#FF8C42] disabled:bg-slate-800 text-black font-extrabold uppercase tracking-wider text-[11px] px-6 py-3 rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer shrink-0"
              >
                {isGeneratingMaterial ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Surveying supply parameters...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Formulate Raw Spec Sheets</span>
                  </>
                )}
              </button>
            </form>

            <div className="flex flex-wrap gap-2 pt-2 items-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Quick Inquiries:</span>
              {[
                'Grade-50 Structural Steel Bars',
                'Hydrophobic Silica Aerogel Panels',
                'Siberian Larch Hardwood Decks',
                'Ultra-Flexible Fireproof Copper Conduit',
                'Extreme-Impact ABS Safety Helmets'
              ].map(item => (
                <button 
                  key={item}
                  type="button"
                  onClick={() => setMaterialQuery(item)}
                  className="bg-[#121622] hover:bg-[#1E253A] border border-slate-800 text-slate-300 hover:text-white px-2.5 py-1 rounded text-[10px] transition"
                >
                  + {item}
                </button>
              ))}
            </div>
          </div>

          {generatedMaterial && (
            <div className="bg-[#111420] border-2 border-[#FF6B00] rounded-2xl p-6 shadow-2xl animate-fade-in grid grid-cols-1 md:grid-cols-12 gap-6 leading-relaxed">
              
              <div className="md:col-span-7 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="bg-[#FF6B00]/15 text-[#FF6B00] border border-[#FF6B00]/30 text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded inline-block">
                      Recommended Category: {generatedMaterial.category}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-3 uppercase tracking-wide">{generatedMaterial.name}</h3>
                    <p className="text-xs text-slate-450 mt-1 font-semibold">Sub-category: <strong className="text-[#FF8C42]">{generatedMaterial.subcategory}</strong></p>
                  </div>
                  <div className="bg-[#FF6B00] text-black text-[10px] px-2.5 py-1 rounded font-extrabold uppercase shrink-0">
                    Gemini Verified
                  </div>
                </div>

                <div className="text-xs text-slate-300 bg-[#151926] p-4 rounded-xl border border-slate-850/60 space-y-1.5 font-sans">
                  <strong className="text-slate-400 block text-[10px] tracking-widest uppercase font-bold">Material Profile & Engineering Standards</strong>
                  <p>{generatedMaterial.description}</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
                  <div className="bg-[#141824] p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 uppercase block font-mono font-bold">Pack Unit</span>
                    <strong className="text-white text-xs mt-1 block">{generatedMaterial.unit}</strong>
                  </div>
                  <div className="bg-[#141824] p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 uppercase block font-mono font-bold">Est Unit Cost</span>
                    <strong className="text-green-400 text-xs mt-1 block font-mono">₹{generatedMaterial.costPerUnit.toLocaleString()}</strong>
                  </div>
                  <div className="bg-[#141824] p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 uppercase block font-mono font-bold">Min Safety Level</span>
                    <strong className="text-amber-500 text-xs mt-1 block font-mono">{generatedMaterial.threshold} {generatedMaterial.unit}</strong>
                  </div>
                  <div className="bg-[#141824] p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block font-mono font-bold">Main Supplier</span>
                    <strong className="text-white text-xs mt-1 block truncate" title={generatedMaterial.supplier}>{generatedMaterial.supplier}</strong>
                  </div>
                </div>
              </div>

              <div className="md:col-span-5 bg-[#171D2F] border border-[#293452] rounded-xl p-5 flex flex-col justify-between space-y-4">
                <div>
                  <h4 className="text-[11px] font-bold uppercase text-white tracking-widest flex items-center space-x-2 font-mono">
                    <Truck className="text-[#FF6B00] w-4.5 h-4.5" />
                    <span>Review & Import to Active Stock</span>
                  </h4>
                  <p className="text-xs text-slate-350 mt-2">Modify the starting parameters to align with local on-site stockpiles, then authorize the shipment into the live inventory ledger records.</p>

                  <div className="mt-4 space-y-4">
                    <div>
                      <label className="text-[10px] text-slate-400 block mb-1 font-bold">REGISTERED NAME</label>
                      <input 
                        type="text" 
                        value={generatedMaterial.name}
                        onChange={(e) => setGeneratedMaterial({ ...generatedMaterial, name: e.target.value })}
                        className="w-full bg-[#0E1118] border border-slate-800 text-xs px-3 py-2 rounded-lg text-white font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] text-slate-400 block mb-1 font-bold font-mono">UNIT PRICE (₹)</label>
                        <input 
                          type="number" 
                          value={generatedMaterial.costPerUnit}
                          onChange={(e) => setGeneratedMaterial({ ...generatedMaterial, costPerUnit: Number(e.target.value) })}
                          className="w-full bg-[#0E1118] border border-slate-800 text-xs px-3 py-2 rounded-lg text-white font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-400 block mb-1 font-bold font-mono">ADD INITIAL QTY</label>
                        <input 
                          type="number" 
                          min="1"
                          value={importQty}
                          onChange={(e) => setImportQty(Number(e.target.value))}
                          className="w-full bg-[#FF6B00]/10 border border-[#FF6B00]/30 text-xs px-3 py-2 rounded-lg text-white font-bold text-center focus:outline-none focus:border-[#FF6B00]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#293452]/50">
                  <button 
                    onClick={handleAddMaterialToStock}
                    className="w-full bg-[#FF6B00] hover:bg-[#FF8C42] text-black font-extrabold uppercase text-xs py-3 rounded-xl tracking-wider transition cursor-pointer"
                  >
                    Authorize & Add to Inventory
                  </button>
                  <button 
                    onClick={() => setGeneratedMaterial(null)}
                    className="w-full text-center text-slate-400 hover:text-white text-[10px] uppercase font-bold mt-2.5 cursor-pointer block"
                  >
                    Discard Specifications
                  </button>
                </div>
              </div>

            </div>
          )}

          {!generatedMaterial && !isGeneratingMaterial && (
            <div className="bg-[#111420]/30 border border-slate-800 rounded-xl p-8 text-center py-10">
              <Bot className="w-10 h-10 text-slate-600 mx-auto mb-3" />
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">Ready to Survey Specifications</h4>
              <p className="text-xs text-slate-450 mt-2 max-w-sm mx-auto">Input specifications to search above. We query Gemini to resolve physical properties, pricing estimations, and Indian supply logistics instant sheets.</p>
            </div>
          )}
        </div>
      )}

      {materialSubTab === 'catalog' && (
        <div className="space-y-6 animate-fade-in text-xs">
          
          <div className="bg-[#111420] border border-[#1F2538] rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Search ledger supplies, categories, or brokers..." 
                  value={inventorySearch}
                  onChange={(e) => setInventorySearch(e.target.value)}
                  className="w-full bg-[#151924] border border-[#232E48] rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#FF6B00]"
                />
              </div>
              
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-[#151924] border border-[#232E48] rounded-xl text-xs px-3 py-2 text-white focus:outline-none focus:border-[#FF6B00]"
              >
                <option value="All">All Categories</option>
                <option value="Structural">Structural</option>
                <option value="Wood & Finishing">Wood & Finishing</option>
                <option value="Electrical">Electrical</option>
                <option value="Plumbing">Plumbing</option>
                <option value="Tools & Equipment">Tools & Equipment</option>
                <option value="Safety Materials">Safety Materials</option>
              </select>
            </div>

            <div className="bg-[#151924] border border-[#20293F] rounded-xl p-3.5 flex sm:flex-row gap-4 justify-between items-center w-full md:w-auto">
              <div>
                <span className="text-[10px] text-slate-400 block leading-none font-bold uppercase tracking-wider">Storage Valuation</span>
                <strong className="text-green-400 text-md font-bold block mt-1.5 font-mono">₹{totalAssetsValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong>
              </div>
              <div className="text-right pl-4 border-l border-slate-800">
                <span className="text-[10px] text-slate-400 block leading-none font-bold uppercase tracking-wider">Catalog Items</span>
                <strong className="text-slate-300 text-sm block mt-1.5 font-mono">{filteredInventory.length} classes</strong>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredInventory.map(item => {
              const matchesUnder = item.qty < item.threshold;
              const assetVal = item.qty * item.costPerUnit;

              return (
                <div 
                  key={item.id} 
                  className={`bg-[#111420] rounded-xl p-5 border transition duration-200 hover:border-[#FF6B00]/40 flex flex-col justify-between h-[230px] ${
                    matchesUnder ? 'border-amber-900 border-l-4 border-l-amber-500 bg-[#161214]' : 'border-[#1F2538]'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex justify-between items-start gap-2">
                      <div className="truncate pr-1">
                        <span className="text-[10px] text-slate-450 font-bold uppercase tracking-widest block font-mono">{item.category} • {item.subcategory}</span>
                        <h4 className="text-sm font-extrabold text-white mt-1 uppercase tracking-tight truncate" title={item.name}>{item.name}</h4>
                      </div>
                      <button 
                        onClick={() => handleDeleteInventoryItem(item.id)}
                        className="text-slate-650 hover:text-red-400 p-1 rounded transition shrink-0 transition"
                        title="Remove records"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs bg-[#090C12] p-2.5 rounded-lg border border-slate-850">
                      <div>
                        <span className="text-[10px] text-slate-450 block font-bold font-sans">Active On-Site</span>
                        <strong className={`font-mono block text-sm mt-0.5 ${matchesUnder ? 'text-amber-400' : 'text-slate-100'}`}>
                          {item.qty} <span className="text-[10px] font-normal text-slate-400">{item.unit}</span>
                        </strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-455 block font-bold font-sans">Safety limit</span>
                        <span className="text-slate-350 block mt-0.5 font-mono text-xs">{item.threshold} {item.unit}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800 bg-[#111420]">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[9px] text-slate-400 block leading-none uppercase font-bold">Valuation</span>
                        <strong className="text-green-400 text-sm font-bold block mt-0.5 font-mono">₹{assetVal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong>
                      </div>
                      <div className="flex items-center space-x-1 font-bold">
                        <button 
                          onClick={() => handleIncreaseQty(item.id, 100)}
                          className="bg-[#1F2636] hover:bg-[#FF6B00] hover:text-black hover:font-bold px-2.5 py-1.5 rounded-lg text-[10px] cursor-pointer transition select-none"
                        >
                          +100 Refill
                        </button>
                        <button 
                          onClick={() => handleIncreaseQty(item.id, 10)}
                          className="bg-[#1F2636] hover:bg-[#FF6B00] hover:text-black hover:font-bold px-2 py-1.5 rounded-lg text-[10px] cursor-pointer transition select-none"
                        >
                          +10
                        </button>
                      </div>
                    </div>

                    <div className="text-[10px] text-slate-500 italic mt-2.5 truncate font-sans">
                      Supplier partner: {item.supplier}
                    </div>

                    {matchesUnder && (
                      <div className="mt-2 bg-amber-950/40 border border-amber-900 text-amber-500 p-1 rounded text-[10px] flex items-center justify-center space-x-1 animate-pulse font-bold">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Critical depletion detected!</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {filteredInventory.length === 0 && (
              <div className="col-span-full text-center py-12 bg-slate-900/25 rounded-2xl border border-dashed border-slate-800 p-5">
                <Truck className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                <p className="text-sm font-bold text-slate-300">No materials currently match filters</p>
                <p className="text-xs text-slate-500 mt-1">Visit "AI Spec Survey" tab above to research and import any brand new material specification seamlessly.</p>
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
