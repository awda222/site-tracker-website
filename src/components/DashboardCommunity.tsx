import React, { useState } from 'react';
import { MessageSquare, ChevronRight, User } from 'lucide-react';

interface ChatBubble {
  id: string;
  sender: string;
  role: string;
  msg: string;
  time: string;
}

interface DashboardCommunityProps {
  showToast: (msg: string) => void;
}

export default function DashboardCommunity({ showToast }: DashboardCommunityProps) {
  const [selectedChannel, setSelectedChannel] = useState<'structural' | 'woods' | 'wires' | 'pipes'>('structural');
  const [communityUserRole, setCommunityUserRole] = useState<'Builder' | 'Seller'>('Builder');
  const [communityInput, setCommunityInput] = useState('');

  const [communityChats, setCommunityChats] = useState<{ [chan: string]: ChatBubble[] }>({
    structural: [
      { id: 'cs-1', sender: 'David Chen', role: 'Site Lead • Masonry', msg: 'Need feedback on OPC-53 Grade cement bags loading. Is Delta Masonry ready to supply 450 bags this afternoon?', time: '09:12 AM' },
      { id: 'cs-2', sender: 'Delta Masonry Supplies', role: 'Verified Supplier', msg: 'Hello David! We have 800 bags of OPC-53 cement in our North Delhi storage bay. Ready structure for dispatch anytime.', time: '09:15 AM' }
    ],
    woods: [
      { id: 'cw-1', sender: 'Liam Gallagher', role: 'Heavy Eq Operator', msg: 'Checking sawn timber column counts in sector-B timber yard depot.', time: '10:04 AM' },
      { id: 'cw-2', sender: 'ForestPro Timber', role: 'Premium Lumber Wholesaler', msg: 'We loaded 120 teak flush doors and sieved plywood sheets. Bulk rates are available for long-term contract bookings.', time: '10:08 AM' }
    ],
    wires: [
      { id: 'ce-1', sender: 'Marcus Vance', role: 'Senior Electrician', msg: 'We need fire-retardant copper wires rolls shipped to highrise Site Alpha.', time: '11:20 AM' },
      { id: 'ce-2', sender: 'Finolex Cables Partner', role: 'Electrical Wholesaler', msg: 'We have 20 rolls of high-insulation copper wiring inside our central depot. Ready to ship in 1 hour.', time: '11:22 AM' }
    ],
    pipes: [
      { id: 'cp-1', sender: 'Elena Rodriguez', role: 'Foreman • Plumbing', msg: 'Site Beta is currently stalled waiting on 4" PVC conduit pipes!', time: '12:00 PM' },
      { id: 'cp-2', sender: 'Supreme Piping systems', role: 'Logistics representative', msg: 'We have expedited a reserve container with 60 standard length PVC pressure channels. Truck should reach Site Beta bypass around 02:00 PM.', time: '12:05 PM' }
    ]
  });

  const handleSendCommunityMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const txt = communityInput.trim();
    if (!txt) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userRoleText = communityUserRole === 'Builder' ? 'Site Representative' : 'Material Representative';

    const newMsg: ChatBubble = {
      id: `comm-msg-${Date.now()}`,
      sender: 'Me (Project lead)',
      role: userRoleText,
      msg: txt,
      time: timestamp
    };

    // Update state
    setCommunityChats(prev => ({
      ...prev,
      [selectedChannel]: [...(prev[selectedChannel] || []), newMsg]
    }));
    setCommunityInput('');

    // Trigger simulation responses
    setTimeout(() => {
      let replyWord = txt.toLowerCase();
      let sellerName = 'Apex Supplies Coordinator';
      let sellerRole = 'Verified seller';
      let sellerReply = 'Thank you for your posting! Let us check our stock ledger sheet and draft a delivery quotation for you immediately.';

      if (selectedChannel === 'structural') {
        sellerName = 'Jindal Steel Depot';
        sellerRole = 'Premium Steel Seller';
        if (replyWord.includes('sand') || replyWord.includes('cement')) {
          sellerReply = 'Hi there! We have 800 tons of structural aggregate and River Coarse Sand stockpiled in our central Sect-12 yard. Ready to ship in 2 hours with our bulk dump truck fleet.';
        } else if (replyWord.includes('steel') || replyWord.includes('rebar') || replyWord.includes('tmt')) {
          sellerReply = 'Greetings project manager. S-TMT high ductility 12mm steel rods are fully loaded in our warehouse container. Spot rate is currently ₹54,000/ton. Let me know your desired size.';
        }
      } else if (selectedChannel === 'woods') {
        sellerName = 'ForestPro Timber';
        sellerRole = 'Certified Wood supplier';
        if (replyWord.includes('oak') || replyWord.includes('timber') || replyWord.includes('veneer')) {
          sellerReply = 'We have kiln-dried treated sawn timber logs pre-certified for structural loading. Ready to release tomorrow at ₹2,600/piece.';
        }
      } else if (selectedChannel === 'wires') {
        sellerName = 'Finolex Wire Core';
        sellerRole = 'Electrical Distributor';
        if (replyWord.includes('wire') || replyWord.includes('breaker') || replyWord.includes('led')) {
          sellerReply = 'All standard fire-resistant insulated copper cables (FR-LSH wires) are ready in container lots. Prompt shipping to any suburban sector.';
        }
      } else if (selectedChannel === 'pipes') {
        sellerName = 'Supreme Piping rep';
        sellerRole = 'Plumbing Logistics Advisor';
        if (replyWord.includes('pvc') || replyWord.includes('pipe') || replyWord.includes('conduit')) {
          sellerReply = 'Elena has highlighted the supply shortage. We have released a reserve shipping container with 500 units of 4" pvc pipes. We can expedite arrival to Site Beta for urgent layouts.';
        }
      }

      const sellerMsg: ChatBubble = {
        id: `seller-reply-${Date.now()}`,
        sender: sellerName,
        role: sellerRole,
        msg: sellerReply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setCommunityChats(prev => ({
        ...prev,
        [selectedChannel]: [...(prev[selectedChannel] || []), sellerMsg]
      }));
    }, 850);
  };

  return (
    <div className="space-y-6 text-[#E2E8F0] font-sans">
      
      <div className="bg-[#111420] border border-[#1F2538] rounded-2xl p-6 shadow-xl">
        <h2 className="text-xl font-bold text-white tracking-wide flex items-center space-x-2.5">
          <MessageSquare className="text-[#FF6B00] w-6 h-6" />
          <span>Builders & Sellers Trade Forum</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          A shared real-time simulation workspace where site builders talk directly to wholesale suppliers. Select a channel matching your trading needs, post an inquiry and view instant replies from raw material suppliers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
        
        {/* CHANNELS SIDEBAR */}
        <div className="lg:col-span-4 bg-[#111420] border border-[#1F2538] rounded-2xl p-5 space-y-4 shrink-0">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF6B00] block mb-2 font-mono">Market Channels</span>
          <div className="space-y-2">
            {[
              { id: 'structural', label: '🏗️ Heavy Steel & Masonry' },
              { id: 'woods', label: '🪵 Timber Yard Depot' },
              { id: 'wires', label: '⚡ Wire Conduit Core' },
              { id: 'pipes', label: '🚿 Pipes & Fitting Supply' }
            ].map(chan => (
              <button 
                key={chan.id}
                onClick={() => setSelectedChannel(chan.id as any)}
                className={`w-full text-left px-4 py-3 text-xs rounded-xl transition-all flex justify-between items-center cursor-pointer border ${
                  selectedChannel === chan.id 
                    ? 'bg-[#FF6B00]/15 text-[#FF6B00] border-[#FF6B00]/30 font-bold' 
                    : 'text-slate-350 hover:text-white hover:bg-[#151924] border-transparent'
                }`}
              >
                <span>{chan.label}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ))}
          </div>

          <div className="border-t border-slate-805 pt-4">
            <span className="text-[10px] uppercase text-slate-400 block mb-2 font-bold font-mono">Post Message As</span>
            <div className="grid grid-cols-2 gap-2 bg-[#151924] p-1.5 rounded-xl border border-slate-800">
              <button 
                onClick={() => setCommunityUserRole('Builder')}
                className={`py-2 text-[10px] uppercase font-bold rounded-lg transition-all cursor-pointer ${
                  communityUserRole === 'Builder' ? 'bg-[#FF6B00] text-black font-extrabold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Builder
              </button>
              <button 
                onClick={() => setCommunityUserRole('Seller')}
                className={`py-2 text-[10px] uppercase font-bold rounded-lg transition-all cursor-pointer ${
                  communityUserRole === 'Seller' ? 'bg-[#FF6B00] text-black font-extrabold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Seller
              </button>
            </div>
          </div>
        </div>

        {/* THREAD CHAT VIEW */}
        <div className="lg:col-span-8 bg-[#111420] border border-[#1F2538] rounded-2xl p-5 flex flex-col justify-between min-h-[460px]">
          
          <div className="flex justify-between items-center bg-[#151924] p-3 rounded-xl border border-slate-800 mb-4 font-mono">
            <span className="text-xs text-white uppercase font-bold">
              Viewing Channel: <span className="text-[#FF6B00]">#{selectedChannel}-supplies</span>
            </span>
            <span className="text-[10px] text-slate-450 font-bold">Trading Broking Line Live</span>
          </div>

          <div className="flex-1 space-y-4 max-h-[340px] overflow-y-auto pr-1 scrollbar-thin">
            {communityChats[selectedChannel]?.map(msg => {
              const matchesSeller = msg.role.includes('Seller') || msg.role.includes('Supplier') || msg.role.includes('Logistics') || msg.role.includes('Wholesaler') || msg.role.includes('partner') || msg.role.includes('Partner');
              const mirrorsMe = msg.sender === 'Me (Project lead)';

              return (
                <div 
                  key={msg.id} 
                  className={`p-4 rounded-xl border transition-all ${
                    mirrorsMe 
                      ? 'bg-[#1D1A16] border-[#EF6B15]/30 ml-12' 
                      : matchesSeller 
                        ? 'bg-[#151C1A]/80 border-emerald-900/50 mr-12' 
                        : 'bg-[#141824] border-slate-805 mr-12'
                  }`}
                >
                  <div className="flex justify-between items-center text-[10px] font-sans">
                    <div className="flex items-center space-x-2">
                      <strong className="text-slate-200 text-xs font-bold">{msg.sender}</strong>
                      <span className={`text-[8px] font-bold px-2 py-0.5 rounded tracking-widest uppercase ${
                        matchesSeller ? 'bg-emerald-950 text-emerald-400 border border-emerald-900/30' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {msg.role}
                      </span>
                    </div>
                    <span className="text-slate-500 font-bold">{msg.time}</span>
                  </div>
                  <p className="text-slate-200 text-xs mt-2.5 leading-relaxed font-sans">
                    {msg.msg}
                  </p>
                </div>
              );
            })}
          </div>

          <form onSubmit={handleSendCommunityMessage} className="mt-4 pt-4 border-t border-slate-800/80 flex gap-3 bg-[#111420]">
            <input 
              type="text" 
              value={communityInput}
              onChange={(e) => setCommunityInput(e.target.value)}
              placeholder={`Post comment to #${selectedChannel} as a ${communityUserRole === 'Builder' ? 'Site Representative' : 'Material Representative'}...`}
              className="flex-1 bg-[#151924] border border-slate-800 text-xs px-4 py-3 rounded-xl text-white placeholder-slate-500 focus:outline-none"
            />
            <button 
              type="submit"
              className="bg-[#FF6B00] hover:bg-[#FF8C42] text-black font-extrabold uppercase text-xs px-5 rounded-xl transition flex items-center justify-center cursor-pointer shrink-0"
            >
              <span>Publish Reply</span>
            </button>
          </form>

        </div>

      </div>

    </div>
  );
}
