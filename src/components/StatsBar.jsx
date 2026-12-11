import React from 'react';

export default function StatsBar({ stats, lang }) {
  return (
    <section className="bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:divide-x lg:divide-slate-200">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`reveal-stagger ${idx > 0 ? 'lg:pl-8' : ''}`}
              style={{ '--stagger-delay': `${idx * 75}ms` }}
            >
              <div className={`${lang === 'en' ? 'font-serif' : 'font-gujarati'} text-lg sm:text-2xl font-bold text-[#0D2B52] tracking-tight leading-snug`}>
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-900 mt-1">
                {stat.label}
              </div>
              <div className="text-xs text-slate-500 mt-0.5 leading-snug">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
