import React, { useState } from 'react';

export const PizzaMan = () => {
  const [isInteracting, setIsInteracting] = useState(false);
  const [phrase, setPhrase] = useState('Привіт! Я ПіццаМен! 🍕');

  const coolPhrases = [
    "Зараз закрутимо найкрутіший мікс! 🔥",
    "Ти готовий до вибуху смаку? 🍕",
    "Моя скоринка — просто космос! 🚀",
    "Не забудь додати колу! 🥤",
    "Смачніше не буває! 😎",
    "Збирай друзів, я вже готую! 🏃‍♂️"
  ];

  const handleInteraction = () => {
    if (isInteracting) return;
    setIsInteracting(true);
    setPhrase(coolPhrases[Math.floor(Math.random() * coolPhrases.length)]);
    setTimeout(() => {
      setIsInteracting(false);
      setPhrase('Привіт! Я ПіццаМен! 🍕');
    }, 3000);
  };

  return (
    <div className="relative group cursor-pointer transition-transform hover:scale-105 active:scale-95 z-50 flex-shrink-0" onClick={handleInteraction}>
      <svg viewBox="0 0 100 100" className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-[0_10px_15px_rgba(234,88,12,0.4)] animate-[float_3s_ease-in-out_infinite]">
        <line x1="40" y1="70" x2="35" y2="92" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
        <line x1="60" y1="70" x2="65" y2="92" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="32" cy="92" rx="6" ry="4" fill="#1f2937" />
        <ellipse cx="68" cy="92" rx="6" ry="4" fill="#1f2937" />
        <path d="M 75 45 Q 90 55 90 70" fill="none" stroke="#d97706" strokeWidth="4" strokeLinecap="round" className={isInteracting ? "animate-wave origin-[75px_45px]" : "origin-top animate-pulse"} />
        <path d="M 25 45 Q 10 35 15 20" fill="none" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
        <g style={{ transformOrigin: '15px 15px' }} className={isInteracting ? "animate-[spin_0.5s_linear_infinite]" : "animate-[spin_1.5s_linear_infinite]"}>
          <circle cx="15" cy="15" r="14" fill="#fbbf24" stroke="#ea580c" strokeWidth="2" />
          <circle cx="8" cy="10" r="2.5" fill="#dc2626" />
          <circle cx="22" cy="12" r="2.5" fill="#dc2626" />
          <circle cx="15" cy="22" r="2.5" fill="#dc2626" />
        </g>
        <path d="M 20 20 L 80 20 L 50 80 Z" fill="#f59e0b" stroke="#ea580c" strokeWidth="2" />
        <path d="M 12 15 L 88 15 Q 93 20 88 25 L 12 25 Q 7 20 12 15 Z" fill="#ea580c" />
        <circle cx="40" cy="40" r="5" fill="#fff" />
        {isInteracting ? <path d="M 37 40 Q 40 37 43 40" fill="none" stroke="#1f2937" strokeWidth="2" strokeLinecap="round" /> : <circle cx="42" cy="40" r="2" fill="#1f2937" />}
        <circle cx="60" cy="40" r="5" fill="#fff" />
        {isInteracting ? <path d="M 57 40 Q 60 37 63 40" fill="none" stroke="#1f2937" strokeWidth="2" strokeLinecap="round" /> : <circle cx="58" cy="40" r="2" fill="#1f2937" />}
        <path d={isInteracting ? "M 40 55 Q 50 70 60 55" : "M 42 55 Q 50 65 58 55"} fill="none" stroke="#1f2937" strokeWidth="3" strokeLinecap="round" />
        <circle cx="50" cy="30" r="5" fill="#dc2626" />
        <circle cx="35" cy="50" r="3.5" fill="#dc2626" />
        <circle cx="55" cy="65" r="3" fill="#dc2626" />
      </svg>
      <div className={`absolute top-1/2 -translate-y-1/2 left-full ml-4 w-40 text-[11px] font-black p-3 rounded-2xl transition-all duration-300 pointer-events-none origin-left ${isInteracting ? 'opacity-100 scale-100 bg-orange-500 text-white shadow-xl shadow-orange-500/40' : 'opacity-0 group-hover:opacity-100 scale-0 group-hover:scale-100 bg-white text-black shadow-xl'}`}>
        {phrase}
        <div className={`absolute top-1/2 -translate-y-1/2 -left-1 w-3 h-3 rotate-45 ${isInteracting ? 'bg-orange-500' : 'bg-white'}`}></div>
      </div>
    </div>
  );
};