import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Plane, Ship, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { COUNTRY_NETWORK_DATA } from '../i18n/translations';
import { QuoteFormSection } from '../components/QuoteFormSection';

export const ServiceShippingPage: React.FC = () => {
  const { lang, t } = useLanguage();

  const serviceData = t.coreServices.items[1];

  return (
    <div>
      {/* Header Fold */}
      <section className="bg-ifg-navy text-white pt-12 pb-16 border-b border-white/10 bg-technical-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link to="/" className="hover:text-white">
              HOME
            </Link>
            <span>/</span>
            <span className="text-ifg-red uppercase">02. CROSS-BORDER & LAST-MILE LOGISTICS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/10 text-xs font-mono text-emerald-400">
                <Truck className="w-4 h-4 text-ifg-red" />
                <span>FIRST-MILE (CN/VN) + LAST-MILE (PH · TH · MY · MM)</span>
              </div>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-none">
                {serviceData.title}
              </h1>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {serviceData.desc}
              </p>
              <a
                href="#quote-form"
                className="inline-flex items-center gap-2 bg-ifg-red hover:bg-ifg-redHover text-white font-semibold text-sm px-6 py-3 rounded transition-all"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Dual Real Operational Photos (J&T Loading + International Hub) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-4">
            <div className="md:col-span-5 h-72 sm:h-80 rounded overflow-hidden border border-white/15 relative">
              <img
                src="/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/xe-tai-jnt-boc-xep-hang-ifg.jpg"
                alt="J&T Express Truck Loading IFG Parcels"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute bottom-3 left-3 bg-ifg-navyDark/90 px-3 py-1.5 rounded border border-white/15 font-mono text-xs text-white">
                ∞ Direct J&T Express Handover at Local Hub
              </div>
            </div>

            <div className="md:col-span-7 h-72 sm:h-80 rounded overflow-hidden border border-white/15 relative">
              <img
                src="/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/kho-tap-ket-hang-quoc-te-1.jpg"
                alt="International Cross-Border Consolidation Warehouse"
                className="w-full h-full object-cover object-bottom"
              />
              <div className="absolute bottom-3 left-3 bg-ifg-navyDark/90 px-3 py-1.5 rounded border border-white/15 font-mono text-xs text-white">
                ∞ Vietnam Cross-Border Line-Haul & Regional Hubs
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stage 1: First-Mile Cross-Border Line-Haul */}
      <section className="py-20 bg-white border-b border-ifg-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-ifg-red font-bold">
                ∞ STAGE 01 — FIRST-MILE CROSS-BORDER LINE-HAUL
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase text-ifg-navy">
                {lang === 'zh'
                  ? '头程干线：越南直发东南亚专线（空运、海运与跨境陆运）'
                  : lang === 'en'
                  ? 'Stage 1: Dedicated Cross-Border Line-Haul From Vietnam to Southeast Asia'
                  : 'Chặng 1: Tuyến Vận Chuyển Quốc Tế Chuyên Tuyến Từ Việt Nam Đi Đông Nam Á'}
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                {lang === 'zh'
                  ? 'IFG 建立专业的跨国专线干线网络，灵活组合跨境陆运、海运与空运专线。保障正规快速清关、全程温控与货物安全，并无缝对接各国本土仓储中枢。'
                  : lang === 'en'
                  ? 'IFG organizes dedicated cross-border freight routes combining air, sea, and multimodal cross-border trucking. We ensure fast customs clearance, safe cargo handling, and real-time tracking straight into our local hub network.'
                  : 'IFG tổ chức mạng lưới vận tải quốc tế chuyên nghiệp, kết hợp linh hoạt đường bộ liên vận, đường biển và đường hàng không. Đảm bảo thủ tục thông quan chính ngạch nhanh chóng, an toàn và đồng bộ dữ liệu theo dõi hành trình về thẳng hệ thống kho bản địa.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {[
                  { icon: <Plane className="w-5 h-5 text-ifg-red" />, mode: 'Air Freight', desc: 'Tuyến bay nhanh cho hàng giá trị cao & test mẫu' },
                  { icon: <Ship className="w-5 h-5 text-ifg-blue" />, mode: 'Sea Freight', desc: 'Tối ưu chi phí cho lô hàng số lượng lớn' },
                  { icon: <Truck className="w-5 h-5 text-ifg-red" />, mode: 'Land Cross-Border', desc: 'Tuyến bộ xuyên biên giới Đông Nam Á liên tục' },
                ].map((m) => (
                  <div key={m.mode} className="p-4 rounded bg-ifg-surface border border-ifg-border space-y-1.5">
                    {m.icon}
                    <div className="font-display font-bold text-lg text-ifg-navy">{m.mode}</div>
                    <p className="text-xs text-slate-600">{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Line-Haul Capabilities Highlight Card */}
            <div className="lg:col-span-5 bg-ifg-surface border border-ifg-border rounded p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase text-ifg-navy">
                  TIÊU CHUẨN VẬN HÀNH QUỐC TẾ
                </span>
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="rounded overflow-hidden border border-ifg-border bg-white">
                <img
                  src="/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/kho-tap-ket-hang-quoc-te-2.jpg"
                  alt="IFG Cross-Border Line-Haul Hub"
                  className="w-full h-56 object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-white p-3 rounded border border-ifg-border">
                  <div className="font-mono text-xs text-slate-500">Thời gian toàn trình</div>
                  <div className="font-display font-extrabold text-lg text-ifg-navy">2 — 4 Ngày</div>
                </div>
                <div className="bg-white p-3 rounded border border-ifg-border">
                  <div className="font-mono text-xs text-slate-500">Bảo hiểm hàng hóa</div>
                  <div className="font-display font-extrabold text-lg text-emerald-600">100% Giá trị</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stage 2: Confirmed Last-Mile Carrier Matrix by Country */}
      <section className="py-20 bg-ifg-surface border-b border-ifg-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-ifg-red font-bold mb-2">
              ∞ STAGE 02 — CONFIRMED LAST-MILE CARRIER MATRIX
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase text-ifg-navy">
              {lang === 'zh'
                ? '各国本土尾程派送合作伙伴矩阵'
                : lang === 'en'
                ? 'Direct Last-Mile Carrier Integrations by Country'
                : 'Liên Minh Hãng Giao Hàng Chặng Cuối Theo Từng Quốc Gia'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COUNTRY_NETWORK_DATA.slice(0, 4).map((country) => (
              <div
                key={country.id}
                className="bg-white border border-ifg-border rounded p-6 space-y-4 shadow-sm"
              >
                <div className="flex items-center justify-between pb-3 border-b border-ifg-border">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{country.flag}</span>
                    <h3 className="font-display font-extrabold text-2xl text-ifg-navy">
                      {country.name[lang]}
                    </h3>
                  </div>
                  <span className="font-mono text-xs px-2.5 py-1 bg-ifg-navy text-white rounded">
                    {country.carriers.length} Carriers
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {country.carriers.map((c) => (
                    <div
                      key={c.name}
                      className="p-3 rounded bg-ifg-surface border border-ifg-border flex flex-col items-center justify-center gap-1.5"
                    >
                      <img src={c.logo} alt={c.name} className="h-8 w-auto object-contain" />
                      <span className="font-mono text-[11px] font-semibold text-ifg-navy text-center">
                        {c.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="text-xs text-slate-600 flex items-center gap-2 pt-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{country.status[lang]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteFormSection defaultService={t.quoteForm.fields.serviceOptions[1]} />
    </div>
  );
};
