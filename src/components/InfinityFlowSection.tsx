import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PackageCheck, Banknote, CalendarCheck2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const InfinityFlowSection: React.FC = () => {
  const { t } = useLanguage();

  const outboundSteps = t.infinityFlow.steps.filter((s) => s.side === 'outbound');
  const inboundSteps = t.infinityFlow.steps.filter((s) => s.side === 'inbound');

  return (
    <section className="py-20 lg:py-24 bg-white border-b border-ifg-border bg-technical-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-ifg-red mb-3">
            <span>∞</span>
            <span>{t.infinityFlow.eyebrow}</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-ifg-navy">
            {t.infinityFlow.title}
          </h2>
          <p className="mt-3 text-slate-600 text-base leading-relaxed">
            {t.infinityFlow.subtitle}
          </p>
        </div>

        {/* Visual Infinity Loop Banner SVG */}
        <div className="bg-ifg-navy rounded p-6 sm:p-8 mb-10 text-white relative overflow-hidden border border-ifg-navy">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4 space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase px-2.5 py-1 rounded bg-ifg-red text-white">
                <PackageCheck className="w-3.5 h-3.5" />
                <span>OUTBOUND GOODS</span>
              </div>
              <p className="text-xs font-mono text-slate-300">
                {t.infinityFlow.outboundLabel}
              </p>
            </div>

            {/* Center Animated SVG Infinity Loop */}
            <div className="lg:col-span-4 flex justify-center">
              <svg
                viewBox="0 0 320 120"
                className="w-64 sm:w-72 h-auto"
                aria-label="IFG Infinity Flow Loop"
              >
                <defs>
                  <linearGradient id="infinityGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#E73F32" />
                    <stop offset="50%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                </defs>
                <path
                  d="M85,20 C35,20 20,100 85,100 C135,100 185,20 235,20 C295,20 285,100 235,100 C185,100 135,20 85,20 Z"
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="10"
                />
                <path
                  d="M85,20 C35,20 20,100 85,100 C135,100 185,20 235,20 C295,20 285,100 235,100 C185,100 135,20 85,20 Z"
                  fill="none"
                  stroke="url(#infinityGrad)"
                  strokeWidth="4"
                  className="animate-route-line"
                />
                <circle cx="160" cy="60" r="14" fill="#E73F32" />
                <text
                  x="160"
                  y="64"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                >
                  IFG
                </text>
              </svg>
            </div>

            <div className="lg:col-span-4 space-y-2 lg:text-right">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase px-2.5 py-1 rounded bg-ifg-blue text-white">
                <Banknote className="w-3.5 h-3.5" />
                <span>INBOUND COD CASHFLOW (WED & FRI)</span>
              </div>
              <p className="text-xs font-mono text-slate-300">
                {t.infinityFlow.inboundLabel}
              </p>
            </div>
          </div>
        </div>

        {/* 2-Half Loop Step Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Half: Outbound Goods Flow (Steps 01 - 04) */}
          <div className="lg:col-span-7 bg-ifg-surface border border-ifg-border rounded p-6">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-ifg-border">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ifg-red">
                {t.infinityFlow.outboundLabel}
              </span>
              <span className="font-mono text-xs text-slate-500">STEPS 01 ➔ 04</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {outboundSteps.map((step) => (
                <div
                  key={step.id}
                  className="bg-white border border-ifg-border rounded p-4 hover:border-ifg-red transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 bg-ifg-navy text-white rounded-sm">
                      STEP {step.id}
                    </span>
                    <span className="text-ifg-red font-mono text-sm">➝</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-ifg-navy">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Half: Inbound COD Cashflow (Steps 05 - 06 + Wed/Fri Calendar Highlight) */}
          <div className="lg:col-span-5 bg-ifg-navy text-white border border-ifg-navy rounded p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/15">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-400">
                  {t.infinityFlow.inboundLabel}
                </span>
                <span className="font-mono text-xs text-slate-300">STEPS 05 ➔ 06</span>
              </div>

              <div className="space-y-4">
                {inboundSteps.map((step) => (
                  <div
                    key={step.id}
                    className="bg-white/5 border border-white/15 rounded p-4 hover:border-ifg-red transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 bg-ifg-red text-white rounded-sm">
                        STEP {step.id}
                      </span>
                      <CalendarCheck2 className="w-4 h-4 text-emerald-400" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-white">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Reconciliation Schedule Visual Strip */}
            <div className="mt-6 pt-4 border-t border-white/15">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                WEEKLY COD PAYOUT CALENDAR (2X / WEEK):
              </div>
              <div className="grid grid-cols-7 gap-1.5 text-center font-mono text-xs">
                {['T2/M', 'T3/T', 'T4/W', 'T5/T', 'T6/F', 'T7/S', 'CN/S'].map((day, idx) => {
                  const isPayoutDay = idx === 2 || idx === 4; // Wednesday (idx 2) & Friday (idx 4)
                  return (
                    <div
                      key={day}
                      className={`py-2 rounded border ${
                        isPayoutDay
                          ? 'bg-ifg-red text-white border-ifg-red font-bold shadow-sm'
                          : 'bg-white/5 text-slate-400 border-white/10'
                      }`}
                    >
                      <div>{day}</div>
                      {isPayoutDay && (
                        <div className="text-[9px] text-amber-200 mt-0.5">COD</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Link to Full Interactive Scrollytelling on Fulfillment Page */}
        <div className="mt-8 flex justify-end">
          <Link
            to="/dich-vu/fulfillment"
            className="group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-ifg-navy hover:text-ifg-red transition-colors"
          >
            <span>{t.infinityFlow.detailCta}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};
