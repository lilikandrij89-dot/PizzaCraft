import React, { useState, useEffect } from 'react';
import { 
  ShoppingBasket, Plus, Info, X, ChevronRight, Flame, ChefHat, 
  MapPin, Clock, Send, Layers, LayoutGrid, Gift, CupSoda, 
  UtensilsCrossed, CheckCircle2, PartyPopper
} from 'lucide-react';

// Імпорти винесених компонентів та даних
import { MENU_ITEMS, SIDES_ITEMS } from './data/menuData';
import { PizzaMan } from './components/PizzaMan';
import { BarkerSocials } from './components/BarkerSocials';
import { GiftModal } from './components/GiftModal';
import { SectorModal } from './components/SectorModal';
import { CartSidebar } from './components/CartSidebar';
import { OrderFormModal } from './components/OrderFormModal';
import { IngredientsModal } from './components/IngredientsModal';

const App = () => {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [viewedIngredient, setViewedIngredient] = useState(null);
  const [mixParts, setMixParts] = useState(2);
  const [selectedSectors, setSelectedSectors] = useState([MENU_ITEMS[0], MENU_ITEMS[1], MENU_ITEMS[2], MENU_ITEMS[3]]);
  const [modalOpenForSector, setModalOpenForSector] = useState(null);

  const [isLoaded, setIsLoaded] = useState(false);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const [formData, setFormData] = useState({ name: '', phone: '', street: '', house: '', flat: '', payment: 'cash' });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => { setIsLoaded(true); }, []);
  useEffect(() => { setModalOpenForSector(null); }, [mixParts]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (window.innerWidth / 2 - e.pageX) / 40;
      const y = (window.innerHeight / 2 - e.pageY) / 40;
      setParallax({ x, y });
    };

    const handleOrientation = (e) => {
      if (e.gamma !== null && e.beta !== null) {
        const x = Math.min(Math.max(e.gamma, -45), 45); 
        const y = Math.min(Math.max(e.beta - 45, -45), 45);
        setParallax({ x: x * 0.8, y: y * 0.8 });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('deviceorientation', handleOrientation);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, []);

  const currentMixPrice = Math.round(selectedSectors.slice(0, mixParts).reduce((sum, s) => sum + s.price, 0) / mixParts) + 40;

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id && !i.isMix);
      if (existing) return prev.map(i => i.id === item.id ? {...i, count: i.count + 1} : i);
      return [...prev, { ...item, count: 1, isMix: false }];
    });
  };

  const addMixToCart = () => {
    const finalSectors = selectedSectors.slice(0, mixParts);
    const mixItem = {
      id: `mix-${Date.now()}`,
      name: `Мікс (${mixParts === 2 ? 'Половинки' : 'Чверті'})`,
      sectors: finalSectors,
      price: currentMixPrice,
      count: 1,
      isMix: true
    };
    setCart(prev => [...prev, mixItem]);
    setIsCartOpen(true);
  };

  const updateCount = (id, delta) => setCart(prev => prev.map(item => item.id === id ? { ...item, count: Math.max(1, item.count + delta) } : item));
  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));

  const subTotal = cart.reduce((sum, item) => sum + (item.price * item.count), 0);
  const discountAmount = Math.round(subTotal * discount);
  const totalPrice = subTotal - discountAmount;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'CRAFT20') setDiscount(0.2);
    else { setDiscount(0); alert('Невірний промокод :('); }
  };

  const handleCopyPromo = () => {
    const textArea = document.createElement("textarea");
    textArea.value = "CRAFT20";
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) { console.error('Copy failed', err); }
    document.body.removeChild(textArea);
  };

  const submitOrder = (e) => {
    e.preventDefault();
    setShowOrderForm(false);
    setIsCartOpen(false);
    setShowSuccessModal(true);
    setCart([]);
    setDiscount(0);
    setPromoCode('');
    setFormData({ name: '', phone: '', street: '', house: '', flat: '', payment: 'cash' });
  };

  const availableUpsells = SIDES_ITEMS.filter(side => !cart.some(cartItem => cartItem.id === side.id));

  return (
    <div className={`min-h-screen bg-[#050505] text-white transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'} overflow-x-hidden pt-24`}>
      
      {/* ФІКСОВАНИЙ ХЕДЕР */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/95 backdrop-blur-xl border-b border-white/5 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-20 sm:h-24 flex items-center justify-between relative">
          <div className="flex-1 flex justify-start z-10"><PizzaMan /></div>
          
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center cursor-pointer group" onClick={() => window.scrollTo(0, 0)}>
            <span className="text-2xl sm:text-4xl font-black italic tracking-tighter uppercase leading-none block group-hover:scale-105 transition-transform">
              Pizza<span className="text-orange-500">Craft</span>
            </span>
            <span className="text-[7px] sm:text-[10px] text-gray-500 font-bold tracking-[0.2em] uppercase mt-1">The Art of Dough</span>
          </div>
          
          <div className="flex-1 flex justify-end items-center gap-4 sm:gap-8 z-10">
            <nav className="hidden lg:flex items-center gap-6 text-xs font-black uppercase tracking-widest text-gray-400">
              <a href="#mix" className="hover:text-orange-500 transition-colors">Мікс</a>
              <a href="#menu" className="hover:text-orange-500 transition-colors">Меню</a>
              <a href="#sides" className="hover:text-orange-500 transition-colors flex items-center gap-1"><CupSoda size={14}/> Напої</a>
            </nav>
            <button onClick={() => setIsCartOpen(true)} className="relative p-2 sm:p-3 bg-orange-600 hover:bg-orange-500 rounded-2xl shadow-lg shadow-orange-600/20 transition-all active:scale-95 flex-shrink-0">
              <ShoppingBasket size={24} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-orange-600 text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full shadow-lg border-2 border-orange-600 animate-bounce">
                  {cart.reduce((a, b) => a + b.count, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-8 lg:pt-16 pb-20 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8">
              <Clock size={16} className="text-orange-500" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Доставка за 29 хвилин або піца безкоштовно</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-black leading-[0.85] uppercase italic mb-8">
              Більше ніж <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-600 to-red-600">Просто Піца</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-md mb-12">
              Ми поєднали італійські традиції та сучасний драйв. Обирай готове або створюй власне!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#mix" className="px-8 py-5 bg-orange-600 hover:bg-orange-700 rounded-2xl font-black text-center transition-all shadow-xl shadow-orange-600/20">
                ПЕРЕЙТИ ДО КОНСТРУКТОРА
              </a>
            </div>
          </div>
          <div className="relative animate-in fade-in zoom-in duration-1000">
             <div className="absolute inset-0 bg-orange-600/20 blur-[150px] rounded-full animate-pulse"></div>
             <img 
               src="https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=80" 
               className="relative z-10 w-full h-auto drop-shadow-2xl rounded-[60px] transition-transform duration-200 ease-out" 
               style={{ transform: `rotate(2deg) translate(${parallax.x}px, ${parallax.y}px)` }}
               alt="Pizza Hero" 
             />
          </div>
        </div>
      </section>

      {/* MIX CONSTRUCTOR */}
      <section id="mix" className="py-24 px-4 bg-[#0a0a0a] scroll-mt-24 relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-10 right-10 opacity-5 rotate-45"><ChefHat size={300} /></div>
          <div className="absolute bottom-10 left-10 opacity-5 -rotate-12"><Flame size={200} /></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col items-center text-center mb-16">
             <h2 className="text-4xl md:text-6xl font-black italic uppercase">Створи свій МІКС</h2>
             <p className="text-gray-500 mt-4 max-w-lg">Обирай 2 або 4 смаки на одному коржі. Ми ідеально розподілимо їх для твоєї компанії.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Визуализатор */}
            <div className="flex flex-col items-center">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[480px] md:h-[480px] p-2 bg-[#1a1a1a] rounded-full border-[10px] border-[#181818] shadow-[0_0_80px_rgba(234,88,12,0.15)] group">
                <div className={`w-full h-full rounded-full overflow-hidden relative transition-all duration-1000 shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] ${mixParts === 4 ? 'rotate-45' : 'rotate-0'}`}>
                  {Array.from({ length: mixParts }).map((_, i) => (
                    <div 
                      key={i}
                      className="absolute overflow-hidden transition-all duration-500"
                      style={{
                        width: mixParts === 2 ? '100%' : '50%',
                        height: mixParts === 2 ? '50%' : '50%',
                        top: mixParts === 2 ? (i === 0 ? '0' : '50%') : (i < 2 ? '0' : '50%'),
                        left: mixParts === 2 ? '0' : (i % 2 === 0 ? '0' : '50%'),
                      }}
                    >
                      <img 
                        src={selectedSectors[i].image} 
                        className="absolute max-w-none object-cover transition-transform group-hover:scale-105 duration-700"
                        style={{
                          width: mixParts === 2 ? '100%' : '200%',
                          height: mixParts === 2 ? '200%' : '200%',
                          top: mixParts === 2 ? (i === 0 ? '0' : '-100%') : (i < 2 ? '0' : '-100%'),
                          left: mixParts === 2 ? '0' : (i % 2 === 0 ? '0' : '-100%'),
                          transformOrigin: 'center center',
                          objectFit: 'cover'
                        }}
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center z-10 pointer-events-none">
                         <div style={{ transform: mixParts === 4 ? 'rotate(-45deg)' : 'none' }}>
                           <span className="text-orange-500 font-black text-[10px] sm:text-xs uppercase mb-1 block drop-shadow-md">Сектор {i+1}</span>
                           <span className="font-bold text-xs sm:text-sm leading-tight text-white shadow-black drop-shadow-md">{selectedSectors[i].name}</span>
                         </div>
                      </div>
                    </div>
                  ))}
                  <div className="absolute left-0 right-0 top-1/2 h-[4px] bg-[#1a1a1a] pointer-events-none -translate-y-1/2 z-20 shadow-[0_0_10px_rgba(0,0,0,0.5)]"></div>
                  {mixParts === 4 && (
                    <div className="absolute top-0 bottom-0 left-1/2 w-[4px] bg-[#1a1a1a] pointer-events-none -translate-x-1/2 z-20 shadow-[0_0_10px_rgba(0,0,0,0.5)]"></div>
                  )}
                </div>
                <div className="absolute inset-0 border-[2px] border-dashed border-white/10 rounded-full pointer-events-none z-30"></div>
              </div>

              <div className="mt-12 flex bg-white/5 p-2 rounded-2xl border border-white/10">
                <button onClick={() => setMixParts(2)} className={`flex items-center gap-2 px-6 sm:px-8 py-3 rounded-xl font-black text-[10px] sm:text-xs uppercase tracking-widest transition-all ${mixParts === 2 ? 'bg-orange-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}>
                  <Layers size={16} /> 2 Частини
                </button>
                <button onClick={() => setMixParts(4)} className={`flex items-center gap-2 px-6 sm:px-8 py-3 rounded-xl font-black text-[10px] sm:text-xs uppercase tracking-widest transition-all ${mixParts === 4 ? 'bg-orange-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}>
                  <LayoutGrid size={16} /> 4 Частини
                </button>
              </div>
            </div>

            {/* Контроли */}
            <div className="space-y-6">
              <div className="grid gap-4">
                {Array.from({ length: mixParts }).map((_, i) => (
                  <div key={i} className="flex flex-col sm:flex-row items-center gap-4 bg-[#161616] p-4 sm:p-5 rounded-[30px] border border-white/5 hover:border-orange-500/50 transition-all group animate-in slide-in-from-right duration-300" style={{ animationDelay: `${i*100}ms` }}>
                    
                    <div className="flex w-full sm:w-auto justify-between items-center">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-600/10 rounded-2xl flex items-center justify-center font-black text-orange-500 group-hover:bg-orange-600 group-hover:text-white transition-all shrink-0">
                        {i + 1}
                      </div>
                      <button onClick={() => setViewedIngredient(selectedSectors[i])} className="p-3 sm:hidden rounded-xl text-gray-500 hover:text-orange-500 transition-colors">
                        <Info size={20} />
                      </button>
                    </div>

                    <div className="flex-1 w-full">
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 pl-2">Оберіть смак</p>
                      
                      <div 
                        onClick={() => setModalOpenForSector(i)}
                        className="flex items-center justify-between bg-black border border-white/10 rounded-2xl p-3 cursor-pointer transition-all hover:border-orange-500 active:scale-95"
                      >
                        <div className="flex items-center gap-3">
                          <img src={selectedSectors[i].image} className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl object-cover border border-white/10 shrink-0" alt="" />
                          <span className="font-bold text-sm sm:text-base text-white truncate max-w-[150px] sm:max-w-[200px]">{selectedSectors[i].name}</span>
                        </div>
                        <ChevronRight size={18} className="text-gray-500 mr-2" />
                      </div>
                    </div>

                    <button onClick={() => setViewedIngredient(selectedSectors[i])} className="p-3 hidden sm:block rounded-xl text-gray-500 hover:text-orange-500 transition-colors shrink-0">
                      <Info size={24} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="p-8 sm:p-10 bg-gradient-to-br from-[#1a1a1a] to-black rounded-[40px] border border-white/10 shadow-2xl relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/10 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform"></div>
                 <div className="flex justify-between items-end mb-8 relative z-10">
                    <div>
                      <span className="text-gray-500 font-bold uppercase text-[10px] tracking-[0.2em]">Ціна за 30см мікс</span>
                      <div className="text-4xl sm:text-5xl font-black mt-2 leading-none">{currentMixPrice} <span className="text-orange-500 text-2xl uppercase">₴</span></div>
                    </div>
                 </div>
                 <button onClick={addMixToCart} className="relative z-10 w-full py-4 sm:py-5 bg-orange-600 hover:bg-orange-700 rounded-2xl font-black text-lg sm:text-xl transition-all shadow-xl shadow-orange-600/30 active:scale-[0.98]">
                    ДОДАТИ МІКС У КОШИК
                 </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLASSIC MENU */}
      <section id="menu" className="py-24 px-4 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
               <h2 className="text-4xl font-black uppercase italic leading-none">Класичне Меню</h2>
               <p className="text-gray-500 mt-4 tracking-widest uppercase text-xs">Ми відібрали найкраще для тебе</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {MENU_ITEMS.map((pizza) => (
              <div key={pizza.id} className="group bg-[#111] rounded-[40px] overflow-hidden border border-white/5 hover:border-orange-500/50 transition-all flex flex-col h-full hover:-translate-y-2">
                <div className="h-64 overflow-hidden relative cursor-pointer" onClick={() => setViewedIngredient(pizza)}>
                  <img src={pizza.image} alt={pizza.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md p-2.5 rounded-2xl text-white border border-white/10 sm:hidden shadow-xl flex items-center gap-1.5">
                    <Info size={16} className="text-orange-500" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Склад</span>
                  </div>

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:flex items-center justify-center">
                     <span className="bg-orange-600 text-white text-xs font-bold px-4 py-2 rounded-full flex items-center gap-2">
                       <Info size={14} /> Склад піци
                     </span>
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-black uppercase italic mb-3 group-hover:text-orange-500 transition-colors">{pizza.name}</h3>
                  <p className="text-gray-500 text-sm mb-8 line-clamp-2 leading-relaxed">
                    {pizza.ingredients.join(', ')}
                  </p>
                  <div className="mt-auto flex items-center justify-between">
                    <div>
                       <span className="text-3xl font-black">{pizza.price} ₴</span>
                    </div>
                    <button 
                      onClick={() => addToCart(pizza)}
                      className="w-14 h-14 bg-white text-black rounded-2xl flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all shadow-xl active:scale-90"
                    >
                      <Plus size={24} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIDES & DRINKS MENU */}
      <section id="sides" className="py-24 px-4 bg-[#0a0a0a] border-t border-white/5 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="flex items-center gap-4">
               <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                 <UtensilsCrossed size={32} className="text-orange-500" />
               </div>
               <div>
                 <h2 className="text-4xl font-black uppercase italic leading-none">Закуски та Напої</h2>
                 <p className="text-gray-500 mt-4 tracking-widest uppercase text-xs">Ідеальне доповнення до твоєї піци</p>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {SIDES_ITEMS.map((item) => (
              <div key={item.id} className="group bg-[#111] rounded-[30px] overflow-hidden border border-white/5 hover:border-orange-500/30 transition-all flex flex-col h-full hover:-translate-y-1">
                <div className="h-48 overflow-hidden relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white/80">
                    {item.type === 'drink' ? 'Напій' : item.type === 'sauce' ? 'Соус' : 'Закуска'}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-black uppercase italic mb-2 group-hover:text-orange-500 transition-colors">{item.name}</h3>
                  <p className="text-gray-500 text-xs mb-6 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between">
                    <div>
                       <span className="text-2xl font-black">{item.price} ₴</span>
                    </div>
                    <button 
                      onClick={() => addToCart(item)}
                      className="w-12 h-12 bg-white/5 border border-white/10 text-white rounded-xl flex items-center justify-center hover:bg-orange-600 hover:border-orange-600 transition-all active:scale-90"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="footer" className="bg-black pt-32 pb-12 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
             <div className="flex items-center gap-4">
                <span className="text-2xl font-black italic uppercase tracking-tighter">Pizza<span className="text-orange-500">Craft</span></span>
             </div>
             <p className="text-gray-500 text-sm leading-relaxed">
               Ми готуємо кожну піцу як для себе. Наші секретні рецепти тіста та добірні інгредієнти роблять нас №1 у вашому серці.
             </p>
             <BarkerSocials />
          </div>

          <div>
             <h4 className="text-white font-black uppercase text-xs tracking-[0.3em] mb-10">Продукція</h4>
             <ul className="space-y-4 text-gray-500 font-bold text-sm">
                <li><a href="#menu" className="hover:text-orange-500 transition-colors uppercase italic">Піца</a></li>
                <li><a href="#mix" className="hover:text-orange-500 transition-colors uppercase italic">Конструктор</a></li>
                <li><a href="#sides" className="hover:text-orange-500 transition-colors uppercase italic">Напої та закуски</a></li>
             </ul>
          </div>

          <div>
             <h4 className="text-white font-black uppercase text-xs tracking-[0.3em] mb-10">Контакти</h4>
             <ul className="space-y-6">
                <li className="flex items-start gap-4">
                   <MapPin className="text-orange-500 shrink-0" size={20} />
                   <span className="text-gray-400 text-sm font-bold">Київ, вул. Велика Житомирська, 14</span>
                </li>
                <li className="flex items-center gap-4">
                   <Clock className="text-orange-500 shrink-0" size={20} />
                   <span className="text-gray-400 text-sm font-bold">Щодня 10:00 - 22:00</span>
                </li>
             </ul>
          </div>

          <div>
             <h4 className="text-white font-black uppercase text-xs tracking-[0.3em] mb-10">Новини</h4>
             <p className="text-gray-500 text-xs font-bold mb-6 uppercase tracking-widest">Дізнавайся про акції першим</p>
             <div className="relative">
                <input type="text" placeholder="Email" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-14 text-sm focus:outline-none focus:border-orange-500 transition-colors" />
                <button className="absolute right-2 top-2 bottom-2 px-4 bg-orange-600 rounded-xl hover:bg-orange-700 transition-all">
                  <Send size={18} />
                </button>
             </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="text-[10px] font-black text-gray-700 uppercase tracking-[0.5em]">© 2024 PIZZACRAFT • ALL RIGHTS RESERVED</div>
           <div className="flex gap-8 items-center text-[10px] font-black text-gray-500 uppercase tracking-widest">
              <span>Privacy Policy</span>
              <span className="text-orange-500 flex items-center gap-1">MADE WITH <a href="https://portfolio-andrew-eta.vercel.app/">Andrew</a> <Flame size={12}/></span>
           </div>
        </div>
      </footer>

      {/* EASTER EGG */}
      <button 
        onClick={() => setShowGiftModal(true)}
        className="fixed bottom-6 right-6 p-4 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-full shadow-2xl hover:scale-110 transition-transform animate-bounce z-40 border-2 border-white/20"
      >
        <Gift className="text-white" size={28} />
      </button>

      {/* ПАСХАЛКА MODAL */}
      {showGiftModal && (
        <GiftModal 
          isCopied={isCopied} 
          onClose={() => setShowGiftModal(false)} 
          onCopy={handleCopyPromo} 
        />
      )}

      {/* МОДАЛКА ВИБОРУ ПІЦЦИ ДЛЯ СЕКТОРУ */}
      {modalOpenForSector !== null && (
        <SectorModal 
          modalOpenForSector={modalOpenForSector}
          selectedSectors={selectedSectors}
          onClose={() => setModalOpenForSector(null)}
          onSelect={(m) => {
            const next = [...selectedSectors];
            next[modalOpenForSector] = m;
            setSelectedSectors(next);
            setModalOpenForSector(null);
          }}
        />
      )}

      {/* CART SIDEBAR */}
      {isCartOpen && (
        <CartSidebar 
          cart={cart}
          availableUpsells={availableUpsells}
          promoCode={promoCode}
          setPromoCode={setPromoCode}
          handleApplyPromo={handleApplyPromo}
          subTotal={subTotal}
          discount={discount}
          discountAmount={discountAmount}
          totalPrice={totalPrice}
          onClose={() => setIsCartOpen(false)}
          updateCount={updateCount}
          removeFromCart={removeFromCart}
          addToCart={addToCart}
          onCheckout={() => setShowOrderForm(true)}
        />
      )}

      {/* ФОРМА ЗАМОВЛЕННЯ */}
      {showOrderForm && (
        <OrderFormModal 
          formData={formData}
          setFormData={setFormData}
          onClose={() => setShowOrderForm(false)}
          onSubmit={submitOrder}
        />
      )}

      {/* МОДАЛКА УСПІШНОГО ЗАМОВЛЕННЯ */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setShowSuccessModal(false)}></div>
          <div className="relative w-full max-w-md bg-[#111] p-10 rounded-[50px] border border-white/10 text-center animate-in zoom-in-50 duration-500 shadow-[0_0_100px_rgba(234,88,12,0.2)]">
             <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500 relative">
               <div className="absolute inset-0 bg-green-500/20 rounded-full animate-ping"></div>
               <CheckCircle2 size={50} />
               <PartyPopper size={30} className="absolute -top-4 -right-4 text-orange-500 animate-bounce" />
             </div>
             <h2 className="text-3xl font-black italic uppercase mb-4">Дякуємо!</h2>
             <p className="text-gray-400 mb-8 leading-relaxed">
               Твоє замовлення успішно прийнято. Піцайоло вже почав розкручувати тісто. Очікуй кур'єра найближчим часом!
             </p>
             <button onClick={() => setShowSuccessModal(false)} className="w-full py-4 bg-white text-black hover:bg-gray-200 rounded-2xl font-black uppercase tracking-widest transition-colors">
               Супер, чекаю!
             </button>
          </div>
        </div>
      )}

      {/* INGREDIENTS MODAL */}
      {viewedIngredient && (
        <IngredientsModal 
          viewedIngredient={viewedIngredient}
          onClose={() => setViewedIngredient(null)}
          onAddToCart={() => { addToCart(viewedIngredient); setViewedIngredient(null); }}
        />
      )}

      {/* GLOBAL STYLES */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(2deg); }
        }
        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-40deg); }
          50% { transform: rotate(10deg); }
          75% { transform: rotate(-40deg); }
        }
        .animate-wave {
          animation: wave 0.6s ease-in-out infinite;
        }
        html { scroll-behavior: smooth; }
        
        .custom-scrollbar::-webkit-scrollbar { width: 8px; height: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255, 255, 255, 0.05); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #ea580c; border-radius: 10px; border: 2px solid #111; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #c2410c; }
        
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #050505; }
        ::-webkit-scrollbar-thumb { background: #ea580c; border-radius: 10px; border: 2px solid #050505; }
        ::-webkit-scrollbar-thumb:hover { background: #c2410c; }
      `}</style>
    </div>
  );
};

export default App;