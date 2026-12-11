import React, { useState, useEffect } from 'react';
import { Scale } from 'lucide-react';

export default function DisclaimerModal({ lang, setLang, readyToAnimate, onAcknowledge }) {
  const [accepted, setAccepted] = useState(() => {
    try {
      return sessionStorage.getItem('bci_disclaimer_accepted') === 'true';
    } catch {
      return false;
    }
  });
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!accepted) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      if (onAcknowledge) onAcknowledge();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [accepted, onAcknowledge]);

  const handleAcknowledge = () => {
    setClosing(true);
    try {
      sessionStorage.setItem('bci_disclaimer_accepted', 'true');
    } catch {
      // Ignore storage access errors
    }
    setTimeout(() => {
      setAccepted(true);
    }, 300);
  };

  if (accepted) return null;

  return (
    <div
      className={`fixed inset-0 z-[90] flex items-center justify-center p-4 transition-all duration-300 ease-out ${
        closing
          ? 'bg-slate-950/0 backdrop-blur-none opacity-0 pointer-events-none'
          : 'bg-slate-950/45 backdrop-blur-md opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bci-disclaimer-title"
    >
      <div
        className={`bg-white rounded-2xl max-w-xl w-full p-6 sm:p-10 shadow-[0_25px_70px_-15px_rgba(15,23,42,0.28)] border border-slate-200/80 relative transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          closing
            ? 'opacity-0 scale-[0.97] translate-y-2'
            : readyToAnimate
              ? 'animate-modal-enter'
              : 'opacity-0'
        }`}
      >
        <div className="flex justify-end mb-2">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'gu' : 'en')}
            className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 hover:bg-slate-200/80 text-slate-700 transition-colors"
          >
            {lang === 'en' ? 'ગુજરાતીમાં વાંચો' : 'Read in English'}
          </button>
        </div>

        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-12 h-12 rounded-full bg-[#F4F8FD] border border-[#D4E2F4] text-[#0D2B52] flex items-center justify-center mb-4">
            <Scale size={20} strokeWidth={1.75} />
          </div>
          <h2
            id="bci-disclaimer-title"
            className={`${lang === 'en' ? 'font-serif' : 'font-gujarati leading-snug'} text-xl sm:text-2xl font-bold text-slate-900 tracking-tight`}
          >
            {lang === 'gu' ? 'કાનૂની અસ્વીકરણ (Legal Disclaimer)' : 'Legal Disclaimer'}
          </h2>
          <p className="text-xs font-medium text-[#184478] mt-1.5">
            {lang === 'gu'
              ? 'બાર કાઉન્સિલ ઓફ ઈન્ડિયા (Bar Council of India) નિયમ-૩૬ અનુસાર'
              : 'Pursuant to Bar Council of India Rules'}
          </p>
        </div>

        <div className="max-h-[42vh] overflow-y-auto pr-1 text-xs sm:text-sm text-slate-600 leading-relaxed space-y-3.5 text-center sm:text-left">
          {lang === 'gu' ? (
            <>
              <p>
                બાર કાઉન્સિલ ઓફ ઈન્ડિયાના નિયમો અનુસાર એડવોકેટ્સને કોઈપણ સ્વરૂપમાં જાહેરાત કરવાની કે અસીલોને આમંત્રિત કરવાની મનાઈ છે. આ વેબસાઇટની મુલાકાત લઈને તમે સ્વીકારો છો અને પુષ્ટિ કરો છો કે તમે <strong className="text-slate-900">એડવોકેટ પારસકુમાર જે. કારેટીયા</strong> વિશે માહિતી તમારી પોતાની ઈચ્છાથી મેળવી રહ્યા છો અને અમારા તરફથી કોઈપણ પ્રકારની જાહેરાત, પ્રલોભન કે કામની માંગણી કરવામાં આવી નથી.
              </p>
              <p>
                આ વેબસાઇટ પર આપેલી તમામ વિગતો માત્ર સામાન્ય માહિતીના હેતુ માટે છે અને તેને જાહેરાત કે કાનૂની સલાહ તરીકે ગણવી નહીં. આ વેબસાઇટ જોવાથી વકીલ-અસીલનો કોઈ કાનૂની સંબંધ સ્થાપિત થતો નથી, અને અહીંની માહિતીના આધારે લેવામાં આવેલા કોઈપણ પગલાના પરિણામો માટે એડવોકેટ જવાબદાર રહેશે નહીં.
              </p>
              <p className="font-semibold text-slate-800 text-center pt-1">
                આ વેબસાઇટ પરની સામગ્રી એડવોકેટ પારસકુમાર જે. કારેટીયાની બૌદ્ધિક સંપદા છે.
              </p>
            </>
          ) : (
            <>
              <p>
                The Bar Council of India does not permit advertisement or solicitation by advocates in any form or manner. By accessing this website, you acknowledge and confirm that you are seeking information relating to <strong className="text-slate-900">Adv. Paraskumar J. Karetiya</strong> of your own accord and that there has been no form of solicitation, advertisement, or inducement by me or my office.
              </p>
              <p>
                The content of this website is for informational purposes only and should not be interpreted as soliciting or advertisement. No material or information provided here should be construed as legal advice, nor does viewing this portal create an advocate–client relationship. I shall not be liable for consequences of any action taken by relying on the material or information provided on this website.
              </p>
              <p className="font-semibold text-slate-800 text-center pt-1">
                The contents of this website are the intellectual property of Adv. Paraskumar J. Karetiya.
              </p>
            </>
          )}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={handleAcknowledge}
            className="btn-royal w-full sm:w-auto px-8 py-3 rounded-lg bg-[#0D2B52] hover:bg-[#184478] text-white font-semibold text-xs sm:text-sm tracking-wide shadow-sm"
          >
            {lang === 'gu'
              ? 'હું સંમત છું અને વેબસાઇટમાં પ્રવેશ કરું છું'
              : 'I Acknowledge & Enter Portal'}
          </button>
        </div>
      </div>
    </div>
  );
}
