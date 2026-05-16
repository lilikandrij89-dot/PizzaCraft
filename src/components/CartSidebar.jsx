import React from 'react';
import { X, ShoppingBasket, Minus, Plus, Trash2, Flame, ChevronRight } from 'lucide-react';

export const CartSidebar = ({ 
  cart, 
  availableUpsells, 
  promoCode, 
  setPromoCode, 
  handleApplyPromo, 
  subTotal, 
  discount, 
  discountAmount, 
  totalPrice, 
  onClose, 
  updateCount, 
  removeFromCart, 
  addToCart, 
  onCheckout 
}) => (
  <div className="fixed inset-0 z-[100] flex justify-end">
     <div className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose}></div>
     <div className="relative w-full max-w-md bg-[#080808] h-full shadow-2xl flex flex-col border-l border-white/10 animate-in slide-in-from-right duration-500">
        <div className="p-6 sm:p-8 border-b border-white/5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
             <ShoppingBasket className="text-orange-500" size={32} />
             <h2 className="text-3xl font-black italic uppercase tracking-tighter">Кошик</h2>
          </div>
          <button onClick={onClose} className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center opacity-20">
               <ShoppingBasket size={100} className="mb-6" />
               <p className="text-xl font-black uppercase italic">Кошик порожній</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="bg-white/5 p-4 rounded-[30px] border border-white/5 flex gap-4">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gray-900 shrink-0 relative">
                   {item.isMix ? (
                     <div className={`w-full h-full grid ${item.sectors.length === 2 ? 'grid-rows-2' : 'grid-cols-2 grid-rows-2'} gap-0.5`}>
                        {item.sectors.map((s, i) => <img key={i} src={s.image} className="w-full h-full object-cover" />)}
                     </div>
                   ) : (
                     <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                   )}
                </div>
                <div className="flex-1 flex flex-col justify-between py-1 overflow-hidden">
                  <div>
                     <h4 className="font-black text-sm uppercase italic leading-tight truncate">{item.name}</h4>
                     <p className="text-orange-500 font-black mt-1">{item.price} ₴</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                     <div className="flex items-center gap-3 bg-black px-3 py-1.5 rounded-xl border border-white/5 shrink-0">
                        <button onClick={() => updateCount(item.id, -1)} className="hover:text-orange-500 transition-colors"><Minus size={14} /></button>
                        <span className="font-black text-xs w-4 text-center">{item.count}</span>
                        <button onClick={() => updateCount(item.id, 1)} className="hover:text-orange-500 transition-colors"><Plus size={14} /></button>
                     </div>
                     <button onClick={() => removeFromCart(item.id)} className="text-gray-600 hover:text-red-500 transition-colors p-2 shrink-0">
                        <Trash2 size={16} />
                     </button>
                  </div>
                </div>
              </div>
            ))
          )}
          
          {cart.length > 0 && availableUpsells.length > 0 && (
            <div className="pt-6 border-t border-white/5">
               <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4 block flex items-center gap-2">
                 <Flame size={12} className="text-orange-500"/> Додати до замовлення?
               </span>
               <div className="flex gap-4 overflow-x-auto custom-scrollbar pb-4 snap-x">
                  {availableUpsells.map(item => (
                     <div key={item.id} className="min-w-[140px] bg-[#111] rounded-2xl p-3 flex flex-col border border-white/5 shrink-0 snap-start">
                        <img src={item.image} className="w-full h-24 object-cover rounded-xl mb-3" />
                        <div className="font-bold text-xs truncate mb-1">{item.name}</div>
                        <div className="text-orange-500 font-black text-sm mb-3">{item.price} ₴</div>
                        <button onClick={() => addToCart(item)} className="w-full py-2 bg-white/5 hover:bg-orange-600 rounded-xl text-xs font-bold transition-colors mt-auto border border-white/10 hover:border-orange-600">
                          + Додати
                        </button>
                     </div>
                  ))}
               </div>
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="bg-[#111] border-t border-white/5 shrink-0">
             <div className="p-6 border-b border-white/5 flex gap-2">
               <input 
                 type="text" 
                 placeholder="Ввести промокод" 
                 value={promoCode}
                 onChange={(e) => setPromoCode(e.target.value)}
                 className="flex-1 bg-black border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500 uppercase font-bold"
               />
               <button onClick={handleApplyPromo} className="px-6 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors text-sm">
                 Застосувати
               </button>
             </div>
             
             <div className="p-6 sm:p-8 space-y-4">
               <div className="flex justify-between text-gray-500 font-bold text-xs uppercase tracking-widest">
                  <span>Сума</span>
                  <span>{subTotal} ₴</span>
               </div>
               {discount > 0 && (
                 <div className="flex justify-between text-green-500 font-bold text-xs uppercase tracking-widest">
                    <span>Знижка (20%)</span>
                    <span>- {discountAmount} ₴</span>
                 </div>
               )}
               <div className="flex justify-between items-center pt-2 border-t border-white/5">
                  <span className="text-2xl font-black uppercase italic">Разом:</span>
                  <span className="text-4xl font-black text-orange-500">{totalPrice} ₴</span>
               </div>
               <button 
                 onClick={onCheckout}
                 className="w-full py-5 sm:py-6 mt-4 bg-orange-600 hover:bg-orange-700 text-white font-black text-lg sm:text-xl rounded-3xl shadow-2xl shadow-orange-600/30 transition-all active:scale-95 flex justify-center items-center gap-3"
               >
                 ОФОРМИТИ ЗАМОВЛЕННЯ <ChevronRight size={24} />
               </button>
             </div>
          </div>
        )}
     </div>
  </div>
);