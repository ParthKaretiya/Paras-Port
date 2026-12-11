import React, { useState } from 'react';
import { PhoneCall, Eye, Navigation, X, ArrowRight, Clock, ShieldCheck } from 'lucide-react';

export default function AboutSection({ profile, education, lang, onOpenConsultation }) {
  const [showOfficePhotoModal, setShowOfficePhotoModal] = useState(false);

  return (
    <section id="about" className="py-20 sm:py-28 bg-[#F8FAFC] border-b border-slate-200/80 overflow-x-clip scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Asymmetric 5:7 Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Sticky Column: Standing, Counsel Roster & Jurisdictions */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8 reveal-stagger" style={{ '--stagger-delay': '0ms' }}>
            <div>
              <div className="text-xs sm:text-sm font-semibold text-[#184478] mb-2">
                {lang === 'gu' ? 'પરિચય અને રાજકોટ ઓફિસ' : 'About & Rajkot Office'}
              </div>
              <h2 className={`${lang === 'en' ? 'font-serif leading-snug' : 'font-gujarati leading-[1.35]'} text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight`}>
                {lang === 'gu'
                  ? 'શૈક્ષણિક લાયકાત અને સમર્પિત કાનૂની સેવા'
                  : 'Academic Standing & Dedicated Representation'}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                {lang === 'gu'
                  ? "હરિવંદના કોલેજ, એ.એમ.પી. ગવર્મેન્ટ લો કોલેજ અને ભક્ત કવિ નરસિંહ મહેતા યુનિવર્સિટી સાથે કાનૂની ઉચ્ચ શિક્ષણનો ગૌરવવંતો પ્રવાસ."
                  : "Comprehensive legal education across Harivandana College, A.M.P. Govt. Law College, and Bhakta Kavi Narsinh Mehta University."}
              </p>
            </div>

            {/* Jurisdiction Summary */}
            <div className="p-5 rounded-xl bg-white border border-slate-200/90 shadow-2xs">
              <div className="flex items-start gap-3">
                <ShieldCheck size={19} className="text-[#0D2B52] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                    {lang === 'gu' ? "અદાલતી અધિકારક્ષેત્ર" : "Court Jurisdictions"}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {profile.jurisdiction}
                  </p>
                </div>
              </div>
            </div>

            {/* Practicing Counsel Roster */}
            <div className="bg-white rounded-xl border border-slate-200/90 divide-y divide-slate-100">
              <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-semibold text-[#184478]">
                    {lang === 'gu' ? "એડવોકેટ (ગુજરાત હાઈકોર્ટ)" : "Advocate, Gujarat High Court"}
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">
                    {lang === 'gu' ? "પારસકુમાર જે. કારેટીયા" : "Paraskumar J. Karetiya"}
                  </div>
                  <div className="text-xs text-slate-500">B.Com., LL.B., LL.M. (Running)</div>
                </div>
                <a
                  href="tel:9512938031"
                  className="px-3 py-2 rounded-lg bg-[#F4F8FD] hover:bg-[#E7F0FA] text-[#0D2B52] text-xs font-semibold flex items-center gap-1.5 transition-colors flex-shrink-0"
                >
                  <PhoneCall size={13} />
                  <span>95129 38031</span>
                </a>
              </div>

              <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-semibold text-slate-500">
                    {lang === 'gu' ? "સહયોગી એડવોકેટ" : "Associate Advocate"}
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">
                    {lang === 'gu' ? "પરેશ જે. બલદાણીયા" : "Paresh J. Baldaniya"}
                  </div>
                  <div className="text-xs text-slate-500">B.Com., LL.B.</div>
                </div>
                <a
                  href="tel:9737676067"
                  className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-colors flex-shrink-0"
                >
                  <PhoneCall size={13} />
                  <span>97376 76067</span>
                </a>
              </div>
            </div>

            {/* Office Hours & Visit CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <div className="flex items-start gap-2.5 text-xs text-slate-600">
                <Clock size={15} className="text-[#0D2B52] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-900">
                    {lang === 'gu' ? "ઓફિસ સમય: " : "Office Hours: "}
                  </span>
                  <span>{profile.hours}</span>
                </div>
              </div>
              <button
                onClick={() => onOpenConsultation('Office Visit')}
                className="btn-royal px-4 py-2.5 rounded-lg bg-[#0D2B52] hover:bg-[#184478] text-white font-semibold text-xs flex items-center justify-center gap-1.5 flex-shrink-0 group"
              >
                <span>{lang === 'gu' ? "મુલાકાત બુક કરો" : "Book Office Visit"}</span>
                <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* Right Scrolling Column: Office Photo + Academic Record */}
          <div className="lg:col-span-7 space-y-10">

            {/* Office Showcase */}
            <div className="reveal-stagger bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-[0_12px_36px_-18px_rgba(15,23,42,0.1)] group" style={{ '--stagger-delay': '100ms' }}>
              <div className="overflow-hidden bg-slate-100">
                <img
                  src="/office-board.jpg"
                  alt="Advocate Office Rajkot - Adv. Paraskumar J. Karetiya"
                  className="reveal-image w-full max-h-[380px] object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-semibold text-emerald-700">
                      {lang === 'gu' ? "રાજકોટ ઓફિસ • ખુલ્લું છે" : "Rajkot Office • Active Practice"}
                    </span>
                  </div>
                  <div className="text-sm sm:text-base font-bold text-slate-900">
                    {lang === 'gu' ? "ઓફિસ નં. ૧૨, નક્ષત્ર V, રાજ પેલેસ ચોક" : "Office No. 12, Nakshatra V, Raj Palace Chowk"}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {lang === 'gu' ? "સાધુ વાસવાણી રોડ, યોગી નગર, રાજકોટ - ૩૬૦૦૦૫" : "Sadhu Vasvani Rd, Yogi Nagar, Rajkot - 360005"}
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=Advocate+Paraskumar+Karetiya+Office+No+12+Nakshatra+V+Raj+Palace+Chowk+Sadhu+Vasvani+Rd+Yogi+Nagar+Rajkot+Gujarat+360005"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-royal px-3.5 py-2 rounded-lg bg-[#0D2B52] hover:bg-[#184478] text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Navigation size={12} />
                    <span>{lang === 'gu' ? "દિશા-નિર્દેશ" : "Directions"}</span>
                  </a>
                  <button
                    onClick={() => setShowOfficePhotoModal(true)}
                    className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <Eye size={13} />
                    <span>{lang === 'gu' ? "ફોટો જુઓ" : "View Photo"}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Clean Academic Qualifications Timeline */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-[0_12px_36px_-18px_rgba(15,23,42,0.06)] reveal-stagger" style={{ '--stagger-delay': '180ms' }}>
              <h3 className={`${lang === 'en' ? 'font-serif' : 'font-gujarati'} text-xl font-bold text-slate-900 mb-6 pb-3 border-b border-slate-100`}>
                {lang === 'gu' ? "શૈક્ષણિક લાયકાત (Degrees)" : "Academic Qualifications"}
              </h3>

              <div className="divide-y divide-slate-100">
                {education.map((item, idx) => (
                  <div
                    key={idx}
                    className="reveal-stagger py-5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                    style={{ '--stagger-delay': `${(idx + 2) * 80}ms` }}
                  >
                    <div className="sm:col-span-4">
                      <div className="text-xs font-bold text-[#184478]">{item.year}</div>
                      <div className="text-[11px] font-medium text-slate-500 mt-0.5">{item.status}</div>
                    </div>
                    <div className="sm:col-span-8">
                      <h4 className="text-base font-bold text-slate-900">{item.degree}</h4>
                      <div className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5">{item.institution}</div>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{item.highlight}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Modal for Full Office Signboard Image */}
      {showOfficePhotoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          onClick={() => setShowOfficePhotoModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full p-5 sm:p-6 shadow-2xl relative animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div className="text-sm font-bold text-slate-900">
                {lang === 'gu' ? "ઓફિસ બોર્ડ અને સેવાઓની વિગત" : "Official Office Board & Services"}
              </div>
              <button
                onClick={() => setShowOfficePhotoModal(false)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-y-auto rounded-xl border border-slate-200">
              <img
                src="/office-board.jpg"
                alt="Advocate Karetiya Office Board Full View"
                className="w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
