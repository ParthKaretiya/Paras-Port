import React, { useState, useEffect } from 'react';
import { Scale } from 'lucide-react';

export default function AdvocatePreloader({ lang, onComplete }) {
  const [loading, setLoading] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // 1.6s composed hold followed by smooth optical dissolve
    const fadeTimer = setTimeout(() => {
      setFading(true);
      if (onComplete) onComplete();
    }, 1600);

    const removeTimer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [onComplete]);

  if (!loading) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6 transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        fading ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <div className="flex flex-col items-center text-center max-w-md w-full">

        {/* Minimalist Crisp Emblem */}
        <div
          className="w-16 h-16 rounded-full bg-[#F4F8FD] border border-[#D4E2F4] text-[#0D2B52] flex items-center justify-center mb-6 animate-fade-up"
          style={{ animationDelay: '60ms' }}
        >
          <Scale size={26} strokeWidth={1.6} />
        </div>

        {/* Advocate Name */}
        <h2
          className={`${lang === 'en' ? 'font-serif' : 'font-gujarati leading-snug'} text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mb-1.5 animate-fade-up`}
          style={{ animationDelay: '150ms' }}
        >
          {lang === 'gu' ? "એડવોકેટ પારસકુમાર જે. કારેટીયા" : "Adv. Paraskumar J. Karetiya"}
        </h2>

        {/* Court Designation */}
        <p
          className="text-xs sm:text-sm font-medium text-slate-500 mb-7 animate-fade-up"
          style={{ animationDelay: '240ms' }}
        >
          {lang === 'gu' ? "ગુજરાત હાઈકોર્ટ • રાજકોટ ડિસ્ટ્રિક્ટ કોર્ટ" : "Gujarat High Court • Rajkot District Courts"}
        </p>

        {/* Precision Hairline Progress Bar */}
        <div className="w-48 sm:w-56 h-[1.5px] bg-slate-200 overflow-hidden mb-3">
          <div className="w-full h-full bg-[#0D2B52] animate-preloader-line" />
        </div>

        <span
          className="text-[11px] font-medium text-slate-400 tracking-widest uppercase animate-fade-up"
          style={{ animationDelay: '320ms' }}
        >
          {lang === 'gu' ? "સત્યમેવ જયતે" : "Satyameva Jayate"}
        </span>

      </div>
    </div>
  );
}
