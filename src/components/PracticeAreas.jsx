import React, { useState, useEffect } from 'react';
import {
  Scale, FileText, FileCheck, PenTool, Landmark, Shield,
  ShieldAlert, ArrowUpRight, UserMinus, Layers, Briefcase,
  Building, FileSpreadsheet, Mail, HeartHandshake, Users,
  UserX, FileBadge, Send, DollarSign, Search, X, ArrowRight, ChevronRight, PhoneCall, MessageCircle
} from 'lucide-react';

const iconMap = {
  Scale, FileText, FileCheck, PenTool, Landmark, Shield,
  ShieldAlert, ArrowUpRight, UserMinus, Layers, Briefcase,
  Building, FileSpreadsheet, Mail, HeartHandshake, Users,
  UserX, FileBadge, Send, DollarSign
};

export default function PracticeAreas({ services, lang, onOpenConsultation }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeId, setActiveId] = useState(services[0]?.id || 'davo');
  const [mobileOpenId, setMobileOpenId] = useState(services[0]?.id || 'davo');

  const categories = lang === 'gu'
    ? ['બધા (All)', 'સિવિલ', 'રેવન્યુ', 'દસ્તાવેજ', 'ક્રિમીનલ', 'કૌટુંબિક']
    : ['All', 'Civil', 'Revenue', 'Documentation', 'Criminal', 'Family'];

  const filteredServices = services.filter((item) => {
    const catMatch =
      selectedCategory === 'All' ||
      selectedCategory === 'બધા (All)' ||
      (selectedCategory === 'સિવિલ' && (item.category === 'સિવિલ' || item.category === 'Civil' || item.category === 'Litigation' || item.category === 'કાનૂની લડત')) ||
      (selectedCategory === 'Civil' && (item.category === 'Civil' || item.category === 'સિવિલ' || item.category === 'Litigation' || item.category === 'કાનૂની લડત')) ||
      (selectedCategory === 'રેવન્યુ' && (item.category === 'રેવન્યુ' || item.category === 'Revenue')) ||
      (selectedCategory === 'Revenue' && (item.category === 'Revenue' || item.category === 'રેવન્યુ')) ||
      (selectedCategory === 'દસ્તાવેજ' && (item.category === 'દસ્તાવેજ' || item.category === 'Documentation')) ||
      (selectedCategory === 'Documentation' && (item.category === 'Documentation' || item.category === 'દસ્તાવેજ')) ||
      (selectedCategory === 'ક્રિમીનલ' && (item.category === 'ક્રિમીનલ' || item.category === 'Criminal')) ||
      (selectedCategory === 'Criminal' && (item.category === 'Criminal' || item.category === 'ક્રિમીનલ')) ||
      (selectedCategory === 'કૌટુંબિક' && (item.category === 'કૌટુંબિક' || item.category === 'Family')) ||
      (selectedCategory === 'Family' && (item.category === 'Family' || item.category === 'કૌટુંબિક')) ||
      item.category === selectedCategory;

    const q = searchQuery.toLowerCase().trim();
    if (!q) return catMatch;

    const textMatch =
      item.title.toLowerCase().includes(q) ||
      (item.nameGujarati && item.nameGujarati.toLowerCase().includes(q)) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);

    return catMatch && textMatch;
  });

  // Ensure active spotlight item stays valid when filtering
  useEffect(() => {
    if (filteredServices.length > 0 && !filteredServices.some((s) => s.id === activeId)) {
      setActiveId(filteredServices[0].id);
    }
  }, [filteredServices, activeId]);

  const activeService =
    filteredServices.find((s) => s.id === activeId) ||
    filteredServices[0] ||
    services[0];

  const ActiveIcon = activeService ? (iconMap[activeService.icon] || Scale) : Scale;

  return (
    <section id="services" className="py-20 sm:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10 reveal-stagger" style={{ '--stagger-delay': '0ms' }}>
          <div className="max-w-2xl">
            <div className="text-xs sm:text-sm font-semibold text-[#184478] mb-2">
              {lang === 'gu' ? 'કાનૂની સેવાઓ' : 'Practice Areas'}
            </div>
            <h2 className={`${lang === 'en' ? 'font-serif leading-snug' : 'font-gujarati leading-[1.35]'} text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight`}>
              {lang === 'gu'
                ? 'સિવિલ, રેવન્યુ, ક્રિમીનલ અને તમામ કાનૂની સેવાઓ'
                : 'Civil, Revenue, Criminal & Documentation Services'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
              {lang === 'gu'
                ? "ગુજરાત હાઈકોર્ટ, રાજકોટ ડિસ્ટ્રિક્ટ કોર્ટ અને રેવન્યુ અદાલતોમાં ૨૦+ કાનૂની સેવાઓ અને દસ્તાવેજી કામગીરી."
                : "Select any legal domain below to review our scope of representation and consultation options."}
            </p>
          </div>

          <div className="w-full lg:w-80 flex-shrink-0 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder={lang === 'gu' ? "સેવા શોધો (દા.ત. વારસાઈ, સાટાખત)..." : "Search service (e.g. Agreement, Bail)..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-8 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-900 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D2B52]/15 focus:border-[#0D2B52]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 active:scale-[0.97] ${
                    isSelected
                      ? 'bg-[#0D2B52] text-white shadow-xs'
                      : 'bg-[#F8FAFC] text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/80'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-medium text-slate-500">
            {lang === 'gu'
              ? `${filteredServices.length} સેવાઓ ઉપલબ્ધ`
              : `${filteredServices.length} Practice Areas`}
          </span>
        </div>

        {/* Interactive Directory */}
        {filteredServices.length > 0 ? (
          <>
            {/* DESKTOP MASTER-DETAIL DIRECTORY (lg+) */}
            <div className="hidden lg:grid grid-cols-12 gap-10 items-start reveal-stagger" style={{ '--stagger-delay': '80ms' }}>

              {/* Left Master List */}
              <div className="lg:col-span-6 divide-y divide-slate-200/80 border-y border-slate-200/80">
                {filteredServices.map((item) => {
                  const IconComp = iconMap[item.icon] || Scale;
                  const isActive = activeService?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      onMouseEnter={() => setActiveId(item.id)}
                      className={`w-full text-left py-4 px-4 flex items-center justify-between gap-4 transition-all duration-200 border-l-[3px] ${
                        isActive
                          ? 'bg-[#F4F8FD] border-l-[#0D2B52]'
                          : 'bg-white border-l-transparent hover:bg-slate-50/80'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <IconComp
                          size={18}
                          className={`flex-shrink-0 transition-colors ${
                            isActive ? 'text-[#0D2B52]' : 'text-slate-400'
                          }`}
                        />
                        <div className="min-w-0">
                          <div className={`text-sm font-bold truncate transition-colors ${
                            isActive ? 'text-[#0D2B52]' : 'text-slate-800'
                          }`}>
                            {item.title}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {item.category}
                            {lang === 'en' && item.nameGujarati ? ` • ${item.nameGujarati}` : ''}
                          </div>
                        </div>
                      </div>

                      <ChevronRight
                        size={16}
                        className={`flex-shrink-0 transition-transform duration-200 ${
                          isActive ? 'text-[#0D2B52] translate-x-0.5' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Sticky Elevated Spotlight Panel */}
              <div className="lg:col-span-6 lg:sticky lg:top-24 self-start">
                {activeService && (
                  <div
                    key={activeService.id}
                    className="animate-panel-switch rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-8 sm:p-10 shadow-[0_24px_60px_-24px_rgba(13,43,82,0.12)]"
                  >
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#0D2B52] text-white flex items-center justify-center shadow-xs">
                        <ActiveIcon size={22} />
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white text-[#0D2B52] border border-slate-200">
                        {activeService.category}
                      </span>
                    </div>

                    {lang === 'en' && activeService.nameGujarati && (
                      <div className="text-xs font-semibold text-[#184478] mb-1.5">
                        {activeService.nameGujarati}
                      </div>
                    )}

                    <h3 className={`${lang === 'en' ? 'font-serif' : 'font-gujarati leading-snug'} text-2xl sm:text-3xl font-bold text-slate-900 mb-4`}>
                      {activeService.title}
                    </h3>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
                      {activeService.description}
                    </p>

                    <div className="p-4 rounded-xl bg-white border border-slate-200/80 mb-8 text-xs text-slate-600 leading-relaxed">
                      <span className="font-bold text-slate-900 block mb-1">
                        {lang === 'gu' ? 'કાર્યક્ષેત્ર અને અદાલતો:' : 'Forums & Representation:'}
                      </span>
                      {lang === 'gu'
                        ? 'ગુજરાત હાઈકોર્ટ, રાજકોટ જિલ્લા & સેશન્સ કોર્ટ, ફેમિલી કોર્ટ, મામલતદાર, કલેક્ટર, SSRD તથા સબ-રજીસ્ટ્રાર કચેરી.'
                        : 'Gujarat High Court, Rajkot District & Sessions Courts, Revenue Tribunals (Mamlatdar, Collector, SSRD), and Sub-Registrar Offices.'}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => onOpenConsultation(`Legal Service: ${activeService.title}`)}
                        className="btn-royal flex-1 py-3.5 px-6 rounded-lg bg-[#0D2B52] hover:bg-[#184478] text-white font-semibold text-sm flex items-center justify-center gap-2 group"
                      >
                        <span>{lang === 'gu' ? "આ બાબતે સલાહ મેળવો" : "Consult on This Matter"}</span>
                        <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>

                      <a
                        href="tel:+919512938031"
                        className="p-3.5 rounded-lg bg-white hover:bg-slate-100 text-[#0D2B52] border border-slate-200 transition-colors"
                        title="Call +91 95129 38031"
                      >
                        <PhoneCall size={17} />
                      </a>

                      <a
                        href={`https://wa.me/919512938031?text=${encodeURIComponent(lang === 'gu' ? `નમસ્તે એડવોકેટ પારસકુમાર, મારે "${activeService.title}" બાબતે કાનૂની સલાહ લેવી છે.` : `Hello Adv. Paraskumar, I need consultation regarding ${activeService.title}.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition-colors"
                        title="WhatsApp"
                      >
                        <MessageCircle size={17} />
                      </a>
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* MOBILE CLEAN ACCORDION DIRECTORY (< lg) */}
            <div className="lg:hidden divide-y divide-slate-200 border-y border-slate-200">
              {filteredServices.map((item) => {
                const IconComp = iconMap[item.icon] || Scale;
                const isOpen = mobileOpenId === item.id;
                return (
                  <div key={item.id} className="py-4">
                    <button
                      type="button"
                      onClick={() => setMobileOpenId(isOpen ? '' : item.id)}
                      className="w-full flex items-center justify-between gap-3 text-left"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <IconComp size={17} className={isOpen ? 'text-[#0D2B52]' : 'text-slate-400'} />
                        <div className="min-w-0">
                          <div className={`text-sm font-bold truncate ${isOpen ? 'text-[#0D2B52]' : 'text-slate-900'}`}>
                            {item.title}
                          </div>
                          <div className="text-[11px] text-slate-500">{item.category}</div>
                        </div>
                      </div>
                      <ChevronRight
                        size={16}
                        className={`flex-shrink-0 text-slate-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-90 text-[#0D2B52]' : ''
                        }`}
                      />
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pt-3 pl-7 space-y-3">
                          <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                          <button
                            onClick={() => onOpenConsultation(`Legal Service: ${item.title}`)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D2B52] hover:underline"
                          >
                            <span>{lang === 'gu' ? "આ બાબતે સલાહ મેળવો" : "Consult on this matter"}</span>
                            <ArrowRight size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <div className="text-center py-12 bg-[#F8FAFC] rounded-xl border border-slate-200">
            <p className="text-slate-500 text-sm">
              {lang === 'gu'
                ? "કોઈ સેવા મળી નથી. કૃપા કરીને અન્ય કીવર્ડથી શોધો."
                : "No matching legal services found. Please try a different search keyword."}
            </p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="mt-3 px-4 py-2 rounded-lg bg-[#0D2B52] text-white text-xs font-semibold"
            >
              {lang === 'gu' ? "તમામ સેવાઓ ફરી જુઓ" : "Reset Filters"}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
