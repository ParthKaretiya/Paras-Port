import React from 'react';
import { PhoneCall, MessageCircle, MapPin, ArrowRight, Calendar } from 'lucide-react';

export default function HeroSection({ profile, lang, onOpenConsultation, customPhotoUrl, heroReady }) {
  const photoSrc = customPhotoUrl || '/paras-cutout.png';
  const exactDirectionsUrl = "https://www.google.com/maps/dir/?api=1&destination=Advocate+Paraskumar+Karetiya+Office+No+12+Nakshatra+V+Raj+Palace+Chowk+Sadhu+Vasvani+Rd+Yogi+Nagar+Rajkot+Gujarat+360005";

  return (
    <section
      id="home"
      className={`relative pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-14 bg-white border-b border-slate-200/80 overflow-hidden scroll-mt-20 ${
        heroReady ? 'hero-active' : ''
      }`}
    >
      {/* Subtle overhead ambient gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(13,43,82,0.055),transparent_58%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* LEFT EDITORIAL COLUMN */}
          <div className="lg:col-span-7 py-2 sm:py-6">

            {/* Court Standing Eyebrow */}
            <div
              className="hero-stagger inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#184478] mb-4"
              style={{ '--delay': '40ms' }}
            >
              <span className="w-6 h-[1.5px] bg-[#184478]" />
              <span>{profile.badgeText}</span>
            </div>

            {/* Clean Advocate Signature Line */}
            <div
              className="hero-stagger text-sm sm:text-base font-bold text-slate-800 mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1"
              style={{ '--delay': '90ms' }}
            >
              <span>{profile.name}</span>
              <span className="text-slate-300">•</span>
              <span className="font-medium text-slate-500 text-xs sm:text-sm">{profile.qualifications}</span>
            </div>

            {/* Primary Value Headline (Proper Gujarati & English Line Metrics) */}
            <h1
              className={`hero-stagger text-2xl sm:text-4xl lg:text-[2.75rem] font-bold text-slate-900 tracking-tight mb-5 ${
                lang === 'gu' ? 'leading-[1.38]' : 'font-serif leading-[1.18]'
              }`}
              style={{ '--delay': '150ms' }}
            >
              {profile.heroTaglineStart} {profile.heroTaglineEnd}
            </h1>

            {/* Editorial Summary */}
            <p
              className="hero-stagger text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mb-8"
              style={{ '--delay': '220ms' }}
            >
              {profile.heroSubtext}
            </p>

            {/* Decisive Action Row */}
            <div
              className="hero-stagger flex flex-wrap items-center gap-3 mb-9"
              style={{ '--delay': '290ms' }}
            >
              <button
                onClick={() => onOpenConsultation('Hero Section')}
                className="btn-royal w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#0D2B52] hover:bg-[#184478] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_12px_28px_-12px_rgba(13,43,82,0.55)]"
              >
                <Calendar size={16} />
                <span>{profile.ctaPrimary}</span>
              </button>

              <a
                href={`tel:${profile.phone}`}
                className="flex-1 sm:flex-none px-5 py-3.5 rounded-full bg-white hover:bg-slate-50 text-slate-900 font-semibold text-sm border border-slate-300 transition-all duration-200 hover:border-slate-400 active:scale-[0.985] flex items-center justify-center gap-2"
              >
                <PhoneCall size={15} className="text-[#0D2B52]" />
                <span>{profile.phone}</span>
              </a>

              <a
                href={`https://wa.me/919512938031?text=${encodeURIComponent(lang === 'gu' ? 'નમસ્તે એડવોકેટ પારસકુમાર, મારે કાનૂની સલાહ લેવી છે.' : 'Hello Adv. Paraskumar, I would like to consult with you.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none px-5 py-3.5 rounded-full bg-white hover:bg-emerald-50 text-emerald-700 font-semibold text-sm border border-slate-300 hover:border-emerald-300 transition-all duration-200 active:scale-[0.985] flex items-center justify-center gap-2"
              >
                <MessageCircle size={16} />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Verified Office Location & Directions */}
            <div
              className="hero-stagger pt-5 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600"
              style={{ '--delay': '350ms' }}
            >
              <div className="flex items-start sm:items-center gap-2 max-w-xl">
                <MapPin size={14} className="text-[#184478] flex-shrink-0 mt-0.5 sm:mt-0" />
                <span className="leading-relaxed">{profile.office}</span>
              </div>
              <a
                href={exactDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0D2B52] hover:text-[#184478] font-semibold inline-flex items-center gap-1 flex-shrink-0 group"
              >
                <span>{lang === 'gu' ? 'દિશા-નિર્દેશ' : 'Directions'}</span>
                <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* RIGHT SEAMLESS COURTROOM ARCH PORTRAIT COMPOSITION */}
          <div className="lg:col-span-5 flex flex-col items-center justify-end relative hero-portrait-stagger">
            <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[430px] pt-6 sm:pt-8 flex flex-col items-center">

              {/* Soft Architectural Arch Silhouette Backdrop (No dark clumsy rectangle) */}
              <div className="absolute inset-x-4 sm:inset-x-6 top-2 bottom-6 rounded-t-full bg-gradient-to-b from-[#E7EFF9] via-[#F2F6FC] to-white border-t border-x border-[#D7E4F3]/70 pointer-events-none" />

              {/* Seamless Cutout Portrait with Soft Bottom Feather into White Canvas */}
              <img
                src={photoSrc}
                alt={`${profile.name} - Advocate Gujarat High Court & Rajkot District Courts`}
                className="relative z-10 w-[88%] h-auto object-contain object-bottom transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.015] [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/paras-portrait-raw.jpg';
                }}
              />

              {/* Subtle Clean Signature Caption Underneath Feather */}
              <div className="relative z-20 -mt-3 text-center">
                <div className="text-xs font-semibold text-[#0D2B52] tracking-wide">
                  {lang === 'gu' ? 'સિવિલ • રેવન્યુ • ક્રિમીનલ • દસ્તાવેજ' : 'Civil • Revenue • Criminal • Documentation'}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {lang === 'gu' ? 'ઓફિસ નં. ૧૨, નક્ષત્ર V, રાજકોટ' : 'Office No. 12, Nakshatra V, Rajkot'}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
