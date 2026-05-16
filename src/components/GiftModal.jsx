import React from 'react';
import { X, Ticket } from 'lucide-react';

export const GiftModal = ({ isCopied, onClose, onCopy }) => (
  <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
    <div className="relative w-full max-w-sm bg-[#161616] p-8 rounded-[40px] border border-white/10 text-center animate-in zoom-in-95 duration-300">
       <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-white/5 rounded-full hover:bg-white/10 text-gray-400 transition-colors">
          <X size={20} />
       </button>
       <div className="w-20 h-20 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-purple-500/20">
          <Ticket size={40} className="text-white" />
       </div>
       <h3 className="text-2xl font-black italic uppercase mb-2">Секрет знайдено!</h3>
       <p className="text-gray-400 text-sm mb-6">Ти знайшов секретний промокод на знижку 20%. Використай його в кошику!</p>
       <div 
         className={`bg-black border border-dashed ${isCopied ? 'border-green-500 text-green-500' : 'border-white/20 text-orange-500'} rounded-2xl py-4 font-mono text-xl sm:text-2xl font-bold tracking-widest cursor-pointer transition-all active:scale-95`} 
         onClick={onCopy}
       >
          {isCopied ? 'СКОПІЙОВАНО!' : 'CRAFT20'}
       </div>
       <p className="text-[10px] text-gray-500 mt-4 uppercase tracking-widest">Натисни щоб скопіювати</p>
    </div>
  </div>
);