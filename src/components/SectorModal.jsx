import React from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';

export const SectorModal = ({ modalOpenForSector, selectedSectors, onClose, onSelect }) => (
  <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
     <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
     <div className="relative w-full max-w-md bg-[#111] rounded-[35px] border border-white/10 shadow-2xl flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-white/5 flex items-center justify-between shrink-0">
           <div>
             <h3 className="text-2xl font-black uppercase italic leading-none">Оберіть смак</h3>
             <p className="text-orange-500 text-[10px] font-bold tracking-widest uppercase mt-2">Сектор {modalOpenForSector + 1}</p>
           </div>
           <button onClick={onClose} className="p-2 bg-white/5 rounded-full hover:bg-white/10 text-gray-400">
              <X size={20} />
           </button>
        </div>
        <div className="p-4 overflow-y-auto custom-scrollbar flex-1 space-y-2">
           {MENU_ITEMS.map(m => (
             <button
                key={m.id}
                onClick={() => onSelect(m)}
                className={`flex items-center gap-4 p-3 w-full text-left rounded-2xl transition-all border ${selectedSectors[modalOpenForSector].id === m.id ? 'bg-orange-600/10 border-orange-500/50' : 'bg-[#161616] border-transparent hover:border-white/20'}`}
             >
                <img src={m.image} className="w-14 h-14 rounded-2xl object-cover shrink-0 border border-white/5" alt="" />
                <div className="flex-1">
                   <h4 className="font-bold text-base text-white">{m.name}</h4>
                   <p className="text-gray-500 text-[11px] line-clamp-1 mt-1">{m.ingredients.join(', ')}</p>
                </div>
                {selectedSectors[modalOpenForSector].id === m.id ? (
                  <CheckCircle2 className="text-orange-500 shrink-0 mr-2" size={24} />
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-white/10 shrink-0 mr-2"></div>
                )}
             </button>
           ))}
        </div>
     </div>
  </div>
);