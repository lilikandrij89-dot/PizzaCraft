import React from 'react';
import { X } from 'lucide-react';

export const IngredientsModal = ({ viewedIngredient, onClose, onAddToCart }) => (
  <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
     <div className="absolute inset-0 bg-black/95 backdrop-blur-xl animate-in fade-in" onClick={onClose}></div>
     <div className="relative w-full max-w-2xl bg-[#0d0d0d] rounded-[50px] overflow-hidden border border-white/10 shadow-3xl animate-in zoom-in-95 duration-400">
        <div className="grid md:grid-cols-2">
           <div className="h-64 md:h-[500px] relative">
              <img src={viewedIngredient.image} className="w-full h-full object-cover" alt={viewedIngredient.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent"></div>
           </div>
           <div className="p-10 flex flex-col">
              <button onClick={onClose} className="self-end p-3 bg-white/5 rounded-2xl hover:bg-white/10 mb-6 transition-colors">
                 <X size={20} />
              </button>
              <h2 className="text-4xl font-black uppercase italic mb-6 leading-none">{viewedIngredient.name}</h2>
              <div className="flex-1">
                 <p className="text-orange-500 font-black text-[10px] uppercase tracking-widest mb-6">Секрети смаку:</p>
                 <div className="space-y-4">
                    {viewedIngredient.ingredients?.map((ing, i) => (
                      <div key={i} className="flex items-center gap-4 text-gray-300 font-medium py-3 border-b border-white/5">
                         <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(249,115,22,0.8)]"></div>
                         {ing}
                      </div>
                    ))}
                 </div>
              </div>
              <div className="mt-10 pt-8 border-t border-white/5 flex items-center justify-between">
                 <div className="text-3xl font-black italic">{viewedIngredient.price} ₴</div>
                 <button onClick={onAddToCart} className="px-8 py-4 bg-white text-black font-black rounded-2xl hover:bg-orange-500 hover:text-white transition-all shadow-xl">
                    ДОДАТИ
                 </button>
              </div>
           </div>
        </div>
     </div>
  </div>
);