import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall, Scale } from 'lucide-react';

export default function Navbar({ lang, setLang, profile, navLinks, onOpenConsultation, activeSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'gu' : 'en');
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/92 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_4px_24px_-12px_rgba(15,23,42,0.08)] py-3'
          : 'bg-white/85 backdrop-blur-md border-b border-slate-200/50 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">

        {/* Brand Identity */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-3 group flex-shrink-0"
        >
          <div className="w-9 h-9 rounded-full bg-[#0D2B52] text-white flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
            <Scale size={17} strokeWidth={1.75} />
          </div>
          <div className="flex flex-col">
            <span className={`${lang === 'en' ? 'font-serif' : 'font-gujarati'} text-sm sm:text-base lg:text-[17px] font-bold tracking-tight text-slate-900 leading-snug`}>
              {lang === 'gu' ? "એડવોકેટ પારસકુમાર જે. કારેટીયા" : "Adv. Paraskumar J. Karetiya"}
            </span>
            <span className="text-[11px] font-medium text-slate-500 leading-tight mt-0.5">
              {lang === 'gu' ? "ગુજરાત હાઈકોર્ટ • રાજકોટ" : "Gujarat High Court • Rajkot"}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative py-1 text-[13px] whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[#0D2B52] font-semibold'
                    : 'text-slate-600 hover:text-slate-900 font-medium'
                }`}
              >
                <span>{link.name}</span>
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#0D2B52] transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">

          <button
            onClick={toggleLanguage}
            className="px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-slate-200/80 text-slate-800 transition-colors"
            title="Switch Language / ભાષા બદલો"
          >
            {lang === 'en' ? 'ગુજરાતી' : 'English'}
          </button>

          <a
            href={`tel:${profile.phone}`}
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#0D2B52] px-2 py-1.5 transition-colors"
            title={`Call ${profile.phone}`}
          >
            <PhoneCall size={14} className="text-[#0D2B52]" />
            <span>95129 38031</span>
          </a>

          <button
            onClick={() => onOpenConsultation('Navbar')}
            className="btn-royal hidden sm:inline-flex items-center px-4 py-2 rounded-lg text-xs font-semibold bg-[#0D2B52] hover:bg-[#184478] text-white shadow-xs"
          >
            {lang === 'gu' ? 'મુલાકાત બુક કરો' : 'Book Consultation'}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-xl animate-modal-enter">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-[#F4F8FD] text-[#0D2B52] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 font-medium'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          <div className="pt-3 mt-3 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation('Mobile Navbar');
              }}
              className="btn-royal w-full py-2.5 rounded-lg bg-[#0D2B52] text-white font-semibold text-xs text-center"
            >
              {lang === 'gu' ? 'કાનૂની સલાહ માટે મુલાકાત બુક કરો' : 'Schedule Legal Consultation'}
            </button>
            <a
              href={`tel:${profile.phone}`}
              className="w-full py-2.5 rounded-lg bg-slate-100 text-slate-800 font-semibold text-xs flex items-center justify-center gap-2"
            >
              <PhoneCall size={14} className="text-[#0D2B52]" />
              <span>{profile.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
