import React, { useState } from 'react';
import { MapPin, Truck, CheckCircle2, Building2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { COUNTRY_NETWORK_DATA } from '../i18n/translations';

export const AsiaNetworkMap: React.FC = () => {
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>('philippines');

  const activeCountry =
    COUNTRY_NETWORK_DATA.find((c) => c.id === selectedId) || COUNTRY_NETWORK_DATA[0];

  // Hanoi HQ origin coordinates on SVG canvas
  const hanoiOrigin = { x: 485, y: 235 };

  return (
    <section
      id="network-map"
      className="bg-ifg-navy text-white py-20 lg:py-24 border-y border-white/10 bg-technical-grid-dark"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-ifg-red mb-3">
            <span>∞</span>
            <span>{t.networkSection.eyebrow}</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white">
            {t.networkSection.title}
          </h2>
          <p className="mt-3 text-slate-300 text-base leading-relaxed">
            {t.networkSection.subtitle}
          </p>
        </div>

        {/* Main Interactive Grid: Left Country Selector & Detail Card | Right SVG Route Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (5 cols): Market Tabs + Active Hub & Carrier Card */}
          <div className="lg:col-span-5 space-y-5">
            {/* Country Pill Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
              {COUNTRY_NETWORK_DATA.map((item) => {
                const isSelected = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded text-left border transition-all ${
                      isSelected
                        ? 'bg-ifg-red text-white border-ifg-red shadow-md'
                        : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="text-base">{item.flag}</span>
                      <span className="font-display font-bold text-sm tracking-wide truncate">
                        {item.name[lang]}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-[10px] px-1.5 py-0.5 rounded-sm ${
                        isSelected ? 'bg-black/25 text-white' : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {item.code}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Country Detailed Spec Card */}
            <div className="bg-ifg-navyDark border border-white/15 rounded p-6 space-y-5 relative overflow-hidden">
              <div className="h-1 w-full ifg-route-gradient absolute top-0 left-0" />

              <div className="flex items-start justify-between gap-4 pt-1">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{activeCountry.flag}</span>
                    <h3 className="font-display font-extrabold text-2xl text-white uppercase">
                      {activeCountry.name[lang]}
                    </h3>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 mt-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{activeCountry.status[lang]}</span>
                  </div>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 bg-white/10 border border-white/15 rounded text-white">
                  {activeCountry.code}
                </span>
              </div>

              {/* Warehouse Addresses */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-400">
                  <Building2 className="w-3.5 h-3.5 text-ifg-red" />
                  <span>{t.networkSection.warehouseLabel}</span>
                </div>
                <ul className="space-y-2">
                  {activeCountry.hubs[lang].map((addr, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-slate-200 bg-white/5 p-2.5 rounded border border-white/10"
                    >
                      <MapPin className="w-4 h-4 text-ifg-red shrink-0 mt-0.5" />
                      <span>{addr}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Confirmed Local Delivery Partners */}
              <div className="space-y-2.5 pt-2 border-t border-white/10">
                <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-400">
                  <Truck className="w-3.5 h-3.5 text-ifg-red" />
                  <span>{t.networkSection.carrierLabel}</span>
                </div>

                {activeCountry.carriers.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {activeCountry.carriers.map((c) => (
                      <div
                        key={c.name}
                        className="bg-white rounded p-2 flex flex-col items-center justify-center gap-1 border border-white/20 shadow-sm"
                      >
                        <img
                          src={c.logo}
                          alt={c.name}
                          className="h-7 w-auto object-contain"
                        />
                        <span className="text-[10px] font-mono font-semibold text-ifg-navy text-center truncate w-full">
                          {c.name}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic bg-white/5 p-3 rounded border border-white/10">
                    {t.networkSection.noCarrierNote}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Interactive SVG Asia & Cross-Border Route Map */}
          <div className="lg:col-span-7 bg-ifg-navyDark border border-white/15 rounded p-4 sm:p-6 relative">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-ifg-red inline-block animate-ping" />
                <span>INFINITY FLOW ROUTE CORRIDORS (HANOI HQ ➔ SOUTHEAST ASIA)</span>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-ifg-red inline-block" /> Route Line
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-ifg-blue inline-block" /> IFG Hub Bản Địa
                </span>
              </div>
            </div>

            <div className="relative w-full aspect-[16/11] bg-[#050C1D] rounded border border-white/10 overflow-hidden">
              <svg
                viewBox="0 0 800 520"
                className="w-full h-full"
                role="img"
                aria-label="IFG Fulfillment Global Asia Warehouse Network Map"
              >
                <defs>
                  <linearGradient id="ifgRouteGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#E73F32" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                  <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#E73F32" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#E73F32" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Technical Coordinate Grid Lines */}
                {[100, 200, 300, 400].map((y) => (
                  <line
                    key={`h-${y}`}
                    x1="0"
                    y1={y}
                    x2="800"
                    y2={y}
                    stroke="rgba(255,255,255,0.05)"
                    strokeDasharray="4 4"
                  />
                ))}
                {[160, 320, 480, 640].map((x) => (
                  <line
                    key={`v-${x}`}
                    x1={x}
                    y1="0"
                    x2={x}
                    y2="520"
                    stroke="rgba(255,255,255,0.05)"
                    strokeDasharray="4 4"
                  />
                ))}

                {/* Stylized Continental Asia Landmass Silhouette */}
                <path
                  d="M110,95 L260,75 L390,85 L595,80 L680,130 L640,215 L575,235 L525,255 L505,315 L465,390 L425,350 L395,280 L345,255 L290,295 L230,245 L165,205 Z"
                  fill="#0D1B3A"
                  stroke="#1E3A8A"
                  strokeWidth="1.5"
                />
                {/* Maritime Southeast Asia & Philippines Archipelago Silhouettes */}
                <path
                  d="M620,255 L665,275 L675,335 L630,340 Z"
                  fill="#0D1B3A"
                  stroke="#1E3A8A"
                  strokeWidth="1.5"
                />
                <path
                  d="M420,415 L595,425 L635,465 L445,470 Z"
                  fill="#0D1B3A"
                  stroke="#1E3A8A"
                  strokeWidth="1.5"
                />

                {/* Route Lines from Hanoi HQ to all Southeast Asia Markets */}
                {COUNTRY_NETWORK_DATA.map((hub) => {
                  const isSelected = hub.id === selectedId;
                  const midX = (hanoiOrigin.x + hub.coords.x) / 2;
                  const midY = Math.min(hanoiOrigin.y, hub.coords.y) - 32;
                  const pathD = `M ${hanoiOrigin.x} ${hanoiOrigin.y} Q ${midX} ${midY} ${hub.coords.x} ${hub.coords.y}`;

                  return (
                    <g key={`route-${hub.id}`}>
                      <path
                        d={pathD}
                        fill="none"
                        stroke="url(#ifgRouteGrad)"
                        strokeWidth={isSelected ? 3 : 1.5}
                        strokeOpacity={isSelected ? 1 : 0.45}
                      />
                      <path
                        d={pathD}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth={isSelected ? 2 : 1}
                        strokeOpacity={isSelected ? 0.9 : 0.3}
                        className="animate-route-line"
                      />
                    </g>
                  );
                })}

                {/* Hanoi Headquarters Central Star Node */}
                <g transform={`translate(${hanoiOrigin.x}, ${hanoiOrigin.y})`}>
                  <circle r="16" fill="url(#hubGlow)" />
                  <circle r="6" fill="#FFFFFF" stroke="#E73F32" strokeWidth="3" />
                  <rect
                    x="-46"
                    y="-30"
                    width="92"
                    height="18"
                    rx="3"
                    fill="#E73F32"
                  />
                  <text
                    x="0"
                    y="-18"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    🇻🇳 HANOI HQ
                  </text>
                </g>

                {/* Interactive Country Hub Nodes */}
                {COUNTRY_NETWORK_DATA.map((hub) => {
                  const isSelected = hub.id === selectedId;
                  return (
                    <g
                      key={hub.id}
                      transform={`translate(${hub.coords.x}, ${hub.coords.y})`}
                      onClick={() => setSelectedId(hub.id)}
                      className="cursor-pointer"
                    >
                      {isSelected && <circle r="26" fill="url(#hubGlow)" />}
                      <circle
                        r={isSelected ? 8 : 5.5}
                        fill={isSelected ? '#E73F32' : '#0537C6'}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <rect
                        x="-48"
                        y="12"
                        width="96"
                        height="20"
                        rx="3"
                        fill={isSelected ? '#E73F32' : '#0A1633'}
                        stroke={isSelected ? '#FFFFFF' : 'rgba(255,255,255,0.25)'}
                        strokeWidth="1"
                      />
                      <text
                        x="0"
                        y="25"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="600"
                      >
                        {hub.flag} {hub.code}
                      </text>
                    </g>
                  );
                })}

                {/* Brazil (São Paulo) LATAM Expansion Inset Box */}
                <g
                  transform="translate(24, 415)"
                  onClick={() => setSelectedId('other_asia')}
                  className="cursor-pointer"
                >
                  <rect
                    width="185"
                    height="82"
                    rx="4"
                    fill="#0A1633"
                    stroke="rgba(255,255,255,0.2)"
                  />
                  <text
                    x="12"
                    y="22"
                    fill="#E73F32"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    🌎 LATAM HUB EXPANSION
                  </text>
                  <text
                    x="12"
                    y="42"
                    fill="#FFFFFF"
                    fontSize="12"
                    fontWeight="700"
                  >
                    🇧🇷 São Paulo, Brazil
                  </text>
                  <text
                    x="12"
                    y="62"
                    fill="#94A3B8"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Active since 04/2024
                  </text>
                </g>
              </svg>
            </div>

            {/* Bottom HQ Info Bar */}
            <div className="mt-4 flex items-center justify-between text-xs font-mono text-slate-300 bg-white/5 px-4 py-2.5 rounded border border-white/10">
              <span>{t.networkSection.hqBadge}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
