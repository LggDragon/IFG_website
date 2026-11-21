import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const Footer: React.FC = () => {
  const { lang, setLang, t, languages } = useLanguage();

  return (
    <>
      <footer className="bg-ifg-navyDark text-slate-300 border-t border-white/10">
        {/* Top Route Line */}
        <div className="h-[3px] w-full ifg-route-gradient" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Column 1: Brand & Legal Entity (4 cols) */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="bg-white p-2 rounded">
                  <img
                    src="/assets/01-logo-va-doi-tac/main-logo.svg"
                    alt="IFG Fulfillment Global"
                    className="h-9 w-auto"
                  />
                </div>
                <div>
                  <div className="font-display font-extrabold text-xl text-white tracking-wide">
                    IFG FULFILLMENT GLOBAL
                  </div>
                  <div className="font-mono text-[11px] text-ifg-red uppercase tracking-widest">
                    INFINITY FLOW B2B NETWORK
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-400 leading-relaxed">
                {t.footer.slogan}
              </p>

              <div className="pt-2 flex flex-wrap gap-2">
                <a
                  href="https://zalo.me/84977587736"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono bg-white/5 hover:bg-ifg-blue text-white px-3 py-2 rounded border border-white/10 transition-colors"
                >
                  <span>Zalo OA: 0977.587.736</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.facebook.com/share/1945z3YzkM/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono bg-white/5 hover:bg-white/15 text-white px-3 py-2 rounded border border-white/10 transition-colors"
                >
                  <span>Facebook Fanpage</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.tiktok.com/@ifg_hn"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono bg-white/5 hover:bg-white/15 text-white px-3 py-2 rounded border border-white/10 transition-colors"
                >
                  <span>TikTok @ifg_hn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Column 2: 3 Core Services (3 cols) */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-display font-bold text-lg text-white uppercase tracking-wider">
                {t.footer.servicesTitle}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {t.nav.servicesMenu.map((s) => (
                  <li key={s.href}>
                    <Link
                      to={s.href}
                      className="text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors"
                    >
                      <span className="text-ifg-red font-mono">∞</span>
                      <span>{s.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Company Navigation (2 cols) */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-display font-bold text-lg text-white uppercase tracking-wider">
                {t.footer.companyTitle}
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/about-us" className="text-slate-400 hover:text-white transition-colors">
                    {t.nav.about}
                  </Link>
                </li>
                <li>
                  <a href="/#network-map" className="text-slate-400 hover:text-white transition-colors">
                    {t.nav.network}
                  </a>
                </li>
                <li>
                  <Link to="/tin-tuc" className="text-slate-400 hover:text-white transition-colors">
                    {t.nav.news}
                  </Link>
                </li>
                <li>
                  <Link to="/dieu-khoan" className="text-slate-400 hover:text-white transition-colors">
                    {t.nav.terms}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Headquarters & Direct B2B Desk (3 cols) */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-display font-bold text-lg text-white uppercase tracking-wider">
                {t.footer.hqTitle}
              </h3>
              <div className="space-y-2.5 text-sm text-slate-400">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-ifg-red shrink-0 mt-1" />
                  <span>{t.footer.hqAddress}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-ifg-red shrink-0" />
                  <a href="tel:+84977587736" className="hover:text-white font-mono">
                    +84 977.587.736
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-ifg-red shrink-0" />
                  <a href="mailto:ifg.contact.services@gmail.com" className="hover:text-white font-mono text-xs">
                    ifg.contact.services@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Language Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div>
              <div className="font-semibold text-slate-300">{t.footer.companyLegal}</div>
              <div className="mt-0.5">{t.footer.rights}</div>
            </div>

            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-slate-400" />
              {languages.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                    lang === l.code
                      ? 'bg-ifg-red text-white font-semibold'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {l.flag} {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Floating B2B Quick Contact Dock (Zalo + Hotline) */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2.5">
        <a
          href="https://zalo.me/84977587736"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-2.5 bg-ifg-blue hover:bg-blue-700 text-white px-4 py-2.5 rounded shadow-lg border border-white/20 transition-all"
          title="Chat Zalo B2B: 0977.587.736"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="font-mono text-xs font-semibold">Zalo B2B</span>
        </a>
        <a
          href="tel:+84977587736"
          className="group flex items-center gap-2.5 bg-ifg-red hover:bg-ifg-redHover text-white px-4 py-2.5 rounded shadow-lg border border-white/20 transition-all"
          title="Hotline: 0977.587.736"
        >
          <Phone className="w-4 h-4" />
          <span className="font-mono text-xs font-semibold">0977.587.736</span>
        </a>
      </div>
    </>
  );
};
