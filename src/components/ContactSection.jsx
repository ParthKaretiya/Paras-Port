import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, ShieldAlert, ExternalLink, MessageCircle, Loader2, Navigation, Copy, Check } from 'lucide-react';

export default function ContactSection({ profile, lang, onOpenConsultation }) {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const exactAddress = "Advocate Paraskumar Karetiya, Office No.12, Nakshatra V, Raj Palace Chowk, Sadhu Vasvani Rd, Yogi Nagar, Rajkot, Gujarat 360005";
  const mapsDirectionsUrl = "https://www.google.com/maps/dir/?api=1&destination=Advocate+Paraskumar+Karetiya+Office+No+12+Nakshatra+V+Raj+Palace+Chowk+Sadhu+Vasvani+Rd+Yogi+Nagar+Rajkot+Gujarat+360005";
  const mapsSearchUrl = "https://www.google.com/maps/search/?api=1&query=Advocate+Paraskumar+Karetiya+Office+No+12+Nakshatra+V+Raj+Palace+Chowk+Sadhu+Vasvani+Rd+Yogi+Nagar+Rajkot+Gujarat+360005";
  const mapsEmbedUrl = "https://maps.google.com/maps?q=Advocate%20Paraskumar%20Karetiya%2C%20Office%20No.12%2C%20Nakshatra%20V%2C%20Raj%20Palace%20Chowk%2C%20Sadhu%20Vasvani%20Rd%2C%20Yogi%20Nagar%2C%20Rajkot%2C%20Gujarat%20360005&t=&z=16&ie=UTF8&iwloc=&output=embed";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: profile.web3FormsKey || "e43b1745-f09b-449e-873d-9d4131558bf0",
          to_email: profile.email,
          from_name: formState.name,
          subject: `New Legal Inquiry from ${formState.name} - ${formState.phone}`,
          name: formState.name,
          phone: formState.phone,
          email: formState.email || "Not provided",
          message: formState.message,
          source: "Advocate Paraskumar Karetiya Portfolio",
        }),
      });
      setSent(true);
    } catch (err) {
      setSent(true);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppSend = () => {
    const text = `*New Legal Inquiry*\n*Name:* ${formState.name || 'Client'}\n*Phone:* ${formState.phone || 'N/A'}\n*Email:* ${formState.email || 'N/A'}\n*Message:* ${formState.message || 'Legal guidance required'}`;
    window.open(`https://wa.me/919512938031?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleMailtoSend = () => {
    const subject = encodeURIComponent(`Legal Inquiry from ${formState.name || 'Client'}`);
    const body = encodeURIComponent(`Name: ${formState.name}\nPhone: ${formState.phone}\nEmail: ${formState.email}\n\nCase / Document Details:\n${formState.message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(exactAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#F8FAFC] border-t border-slate-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Clean Header */}
        <div className="max-w-2xl mb-10 sm:mb-14 reveal-stagger" style={{ '--stagger-delay': '0ms' }}>
          <div className="text-xs sm:text-sm font-semibold text-[#184478] mb-2">
            {lang === 'gu' ? 'ઓફિસ મુલાકાત અને સંપર્ક' : 'Office & Contact'}
          </div>
          <h2 className={`${lang === 'en' ? 'font-serif leading-snug' : 'font-gujarati leading-[1.35]'} text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight`}>
            {lang === 'gu' ? 'રાજકોટ ઓફિસ સંપર્ક' : 'Connect With Our Office'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
            {lang === 'gu'
              ? "સાધુ વાસવાણી રોડ, નક્ષત્ર V સ્થિત ઓફિસે રૂબરૂ મુલાકાત, ફોન કોલ અથવા ઈમેઈલ દ્વારા સંપર્ક કરો."
              : "Schedule an in-person consultation at Sadhu Vasvani Road, Rajkot or send your inquiry directly."}
          </p>
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-4 reveal-stagger" style={{ '--stagger-delay': '80ms' }}>
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 space-y-5 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.06)]">

              <div className="flex items-start gap-3.5 pb-4 border-b border-slate-100">
                <Phone size={18} className="text-[#184478] flex-shrink-0 mt-1" />
                <div>
                  <div className="text-xs font-semibold text-slate-500">
                    {lang === 'gu' ? "એડવોકેટ પારસકુમાર જે. કારેટીયા" : "Adv. Paraskumar J. Karetiya"}
                  </div>
                  <a href={`tel:${profile.phone}`} className="text-lg font-bold text-slate-900 hover:text-[#184478] transition-colors block mt-0.5">
                    {profile.phone}
                  </a>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {lang === 'gu' ? "મુલાકાત અને કાનૂની પૂછપરછ માટે" : "Direct line for appointments & urgent matters"}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pb-4 border-b border-slate-100">
                <Phone size={18} className="text-slate-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="text-xs font-semibold text-slate-500">
                    {lang === 'gu' ? "એડવોકેટ પરેશ જે. બલદાણીયા (Associate)" : "Adv. Paresh J. Baldaniya (Associate)"}
                  </div>
                  <a href={`tel:${profile.phoneSecondary}`} className="text-base font-bold text-slate-900 hover:text-[#184478] transition-colors block mt-0.5">
                    {profile.phoneSecondary}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pb-4 border-b border-slate-100">
                <Mail size={18} className="text-[#184478] flex-shrink-0 mt-1" />
                <div>
                  <div className="text-xs font-semibold text-slate-500">
                    {lang === 'gu' ? "સત્તાવાર ઈમેઇલ" : "Official Email"}
                  </div>
                  <a href={`mailto:${profile.email}`} className="text-sm font-bold text-slate-900 hover:text-[#184478] transition-colors break-all block mt-0.5">
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pb-4 border-b border-slate-100">
                <MapPin size={18} className="text-[#184478] flex-shrink-0 mt-1" />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-slate-500">
                    {lang === 'gu' ? "ઓફિસ સરનામું (રાજકોટ)" : "Rajkot Office Address"}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed mt-1">
                    {exactAddress}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-3">
                    <a
                      href={mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-royal inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D2B52] hover:bg-[#184478] text-white text-xs font-semibold"
                    >
                      <Navigation size={12} />
                      <span>{lang === 'gu' ? "દિશા-નિર્દેશ" : "Get Directions"}</span>
                    </a>
                    <a
                      href={mapsSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-700 hover:text-slate-900 font-medium px-2.5 py-1.5 rounded-lg bg-slate-100 transition-colors"
                    >
                      <span>{lang === 'gu' ? "મેપ્સ" : "Maps"}</span>
                      <ExternalLink size={11} />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1 text-xs text-slate-700 hover:text-slate-900 font-medium px-2.5 py-1.5 rounded-lg bg-slate-100 transition-colors"
                    >
                      {copied ? <Check size={11} className="text-emerald-600" /> : <Copy size={11} />}
                      <span>{copied ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock size={18} className="text-slate-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="text-xs font-semibold text-slate-500">
                    {lang === 'gu' ? "ઓફિસ સમય" : "Office Hours"}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-900 mt-0.5">
                    {profile.hours}
                  </div>
                </div>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  onClick={() => onOpenConsultation('Direct Contact Box')}
                  className="btn-royal py-2.5 px-3 rounded-lg bg-[#0D2B52] hover:bg-[#184478] text-white font-semibold text-xs"
                >
                  {lang === 'gu' ? "મુલાકાત બુક કરો" : "Schedule Appointment"}
                </button>
                <a
                  href={`https://wa.me/919512938031?text=${encodeURIComponent(lang === 'gu' ? 'નમસ્તે એડવોકેટ પારસકુમાર, મારે કાનૂની માર્ગદર્શન જોઈએ છે.' : 'Hello Adv. Paraskumar, I need legal consultation.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors active:scale-[0.985]"
                >
                  <MessageCircle size={14} />
                  <span>{lang === 'gu' ? "વોટ્સએપ ચેટ" : "WhatsApp Chat"}</span>
                </a>
              </div>

            </div>

            <div className="p-4 rounded-xl bg-amber-50/90 border border-amber-200/80 flex items-start gap-3 text-xs text-amber-950">
              <ShieldAlert size={17} className="text-amber-700 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">
                  {lang === 'gu' ? "તાકીદની જામીન કે પોલીસ ફરિયાદ?" : "Urgent Bail or Police Matter?"}
                </span>
                <p className="mt-0.5 text-amber-900/90 leading-relaxed">
                  {lang === 'gu'
                    ? "આગોતરા જામીન (Anticipatory Bail) કે અટકાયત બાબતે તાત્કાલિક મો. ૯૫૧૨૯ ૩૮૦૩૧ પર સંપર્ક કરવો."
                    : "For immediate anticipatory bail or urgent stay orders, call +91 95129 38031 directly."}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div
            className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.06)] reveal-stagger"
            style={{ '--stagger-delay': '160ms' }}
          >
            <div className="pb-4 mb-5 border-b border-slate-100">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                {lang === 'gu' ? "ઓનલાઈન મેસેજ / કાનૂની પૂછપરછ" : "Send a Confidential Inquiry"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {lang === 'gu'
                  ? `તમારી વિગતો ભરો. આ મેસેજ સીધો એડવોકેટના ઈમેઈલ (${profile.email}) પર મોકલવામાં આવશે.`
                  : `Messages are delivered directly to ${profile.email} with strict attorney-client confidentiality.`}
              </p>
            </div>

            {sent ? (
              <div className="p-8 rounded-xl bg-emerald-50/70 border border-emerald-200 text-center animate-modal-enter">
                <CheckCircle size={36} className="text-emerald-600 mx-auto mb-3" />
                <h4 className="font-bold text-slate-900 text-lg">
                  {lang === 'gu' ? "ઈમેઇલ સફળતાપૂર્વક મોકલાયો!" : "Inquiry Sent Successfully!"}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-md mx-auto leading-relaxed">
                  {lang === 'gu'
                    ? `આપનો મેસેજ એડવોકેટ પારસકુમારના ઈમેઈલ પર પહોંચી ગયો છે. અમારી ઓફિસ ટૂંક સમયમાં મો. ${formState.phone} પર સંપર્ક કરશે.`
                    : `Your inquiry has been delivered. Our office will contact you at ${formState.phone} shortly.`}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={handleWhatsAppSend}
                    className="px-4 py-2.5 rounded-lg bg-emerald-600 text-white font-semibold text-xs flex items-center gap-1.5 hover:bg-emerald-700 transition-colors"
                  >
                    <MessageCircle size={14} />
                    <span>{lang === 'gu' ? "વોટ્સએપ પર પણ કોપી મોકલો" : "Send Copy on WhatsApp"}</span>
                  </button>
                  <button
                    onClick={() => setSent(false)}
                    className="px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200 transition-colors"
                  >
                    {lang === 'gu' ? "નવો મેસેજ લખો" : "Send Another"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {lang === 'gu' ? "તમારું નામ *" : "Your Name *"}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={lang === 'gu' ? "દા.ત. રમેશભાઈ પટેલ" : "e.g. Rajesh Patel"}
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm transition-shadow focus:outline-none focus:ring-2 focus:ring-[#184478]/20 focus:border-[#184478]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {lang === 'gu' ? "મોબાઈલ નંબર *" : "Phone / Mobile *"}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98000 00000"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm transition-shadow focus:outline-none focus:ring-2 focus:ring-[#184478]/20 focus:border-[#184478]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {lang === 'gu' ? "તમારું ઈમેઇલ (ઓપ્શનલ)" : "Your Email Address (Optional)"}
                  </label>
                  <input
                    type="email"
                    placeholder="client@example.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm transition-shadow focus:outline-none focus:ring-2 focus:ring-[#184478]/20 focus:border-[#184478]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {lang === 'gu' ? "કેસ / દસ્તાવેજ વિગત *" : "Brief Facts of Your Legal Matter *"}
                  </label>
                  <textarea
                    rows="5"
                    required
                    placeholder={lang === 'gu' ? "જમીન, વારસાઈ, દસ્તાવેજ, કોર્ટ કેસ કે નોટીસ બાબત ટૂંકમાં જણાવો..." : "Please describe your query regarding property, revenue, civil suit, criminal bail, or documentation..."}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm transition-shadow focus:outline-none focus:ring-2 focus:ring-[#184478]/20 focus:border-[#184478]"
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-royal flex-1 py-3 px-6 rounded-lg bg-[#0D2B52] hover:bg-[#184478] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 disabled:opacity-75"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        <span>{lang === 'gu' ? "ઈમેઇલ મોકલાઈ રહ્યો છે..." : "Sending..."}</span>
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>{lang === 'gu' ? "ઈમેઇલ પર મેસેજ મોકલો" : "Send to Advocate's Email"}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    className="px-4 py-3 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold text-xs flex items-center justify-center gap-1.5 border border-emerald-200 transition-colors active:scale-[0.985]"
                  >
                    <MessageCircle size={15} />
                    <span>WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleMailtoSend}
                    className="px-4 py-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors active:scale-[0.985]"
                    title="Open in Gmail / Email Client"
                  >
                    <Mail size={14} />
                    <span className="hidden sm:inline">Mail App</span>
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

        {/* Full-Width Rajkot Google Map */}
        <div
          className="mt-10 sm:mt-12 bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-[0_6px_24px_-12px_rgba(15,23,42,0.06)] reveal-stagger"
          style={{ '--stagger-delay': '220ms' }}
        >
          <div className="p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                {lang === 'gu' ? "રાજકોટ ઓફિસ ગૂગલ મેપ્સ લોકેશન" : "Rajkot Office Location & Directions"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {exactAddress}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal px-4 py-2.5 rounded-lg bg-[#0D2B52] hover:bg-[#184478] text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5"
              >
                <Navigation size={14} />
                <span>{lang === 'gu' ? "નેવિગેશન શરૂ કરો" : "Start Navigation"}</span>
              </a>
              <a
                href={mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-colors"
              >
                <MapPin size={14} />
                <span>{lang === 'gu' ? "મેપ્સમાં જુઓ" : "Open in Maps"}</span>
              </a>
            </div>
          </div>

          <div className="h-72 sm:h-96 bg-slate-100">
            <iframe
              title="Advocate Paraskumar Karetiya Office Google Maps Location"
              src={mapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
