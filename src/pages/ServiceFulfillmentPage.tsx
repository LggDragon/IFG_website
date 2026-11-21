import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Warehouse,
  PhoneCall,
  PackageCheck,
  Banknote,
  Building2,
  ShieldCheck,
  Calculator,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import '../safeer-home.css';
import { SafeerNavbar, SafeerDiagonalArrow } from '../components/SafeerNavbar';
import { SafeerGooeyFilter } from '../components/SafeerHero';
import { AsiaNetworkMap } from '../components/AsiaNetworkMap';
import { FulfillmentPricingCalculator } from '../components/FulfillmentPricingCalculator';
import { CountryMarketIntelligenceSection } from '../components/CountryMarketIntelligenceSection';

gsap.registerPlugin(ScrollTrigger);

export const ServiceFulfillmentPage: React.FC = () => {
  const { lang } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeStation, setActiveStation] = useState(0);
  const [quickQuoteSent, setQuickQuoteSent] = useState(false);
  const [quickQuoteInput, setQuickQuoteInput] = useState('');

  // 6 Lifecycle Stations
  const lifecycleStations = [
    {
      step: '01',
      title:
        lang === 'zh'
          ? '头程接货与入库严苛质检 (Inbound QC)'
          : lang === 'en'
          ? 'Inbound Receiving & Strict SKU Quality Control'
          : 'Nhận Hàng & Kiểm Định Đầu Vào Nghiêm Ngặt',
      desc:
        lang === 'zh'
          ? '接收来自越南/中国工厂的货物，核对装箱单与实物数量，检查外观完好度，按 SKU 分类贴码并同步录入 WMS 系统。'
          : lang === 'en'
          ? 'Coordinate shipment schedules, verify parcel quantities against manifests, inspect exterior condition, classify by SKU, and log directly into WMS.'
          : 'Thiết lập lịch nhận hàng, đối chiếu số lượng/chủng loại với chứng từ, kiểm định ngoại quan sản phẩm, phân loại theo mã SKU và ghi nhận vào hệ thống WMS.',
      isometricImg: '/assets/07-mau-icon-isometric-freezpak/port.png',
      kpi: '100% SKU Barcoded',
    },
    {
      step: '02',
      title:
        lang === 'zh'
          ? 'IFG 智能海外仓存储 (24/7 WMS)'
          : lang === 'en'
          ? 'Smart Local Warehouse Storage & 24/7 Real-Time WMS'
          : 'Lưu Trữ Kho Thông Minh IFG & Quản Trị WMS 24/7',
      desc:
        lang === 'zh'
          ? '恒温恒湿分区存放（适合美妆、保健品、服装、家居等），记录批次号与精准库位（Bin Location），客户 24/7 随时在线查看实时库存。'
          : lang === 'en'
          ? 'Climate-controlled storage tailored to cosmetics, supplements, apparel, and electronics. Track lot numbers, bin locations, and live stock 24/7.'
          : 'Bảo quản trong môi trường kiểm soát nhiệt độ/độ ẩm phù hợp từng ngành hàng. Ghi nhận số lô, vị trí kệ (bin location) và truy cập tồn kho minh bạch 24/7.',
      isometricImg: '/assets/07-mau-icon-isometric-freezpak/truck_open.png',
      kpi: '24/7 Live WMS Portal',
    },
    {
      step: '03',
      title:
        lang === 'zh'
          ? '海外本土母语电销审单 (Native Telesales)'
          : lang === 'en'
          ? 'Native-Speaking Telesales & Call Tagging'
          : 'Telesales Bản Địa Xác Nhận Đơn & Gắn Thẻ Cuộc Gọi',
      desc:
        lang === 'zh'
          ? '泰国、菲律宾、马来西亚、印尼等本土员工主动致电/短信确认订单与收货地址，打标 Call Tagging 大幅提升确认率并降低拒收率。'
          : lang === 'en'
          ? 'Native agents in Thailand, Philippines, Malaysia & Indonesia confirm orders via phone/SMS and apply Call Tagging to boost conversion and cut returns.'
          : 'Đội ngũ nhân sự bản địa gọi điện/SMS xác nhận đơn hàng, cập nhật tức thì thay đổi địa chỉ/số lượng và gắn thẻ Call Tagging giúp tăng tỷ lệ chốt đơn.',
      isometricImg: '/assets/02-dich-vu-fulfillment-kho-van/doi-ngu-nhan-su-kho-ban-dia-ifg.jpg',
      kpi: '+30% Revenue Lift',
    },
    {
      step: '04',
      title:
        lang === 'zh'
          ? '国际标准防震拣货打包 (Pick & Pack)'
          : lang === 'en'
          ? 'Anti-Shock Pick, Pack & Dispatch'
          : 'Truy Xuất, Đóng Gói Chống Sốc & Xuất Kho Đúng Hẹn',
      desc:
        lang === 'zh'
          ? '按单精准拣货，使用专业防震耗材严密包装，张贴符合当地快递规范的条码面单，准时出库交接。'
          : lang === 'en'
          ? 'Precision SKU picking, multi-layer anti-shock cushioning, localized barcode labeling, and automated stock deduction reports.'
          : 'Truy xuất đơn tự động trên OMS/WMS, đóng gói tỉ mỉ bằng vật liệu chống sốc chuyên dụng, dán nhãn mã vạch chuẩn từng thị trường và xuất kho đúng hẹn.',
      isometricImg: '/assets/02-dich-vu-fulfillment-kho-van/van-hanh-dong-goi-kho-quoc-te.jpg',
      kpi: '98% On-Time SLA',
    },
    {
      step: '05',
      title:
        lang === 'zh'
          ? '本土五大尾程快递派送与 COD 代收'
          : lang === 'en'
          ? 'Tier-1 Last-Mile Delivery & Doorstep COD Collection'
          : 'Giao Hàng Chặng Cuối & Thu Hộ Tiền Mặt (COD)',
      desc:
        lang === 'zh'
          ? '直连 J&T、Flash、SPX、LEX (Lazada)、Ninja Van、Royal 完成最后一公里派送并安全代收现金；退件自动回仓重新质检上架（Re-fulfillment）。'
          : lang === 'en'
          ? 'Direct handover to J&T, Flash, SPX, LEX, Ninja Van & Royal for doorstep COD collection. Returned parcels are inspected and restocked for re-fulfillment.'
          : 'Phối hợp J&T, Flash, SPX, LEX (Lazada), Ninja Van, Royal giao tận tay và thu tiền mặt COD. Đơn hoàn được kiểm tra nhập lại kho để tái sử dụng (Re-fulfillment).',
      isometricImg: '/assets/07-mau-icon-isometric-freezpak/last_mile.png',
      kpi: 'Direct API Tracking',
    },
    {
      step: '06',
      title:
        lang === 'zh'
          ? '每周三、周五固定两次 COD 对账回款'
          : lang === 'en'
          ? 'Twice-Weekly COD Reconciliation (Wednesday & Friday)'
          : 'Đối Soát & Chuyển Khoản COD 2 Lần/Tuần (Thứ 4 & Thứ 6)',
      desc:
        lang === 'zh'
          ? '依托拥有 10 年银行金融背景的股东团队，每周三与周五固定两次对账结算，按极具竞争力的汇率安全打款至您的账户。'
          : lang === 'en'
          ? 'Backed by 10+ years of banking governance, IFG reconciles order-by-order and transfers converted COD funds every Wednesday and Friday.'
          : 'Với 10 năm kinh nghiệm ngân hàng của cổ đông IFG, tiền COD được đối soát tự động và chuyển khoản cố định 2 lần/tuần vào Thứ 4 và Thứ 6 với tỷ giá tối ưu.',
      isometricImg: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/xe-tai-jnt-boc-xep-hang-ifg.jpg',
      kpi: 'Wed & Fri Payout',
    },
  ];

  // 5 Modular Capabilities
  const subServicesRows = [
    {
      num: '01',
      icon: <Warehouse className="w-5 h-5 text-amber-400" />,
      title:
        lang === 'zh'
          ? 'IFG 智能云仓与 24/7 WMS 库存管理'
          : lang === 'en'
          ? 'IFG Smart Storage & 24/7 Real-Time WMS'
          : 'Lưu Trữ Kho Thông Minh IFG & Quản Trị WMS 24/7',
      desc:
        lang === 'zh'
          ? '零起订量门槛（No MOQ），按实际使用计费。提供恒温恒湿保存、多级安防监控与货物保险，支持 24/7 在线查看 SKU 库存与库位。'
          : lang === 'en'
          ? 'Zero MOQ, pay-as-you-go warehousing with climate control, multi-layer security, cargo insurance, and 24/7 live SKU bin tracking.'
          : 'Không yêu cầu số đơn tối thiểu (No MOQ). Môi trường kiểm soát nhiệt độ/độ ẩm, an ninh đa lớp, bảo hiểm hàng hóa và tài khoản WMS theo dõi tồn kho 24/7.',
    },
    {
      num: '02',
      icon: <PhoneCall className="w-5 h-5 text-rose-400" />,
      title:
        lang === 'zh'
          ? '海外本土母语电销审单与 Call Tagging 分析'
          : lang === 'en'
          ? 'Native-Speaking Telesales & Call-Tagging Analytics'
          : 'Telesales Bản Địa Xác Nhận Đơn & Phân Tích Dữ Liệu Cuộc Gọi',
      desc:
        lang === 'zh'
          ? '100% 当地母语团队致电确认订单、修改地址并打标通话数据，帮助卖家提升高达 30% 销售额并显著降低尾程拒收率。'
          : lang === 'en'
          ? '100% native agents confirm orders, update delivery details in real time, and tag call outcomes to lift revenue by up to 30%.'
          : 'Đội ngũ người bản xứ gọi điện/SMS xác nhận đơn, giải đáp thắc mắc và gắn thẻ cuộc gọi (Call Tagging) giúp tối ưu tới 30% doanh thu và giảm hoàn.',
    },
    {
      num: '03',
      icon: <PackageCheck className="w-5 h-5 text-emerald-400" />,
      title:
        lang === 'zh'
          ? '防震拣货打包与退件二次上架 (Re-Fulfillment)'
          : lang === 'en'
          ? 'Anti-Shock Pick & Pack + Return Re-Fulfillment'
          : 'Đóng Gói Chống Sốc & Xử Lý Hàng Hoàn (Re-Fulfillment)',
      desc:
        lang === 'zh'
          ? '严格防震包装保护易碎品与液体；尾程退回包裹自动回仓质检、重新录入 WMS 库存并用于新订单二次发货。'
          : lang === 'en'
          ? 'Export-grade cushioning for fragile goods. Returned parcels are inspected, restocked into WMS, and re-dispatched for new orders.'
          : 'Đóng gói chống sốc chuẩn quốc tế; đơn hoàn được nhận lại kho, kiểm tra ngoại quan và cập nhật lên WMS để tái xuất kho cho đơn hàng mới.',
    },
    {
      num: '04',
      icon: <Banknote className="w-5 h-5 text-amber-300" />,
      title:
        lang === 'zh'
          ? 'COD 代收货款与每周三、周五固定两次对账回款'
          : lang === 'en'
          ? 'COD Collection & Twice-Weekly Settlement (Wed & Fri)'
          : 'Thu Hộ COD & Đối Soát Chuyển Khoản Thứ 4 - Thứ 6 Hàng Tuần',
      desc:
        lang === 'zh'
          ? '10年银行风控经验加持，每周三、周五准时对账打款，明细透明、汇率最优，彻底解决跨境卖家资金回笼慢痛点。'
          : lang === 'en'
          ? 'Banking-grade financial governance with fixed Wednesday & Friday settlements, transparent fee breakdowns, and optimal FX rates.'
          : 'Quản trị bởi cổ đông 10 năm kinh nghiệm ngân hàng: đối soát chi tiết từng đơn và chuyển khoản cố định vào Thứ 4 & Thứ 6 hàng tuần với tỷ giá tối ưu.',
    },
    {
      num: '05',
      icon: <Building2 className="w-5 h-5 text-purple-400" />,
      title:
        lang === 'zh'
          ? '企业出海定制：独立建仓、本土团队招聘与合规注册 (Enterprise Setup)'
          : lang === 'en'
          ? 'Enterprise Setup: Local Warehouse Leasing, Native HR & Legal'
          : 'Gói Mở Rộng Enterprise Setup: Thuê Kho, Tuyển Nhân Sự & Pháp Lý Bản Địa',
      desc:
        lang === 'zh'
          ? '协助大中型企业在亚洲各国寻租仓库/办公室、招聘培训本土团队、办理当地公司注册与产品准入资质。'
          : lang === 'en'
          ? 'End-to-end support for enterprises establishing their own local warehouse, native telesales/ops staff, company registration, and product permits.'
          : 'Hỗ trợ tìm thuê kho bãi/văn phòng bản địa, tuyển dụng & đào tạo nhân sự bản xứ, tư vấn mở công ty, giấy phép lưu hành sản phẩm và hoạch định dòng tiền quốc tế.',
    },
  ];

  // GSAP Entrance Animations
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.sc-hero-plane', {
          y: 35,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out',
        });

        gsap.utils.toArray<HTMLElement>('.safeer-section-reveal').forEach((sec) => {
          gsap.from(sec.querySelectorAll('.section-subtitle, .section-title, .sc-card'), {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          });
        });
      });
    },
    { scope: rootRef, dependencies: [lang] }
  );

  return (
    <div ref={rootRef} className="safeer-home-root safeer-fulfillment-page">
      <div className="page-wrapper">
        <div className="main-wrapper">
          {/* =====================================================================
              SAFEER TOP OVERLAID NAVBAR WITH SCULPTED NOTCH & ENLARGED LOGO
          ===================================================================== */}
          <SafeerNavbar />

          {/* =====================================================================
              SECTION 1: SAFEER PAGE HERO (.section_page-hero.is-about style)
          ===================================================================== */}
          <div
            id="service-hero"
            className="section_page-hero is-about"
            style={{
              backgroundImage:
                'url(/assets/02-dich-vu-fulfillment-kho-van/kho-thong-minh-a-warehouse-hero.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderRadius: 'var(--_size---border-radius--radius-l, 16px)',
              position: 'relative',
              overflow: 'hidden',
              paddingTop: 'clamp(84px, 11vh, 110px)',
              paddingBottom: 'clamp(32px, 4vh, 48px)',
            }}
          >
            <div className="padding-global" style={{ position: 'relative', zIndex: 2, width: '100%', margin: 'auto 0' }}>
              <div className="w-layout-blockcontainer container-large w-container">
                <div
                  className="page-hero_wrapper"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    maxWidth: '980px',
                    margin: '0 auto',
                    gap: 'clamp(14px, 2vh, 24px)',
                  }}
                >
                  {/* Atmospheric Brand Badge */}
                  <div
                    className="sc-hero-plane"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '6px 18px',
                      borderRadius: '999px',
                      backgroundColor: 'rgba(254,189,26,0.16)',
                      border: '1px solid rgba(254,189,26,0.55)',
                      color: '#febd1a',
                      fontSize: 'clamp(11px, 0.85vw, 12.5px)',
                      fontWeight: 700,
                      letterSpacing: '0.14em',
                      fontFamily: '"JetBrains Mono", monospace',
                    }}
                  >
                    <span>∞ 01. FULFILLMENT & SMART WAREHOUSE NETWORK</span>
                  </div>

                  {/* Main Display Heading */}
                  <div className="page-hero_title">
                    <h1
                      className="sc-hero-plane display-heading text-color-white"
                      style={{
                        fontSize: 'clamp(30px, 3.8vw, 56px)',
                        lineHeight: 1.14,
                        fontWeight: 800,
                        letterSpacing: '-0.03em',
                        margin: 0,
                        color: '#ffffff',
                      }}
                    >
                      {lang === 'zh'
                        ? '本土智能海外仓存储与全托管出海代发'
                        : lang === 'en'
                        ? 'Smart Local Warehousing & End-to-End Fulfillment'
                        : 'Hạ Tầng Kho Vận Bản Địa & Vận Hành Chuẩn Quốc Tế'}
                    </h1>
                  </div>

                  {/* Editorial Subtext */}
                  <p
                    className="sc-hero-plane"
                    style={{
                      maxWidth: '760px',
                      color: 'rgba(255,255,255,0.92)',
                      fontSize: 'clamp(14.5px, 1.1vw, 17.5px)',
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {lang === 'zh'
                      ? '消除海外重资产建仓负担，提供智能 WMS 仓储管理、本土母语电销审单、防震包装与每周三/周五固定两次 COD 回款。支持 1 单起发，零起订量门槛。'
                      : lang === 'en'
                      ? 'Eliminate fixed overseas overhead with 24/7 real-time WMS inventory tracking, native-speaking telesales, export-grade packaging, and twice-weekly COD payouts. Zero MOQ threshold.'
                      : 'Giải bài toán chi phí cố định khi xuất hàng ra nước ngoài: Lưu kho thông minh, WMS thời gian thực, Telesales bản xứ, đóng gói chống sốc và đối soát COD Thứ 4 & Thứ 6. Không áp đặt sản lượng tối thiểu (No MOQ).'}
                  </p>

                  {/* Safeer HUD Proof Chips */}
                  <div
                    className="sc-hero-plane"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      flexWrap: 'wrap',
                      marginTop: '4px',
                    }}
                  >
                    {[
                      '0 ĐƠN TỐI THIỂU (NO MOQ)',
                      'HỖ TRỢ LƯU KHO FREE',
                      'ĐỐI SOÁT COD THỨ 4 & THỨ 6',
                      '100% NHÂN SỰ BẢN ĐỊA',
                    ].map((pill, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: 'clamp(11px, 0.8vw, 12px)',
                          fontWeight: 700,
                          padding: '6px 14px',
                          borderRadius: '999px',
                          backgroundColor: 'rgba(10,22,51,0.82)',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255,255,255,0.22)',
                          color: '#ffffff',
                          fontFamily: '"JetBrains Mono", monospace',
                          letterSpacing: '0.04em',
                        }}
                      >
                        ✓ {pill}
                      </span>
                    ))}
                  </div>

                  {/* Primary CTA Buttons */}
                  <div className="sc-hero-plane flex flex-wrap items-center justify-center gap-4" style={{ marginTop: '8px' }}>
                    <a href="#pricing-benchmark" className="button-primary w-inline-block">
                      <div className="button-primary_text-block">
                        <div className="button-primary_text">Xem Khung Phí Dịch Vụ ↓</div>
                      </div>
                      <div className="button-primary_icon-block">
                        <div className="button-primary_icon w-embed">
                          <SafeerDiagonalArrow />
                        </div>
                      </div>
                      <SafeerGooeyFilter />
                    </a>

                    <a
                      href="#market-intelligence"
                      className="px-6 py-3.5 rounded-full border border-white/30 text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-white/10 transition-all backdrop-blur-md"
                    >
                      Hồ Sơ 4 Thị Trường ↓
                    </a>

                    <a
                      href="#workflow"
                      className="px-6 py-3.5 rounded-full border border-white/15 text-slate-300 font-mono text-xs font-bold uppercase tracking-wider hover:bg-white/10 transition-all backdrop-blur-md"
                    >
                      Quy Trình 6 Bước →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Dark Gradient Scrim Layer */}
            <div
              className="black-overlay"
              style={{
                background:
                  'linear-gradient(180deg, rgba(8,12,24,0.7) 0%, rgba(8,12,24,0.5) 45%, rgba(8,12,24,0.92) 100%)',
              }}
            />
          </div>

          {/* =====================================================================
              SECTION 2: INDUSTRIAL BENCHMARKS & ASYMMETRIC OVERVIEW
          ===================================================================== */}
          <section className="safeer-section-reveal py-20 bg-white border-b border-[rgba(15,10,1,0.08)]">
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  {/* Left Column (5 cols): 4 Massive Industrial KPIs */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="section-subtitle">
                      <div className="text-size-regular font-mono text-xs text-[#E73F32] font-bold tracking-widest uppercase">
                        (NĂNG LỰC ĐÃ KIỂM CHỨNG)
                      </div>
                    </div>
                    <div className="divide-y divide-[rgba(15,10,1,0.08)] border-y border-[rgba(15,10,1,0.08)]">
                      {[
                        { num: '8.000.000+', label: 'Đơn hàng xử lý & giao thành công hàng năm' },
                        { num: '0 ĐƠN / NO MOQ', label: 'Không ép sản lượng, phục vụ từ 1 đơn hàng đầu tiên' },
                        { num: 'THỨ 4 & THỨ 6', label: 'Lịch đối soát & chuyển khoản dòng tiền COD cố định' },
                        { num: '98% SLA', label: 'Tỷ lệ xuất kho và bàn giao đúng hẹn cho đơn vị vận chuyển' },
                      ].map((stat, idx) => (
                        <div key={idx} className="py-4">
                          <div
                            style={{
                              fontFamily: 'Saprona, "Be Vietnam Pro", sans-serif',
                              fontSize: 'clamp(28px, 2.5vw, 38px)',
                              fontWeight: 800,
                              color: '#0A1633',
                              lineHeight: 1.1,
                            }}
                          >
                            {stat.num}
                          </div>
                          <div className="text-xs text-slate-500 font-medium mt-1">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column (7 cols): Editorial Narrative */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="section-title">
                      <h2
                        className="display-6xl"
                        style={{
                          fontSize: 'clamp(26px, 2.6vw, 40px)',
                          lineHeight: 1.2,
                          color: '#0A1633',
                          fontWeight: 700,
                        }}
                      >
                        {lang === 'zh'
                          ? '告别海外重资产建仓，按实际单量灵活付费'
                          : lang === 'en'
                          ? 'Eliminate Fixed Overseas Overhead — Pay Only For Actual Orders'
                          : 'Xóa Bỏ Rào Cản Chi Phí Cố Định Kho Bãi & Nhân Sự Nước Ngoài'}
                      </h2>
                    </div>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {lang === 'zh'
                        ? '自建海外仓需要承担高昂的场地租金、设备投入、WMS系统开发及本土员工管理成本。IFG 为您提供全托管仓配履约，让您专注前端营销与选品。'
                        : lang === 'en'
                        ? 'Operating your own overseas warehouse requires heavy fixed investment in leases, racking, WMS software, and local labor. IFG handles the entire fulfillment lifecycle so you can focus 100% on marketing and product growth.'
                        : 'Tự thuê kho bãi, mua trang thiết bị bảo quản, triển khai phần mềm quản lý và tuyển dụng nhân sự bản địa tại nước ngoài đòi hỏi chi phí cố định rất lớn. IFG thay bạn hoàn thành trọn gói mọi khâu lưu kho, xử lý đơn và thu tiền COD với mô hình chỉ trả phí theo số lượng thực tế sử dụng.'}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {[
                        'Miễn phí 100% chi phí lưu kho',
                        'Cấp tài khoản WMS quản lý tồn kho 24/7',
                        'Đội ngũ Telesales bản xứ thông thạo tiếng địa phương',
                        'Đối soát và chuyển tiền COD 2 lần/tuần',
                        'Bảo hiểm hàng hóa đền bù 100% giá trị',
                        'Quy trình đóng gói chuẩn sàn TikTok Shop / Shopee / Lazada',
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="p-3.5 rounded-xl bg-[#F8F9FA] border border-[rgba(15,10,1,0.06)] flex items-center gap-2.5 text-xs font-semibold text-[#0A1633]"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#E73F32] text-white flex items-center justify-center text-[10px] shrink-0 font-mono">
                            ✓
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 3: 6-STAGE CLOSED-LOOP FULFILLMENT WORKFLOW (#workflow)
          ===================================================================== */}
          <section id="workflow" className="safeer-section-reveal py-20 bg-[#F8F8F8] border-b border-[rgba(15,10,1,0.08)]">
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="text-center max-w-3xl mx-auto mb-12">
                  <div className="section-subtitle">
                    <div className="text-size-regular font-mono text-xs text-[#E73F32] font-bold tracking-widest uppercase">
                      (01 / QUY TRÌNH VẬN HÀNH KHÉP KÍN)
                    </div>
                  </div>
                  <div className="section-title mt-2">
                    <h2
                      className="display-6xl"
                      style={{
                        fontSize: 'clamp(26px, 2.8vw, 42px)',
                        lineHeight: 1.2,
                        color: '#0A1633',
                        fontWeight: 700,
                      }}
                    >
                      {lang === 'zh'
                        ? '6 步闭环仓配作业流程拆解'
                        : lang === 'en'
                        ? '6-Stage Closed-Loop Fulfillment Workflow'
                        : '6 Bước Vận Hành Chuẩn Quốc Tế & Đối Soát Minh Bạch'}
                    </h2>
                  </div>
                </div>

                {/* 6 Stage Navigation Pill Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-8">
                  {lifecycleStations.map((st, idx) => {
                    const isActive = idx === activeStation;
                    return (
                      <button
                        key={st.step}
                        type="button"
                        onClick={() => setActiveStation(idx)}
                        className={`p-3.5 rounded-xl text-left border transition-all duration-300 ${
                          isActive
                            ? 'bg-[#0A1633] text-white border-[#0A1633] shadow-lg shadow-black/10'
                            : 'bg-white text-slate-600 border-[rgba(15,10,1,0.08)] hover:bg-slate-50'
                        }`}
                      >
                        <div className={`font-mono text-[11px] font-bold ${isActive ? 'text-[#febd1a]' : 'text-[#E73F32]'}`}>
                          STAGE {st.step}
                        </div>
                        <div className="font-display font-bold text-xs truncate mt-1">
                          {st.title}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Stage Interactive Showcase Card */}
                <div className="bg-white border border-[rgba(15,10,1,0.08)] rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="inline-flex items-center gap-2 font-mono text-xs px-3 py-1 rounded-full bg-[#0A1633] text-white font-bold">
                      <span className="text-[#febd1a]">STAGE {lifecycleStations[activeStation].step} / 06</span>
                      <span>·</span>
                      <span className="text-emerald-400">{lifecycleStations[activeStation].kpi}</span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'Saprona, "Be Vietnam Pro", sans-serif',
                        fontSize: 'clamp(22px, 2.2vw, 32px)',
                        fontWeight: 700,
                        color: '#0A1633',
                        lineHeight: 1.25,
                      }}
                    >
                      {lifecycleStations[activeStation].title}
                    </h3>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {lifecycleStations[activeStation].desc}
                    </p>

                    <div className="flex items-center gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveStation((prev) =>
                            prev === 0 ? lifecycleStations.length - 1 : prev - 1
                          )
                        }
                        className="px-4 py-2 rounded-full border border-slate-300 text-xs font-mono font-bold hover:bg-slate-100 transition-colors"
                      >
                        ← BƯỚC TRƯỚC
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveStation((prev) => (prev + 1) % lifecycleStations.length)
                        }
                        className="px-5 py-2 rounded-full bg-[#0A1633] text-white text-xs font-mono font-bold hover:bg-slate-800 transition-colors"
                      >
                        BƯỚC TIẾP THEO →
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex items-center justify-center bg-[#F8F9FA] rounded-xl border border-[rgba(15,10,1,0.06)] p-6 h-72 sm:h-80 overflow-hidden">
                    <img
                      src={lifecycleStations[activeStation].isometricImg}
                      alt={lifecycleStations[activeStation].title}
                      className="max-h-full w-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 4: 5 MODULAR CAPABILITIES (#capabilities)
          ===================================================================== */}
          <section id="capabilities" className="safeer-section-reveal py-20 bg-white border-b border-[rgba(15,10,1,0.08)]">
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="text-center max-w-3xl mx-auto mb-12">
                  <div className="section-subtitle">
                    <div className="text-size-regular font-mono text-xs text-[#E73F32] font-bold tracking-widest uppercase">
                      (02 / NĂNG LỰC CỐT LÕI)
                    </div>
                  </div>
                  <div className="section-title mt-2">
                    <h2
                      className="display-6xl"
                      style={{
                        fontSize: 'clamp(26px, 2.8vw, 42px)',
                        lineHeight: 1.2,
                        color: '#0A1633',
                        fontWeight: 700,
                      }}
                    >
                      {lang === 'zh'
                        ? '五大核心仓配与企业出海服务模块'
                        : lang === 'en'
                        ? '5 Core Fulfillment & Enterprise Setup Modules'
                        : '5 Nghiệp Vụ Chuyên Sâu Trong Hệ Sinh Thái IFG'}
                    </h2>
                  </div>
                </div>

                <div className="divide-y divide-[rgba(15,10,1,0.08)] border-y border-[rgba(15,10,1,0.08)]">
                  {subServicesRows.map((row) => (
                    <div
                      key={row.num}
                      className="group py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:bg-slate-50/70 px-4 rounded-xl transition-all"
                    >
                      <div className="lg:col-span-5 flex items-center gap-4">
                        <span className="font-mono text-base font-bold text-[#E73F32]">
                          {row.num}
                        </span>
                        <div className="p-3 rounded-xl bg-slate-100 group-hover:bg-[#0A1633] group-hover:text-white transition-colors shrink-0">
                          {row.icon}
                        </div>
                        <h3
                          style={{
                            fontFamily: 'Saprona, "Be Vietnam Pro", sans-serif',
                            fontSize: 'clamp(18px, 1.4vw, 22px)',
                            fontWeight: 700,
                            color: '#0A1633',
                          }}
                        >
                          {row.title}
                        </h3>
                      </div>

                      <div className="lg:col-span-6 text-sm text-slate-600 leading-relaxed">
                        {row.desc}
                      </div>

                      <div className="lg:col-span-1 flex justify-end">
                        <a
                          href="#pricing-benchmark"
                          className="w-10 h-10 rounded-full border border-slate-300 group-hover:border-[#0A1633] group-hover:bg-[#0A1633] flex items-center justify-center transition-all"
                          title="Xem khung phí dịch vụ"
                        >
                          <ArrowRight className="w-4 h-4 text-slate-700 group-hover:text-white" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 5: SAFEER EDITORIAL FULFILLMENT PRICING BENCHMARK
          ===================================================================== */}
          <FulfillmentPricingCalculator />

          {/* =====================================================================
              SECTION 5B: PAN-ASIA MARKET INTELLIGENCE & OPERATIONAL DOSSIER
          ===================================================================== */}
          <CountryMarketIntelligenceSection />

          {/* =====================================================================
              SECTION 6: ASIA NETWORK MAP (#asia-map)
          ===================================================================== */}
          <section id="asia-map" className="py-20 bg-[#F8F8F8] border-b border-[rgba(15,10,1,0.08)]">
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="text-center max-w-3xl mx-auto mb-10">
                  <div className="section-subtitle">
                    <div className="text-size-regular font-mono text-xs text-[#E73F32] font-bold tracking-widest uppercase">
                      (03 / MẠNG LƯỚI QUỐC TẾ)
                    </div>
                  </div>
                  <div className="section-title mt-2">
                    <h2
                      className="display-6xl"
                      style={{
                        fontSize: 'clamp(26px, 2.8vw, 42px)',
                        lineHeight: 1.2,
                        color: '#0A1633',
                        fontWeight: 700,
                      }}
                    >
                      Mạng Lưới Kho Vận & Tuyến Vận Chuyển Châu Á
                    </h2>
                  </div>
                </div>

                <AsiaNetworkMap />
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 7: CONNECTING PILLARS (CROSS-SELL)
          ===================================================================== */}
          <section className="py-14 bg-white border-b border-[rgba(15,10,1,0.08)]">
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div>
                    <div className="font-mono text-xs uppercase text-[#E73F32] font-bold tracking-widest">
                      ∞ HỆ SINH THÁI KHÉP KÍN
                    </div>
                    <div
                      style={{
                        fontFamily: 'Saprona, "Be Vietnam Pro", sans-serif',
                        fontSize: 'clamp(20px, 1.8vw, 26px)',
                        fontWeight: 700,
                        color: '#0A1633',
                        marginTop: '4px',
                      }}
                    >
                      Kết hợp Vận chuyển Quốc tế & Nguồn hàng E-com để tối ưu toàn chuỗi
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      to="/dich-vu/van-chuyen"
                      className="px-5 py-3 rounded-full border border-[#0A1633] text-xs font-mono font-bold uppercase hover:bg-[#0A1633] hover:text-white transition-colors"
                    >
                      02. Dịch vụ Vận chuyển →
                    </Link>
                    <Link
                      to="/dich-vu/nguyen-lieu-ecom"
                      className="px-5 py-3 rounded-full border border-[#0A1633] text-xs font-mono font-bold uppercase hover:bg-[#0A1633] hover:text-white transition-colors"
                    >
                      03. Nguyên liệu Ecom →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 8: SAFEER SIGNATURE DARK FOOTER
          ===================================================================== */}
          <footer className="footer" style={{ backgroundColor: '#070A14', color: '#ffffff' }}>
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="footer_wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                  <div className="footer_top" style={{ alignItems: 'center' }}>
                    {/* Top Left: Heading + Tilted Logistics Images + Input Form */}
                    <div className="footer_top-left" style={{ maxWidth: '540px' }}>
                      <div className="footer_heading">
                        <h2
                          className="display-6xl text-color-white"
                          style={{
                            fontSize: 'clamp(28px, 2.8vw, 42px)',
                            lineHeight: 1.15,
                            fontWeight: 700,
                            letterSpacing: '-0.02em',
                          }}
                        >
                          Sẵn Sàng Mở Rộng Doanh Số Xuyên Biên Giới?
                        </h2>
                      </div>

                      {/* Safeer Signature Tilted Image Stack */}
                      <div className="footer_images-block" style={{ margin: '16px 0' }}>
                        <div className="footer_images" style={{ display: 'flex', gap: '12px' }}>
                          <img
                            alt="IFG Cross Border Logistics"
                            src="/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/xe-tai-jnt-boc-xep-hang-ifg.jpg"
                            className="footer_image _01"
                            style={{
                              width: '110px',
                              height: '74px',
                              objectFit: 'cover',
                              borderRadius: '10px',
                              transform: 'rotate(-4deg)',
                              border: '2px solid rgba(255,255,255,0.2)',
                            }}
                          />
                          <img
                            alt="IFG Native Warehouse Team"
                            src="/assets/04-about-us-van-hoa-va-cot-moc/tiec-gan-ket-doi-ngu-ban-dia.jpg"
                            className="footer_image _02"
                            style={{
                              width: '110px',
                              height: '74px',
                              objectFit: 'cover',
                              borderRadius: '10px',
                              transform: 'rotate(5deg)',
                              border: '2px solid rgba(255,255,255,0.2)',
                            }}
                          />
                        </div>
                      </div>

                      <div className="footer_email-block">
                        <div className="footer_email-form-wrapper w-form">
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              if (quickQuoteInput.trim()) {
                                setQuickQuoteSent(true);
                                setQuickQuoteInput('');
                              }
                            }}
                            className="footer_email-form"
                          >
                            <input
                              className="email-input-field w-input"
                              maxLength={256}
                              value={quickQuoteInput}
                              onChange={(e) => setQuickQuoteInput(e.target.value)}
                              placeholder="Nhập SĐT / Zalo để nhận báo giá chi tiết..."
                              type="text"
                              required
                            />
                            <div className="footer_email-submit-button-wrapper">
                              <button
                                type="submit"
                                aria-label="submit"
                                className="text-button is-email-submit w-inline-block"
                                style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
                              >
                                <div className="text-button-content">
                                  <div className="text-button-icon">
                                    <div className="arrow-top-icon w-embed">
                                      <SafeerDiagonalArrow />
                                    </div>
                                    <div className="arrow-top-icon hover w-embed">
                                      <SafeerDiagonalArrow />
                                    </div>
                                  </div>
                                </div>
                              </button>
                            </div>
                          </form>
                          {quickQuoteSent && (
                            <div style={{ color: '#febd1a', fontSize: '13px', marginTop: '8px' }}>
                              ✓ B2B Desk đã nhận thông tin và sẽ liên hệ hỗ trợ bạn trong 15 phút!
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Top Right: 4 Contact Blocks */}
                    <div className="footer_top-right" style={{ minWidth: 'auto', gap: '24px' }}>
                      <div className="footer-top-right-block">
                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-small text-color-white-secondary">Trụ Sở Điều Hành</p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-small text-color-white" style={{ maxWidth: '280px', lineHeight: 1.4 }}>
                              Liền kề B9-23, Khu B Gleximco, Đ. Lê Trọng Tấn, Hà Đông, Hà Nội
                            </p>
                          </div>
                        </div>

                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-small text-color-white-secondary">Email B2B Desk</p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white" style={{ fontWeight: 700 }}>
                              contact@ifgglobal.vn
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="footer-top-right-block">
                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-small text-color-white-secondary">Hotline / Zalo 24/7</p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white" style={{ fontWeight: 700 }}>
                              0977.587.736
                            </p>
                          </div>
                        </div>

                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-small text-color-white-secondary">Lịch Đối Soát COD</p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white" style={{ fontWeight: 700, color: '#febd1a' }}>
                              Thứ 4 & Thứ 6 hàng tuần
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="footer_divider" style={{ margin: '0' }} />

                  {/* Bottom Navigation */}
                  <div className="footer_bottom" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="footer_copyright">
                      <p className="text-size-small text-color-white" style={{ opacity: 0.75 }}>
                        ©2026 IFG Global · Công ty Cổ phần Infinity Fulfillment Global
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '22px', flexWrap: 'wrap' }}>
                      <Link to="/" style={{ color: '#fff', fontSize: '13px', opacity: 0.85 }}>
                        Trang chủ
                      </Link>
                      <Link to="/about-us" style={{ color: '#fff', fontSize: '13px', opacity: 0.85 }}>
                        Về IFG
                      </Link>
                      <Link to="/dich-vu/fulfillment" style={{ color: '#febd1a', fontSize: '13px', fontWeight: 600 }}>
                        Fulfillment
                      </Link>
                      <Link to="/dich-vu/van-chuyen" style={{ color: '#fff', fontSize: '13px', opacity: 0.85 }}>
                        Shipping
                      </Link>
                      <Link to="/tin-tuc" style={{ color: '#fff', fontSize: '13px', opacity: 0.85 }}>
                        Tin tức
                      </Link>
                      <Link to="/dieu-khoan" style={{ color: '#fff', fontSize: '13px', opacity: 0.85 }}>
                        Điều khoản
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Giant Full-Width Brand Watermark Anchoring Bottom Edge */}
            <div className="footer_logo-text" style={{ marginTop: 'auto', lineHeight: 0, width: '100%' }}>
              <div className="footer_logo-image-wrapper">
                <svg
                  viewBox="0 0 1440 200"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="footer_logo-image"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                >
                  <text
                    x="50%"
                    y="170"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="Saprona, 'Be Vietnam Pro', sans-serif"
                    fontWeight="700"
                    fontSize="200"
                    letterSpacing="-5"
                    opacity="0.95"
                  >
                    IFG GLOBAL
                  </text>
                </svg>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default ServiceFulfillmentPage;
