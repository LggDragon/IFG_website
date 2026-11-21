import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Phone, ArrowRight, Menu, X, Globe, Warehouse, Truck, PackageCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const Navbar: React.FC = () => {
  const { lang, setLang, t, languages } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const serviceIcons = [
    <Warehouse className="w-5 h-5 text-ifg-red shrink-0" />,
    <Truck className="w-5 h-5 text-ifg-blue shrink-0" />,
    <PackageCheck className="w-5 h-5 text-ifg-red shrink-0" />,
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-ifg-border shadow-sm'
          : 'bg-white border-b border-ifg-border'
      }`}
    >
      {/* Top Signature Brand Route Line */}
      <div className="h-[3px] w-full ifg-route-gradient" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 lg:h-24 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <Link to="/" className="flex items-center gap-3.5 shrink-0 group">
          <img
            src="/assets/01-logo-va-doi-tac/main-logo.svg"
            alt="IFG Fulfillment Global"
            className="h-14 sm:h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <div className="hidden sm:flex flex-col">
            <span className="font-display font-black text-2xl sm:text-[26px] tracking-tight text-ifg-navy leading-none">
              IFG FULFILLMENT
            </span>
            <span className="font-mono text-[11px] font-bold tracking-[0.22em] text-slate-500 uppercase mt-1">
              GLOBAL B2B LOGISTICS
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-ifg-navy">
          {/* Services Mega Menu Trigger */}
          <div
            className="relative py-6"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMegaOpen(!megaOpen)}
              className={`flex items-center gap-1.5 font-semibold transition-colors ${
                location.pathname.startsWith('/dich-vu')
                  ? 'text-ifg-red'
                  : 'text-ifg-navy hover:text-ifg-red'
              }`}
            >
              <span>{t.nav.services}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  megaOpen ? 'rotate-180 text-ifg-red' : ''
                }`}
              />
            </button>

            {/* Mega Menu Dropdown */}
            {megaOpen && (
              <div className="absolute left-0 top-full w-[560px] bg-white border border-ifg-border rounded shadow-xl p-4 grid grid-cols-1 gap-2 z-50">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 px-3 pb-1 border-b border-ifg-border">
                  INFINITY FLOW · 3 CORE B2B PILLARS
                </div>
                {t.nav.servicesMenu.map((item, idx) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="group flex items-start gap-3.5 p-3 rounded hover:bg-ifg-surface transition-colors border border-transparent hover:border-ifg-border"
                  >
                    <div className="p-2.5 rounded bg-ifg-surface group-hover:bg-white border border-ifg-border transition-colors mt-0.5">
                      {serviceIcons[idx]}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-bold text-base text-ifg-navy group-hover:text-ifg-red transition-colors">
                          {item.title}
                        </span>
                        <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 bg-ifg-navy text-white rounded-sm">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-ifg-red group-hover:translate-x-1 transition-all self-center" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <a
            href="/#network-map"
            className="hover:text-ifg-red transition-colors font-medium"
          >
            {t.nav.network}
          </a>

          <Link
            to="/about-us"
            className={`transition-colors font-medium ${
              location.pathname === '/about-us' ? 'text-ifg-red font-semibold' : 'hover:text-ifg-red'
            }`}
          >
            {t.nav.about}
          </Link>

          <Link
            to="/tin-tuc"
            className={`transition-colors font-medium ${
              location.pathname === '/tin-tuc' ? 'text-ifg-red font-semibold' : 'hover:text-ifg-red'
            }`}
          >
            {t.nav.news}
          </Link>

          <Link
            to="/dieu-khoan"
            className={`transition-colors font-medium ${
              location.pathname === '/dieu-khoan' ? 'text-ifg-red font-semibold' : 'hover:text-ifg-red'
            }`}
          >
            {t.nav.terms}
          </Link>
        </nav>

        {/* Right: Language Switcher + Hotline + Quote CTA */}
        <div className="hidden md:flex items-center gap-3">
          {/* Language Switcher (VI / EN / 中文) */}
          <div className="flex items-center bg-ifg-surface border border-ifg-border rounded p-0.5">
            <Globe className="w-3.5 h-3.5 text-slate-500 ml-2 mr-1" />
            {languages.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                title={l.label}
                className={`px-2 py-1 text-xs font-mono font-semibold rounded-sm transition-colors ${
                  lang === l.code
                    ? 'bg-ifg-navy text-white'
                    : 'text-slate-600 hover:text-ifg-navy'
                }`}
              >
                {l.shortLabel}
              </button>
            ))}
          </div>

          {/* Hotline */}
          <a
            href="tel:+84977587736"
            className="hidden xl:flex items-center gap-2 px-3 py-2 text-xs font-mono font-semibold text-ifg-navy border border-ifg-border rounded hover:border-ifg-navy transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-ifg-red" />
            <span>0977.587.736</span>
          </a>

          {/* Primary B2B CTA Button */}
          <a
            href="#quote-form"
            className="group inline-flex items-center gap-2 bg-ifg-red hover:bg-ifg-redHover text-white font-semibold text-sm px-4 py-2.5 rounded transition-all active:scale-[0.98]"
          >
            <span>{t.nav.quoteBtn}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <div className="flex items-center bg-ifg-surface border border-ifg-border rounded p-0.5">
            {languages.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                className={`px-2 py-1 text-[11px] font-mono font-semibold rounded-sm ${
                  lang === l.code ? 'bg-ifg-navy text-white' : 'text-slate-600'
                }`}
              >
                {l.shortLabel}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-ifg-navy border border-ifg-border rounded bg-ifg-surface"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-ifg-border px-4 pt-3 pb-6 space-y-4">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
              {t.nav.services}
            </div>
            {t.nav.servicesMenu.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="block p-3 rounded bg-ifg-surface border border-ifg-border"
              >
                <div className="font-display font-bold text-base text-ifg-navy">
                  {item.title}
                </div>
                <div className="text-xs text-slate-600 mt-0.5">{item.desc}</div>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-ifg-border text-sm font-semibold">
            <a href="/#network-map" onClick={() => setMobileOpen(false)} className="p-2.5 rounded hover:bg-ifg-surface">
              {t.nav.network}
            </a>
            <Link to="/about-us" className="p-2.5 rounded hover:bg-ifg-surface">
              {t.nav.about}
            </Link>
            <Link to="/tin-tuc" className="p-2.5 rounded hover:bg-ifg-surface">
              {t.nav.news}
            </Link>
            <Link to="/dieu-khoan" className="p-2.5 rounded hover:bg-ifg-surface">
              {t.nav.terms}
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <a
              href="tel:+84977587736"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-ifg-navy rounded font-mono text-sm font-semibold text-ifg-navy"
            >
              <Phone className="w-4 h-4 text-ifg-red" />
              0977.587.736
            </a>
            <a
              href="#quote-form"
              onClick={() => setMobileOpen(false)}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-ifg-red text-white rounded font-semibold text-sm"
            >
              <span>{t.nav.quoteBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
