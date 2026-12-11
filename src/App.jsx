import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsBar from './components/StatsBar';
import AboutSection from './components/AboutSection';
import PracticeAreas from './components/PracticeAreas';
import WorkflowSection from './components/WorkflowSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import AdvocatePreloader from './components/AdvocatePreloader';
import DisclaimerModal from './components/DisclaimerModal';
import { portfolioData } from './data/portfolioData';
import { MessageCircle, ChevronUp } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState('gu');

  const activeProfile = portfolioData.profile[lang];
  const activeEducation = portfolioData.education[lang];
  const activeStats = portfolioData.stats[lang];
  const activeServices = portfolioData.services[lang];
  const activeWorkflow = portfolioData.workflow[lang];
  const activeNavLinks = portfolioData.nav[lang];

  const [customPhotoUrl] = useState(null);
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [modalTopic, setModalTopic] = useState('');
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  // Coordinated loading choreography states
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(() => {
    try {
      return sessionStorage.getItem('bci_disclaimer_accepted') === 'true';
    } catch {
      return false;
    }
  });

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const handleDisclaimerAcknowledge = useCallback(() => {
    setDisclaimerAccepted(true);
  }, []);

  const heroReady = preloaderDone && disclaimerAccepted;

  useEffect(() => {
    if (lang === 'gu') {
      document.documentElement.lang = 'gu';
      document.title = "એડવોકેટ પારસકુમાર જે. કારેટીયા | ગુજરાત હાઈકોર્ટ & રાજકોટ ડિસ્ટ્રિક્ટ કોર્ટ વકીલ";
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', 'એડવોકેટ પારસકુમાર જે. કારેટીયા (બી.કોમ., એલ.એલ.બી., એલ.એલ.એમ. ચાલુ) - સિવિલ, રેવન્યુ, ક્રિમીનલ કેસો અને ૨૦+ કાનૂની સેવાઓ. ઓફિસ નં. ૧૨, નક્ષત્ર V, રાજ પેલેસ ચોક, સાધુ વાસવાણી રોડ, યોગી નગર, રાજકોટ.');
      }
    } else {
      document.documentElement.lang = 'en';
      document.title = "Adv. Paraskumar J. Karetiya | Advocate Gujarat High Court & Rajkot District Courts";
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', 'Adv. Paraskumar J. Karetiya (B.Com., LL.B., LL.M. Running) - Civil, Revenue, Criminal litigation, Property Documentation, Affidavits. Advocate Paraskumar Karetiya, Office No.12, Nakshatra V, Raj Palace Chowk, Sadhu Vasvani Rd, Yogi Nagar, Rajkot, Gujarat 360005.');
      }
    }

    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'workflow', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }

      const totalScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setScrollProgress((totalScroll / windowHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px -20px 0px' }
    );

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [lang]);

  const handleOpenConsultation = (topic = '') => {
    setModalTopic(topic || (lang === 'gu' ? 'કાનૂની સલાહ' : 'General Consultation'));
    setConsultationModalOpen(true);
  };

  return (
    <div className={`min-h-screen bg-white text-slate-900 selection:bg-[#184478] selection:text-white overflow-x-clip w-full max-w-full ${lang === 'gu' ? 'font-gujarati' : 'font-sans'}`}>

      {/* Engraved SVG Preloader Curtain */}
      <AdvocatePreloader lang={lang} onComplete={handlePreloaderComplete} />

      {/* Coordinated Bar Council of India Legal Disclaimer Gate */}
      <DisclaimerModal
        lang={lang}
        setLang={setLang}
        readyToAnimate={preloaderDone}
        onAcknowledge={handleDisclaimerAcknowledge}
      />

      {/* Hairline Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-[#184478] z-[60] transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <Navbar
        lang={lang}
        setLang={setLang}
        profile={activeProfile}
        navLinks={activeNavLinks}
        activeSection={activeSection}
        onOpenConsultation={handleOpenConsultation}
      />

      <HeroSection
        profile={activeProfile}
        lang={lang}
        customPhotoUrl={customPhotoUrl}
        onOpenConsultation={handleOpenConsultation}
        heroReady={heroReady}
      />

      <div className="reveal-on-scroll">
        <StatsBar stats={activeStats} lang={lang} />
      </div>

      <div className="reveal-on-scroll">
        <AboutSection
          profile={activeProfile}
          education={activeEducation}
          lang={lang}
          onOpenConsultation={handleOpenConsultation}
        />
      </div>

      <div className="reveal-on-scroll">
        <PracticeAreas
          services={activeServices}
          lang={lang}
          onOpenConsultation={handleOpenConsultation}
        />
      </div>

      <div className="reveal-on-scroll">
        <WorkflowSection
          workflow={activeWorkflow}
          lang={lang}
        />
      </div>

      <div className="reveal-on-scroll">
        <FAQSection
          lang={lang}
          onOpenConsultation={handleOpenConsultation}
        />
      </div>

      <div className="reveal-on-scroll">
        <ContactSection
          profile={activeProfile}
          lang={lang}
          onOpenConsultation={handleOpenConsultation}
        />
      </div>

      <Footer
        profile={activeProfile}
        lang={lang}
      />

      <ConsultationModal
        isOpen={consultationModalOpen}
        onClose={() => setConsultationModalOpen(false)}
        defaultTopic={modalTopic}
        services={activeServices}
        profile={activeProfile}
        lang={lang}
      />

      {/* Refined Compact Floating Controls */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
        <a
          href={`https://wa.me/919512938031?text=${encodeURIComponent(lang === 'gu' ? 'નમસ્તે એડવોકેટ પારસકુમાર, મારે કાનૂની સલાહ લેવી છે.' : 'Hello Adv. Paraskumar, I need legal consultation.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-11 h-11 rounded-full bg-[#25D366] hover:bg-[#1ebd5a] text-white shadow-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
          title="WhatsApp (+91 95129 38031)"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={19} />
        </a>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`w-11 h-11 rounded-full bg-[#0D2B52] hover:bg-[#184478] text-white shadow-lg flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-95 ${
            scrollProgress > 10 ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none hidden'
          }`}
          aria-label="Back to top"
          title={lang === 'gu' ? "ટોચ પર જાઓ" : "Back to top"}
        >
          <ChevronUp size={19} />
        </button>
      </div>

    </div>
  );
}
