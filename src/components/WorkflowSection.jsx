import React from 'react';

export default function WorkflowSection({ workflow, lang }) {
  return (
    <section id="workflow" className="py-20 sm:py-28 bg-[#0B2344] text-white overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-2xl mb-14 sm:mb-16 reveal-stagger" style={{ '--stagger-delay': '0ms' }}>
          <div className="text-xs sm:text-sm font-semibold text-blue-200/90 mb-2">
            {lang === 'gu' ? 'અમારી કાર્યપદ્ધતિ' : 'Our Approach'}
          </div>
          <h2 className={`${lang === 'en' ? 'font-serif leading-snug' : 'font-gujarati leading-[1.35]'} text-2xl sm:text-4xl font-bold text-white tracking-tight`}>
            {lang === 'gu'
              ? 'તમારા કેસનું પગલાવાર કાનૂની સંચાલન'
              : 'How We Handle Your Legal Matter'}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
            {lang === 'gu'
              ? "દસ્તાવેજોની ઊંડાણપૂર્વક ચકાસણીથી લઈને અદાલતમાં મજબૂત દલીલ સુધીની પારદર્શક અને ન્યાયી પદ્ધતિ."
              : "A clear, confidential four-step process ensuring thorough document preparation and effective courtroom representation."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {workflow.map((item, idx) => (
            <div
              key={item.step}
              className="reveal-stagger group pt-6 border-t border-white/20 hover:border-white/60 transition-colors duration-300"
              style={{ '--stagger-delay': `${(idx + 1) * 90}ms` }}
            >
              <div className="font-serif text-3xl sm:text-4xl font-semibold text-blue-200/80 group-hover:text-white transition-colors mb-4">
                {item.step}
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2.5 leading-snug">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
