import React from 'react';
import { X, User, Phone, MapPin, Home, Wallet, CreditCard } from 'lucide-react';

export const OrderFormModal = ({ formData, setFormData, onClose, onSubmit }) => (
  <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
    <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>
    <div className="relative w-full max-w-lg bg-[#0d0d0d] rounded-[40px] border border-white/10 shadow-3xl animate-in zoom-in-95 duration-300 overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 sm:p-8 border-b border-white/5 flex items-center justify-between shrink-0">
          <h2 className="text-2xl font-black italic uppercase">Деталі доставки</h2>
          <button onClick={onClose} className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
             <X size={20} />
          </button>
        </div>
        
        <form onSubmit={onSubmit} className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 custom-scrollbar">
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <div>
               <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Ім'я</label>
               <div className="relative">
                 <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                 <input required type="text" placeholder="Іван" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-[#161616] border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-orange-500 transition-colors" />
               </div>
             </div>
             <div>
               <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Телефон</label>
               <div className="relative">
                 <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                 <input required type="tel" placeholder="+380" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full bg-[#161616] border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-orange-500 transition-colors" />
               </div>
             </div>
           </div>

           <div>
             <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Адреса доставки</label>
             <div className="space-y-4">
               <div className="relative">
                 <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                 <input required type="text" placeholder="Вулиця (наприклад, Хрещатик)" value={formData.street} onChange={(e) => setFormData({...formData, street: e.target.value})} className="w-full bg-[#161616] border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-orange-500 transition-colors" />
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <div className="relative">
                   <Home size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                   <input required type="text" placeholder="Будинок" value={formData.house} onChange={(e) => setFormData({...formData, house: e.target.value})} className="w-full bg-[#161616] border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-orange-500 transition-colors" />
                 </div>
                 <input type="text" placeholder="Квартира" value={formData.flat} onChange={(e) => setFormData({...formData, flat: e.target.value})} className="w-full bg-[#161616] border border-white/5 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:border-orange-500 transition-colors" />
               </div>
             </div>
           </div>

           <div>
             <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Спосіб оплати</label>
             <div className="grid grid-cols-2 gap-4">
               <div onClick={() => setFormData({...formData, payment: 'cash'})} className={`cursor-pointer p-4 rounded-2xl border flex flex-col items-center gap-2 transition-colors ${formData.payment === 'cash' ? 'bg-orange-600/10 border-orange-500 text-orange-500' : 'bg-[#161616] border-white/5 text-gray-400 hover:border-white/20'}`}>
                 <Wallet size={24} />
                 <span className="text-xs font-bold uppercase tracking-widest">Готівкою</span>
               </div>
               <div onClick={() => setFormData({...formData, payment: 'card'})} className={`cursor-pointer p-4 rounded-2xl border flex flex-col items-center gap-2 transition-colors ${formData.payment === 'card' ? 'bg-orange-600/10 border-orange-500 text-orange-500' : 'bg-[#161616] border-white/5 text-gray-400 hover:border-white/20'}`}>
                 <CreditCard size={24} />
                 <span className="text-xs font-bold uppercase tracking-widest">Карткою</span>
               </div>
             </div>
           </div>

           <button type="submit" className="w-full py-5 bg-orange-600 hover:bg-orange-700 text-white font-black text-xl rounded-2xl shadow-xl shadow-orange-600/30 transition-all active:scale-95 mt-4">
             ПІДТВЕРДИТИ ЗАМОВЛЕННЯ
           </button>
        </form>
    </div>
  </div>
);