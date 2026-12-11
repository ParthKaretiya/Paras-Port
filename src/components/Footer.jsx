import React from 'react';
import { ArrowUp, PhoneCall, MapPin, Scale } from 'lucide-react';

export default function Footer({ profile, lang }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#07162B] text-slate-300 pt-14 pb-10 border-t border-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">

          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-white/10 text-white flex items-center justify-center">
                <Scale size={18} />
              </div>
              <div>
                <div className="text-lg sm:text-xl text-white font-bold tracking-tight">
                  {profile.name}
                </div>
                <div className="text-xs text-blue-200 font-medium">
                  {profile.qualifications}
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-300/85 leading-relaxed max-w-sm">
              {lang === 'gu'
                ? "ગુજરાત હાઈકોર્ટ તેમજ રાજકોટ અદાલતોમાં સિવિલ, રેવન્યુ, ક્રિમીનલ અને તમામ પ્રકારના દસ્તાવેજી કામકાજ માટે વિશ્વસનીય કાનૂની સેવાઓ."
                : "Trusted legal counsel for Civil, Revenue, Criminal, and documentation matters across Gujarat High Court and Rajkot District Courts."}
            </p>

            <div className="text-xs text-slate-300 space-y-2 pt-1">
              <div className="flex items-start gap-2">
                <MapPin size={15} className="text-blue-300 flex-shrink-0 mt-0.5" />
                <span className="leading-snug">{profile.office}</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall size={14} className="text-blue-300 flex-shrink-0" />
                <span>{profile.phone} | {profile.phoneSecondary}</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-bold text-white">
              {lang === 'gu' ? "નેવિગેશન" : "Quick Links"}
            </h4>
            <ul className="space-y-2 text-xs text-slate-300/80">
              <li><a href="#home" className="hover:text-white transition-colors">{lang === 'gu' ? "હોમ" : "Home"}</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">{lang === 'gu' ? "પરિચય & ડિગ્રી" : "About & Degrees"}</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">{lang === 'gu' ? "કાનૂની સેવાઓ" : "Practice Areas"}</a></li>
              <li><a href="#workflow" className="hover:text-white transition-colors">{lang === 'gu' ? "કાર્યપદ્ધતિ" : "Our Approach"}</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">{lang === 'gu' ? "ઓફિસ & સંપર્ક" : "Office & Contact"}</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-bold text-white">
              {lang === 'gu' ? "મુખ્ય કાનૂની સેવાઓ" : "Core Practice Areas"}
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-300/80">
              <span>વારસાઈ & રેવન્યુ</span>
              <span>સાટાખત & દસ્તાવેજ</span>
              <span>સિવિલ દાવો & સ્ટે ઓર્ડર</span>
              <span>ક્રિમીનલ કેસ & જામીન</span>
              <span>હક્ક કમી & વહેંચણી</span>
              <span>ભરણપોષણ & લગ્ન નોંધણી</span>
              <span>ભાડા કરાર & મોર્ગેજ</span>
              <span>ચેક રીટર્ન (કલમ ૧૩૮)</span>
            </div>
          </div>

        </div>

        {/* Mandatory Bar Council of India Compliance Disclaimer */}
        <div className="py-7 border-b border-white/10 text-[11px] text-slate-300/75 leading-relaxed">
          <p className="font-semibold text-slate-200 mb-1">
            {lang === 'gu' ? "કાનૂની સૂચના અને બાર કાઉન્સિલ ડિસ્ક્લેમર:" : "Legal Notice & Bar Council of India Disclaimer:"}
          </p>
          <p>
            {lang === 'gu'
              ? "બાર કાઉન્સિલ ઓફ ઈન્ડિયાના નિયમો અનુસાર એડવોકેટ્સને કોઈપણ પ્રકારની જાહેરાત કરવાની મનાઈ છે. આ વેબસાઈટ માત્ર સામાન્ય માહિતી અને પરિચય આપવા માટે છે અને તેનો ઉપયોગ કાનૂની સલાહ તરીકે કરવો નહીં. મુલાકાતી સ્વેચ્છાએ માહિતી મેળવવા માટે આ પોર્ટલ જોઈ રહ્યા છે."
              : "As per the rules of the Bar Council of India, advocates are strictly prohibited from soliciting work or advertising. This website is purely intended to provide general factual information regarding the academic credentials and practice areas of Adv. Paraskumar J. Karetiya. The content herein does not constitute legal advice."}
          </p>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div>
            © {new Date().getFullYear()} {profile.name}. Gujarat High Court & Rajkot District Courts.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
          >
            <span>{lang === 'gu' ? "ટોચ પર જાઓ" : "Back to Top"}</span>
            <ArrowUp size={14} />
          </button>
        </div>

      </div>
    </footer>
  );
}
