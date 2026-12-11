import React, { useState } from 'react';
import { ChevronDown, PhoneCall, ArrowRight } from 'lucide-react';

export default function FAQSection({ lang, onOpenConsultation }) {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = {
    gu: [
      {
        q: "રાજકોટમાં ઓફિસ ક્યાં આવેલી છે અને મુલાકાતનો સમય શું છે?",
        a: "અમારી ઓફિસ રાજકોટ ખાતે 'ઓફિસ નં. ૧૨, નક્ષત્ર V, રાજ પેલેસ ચોક, સાધુ વાસવાણી રોડ, યોગી નગર, રાજકોટ - ૩૬૦૦૦૫' પર આવેલી છે. સોમવાર થી શનિવાર સવારે ૯:૦૦ થી રાત્રે ૮:૩૦ સુધી રૂબરૂ મળી શકાય છે. રવિવારે પૂર્વ મુલાકાત (Appointment) અનુસાર સમય ફાળવવામાં આવે છે."
      },
      {
        q: "એડવોકેટ પારસકુમાર કારેટીયા કઈ કઈ અદાલતોમાં કેસો ચલાવે છે?",
        a: "એડવોકેટ પારસકુમાર જે. કારેટીયા ગુજરાત હાઈકોર્ટ તેમજ રાજકોટ જિલ્લા અને સેશન્સ કોર્ટ, મેજિસ્ટ્રેટ કોર્ટ, ફેમિલી કોર્ટ અને તમામ રેવન્યુ અદાલતો (મામલતદાર કોર્ટ, પ્રાંત અધિકારી, કલેક્ટર કચેરી અને SSRD અમદાવાદ) માં સચોટ કાનૂની રજૂઆત કરે છે."
      },
      {
        q: "દસ્તાવેજ, સાટાખત અને મિલકત ટાઇટલ વેરિફિકેશનમાં કેવી સેવા મળે છે?",
        a: "જમીન, મકાન કે પ્લોટ ખરીદતા પહેલા ૭/૧૨ અને હક્કપત્રક સર્ચ, ટાઈટલ ક્લિયર સર્ચ રિપોર્ટ, સાટાખત (Agreement to Sale), કાયદેસર રજીસ્ટર્ડ દસ્તાવેજ (Sale Deed), વારસાઈ નોંધ, હક્ક કમી, વહેંચણી કરાર અને મોર્ગેજ ડીડનું ભૂલરહિત ડ્રાફ્ટિંગ અને સબ-રજીસ્ટ્રાર કચેરીએ નોંધણી કરાવી આપવામાં આવે છે."
      },
      {
        q: "કાનૂની સલાહ કે મુલાકાત માટે કેવી રીતે સંપર્ક કરવો?",
        a: "તમે સીધા ફોન કોલ અથવા વોટ્સએપ દ્વારા Mo. +91 95129 38031 (એડવોકેટ પારસકુમાર) અથવા Mo. +91 97376 76067 (એસોસિયેટ એડવોકેટ પરેશ બલદાણીયા) નો સંપર્ક કરી શકો છો. તેમજ વેબસાઇટ પર 'મુલાકાત બુક કરો' ફોર્મ ભરીને પણ ઓનલાઇન અપોઇન્ટમેન્ટ મેળવી શકો છો."
      },
      {
        q: "ચેક રિટર્ન (કલમ ૧૩૮) કે નોટીસ મોકલવા બાબતે શું પ્રોસેસ હોય છે?",
        a: "ચેક બાઉન્સ થયાની જાણ બેંક મેમો મળ્યાના ૩૦ દિવસમાં સામેવાળા પક્ષકારને ૧૫ દિવસની કાનૂની ડિમાન્ડ નોટીસ મોકલવાની રહે છે. મુદત પૂરી થયા બાદ રાજકોટ કોર્ટમાં કલમ ૧૩૮ હેઠળ ફોજદારી કેસ દાખલ કરી નાણાંની વસૂલાત અને ન્યાયિક કાર્યવાહી કરવામાં આવે છે."
      },
      {
        q: "પરિવાર અને લગ્ન વિષયક કાનૂની પ્રશ્નોમાં કેવી મદદ મળે છે?",
        a: "હિન્દુ મેરેજ એક્ટ અને સ્પેશિયલ મેરેજ એક્ટ અન્વયે રજીસ્ટર્ડ લગ્ન નોંધણી (Marriage Registration Certificate), ભરણપોષણ અરજી (કલમ ૧૨૫), આપસી સમજૂતીથી છૂટાછેડા (Mutual Consent Divorce) તેમજ કોર્ટમાં સંપૂર્ણ ગોપનીયતા સાથે ન્યાયિક માર્ગદર્શન આપવામાં આવે છે."
      }
    ],
    en: [
      {
        q: "Where is Adv. Paraskumar Karetiya's office located and what are the working hours?",
        a: "Our office is located at Advocate Paraskumar Karetiya, Office No.12, Nakshatra V, Raj Palace Chowk, Sadhu Vasvani Rd, Yogi Nagar, Rajkot, Gujarat 360005. Working hours are Monday to Saturday from 9:00 AM to 8:30 PM. Sunday consultations are available by prior appointment."
      },
      {
        q: "Which courts and tribunals does Adv. Paraskumar Karetiya practice in?",
        a: "Adv. Paraskumar J. Karetiya regularly represents clients before the Gujarat High Court (Ahmedabad), Rajkot District & Sessions Courts, Family Courts, Commercial Courts, and Revenue Tribunals including Mamlatdar, Sub-Divisional Magistrate / Prant Officer, Collector, and SSRD."
      },
      {
        q: "What property and documentation services are provided?",
        a: "Complete title search verification, 30-year search reports, drafting and registration of Agreement to Sale (Satakhat), Sale Deeds (Dastavej), Succession/Pedigree records (Varsai), Relinquishment Deeds (Hakka Kami), Partition Deeds (Vahenchni), and Mortgages at the Sub-Registrar office."
      },
      {
        q: "How can I schedule a consultation or case assessment?",
        a: "You can call or WhatsApp directly at +91 95129 38031 (Adv. Paraskumar Karetiya) or +91 97376 76067 (Associate Adv. Paresh Baldaniya). You can also click 'Schedule a Consultation' to send your inquiry directly to paraskaretiya66@gmail.com."
      },
      {
        q: "What is the procedure for Cheque Bounce cases under Section 138 NI Act?",
        a: "Within 30 days of receiving the bank memo of dishonour, a statutory 15-day legal demand notice must be served to the drawer. If payment is unpaid, a criminal complaint is filed before the competent Judicial Magistrate Court in Rajkot to recover the dues."
      },
      {
        q: "Do you handle Family Law, Court Marriage, and Mutual Divorce?",
        a: "Yes, we handle statutory Court Marriage registration under the Hindu Marriage Act and Special Marriage Act, Section 125 CrPC maintenance petitions, and Mutual Consent Divorce proceedings with strict client confidentiality."
      }
    ]
  };

  const list = faqs[lang] || faqs.en;

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          {/* Left Sticky Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 reveal-stagger" style={{ '--stagger-delay': '0ms' }}>
            <div className="text-xs sm:text-sm font-semibold text-[#184478] mb-2">
              {lang === 'gu' ? 'સામાન્ય પ્રશ્નોત્તરી' : 'Frequently Asked Questions'}
            </div>
            <h2 className={`${lang === 'en' ? 'font-serif leading-snug' : 'font-gujarati leading-[1.35]'} text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3`}>
              {lang === 'gu' ? "તમારા કાનૂની પ્રશ્નોના સરળ જવાબો" : "Clear Answers to Common Questions"}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              {lang === 'gu'
                ? "રાજકોટ અને ગુજરાત હાઈકોર્ટમાં કાનૂની સેવાઓ, ઓફિસ મુલાકાત અને કોર્ટ કાર્યવાહી વિશે વારંવાર પૂછાતા પ્રશ્નો."
                : "Helpful details regarding Rajkot office visits, court proceedings, and property documentation."}
            </p>

            <div className="p-5 rounded-xl bg-[#F4F8FD] border border-[#E2ECF7]">
              <h3 className="text-sm font-bold text-slate-900 mb-1">
                {lang === 'gu' ? "અન્ય કોઈ પ્રશ્ન છે?" : "Have a Specific Question?"}
              </h3>
              <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                {lang === 'gu'
                  ? "અમારી રાજકોટ ઓફિસનો સીધો સંપર્ક કરો અથવા મુલાકાત બુક કરો."
                  : "Contact our Rajkot office directly or book a confidential consultation."}
              </p>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => onOpenConsultation('FAQ Section')}
                  className="btn-royal w-full py-2.5 px-4 rounded-lg bg-[#0D2B52] hover:bg-[#184478] text-white font-semibold text-xs flex items-center justify-center gap-1.5 group"
                >
                  <span>{lang === 'gu' ? "સલાહ મેળવો" : "Get Legal Advice"}</span>
                  <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
                <a
                  href="tel:+919512938031"
                  className="w-full py-2.5 px-4 rounded-lg bg-white hover:bg-slate-50 text-slate-900 font-semibold text-xs border border-slate-300 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <PhoneCall size={13} className="text-[#184478]" />
                  <span>+91 95129 38031</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Smooth Fluid CSS Grid Accordion */}
          <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
            {list.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="py-5 reveal-stagger"
                  style={{ '--stagger-delay': `${idx * 55}ms` }}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between text-left gap-4 group"
                    aria-expanded={isOpen}
                  >
                    <span className={`font-semibold text-sm sm:text-base leading-snug transition-colors duration-200 ${
                      isOpen ? 'text-[#184478]' : 'text-slate-900 group-hover:text-[#184478]'
                    }`}>
                      {item.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`flex-shrink-0 text-slate-400 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'rotate-180 text-[#184478]' : ''
                      }`}
                    />
                  </button>

                  {/* Smooth CSS Grid Row Collapse/Expand */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-3 pr-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
