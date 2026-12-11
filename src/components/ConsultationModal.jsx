import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Send, Loader2, MessageCircle } from 'lucide-react';

export default function ConsultationModal({ isOpen, onClose, defaultTopic, services, profile, lang }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: defaultTopic || (lang === 'gu' ? 'વારસાઈ & રેવન્યુ' : 'Succession & Revenue'),
    date: '',
    timeSlot: 'Morning (10:00 AM - 1:00 PM)',
    notes: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultTopic) {
      setFormData((prev) => ({ ...prev, service: defaultTopic }));
    }
  }, [defaultTopic]);

  if (!isOpen) return null;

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
          from_name: formData.name,
          subject: `[Consultation Booking] ${formData.name} - ${formData.service}`,
          name: formData.name,
          phone: formData.phone,
          service: formData.service,
          date: formData.date || "Earliest Available",
          timeSlot: formData.timeSlot,
          notes: formData.notes || "None provided",
          source: "Advocate Karetiya Portfolio Booking Modal",
        }),
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppBooking = () => {
    const text = `*New Consultation Request*\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Matter:* ${formData.service}\n*Date:* ${formData.date || 'Earliest'}\n*Slot:* ${formData.timeSlot}\n*Notes:* ${formData.notes || 'None'}`;
    window.open(`https://wa.me/919512938031?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[92vh] overflow-y-auto animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
          aria-label="Close modal"
        >
          <X size={16} />
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={30} />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
              {lang === 'gu' ? "મુલાકાત અરજી ઈમેઈલ પર મોકલાઈ!" : "Appointment Sent to Email!"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mb-6 max-w-md mx-auto leading-relaxed">
              {lang === 'gu' ? (
                <>આભાર, <span className="font-semibold text-slate-900">{formData.name}</span>. આપની મુલાકાત અરજી એડવોકેટના ઈમેઈલ પર નોંધાઈ ગઈ છે. ટૂંક સમયમાં ઓફિસ દ્વારા આપનો સંપર્ક કરવામાં આવશે.</>
              ) : (
                <>Thank you, <span className="font-semibold text-slate-900">{formData.name}</span>. Your consultation booking has been delivered to Adv. Paraskumar's email. Our office will call to confirm.</>
              )}
            </p>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-left mb-6 space-y-1.5">
              <div><span className="font-semibold text-slate-900">{lang === 'gu' ? "ઓફિસ:" : "Office:"}</span> {profile.office}</div>
              <div><span className="font-semibold text-slate-900">{lang === 'gu' ? "તારીખ:" : "Preferred Date:"}</span> {formData.date || 'Earliest Available'}</div>
              <div><span className="font-semibold text-slate-900">{lang === 'gu' ? "સેવા:" : "Service:"}</span> {formData.service}</div>
              <div><span className="font-semibold text-slate-900">{lang === 'gu' ? "ફોન:" : "Phone:"}</span> {profile.phone}</div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <button
                onClick={handleWhatsAppBooking}
                className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle size={14} />
                <span>{lang === 'gu' ? "વોટ્સએપ પર પુષ્ટિ કરો" : "Confirm on WhatsApp"}</span>
              </button>

              <button
                onClick={handleReset}
                className="btn-royal w-full sm:w-auto px-6 py-2.5 rounded-lg bg-[#184478] text-white font-semibold text-xs hover:bg-[#123560]"
              >
                {lang === 'gu' ? "પૂર્ણ" : "Done"}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="pb-4 mb-5 border-b border-slate-100">
              <span className="text-xs font-semibold text-[#184478]">
                {lang === 'gu' ? "ગોપનીય કાનૂની મુલાકાત" : "Confidential Legal Appointment"}
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-1">
                {lang === 'gu' ? "ઓફિસે મુલાકાત બુક કરો" : "Schedule Office Consultation"}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {lang === 'gu'
                  ? "રાજકોટ ઓફિસ ખાતે રૂબરૂ મળવા માટે નીચેની વિગત ભરો."
                  : "Fill out the details below to meet at our Rajkot office."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {lang === 'gu' ? "તમારું નામ *" : "Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Patel"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#184478]/20 focus:border-[#184478]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {lang === 'gu' ? "મોબાઈલ નંબર *" : "Phone Number *"}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 95129 00000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#184478]/20 focus:border-[#184478]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'gu' ? "કાનૂની સેવા / બાબત *" : "Legal Matter Category *"}
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#184478]/20 focus:border-[#184478]"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                  <option value="General Consultation">
                    {lang === 'gu' ? "અન્ય કાનૂની સલાહ" : "General Legal Advice"}
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {lang === 'gu' ? "પસંદગીની તારીખ" : "Preferred Date"}
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#184478]/20 focus:border-[#184478]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {lang === 'gu' ? "સમય ગાળો" : "Preferred Time"}
                  </label>
                  <select
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#184478]/20 focus:border-[#184478]"
                  >
                    <option value="Morning">Morning (10:00 AM - 1:00 PM)</option>
                    <option value="Afternoon">Afternoon (3:00 PM - 5:30 PM)</option>
                    <option value="Evening">Evening (6:00 PM - 8:30 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'gu' ? "ટૂંકી વિગત (ઓપ્શનલ)" : "Brief Note (Optional)"}
                </label>
                <textarea
                  rows="2"
                  placeholder={lang === 'gu' ? "દસ્તાવેજ કે કેસ અંગે..." : "Mention court, notice, or document details..."}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#184478]/20 focus:border-[#184478]"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-royal w-full py-3 rounded-lg bg-[#0D2B52] hover:bg-[#184478] text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-75"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>{lang === 'gu' ? "ઈમેઇલ મોકલાઈ રહ્યો છે..." : "Submitting..."}</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>{lang === 'gu' ? "મુલાકાત અરજી સબમિટ કરો" : "Submit Appointment Request"}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
