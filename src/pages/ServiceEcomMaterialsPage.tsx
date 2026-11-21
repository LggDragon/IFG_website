import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PackageCheck, Factory, BarChart3, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { QuoteFormSection } from '../components/QuoteFormSection';

export const ServiceEcomMaterialsPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const serviceData = t.coreServices.items[2];

  const pillars = [
    {
      num: '01',
      icon: <Factory className="w-6 h-6 text-ifg-red" />,
      title:
        lang === 'zh'
          ? '中越源头工厂寻源与供应链对接'
          : lang === 'en'
          ? 'Direct Factory Sourcing & Supply Verification'
          : 'Giải Pháp Nguồn Hàng & Nguyên Liệu Sản Xuất Đầu Vào',
      items:
        lang === 'zh'
          ? [
              '直连越南及区域优质源头代工厂，支持 OEM/ODM 定制',
              '入仓前严格执行样品检验与大货品质抽检，降低次品退货率',
              '保障广告爆单期间货源充足不断货，显著降低采购成本（COGS）',
            ]
          : lang === 'en'
          ? [
              'Direct connection to vetted local manufacturers & certified OEM/ODM suppliers',
              'Pre-shipment quality inspection to eliminate defective SKU returns',
              'Stable inventory supply when scaling ad campaigns',
            ]
          : [
              'Kết nối trực tiếp hệ sinh thái xưởng sản xuất uy tín với giá gốc tận xưởng',
              'Kiểm định chất lượng mẫu và lô hàng ngay tại đầu nguồn trước khi xuất đi quốc tế',
              'Chủ động nguồn cung liên tục khi doanh nghiệp đẩy mạnh ngân sách quảng cáo (Scale Ads)',
            ],
    },
    {
      num: '02',
      icon: <PackageCheck className="w-6 h-6 text-ifg-blue" />,
      title:
        lang === 'zh'
          ? '国际出口级防震包装辅料供应'
          : lang === 'en'
          ? 'Export-Grade Anti-Shock Packaging Materials'
          : 'Cung Cấp Vật Tư Đóng Gói Tiêu Chuẩn Xuất Khẩu',
      items:
        lang === 'zh'
          ? [
              '3-5-7层高耐压瓦楞纸箱、气柱袋、防震泡沫、防水防伪快递袋',
              '专为美妆液体、保健品、电子产品及易碎品设计的加固方案',
              '科学优化包裹体积重（DIM Weight），大幅节省跨境头程运费',
            ]
          : lang === 'en'
          ? [
              '3-5-7 ply cartons, air-column cushioning, tamper-proof mailers & thermal barcode labels',
              'Specialized protection for cosmetics, liquids, supplements & fragile electronics',
              'Dimensional weight (DIM) optimization to reduce international freight charges',
            ]
          : [
              'Thùng carton 3-5-7 lớp chịu lực, màng xốp hơi, túi khí chèn hàng, băng keo & tem nhãn mã vạch',
              'Bảo vệ tối đa cho mỹ phẩm, chất lỏng, thực phẩm chức năng và thiết bị điện tử',
              'Tối ưu kích thước đóng gói giúp giảm trọng lượng thể tích tính cước vận chuyển quốc tế',
            ],
    },
    {
      num: '03',
      icon: <BarChart3 className="w-6 h-6 text-ifg-red" />,
      title:
        lang === 'zh'
          ? 'WMS/CRM 系统与 Call Tagging 电销数据赋能'
          : lang === 'en'
          ? 'WMS, CRM & Call-Tagging Data Infrastructure'
          : 'Hạ Tầng Công Nghệ WMS, CRM & Phân Tích Dữ Liệu TMĐT',
      items:
        lang === 'zh'
          ? [
              '实时 WMS 仓储管理与 OMS 订单自动流转',
              'Call Tagging 通话标签分析消费者拒收原因与复购偏好',
              '实证帮助跨境品牌提升高达 30% 销售额与净利润率',
            ]
          : lang === 'en'
          ? [
              'Real-time WMS inventory portal & automated OMS order synchronization',
              'Call Tagging analytics capturing buyer feedback and conversion triggers',
              'Proven to increase merchant revenue by up to 30% across Asian markets',
            ]
          : [
              'Trang bị phần mềm quản lý kho WMS, CRM đồng bộ trạng thái đơn hàng thời gian thực',
              'Gắn thẻ cuộc gọi (Call Tagging) và phân tích dữ liệu hành vi mua hàng từng quốc gia',
              'Giúp doanh nghiệp tối ưu kịch bản bán hàng và tăng trưởng tới 30% doanh thu',
            ],
    },
  ];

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
            <span className="text-ifg-red uppercase">03. E-COM MATERIALS & SOURCING</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/10 text-xs font-mono text-amber-400">
                <PackageCheck className="w-4 h-4 text-ifg-red" />
                <span>FACTORY SOURCING · ANTI-SHOCK PACKAGING · CALL TAGGING (+30% REV)</span>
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

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-4">
            <div className="md:col-span-7 h-72 sm:h-80 rounded overflow-hidden border border-white/15">
              <img
                src="/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/kho-tap-ket-hang-quoc-te-2.jpg"
                alt="IFG E-Commerce Packaging & Material Hub"
                className="w-full h-full object-cover object-bottom"
              />
            </div>
            <div className="md:col-span-5 h-72 sm:h-80 rounded overflow-hidden border border-white/15">
              <img
                src="/assets/02-dich-vu-fulfillment-kho-van/van-hanh-dong-goi-kho-quoc-te.jpg"
                alt="IFG Anti-Shock Parcel Packing"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3 Pillars Detail */}
      <section className="py-20 bg-white border-b border-ifg-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {pillars.map((p) => (
              <div
                key={p.num}
                className="bg-ifg-surface border border-ifg-border rounded p-6 sm:p-8 space-y-5 relative overflow-hidden"
              >
                <div className="h-1 w-full ifg-route-gradient absolute top-0 left-0" />
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded bg-white border border-ifg-border">
                    {p.icon}
                  </div>
                  <span className="font-display font-extrabold text-3xl text-slate-300">
                    {p.num}
                  </span>
                </div>
                <h2 className="font-display font-extrabold text-2xl text-ifg-navy">
                  {p.title}
                </h2>
                <ul className="space-y-3 text-sm text-slate-700">
                  {p.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-ifg-red shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteFormSection defaultService={t.quoteForm.fields.serviceOptions[2]} />
    </div>
  );
};
