import React, { useState } from 'react';
import { CheckCircle2, Phone, Mail, MessageCircle, Send } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface QuoteFormSectionProps {
  defaultService?: string;
}

export const QuoteFormSection: React.FC<QuoteFormSectionProps> = ({ defaultService }) => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(
    defaultService || t.quoteForm.fields.serviceOptions[0]
  );
  const [market, setMarket] = useState('');
  const [volume, setVolume] = useState(t.quoteForm.fields.volumeOptions[0]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) return;

    setSubmitting(true);
    try {
      const endpoint =
        'https://script.google.com/macros/s/AKfycbwpza_xT3V0ksN9AR0PoXWsYd5ofnODU0Bzs19o0mMYA5wGlydX1zPnQUNr1Mdm/exec';
      const params = new URLSearchParams({
        name: `${name} (${company || 'B2B'} - ${service} - ${market} - ${volume})`,
        email,
        phone,
        timestamp: new Date().toISOString(),
      });
      await fetch(`${endpoint}?${params.toString()}`, {
        method: 'GET',
        mode: 'no-cors',
      });
      setSubmitted(true);
      setName('');
      setPhone('');
      setEmail('');
      setCompany('');
      setMarket('');
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="quote-form"
      className="py-20 lg:py-24 bg-ifg-navy text-white border-t border-white/10 bg-technical-grid-dark"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column (5 cols): Value Proposition & Direct B2B Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-ifg-red">
              <span>∞</span>
              <span>{t.quoteForm.eyebrow}</span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white leading-tight">
              {t.quoteForm.title}
            </h2>

            <p className="text-slate-300 text-base leading-relaxed">
              {t.quoteForm.subtitle}
            </p>

            <ul className="space-y-3 pt-2">
              {t.quoteForm.commitments.map((c, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>

            <div className="pt-6 border-t border-white/10 space-y-3">
              <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                DIRECT B2B CHANNELS:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:+84977587736"
                  className="flex items-center gap-3 p-3.5 rounded bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                >
                  <Phone className="w-4 h-4 text-ifg-red" />
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Hotline</div>
                    <div className="font-mono text-sm font-bold text-white">0977.587.736</div>
                  </div>
                </a>

                <a
                  href="https://zalo.me/84977587736"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-blue-400" />
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Zalo OA</div>
                    <div className="font-mono text-sm font-bold text-white">Zalo B2B Desk</div>
                  </div>
                </a>
              </div>

              <a
                href="mailto:ifg.contact.services@gmail.com"
                className="flex items-center gap-3 p-3.5 rounded bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                <Mail className="w-4 h-4 text-ifg-red" />
                <div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Email</div>
                  <div className="font-mono text-xs sm:text-sm text-white">
                    ifg.contact.services@gmail.com
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column (7 cols): B2B Lead Qualification Form */}
          <div className="lg:col-span-7 bg-white text-ifg-navy rounded p-6 sm:p-8 lg:p-10 shadow-2xl border border-ifg-border relative overflow-hidden">
            <div className="h-1.5 w-full ifg-route-gradient absolute top-0 left-0" />

            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display font-extrabold text-2xl text-ifg-navy">
                  {t.quoteForm.fields.successMsg}
                </h3>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-ifg-navy text-white text-xs font-mono uppercase rounded"
                >
                  Gửi thêm yêu cầu khác / Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-600 mb-1.5">
                      {t.quoteForm.fields.name}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.quoteForm.fields.namePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-ifg-surface border border-ifg-border rounded focus:outline-none focus:border-ifg-navy"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-600 mb-1.5">
                      {t.quoteForm.fields.phone}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.quoteForm.fields.phonePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-ifg-surface border border-ifg-border rounded focus:outline-none focus:border-ifg-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-600 mb-1.5">
                      {t.quoteForm.fields.email}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.quoteForm.fields.emailPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-ifg-surface border border-ifg-border rounded focus:outline-none focus:border-ifg-navy"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-600 mb-1.5">
                      {t.quoteForm.fields.company}
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={t.quoteForm.fields.companyPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-ifg-surface border border-ifg-border rounded focus:outline-none focus:border-ifg-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-600 mb-1.5">
                      {t.quoteForm.fields.service}
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-ifg-surface border border-ifg-border rounded focus:outline-none focus:border-ifg-navy"
                    >
                      {t.quoteForm.fields.serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-600 mb-1.5">
                      {t.quoteForm.fields.market}
                    </label>
                    <input
                      type="text"
                      value={market}
                      onChange={(e) => setMarket(e.target.value)}
                      placeholder={t.quoteForm.fields.marketPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-ifg-surface border border-ifg-border rounded focus:outline-none focus:border-ifg-navy"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-600 mb-1.5">
                    {t.quoteForm.fields.volume}
                  </label>
                  <select
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-ifg-surface border border-ifg-border rounded focus:outline-none focus:border-ifg-navy"
                  >
                    {t.quoteForm.fields.volumeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-ifg-red hover:bg-ifg-redHover disabled:opacity-60 text-white font-semibold text-base py-3.5 px-6 rounded transition-all active:scale-[0.99]"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {submitting
                      ? t.quoteForm.fields.submittingBtn
                      : t.quoteForm.fields.submitBtn}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
