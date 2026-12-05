import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import '../safeer-home.css';
import '../service-fulfillment.css';
import { SafeerNavbar, SafeerDiagonalArrow } from '../components/SafeerNavbar';
import { SafeerGooeyFilter } from '../components/SafeerHero';
import { SoutheastAsiaInteractiveMap, type SeaMarketKey } from '../components/SoutheastAsiaInteractiveMap';

gsap.registerPlugin(ScrollTrigger);

const SLIDE_IDS = [
  'service-hero',
  'fulfillment-overview',
  'workflow',
  'integrated-ops',
  'market-intelligence',
  'enterprise-setup',
  'asia-network',
  'carrier-partners',
  'footer-ifg',
] as const;

type MarketKey = SeaMarketKey;

const CARRIER_LOGOS = [
  { name: 'J&T Express', src: '/assets/01-logo-va-doi-tac/jnt.webp' },
  { name: 'Flash Express', src: '/assets/01-logo-va-doi-tac/flash.webp' },
  { name: 'Ninja Van', src: '/assets/01-logo-va-doi-tac/ninja.webp' },
  { name: 'Royal Express', src: '/assets/01-logo-va-doi-tac/royal.png' },
  { name: 'Qicheng Yuntong', src: '/assets/01-logo-va-doi-tac/qicheng.svg' },
  { name: 'Lazada Express (LEX)', src: '/assets/01-logo-va-doi-tac/lex.svg' },
  { name: 'Shopee Express (SPX)', src: '/assets/01-logo-va-doi-tac/spx.svg' },
] as const;

export const ServiceFulfillmentPage: React.FC = () => {
  const { lang } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const railDotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeStation, setActiveStation] = useState(0);
  const [activeMarket, setActiveMarket] = useState<MarketKey>('thailand');

  const railLabels =
    lang === 'en'
      ? [
          'Hero · Fulfillment',
          'Proven Benchmarks',
          '6-Step Workflow',
          '3-Pillar OMS',
          '4 Asian Markets',
          'Enterprise Setup',
          'Asia Hub Network',
          'Carrier Partners',
          'Connect IFG',
        ]
      : lang === 'zh'
      ? [
          '核心海外仓',
          '核心履约优势',
          '6步闭环流程',
          '三大协同中枢',
          '四大东南亚市场',
          '企业出海定制',
          '亚洲仓网布局',
          '尾程物流伙伴',
          '联系 IFG',
        ]
      : [
          'Mở đầu · Fulfillment',
          'Giải bài toán chi phí',
          'Quy trình 6 bước',
          'Hệ thống OMS 3 trụ cột',
          'Hồ sơ 4 thị trường',
          'Enterprise Setup',
          'Mạng lưới kho Châu Á',
          'Đối tác vận chuyển',
          'Kết nối IFG',
        ];

  // Slide 2: Overview KPIs & Checklist
  const overviewKpis =
    lang === 'zh'
      ? [
          { num: '8.000.000+', label: '年处理与妥投履约订单总量' },
          { num: '0 MOQ', label: '零起订量门槛，支持从第 1 单起灵活发运' },
          { num: '周三 & 周五', label: '每周固定两次 COD 对账与极速回款周期' },
          { num: '98% SLA', label: '订单准时打包出库并交付尾程快递标准' },
        ]
      : lang === 'en'
      ? [
          { num: '8,000,000+', label: 'Annual orders processed & delivered successfully' },
          { num: '0 MOQ', label: 'Zero minimum order threshold — scale from parcel #1' },
          { num: 'Wed & Fri', label: 'Fixed twice-weekly COD reconciliation & settlement' },
          { num: '98% SLA', label: 'On-time picking, packing & last-mile carrier handover' },
        ]
      : [
          { num: '8.000.000+', label: 'Đơn hàng xử lý & giao thành công hàng năm' },
          { num: '0 ĐƠN / NO MOQ', label: 'Không áp đặt sản lượng, phục vụ từ 1 đơn đầu tiên' },
          { num: 'THỨ 4 & THỨ 6', label: 'Chu kỳ đối soát & chuyển khoản COD cố định hàng tuần' },
          { num: '98% SLA', label: 'Tỷ lệ xuất kho & bàn giao đúng hẹn cho hãng vận chuyển' },
        ];

  const overviewChecks =
    lang === 'zh'
      ? [
          '无固定建仓投入，按实际履约量灵活计费',
          '24/7 实时在线 WMS 仓配与库位监控门户',
          '100% 当地母语电销审单与 Call Tagging',
          '每周三、周五银行级风控 COD 对账回款',
          '多级安防监控与 100% 声明价值货物保险',
          '符合 TikTok Shop / Shopee / Lazada 打包标准',
        ]
      : lang === 'en'
      ? [
          'Zero fixed warehouse CapEx — pay only for actual usage',
          '24/7 real-time cloud WMS stock & bin location portal',
          '100% native-speaking telesales & Call Tagging analytics',
          'Fixed Wednesday & Friday banking-grade COD settlement',
          'Multi-layer security & 100% declared-value cargo insurance',
          'Compliant packaging for TikTok Shop, Shopee & Lazada',
        ]
      : [
          'Không chi phí cố định kho bãi — chỉ trả theo thực tế',
          'Cấp tài khoản WMS theo dõi tồn kho thời gian thực 24/7',
          'Đội ngũ Telesales bản xứ thông thạo ngôn ngữ địa phương',
          'Đối soát & chuyển khoản dòng tiền COD Thứ 4 & Thứ 6',
          'An ninh đa lớp & bảo hiểm hàng hóa minh bạch 100%',
          'Đóng gói chống sốc chuẩn TikTok Shop / Shopee / Lazada',
        ];

  // Slide 3: 6-Step Closed-Loop Fulfillment Workflow (authentic content from ifgfulfillmentglobal.com)
  const lifecycleStations = [
    {
      step: '01',
      short: lang === 'zh' ? '接货与质检' : lang === 'en' ? 'Inbound QC' : 'Nhận Hàng & QC',
      title:
        lang === 'zh'
          ? '头程接货与入库严苛质检 (Inbound QC)'
          : lang === 'en'
          ? 'Inbound Receiving & Strict SKU Quality Control'
          : 'Nhận Hàng & Kiểm Định Đầu Vào Nghiêm Ngặt',
      desc:
        lang === 'zh'
          ? '提前协调入仓排期与装箱清单，货到即核对数量、品项与外观完好度，按 SKU 贴码分类并同步写入 WMS 云仓系统。'
          : lang === 'en'
          ? 'Coordinate inbound schedules before arrival, verify parcel counts against manifests, inspect exterior condition, classify by SKU, and sync straight to WMS.'
          : 'IFG phối hợp xác lập lịch trình nhận hàng, đối chiếu số lượng và chủng loại theo chứng từ, kiểm định ngoại quan từng kiện hàng, phân loại theo mã SKU và đồng bộ tức thì lên hệ thống WMS.',
      points:
        lang === 'zh'
          ? ['提前核对装箱单与品类明细', '异常破损即时拍照通报处理', '100% SKU 条码化入账']
          : lang === 'en'
          ? ['Pre-arrival manifest & schedule verification', 'Instant discrepancy reporting upon unloading', '100% SKU barcode classification into WMS']
          : ['Thỏa thuận lịch trình & chứng từ lô hàng trước khi nhập kho', 'Xác nhận sơ bộ & báo cáo tức thì mọi sai lệch thực tế', 'Kiểm định ngoại quan, dán mã SKU và ghi nhận tồn kho WMS'],
      img: '/assets/02-dich-vu-fulfillment-kho-van/ff-packaging-barcode-station.jpg',
      pos: 'center center',
      kpi: '100% SKU Barcoded',
    },
    {
      step: '02',
      short: lang === 'zh' ? '智能云仓存储' : lang === 'en' ? 'Smart WMS' : 'Lưu Kho A-Warehouse',
      title:
        lang === 'zh'
          ? 'A-Warehouse 智能存储与 24/7 实时 WMS'
          : lang === 'en'
          ? 'A-Warehouse Climate Storage & 24/7 Real-Time WMS'
          : 'Lưu Trữ Kho Thông Minh A-Warehouse & WMS 24/7',
      desc:
        lang === 'zh'
          ? '在恒温恒湿标准环境中按行业特性分区存放（美妆、保健品、服装、家居），精准记录批次号与库位（Bin Location），客户 24/7 透明查账。'
          : lang === 'en'
          ? 'Scientifically organized in temperature & humidity controlled zones for cosmetics, supplements, fashion, and home goods — with live lot, bin location, and 24/7 client portal access.'
          : 'Hàng hóa được sắp xếp khoa học trong môi trường kiểm soát nhiệt độ và độ ẩm chuẩn từng ngành hàng. Ghi nhận chi tiết số lô, ngày nhập, vị trí kệ (bin location) giúp đối tác giám sát tồn kho minh bạch 24/7.',
      points:
        lang === 'zh'
          ? ['恒温恒湿分区保护敏感货品', '精确库位 Bin Location 实时可视', '多级安防监控与全面货物保险']
          : lang === 'en'
          ? ['Climate-controlled zones for sensitive product lines', 'Real-time lot number & bin-location visibility', 'Multi-layer fire/theft security & full cargo insurance']
          : ['Kiểm soát nhiệt độ & độ ẩm chuẩn mỹ phẩm, TPCN, thời trang', 'Truy cập hệ thống quản trị khách hàng xem tồn kho 24/7', 'An ninh đa lớp chống cháy nổ, thất thoát kèm bảo hiểm rõ ràng'],
      img: '/assets/02-dich-vu-fulfillment-kho-van/service-1.webp',
      pos: 'center center',
      kpi: '24/7 Live WMS Portal',
    },
    {
      step: '03',
      short: lang === 'zh' ? '本土电销审单' : lang === 'en' ? 'Native Telesales' : 'Telesales Bản Địa',
      title:
        lang === 'zh'
          ? '本土母语电销确认订单与 Call Tagging'
          : lang === 'en'
          ? 'Native-Speaking Telesales & Call-Tagging Analytics'
          : 'Telesales Bản Địa Xác Nhận Đơn & Gắn Thẻ Cuộc Gọi',
      desc:
        lang === 'zh'
          ? '泰国、菲律宾、马来西亚、印尼等 100% 本土坐席主动致电或短信确认订单、核实收货地址，并通过 Call Tagging 沉淀分析数据。'
          : lang === 'en'
          ? '100% native agents across Thailand, Philippines, Malaysia & Indonesia proactively confirm orders via call/SMS, standardize addresses, and apply Call Tagging to raise conversion.'
          : 'Đội ngũ nhân sự bản xứ chủ động gọi điện hoặc nhắn tin SMS xác nhận đơn hàng, giải đáp thắc mắc, điều chỉnh tức thì địa chỉ/số lượng trước khi xuất kho và gắn thẻ Call Tagging giúp tăng tỷ lệ chốt đơn.',
      points:
        lang === 'zh'
          ? ['本土母语主动致电与短信确认', '出库前灵活修改地址与加购数量', 'Call Tagging 数据标签降低拒收率']
          : lang === 'en'
          ? ['Proactive native phone & SMS confirmation', 'Instant address & quantity updates before dispatch', 'Call Tagging analytics lowering return-to-origin rates']
          : ['100% nhân sự bản địa thông thạo ngôn ngữ & văn hóa tiêu dùng', 'Cập nhật linh hoạt địa chỉ, SĐT, số lượng ngay trên hệ thống OMS', 'Gắn thẻ dữ liệu cuộc gọi giúp tối ưu doanh thu và giảm hoàn đơn'],
      img: '/assets/02-dich-vu-fulfillment-kho-van/service-3.webp',
      pos: 'center center',
      kpi: '+30% Conversion Lift',
    },
    {
      step: '04',
      short: lang === 'zh' ? '防震打包出库' : lang === 'en' ? 'Pick & Pack' : 'Đóng Gói & Xuất Kho',
      title:
        lang === 'zh'
          ? '精准拣货、防震打包与准时出库'
          : lang === 'en'
          ? 'Precision Picking, Anti-Shock Packing & On-Time Dispatch'
          : 'Truy Xuất Tự Động, Đóng Gói Chống Sốc & Xuất Kho Đúng Hẹn',
      desc:
        lang === 'zh'
          ? 'OMS 同步出库指令后，按单精准拣货并使用专业防震耗材严密封装，张贴符合当地快递标准的条码面单，按 SLA 准时交付。'
          : lang === 'en'
          ? 'Instant online retrieval requests trigger precision SKU picking, specialized shockproof packaging, localized carrier barcode labels, and transparent restock reporting.'
          : 'Yêu cầu truy xuất đơn giản ngay trên hệ thống; nhân sự đóng gói tỉ mỉ bằng vật liệu chống sốc chuyên dụng, dán nhãn mã vạch chuẩn từng thị trường và xuất báo cáo xuất - nhập - hoàn định kỳ minh bạch.',
      points:
        lang === 'zh'
          ? ['防震气泡柱与定制耗材保护易碎品', '符合当地干线与尾程面单规范', '定期输出出入库与补货建议报表']
          : lang === 'en'
          ? ['Export-grade shockproof protection for fragile items', 'Market-compliant carrier barcode & manifest preparation', 'Periodic inventory, dispatch & restock planning reports']
          : ['Đóng gói bảo vệ tối đa cho mỹ phẩm, chất lỏng, hàng dễ vỡ', 'Dán nhãn mã vạch & hoàn thiện chứng từ chuẩn từng quốc gia', 'Báo cáo định kỳ lịch sử xuất - nhập - hoàn hỗ trợ kế hoạch restock'],
      img: '/assets/02-dich-vu-fulfillment-kho-van/ff-packaging-barcode-station.jpg',
      pos: 'center center',
      kpi: '98% On-Time SLA',
    },
    {
      step: '05',
      short: lang === 'zh' ? '尾程派送 COD' : lang === 'en' ? 'Last-Mile COD' : 'Giao Nhận & Thu COD',
      title:
        lang === 'zh'
          ? '本土头部快递派送、COD 代收与退件再上架'
          : lang === 'en'
          ? 'Tier-1 Last-Mile Delivery, Doorstep COD & Re-Fulfillment'
          : 'Giao Hàng Chặng Cuối, Thu Hộ COD & Xử Lý Hàng Hoàn',
      desc:
        lang === 'zh'
          ? '直连 J&T、Flash、SPX、LEX、Ninja Van、Royal 完成安全派送与现金代收；退回包裹回仓质检后重新录入 WMS 二次发货。'
          : lang === 'en'
          ? 'Direct handover to J&T, Flash, SPX, LEX, Ninja Van & Royal for doorstep cash-on-delivery collection. Returned parcels are inspected and restocked in WMS for instant re-fulfillment.'
          : 'Phối hợp trực tiếp cùng J&T, Flash, SPX, LEX, Ninja Van và Royal Express giao hàng tận tay và thu tiền mặt COD an toàn. Đơn hoàn quay về kho được kiểm định ngoại quan và nhập lại tồn kho tái xuất (Re-fulfillment).',
      points:
        lang === 'zh'
          ? ['直连各国 Top 尾程快递网络', '严格规范的 COD 现金代收链路', '退件质检回仓二次履约节省成本']
          : lang === 'en'
          ? ['Direct integration with Tier-1 regional couriers', 'Strict doorstep COD cash-collection controls', 'Fast return inspection & WMS restocking (Re-fulfillment)']
          : ['Kết nối trực tiếp mạng lưới vận chuyển uy tín tại từng quốc gia', 'Quy trình thu hộ tiền mặt COD kiểm soát chặt chẽ từng vận đơn', 'Kiểm đếm hàng hoàn, chụp ảnh xác thực & tái xuất tiết kiệm chi phí'],
      img: '/assets/02-dich-vu-fulfillment-kho-van/ff-express-dispatch-bay.jpg',
      pos: 'center center',
      kpi: 'Direct API Tracking',
    },
    {
      step: '06',
      short: lang === 'zh' ? '周三周五回款' : lang === 'en' ? 'Wed & Fri Payout' : 'Đối Soát COD 2x/Tuần',
      title:
        lang === 'zh'
          ? '银行级风控：每周三与周五固定 COD 对账回款'
          : lang === 'en'
          ? 'Banking-Grade Governance: Twice-Weekly COD Settlement'
          : 'Đối Soát Tự Động & Chuyển Khoản COD Thứ 4 & Thứ 6',
      desc:
        lang === 'zh'
          ? '依托拥有 10 年银行金融治理背景的 IFG 股东团队，每周三与周五固定两次逐单对账，以高竞争力汇率安全回款至您的账户。'
          : lang === 'en'
          ? 'Governed by shareholders with 10+ years in banking and finance: automated order-level reconciliation, highly competitive FX conversion, and scheduled payouts every Wednesday and Friday.'
          : 'Tiền COD thu hộ tại các quốc gia được đối soát chi tiết từng đơn và quy đổi sang VNĐ với tỷ giá cạnh tranh. Với 10 năm kinh nghiệm ngân hàng của cổ đông IFG, dòng tiền được chuyển khoản cố định Thứ 4 & Thứ 6 hàng tuần.',
      points:
        lang === 'zh'
          ? ['逐单自动化核账明细清晰透明', '跨境外汇高竞争力最优汇率', '每周三与周五准时到账加速资金周转']
          : lang === 'en'
          ? ['Automated order-by-order settlement statements', 'Competitive cross-border currency conversion rates', 'Reliable Wed & Fri transfers keeping working capital fluid']
          : ['Đối soát tự động chi tiết từng mã vận đơn, minh bạch tuyệt đối', 'Chuyển đổi ngoại tệ về VNĐ theo tỷ giá cạnh tranh nhất thị trường', 'Lịch thanh toán cố định Thứ 4 & Thứ 6 giúp xoay vòng vốn nhanh'],
      img: '/assets/02-dich-vu-fulfillment-kho-van/ff-asia-enterprise-hub.jpg',
      pos: 'center center',
      kpi: 'Wed & Fri Fixed Payout',
    },
  ];

  // Slide 4: 3 Integrated OMS Pillars (Safeer Light — Obsidian Dark — Light)
  const omsPillars = [
    {
      num: '(01)',
      dark: false,
      img: '/assets/02-dich-vu-fulfillment-kho-van/service-3.webp',
      pos: 'center center',
      title:
        lang === 'zh'
          ? 'A-Warehouse 智能云仓 & WMS'
          : lang === 'en'
          ? 'A-Warehouse Smart Storage & WMS'
          : 'Kho Thông Minh A-Warehouse & WMS',
      desc:
        lang === 'zh'
          ? '恒温恒湿分区保藏，精准库位管理（Bin Location）、24/7 实时库存门户、多级安防监控与全面货物保险。'
          : lang === 'en'
          ? 'Climate-controlled storage zones, bin-level WMS tracking, 24/7 partner portal visibility, multi-layer security, and cargo insurance.'
          : 'Bảo quản kiểm soát nhiệt độ/độ ẩm chuẩn từng ngành hàng, quản trị vị trí kệ (Bin Location) qua cổng WMS 24/7, an ninh đa lớp và bảo hiểm toàn diện.',
      specLabel: lang === 'zh' ? '实时可视' : lang === 'en' ? 'Inventory Control' : 'Quản trị tồn kho',
      specVal: 'Real-Time WMS 24/7',
    },
    {
      num: '(02)',
      dark: true,
      img: '/assets/02-dich-vu-fulfillment-kho-van/ff-packaging-barcode-station.jpg',
      pos: 'center center',
      title:
        lang === 'zh'
          ? '本土母语电销审单 & Call Tagging'
          : lang === 'en'
          ? 'Native Telesales & Call Tagging'
          : 'Telesales Bản Địa & Call Tagging',
      desc:
        lang === 'zh'
          ? '100% 当地母语团队主动致电确认订单、校验地址并打标通话数据，与仓储运单实时联动，大幅提升签收与复购。'
          : lang === 'en'
          ? '100% native agents proactively confirm orders via phone/SMS, verify addresses before dispatch, and tag calls to maximize delivery success.'
          : 'Hệ thống OMS kết nối thời gian thực giữa Telesales bản xứ – Kho hàng – Vận đơn; chủ động gọi xác nhận, chuẩn hóa địa chỉ và gắn thẻ cuộc gọi nâng cao tỷ lệ chốt đơn.',
      specLabel: lang === 'zh' ? '营收赋能' : lang === 'en' ? 'Conversion Impact' : 'Hiệu suất chốt đơn',
      specVal: lang === 'zh' ? '+30% 销售额提升' : lang === 'en' ? '+30% Revenue Lift' : '+30% Tối Ưu Doanh Thu',
    },
    {
      num: '(03)',
      dark: false,
      img: '/assets/02-dich-vu-fulfillment-kho-van/ff-express-dispatch-bay.jpg',
      pos: 'center center',
      title:
        lang === 'zh'
          ? 'COD 跨境回款 & 银行级风控'
          : lang === 'en'
          ? 'COD Governance & Cash Flow'
          : 'Thu Hộ COD & Dòng Tiền Chuẩn Ngân Hàng',
      desc:
        lang === 'zh'
          ? '10 年银行背景股东治理，自动化逐单核账、高竞争力汇率结汇，每周三与周五准时安全打款。'
          : lang === 'en'
          ? 'Backed by 10+ years of banking leadership: automated per-parcel reconciliation, optimal FX conversion, and fixed twice-weekly payouts.'
          : 'Quản trị bởi cổ đông 10 năm kinh nghiệm ngân hàng: thu hộ COD an toàn, đối soát tự động từng đơn, quy đổi tỷ giá tối ưu và chuyển khoản cố định Thứ 4 & Thứ 6.',
      specLabel: lang === 'zh' ? '固定结算' : lang === 'en' ? 'Payout Cadence' : 'Chu kỳ đối soát',
      specVal: lang === 'zh' ? '每周三 & 周五' : lang === 'en' ? 'Every Wed & Fri' : 'Thứ 4 & Thứ 6 Cố Định',
    },
  ];

  // Slide 5: 4 Southeast Asia Market Dossiers (compact Safeer 1-window-view edition)
  const marketDossiers: Record<
    MarketKey,
    {
      name: string;
      code: string;
      hub: string;
      scale: string;
      transit: string;
      codShare: string;
      payout: string;
      confirmSpeed: string;
      sectors: string[];
      warehouseText: string;
      telesalesText: string;
      lastMileText: string;
      carriers: string;
    }
  > = {
    thailand: {
      name: lang === 'zh' ? '泰国' : lang === 'en' ? 'Thailand' : 'Thái Lan',
      code: 'TH · BANGKOK ×2',
      hub: lang === 'zh' ? '曼谷双核心仓' : lang === 'en' ? 'Bangkok Dual-Hub' : 'Bangkok Dual-Hub',
      scale:
        lang === 'en'
          ? 'Top-2 Southeast Asian e-commerce hub with 65%+ cash-on-delivery preference across TikTok Shop, Live Commerce & Shopee.'
          : lang === 'zh'
          ? '东南亚第二大电商市场，超 65% 消费者偏好 COD 货到付款，覆盖 TikTok Shop、直播电商与 Shopee。'
          : 'Thị trường TMĐT top 2 Đông Nam Á với hơn 65% giao dịch ưu tiên COD trên TikTok Shop, Live Commerce & Shopee.',
      transit: lang === 'zh' ? '全泰 24–48 小时' : lang === 'en' ? '24h – 48h Nationwide' : '24h – 48h Toàn quốc',
      codShare: '65%+ COD Share',
      payout: lang === 'en' ? 'Wed & Fri Fixed' : lang === 'zh' ? '每周三 & 周五' : 'Thứ 4 & Thứ 6',
      confirmSpeed: lang === 'zh' ? '< 15 分钟/单' : lang === 'en' ? '< 15 min / order' : '< 15 phút / đơn',
      sectors:
        lang === 'en'
          ? ['Cosmetics & Skincare', 'Supplements', 'Apparel', 'Smart Home']
          : lang === 'zh'
          ? ['美妆护肤', '保健品', '时尚服饰', '智能家居']
          : ['Mỹ phẩm & Chăm sóc da', 'Thực phẩm chức năng', 'Thời trang', 'Gia dụng thông minh'],
      warehouseText:
        lang === 'en'
          ? 'Dual strategic Bangkok hubs (Bangchak & BangNa) near inter-provincial expressways. Orders before 15:00 are packed with shockproof protection and handed over same-day.'
          : lang === 'zh'
          ? '曼谷双核心仓（Bangchak 与 BangNa）紧邻跨省高速枢纽，15:00 前订单当日完成防震打包与出库交接。'
          : 'Cụm kho kép trung tâm Bangkok (Bangchak & BangNa) sát trục cao tốc liên tỉnh. 100% đơn trước 15:00 được đóng gói chống sốc và xuất kho ngay trong ngày.',
      telesalesText:
        lang === 'en'
          ? '100% Bangkok native Thai agents confirm orders within 15 minutes, verify Tambon / Amphoe addresses, and apply Call Tagging to minimize failed deliveries.'
          : lang === 'zh'
          ? '100% 泰国母语坐席 15 分钟内致电确认，精准核验府/县/镇地址并打标通话，显著降低拒签率。'
          : '100% nhân sự người Thái bản xứ gọi xác nhận trong 15 phút, chuẩn hóa địa chỉ Tambon / Amphoe / Tỉnh và gắn thẻ Call Tagging triệt tiêu lỗi giao nhầm.',
      lastMileText:
        lang === 'en'
          ? 'Direct API integration with Flash Express & J&T Express covering Bangkok and all 76 provinces, backed by 100% cargo insurance and twice-weekly COD transfers.'
          : lang === 'zh'
          ? '直连 Flash Express 与 J&T Express 覆盖曼谷及全泰 76 府，享受 100% 货物保障与周三/周五固定回款。'
          : 'Kết nối trực tiếp Flash Express & J&T Express phủ sóng nội thành Bangkok và 76 tỉnh thành, bảo hiểm hàng hóa 100% và đối soát COD 2 lần/tuần.',
      carriers: 'Flash Express · J&T Express',
    },
    philippines: {
      name: lang === 'zh' ? '菲律宾' : lang === 'en' ? 'Philippines' : 'Philippines',
      code: 'PH · MANILA',
      hub: lang === 'zh' ? '马尼拉核心枢纽' : lang === 'en' ? 'Metro Manila Hub' : 'Kho Metro Manila',
      scale:
        lang === 'en'
          ? '115M population with >25% annual e-commerce growth and 75%+ doorstep COD adoption across Luzon, Visayas & Mindanao.'
          : lang === 'zh'
          ? '1.15 亿人口高增长市场，电商年增速超 25%，超 75% 订单采用 COD 货到付款模式。'
          : 'Thị trường 115 triệu dân tăng trưởng TMĐT >25%/năm với trên 75% đơn hàng thanh toán tiền mặt COD khi nhận hàng.',
      transit: lang === 'zh' ? '马尼拉 1–3 天' : lang === 'en' ? '1–3d Metro Manila' : '1–3 ngày nội đô',
      codShare: '75%+ COD Share',
      payout: lang === 'en' ? 'Wed & Fri Fixed' : lang === 'zh' ? '每周三 & 周五' : 'Thứ 4 & Thứ 6',
      confirmSpeed: lang === 'zh' ? '< 20 分钟/单' : lang === 'en' ? '< 20 min / order' : '< 20 phút / đơn',
      sectors:
        lang === 'en'
          ? ['Health & Beauty', 'Home Appliances', 'Footwear', 'Mom & Baby']
          : lang === 'zh'
          ? ['健康美妆', '小家电', '鞋服配饰', '母婴用品']
          : ['Sức khỏe & Làm đẹp', 'Điện tử gia dụng', 'Giày dép & Phụ kiện', 'Mẹ & Bé'],
      warehouseText:
        lang === 'en'
          ? 'Central Metro Manila hub orchestrating express capital delivery and sea/air island forwarding with rapid return inspection and WMS re-fulfillment.'
          : lang === 'zh'
          ? '马尼拉核心分拨仓，统筹首都极速派送与海空跨岛中转，支持退件极速质检与 WMS 二次上架。'
          : 'Tổng kho Metro Manila điều phối giao hỏa tốc thủ đô và kết nối đường biển/hàng không ra các vùng đảo, hỗ trợ tái kiểm định & xuất kho hàng hoàn siêu tốc.',
      telesalesText:
        lang === 'en'
          ? 'Native Tagalog & Filipino English specialists confirm street numbers, Barangay, and local landmarks via phone to boost archipelago delivery success.'
          : lang === 'zh'
          ? '他加禄语与菲式英语母语坐席逐单核验门牌、Barangay 与周边地标，大幅提升跨岛妥投率。'
          : 'Chuyên viên tiếng Tagalog & tiếng Anh bản xứ thẩm định chi tiết số nhà, Barangay và Landmark lân cận qua điện thoại, nâng cao tỷ lệ giao thành công.',
      lastMileText:
        lang === 'en'
          ? 'Connected with J&T Express, Flash, SPX, LEX & Ninja Van across Metro Manila, Luzon, Visayas, and Mindanao with transparent per-waybill COD settlement.'
          : lang === 'zh'
          ? '接入 J&T、Flash、SPX、LEX 与 Ninja Van 五大尾程，通达全菲五大地理分区并透明结算 COD。'
          : 'Kết nối đồng bộ J&T Express, Flash, SPX, LEX và Ninja Van phủ 5 vùng địa lý toàn Philippines, đối soát COD minh bạch từng mã vận đơn.',
      carriers: 'J&T · Flash · SPX · LEX · Ninja Van',
    },
    malaysia: {
      name: lang === 'zh' ? '马来西亚' : lang === 'en' ? 'Malaysia' : 'Malaysia',
      code: 'MY · JOHOR BAHRU',
      hub: lang === 'zh' ? '柔佛新山智能仓' : lang === 'en' ? 'Johor Bahru Hub' : 'Kho Johor Bahru',
      scale:
        lang === 'en'
          ? 'High-purchasing-power omnichannel market spanning West & East Malaysia with strong demand for branded lifestyle and wellness goods.'
          : lang === 'zh'
          ? '高消费力成熟电商市场，覆盖西马与东马全境，品牌美妆、健康与生活方式品类需求旺盛。'
          : 'Thị trường sức mua cao trải rộng Tây Mã và Đông Mã với nhu cầu lớn cho mỹ phẩm, chăm sóc sức khỏe và sản phẩm thương hiệu.',
      transit: lang === 'zh' ? '西马 1–2 天' : lang === 'en' ? '1–2d West Malaysia' : '1–2 ngày Tây Mã',
      codShare: 'COD + Digital Pay',
      payout: lang === 'en' ? 'Wed & Fri Fixed' : lang === 'zh' ? '每周三 & 周五' : 'Thứ 4 & Thứ 6',
      confirmSpeed: lang === 'zh' ? '< 15 分钟/单' : lang === 'en' ? '< 15 min / order' : '< 15 phút / đơn',
      sectors:
        lang === 'en'
          ? ['Skincare & Wellness', 'Modest Fashion', 'Gadgets', 'Home Living']
          : lang === 'zh'
          ? ['护肤保健', '时尚服饰', '数码配件', '居家生活']
          : ['Chăm sóc da & Sức khỏe', 'Thời trang', 'Phụ kiện công nghệ', 'Đồ gia dụng'],
      warehouseText:
        lang === 'en'
          ? 'Strategic Johor Bahru smart warehouse positioned on the southern logistics corridor with automated SKU sorting and 24/7 cloud WMS visibility.'
          : lang === 'zh'
          ? '柔佛新山战略智能仓坐落南部物流黄金走廊，配备自动化 SKU 分拣与 24/7 云端 WMS 实时追踪。'
          : 'Kho thông minh chiến lược tại Johor Bahru nằm trên hành lang logistics miền Nam, phân loại SKU tự động và theo dõi tồn kho WMS trực tuyến 24/7.',
      telesalesText:
        lang === 'en'
          ? 'Multilingual native Bahasa Melayu, English & Chinese support teams handle order confirmation, upsells, and postcode validation seamlessly.'
          : lang === 'zh'
          ? '马来语、英语、中文三语本土团队提供审单确认、加购升单与邮编精准校验。'
          : 'Đội ngũ bản địa đa ngôn ngữ (Tiếng Mã, Tiếng Anh, Tiếng Hoa) xác nhận đơn nhanh chóng, tư vấn upsell và kiểm tra chuẩn mã bưu chính.',
      lastMileText:
        lang === 'en'
          ? 'Seamless nationwide handover via Ninja Van & Flash Express covering Peninsular Malaysia as well as Sabah & Sarawak with fixed Wed/Fri reconciliation.'
          : lang === 'zh'
          ? '联动 Ninja Van 与 Flash Express 畅达西马半岛及沙巴、砂拉越，固定周三周五透明回款。'
          : 'Phối hợp thông suốt cùng Ninja Van & Flash Express giao phủ khắp Tây Mã và Đông Mã (Sabah, Sarawak) với lịch đối soát cố định Thứ 4 & Thứ 6.',
      carriers: 'Ninja Van · Flash Express',
    },
    myanmar: {
      name: lang === 'zh' ? '缅甸' : lang === 'en' ? 'Myanmar' : 'Myanmar',
      code: 'MM · YANGON',
      hub: lang === 'zh' ? '仰光 Star City 仓' : lang === 'en' ? 'Star City Yangon' : 'Star City Yangon',
      scale:
        lang === 'en'
          ? 'Fast-growing social-commerce & COD-first market where local warehousing and native Burmese operations unlock first-mover advantages.'
          : lang === 'zh'
          ? '高潜力社交电商与 COD 主导市场，本土海外仓与缅甸语运营团队助力卖家抢占蓝海先机。'
          : 'Thị trường Social Commerce tăng trưởng nhanh với tỷ trọng COD vượt trội — hạ tầng kho bản địa & nhân sự bản xứ tạo lợi thế dẫn đầu.',
      transit: lang === 'zh' ? '仰光 24 小时达' : lang === 'en' ? '24h Yangon · 2–4d' : '24h Yangon · 2–4 ngày',
      codShare: '85%+ COD Share',
      payout: lang === 'en' ? 'Wed & Fri Fixed' : lang === 'zh' ? '每周三 & 周五' : 'Thứ 4 & Thứ 6',
      confirmSpeed: lang === 'zh' ? '< 15 分钟/单' : lang === 'en' ? '< 15 min / order' : '< 15 phút / đơn',
      sectors:
        lang === 'en'
          ? ['Beauty & Personal Care', 'Fashion & Apparel', 'Home Essentials', 'Consumer Goods']
          : lang === 'zh'
          ? ['美妆个护', '服装鞋帽', '家居百货', '快消品']
          : ['Làm đẹp & Chăm sóc cá nhân', 'Thời trang', 'Tiện ích gia đình', 'Hàng tiêu dùng'],
      warehouseText:
        lang === 'en'
          ? 'Established operations hub at Star City, Thanlyin, Yangon with strict inbound QC, secure storage, and streamlined daily dispatch.'
          : lang === 'zh'
          ? '位于仰光 Star City 成熟运营枢纽，执行严苛入库质检、高标准安全存储与每日高效出库。'
          : 'Trung tâm vận hành tại KĐT Star City, Thanlyin, Yangon với quy trình kiểm định đầu vào chặt chẽ, bảo quản an toàn và xuất kho đều đặn mỗi ngày.',
      telesalesText:
        lang === 'en'
          ? '100% native Burmese telesales specialists confirm township addresses and delivery timing via phone to ensure high cash-on-delivery collection.'
          : lang === 'zh'
          ? '100% 缅甸母语电销团队电话确认区县地址与派送时间，确保高额 COD 妥投率。'
          : '100% đội ngũ Telesales người Myanmar bản xứ gọi điện xác nhận địa chỉ thị trấn và khung giờ nhận hàng, tối ưu tỷ lệ giao thành công COD.',
      lastMileText:
        lang === 'en'
          ? 'Exclusive Royal Express line-haul integration covering Yangon townships and nationwide provinces with secure banking-grade COD settlement.'
          : lang === 'zh'
          ? '深度对接缅甸本土龙头 Royal Express，覆盖仰光全城及全国各省邦，安全透明结算回款。'
          : 'Tích hợp trực tiếp mạng lưới chuyển phát Royal Express phủ khắp Yangon và các tỉnh thành toàn Myanmar với quy trình đối soát COD an toàn tuyệt đối.',
      carriers: 'Royal Express (Exclusive)',
    },
  };

  // Slide 6: 4 Enterprise Setup Modules (Section 5 of 2.1-dich-vu-fulfillment.md)
  const enterpriseModules = [
    {
      num: '(01)',
      tag: lang === 'zh' ? '空间与设施' : lang === 'en' ? 'Infrastructure' : 'Hạ tầng kho & văn phòng',
      title:
        lang === 'zh'
          ? '海外仓与本土办公室选址搭建'
          : lang === 'en'
          ? 'Local Warehouse & Office Setup'
          : 'Set Up Kho Bãi & Văn Phòng Bản Địa',
      desc:
        lang === 'zh'
          ? '在亚洲各国寻租高性价比场地，协助完成货架布局、安防与办公基础设施落地。'
          : lang === 'en'
          ? 'Source strategic warehouse & office space across Asia and build ready-to-operate local infrastructure.'
          : 'Tìm kiếm mặt bằng tối ưu và thiết lập hoàn chỉnh hạ tầng kho bãi, văn phòng vận hành tại các quốc gia Châu Á.',
    },
    {
      num: '(02)',
      tag: lang === 'zh' ? '本土人力' : lang === 'en' ? 'Local Operations' : 'Nhân sự & hệ thống',
      title:
        lang === 'zh'
          ? '本土团队招聘培训与系统赋能'
          : lang === 'en'
          ? 'Native Team Hiring & CRM/WMS Training'
          : 'Xây Dựng & Đào Tạo Đội Ngũ Nhân Sự',
      desc:
        lang === 'zh'
          ? '招聘培训当地主管、电销与仓配人员，全套配置 CRM/WMS 数字化作业软件。'
          : lang === 'en'
          ? 'Recruit and train native managers, telesales, and warehouse operators equipped with IFG CRM/WMS tools.'
          : 'Tuyển dụng nhân sự bản địa (quản lý, telesales, vận hành kho), đào tạo quy trình SOP và trang bị phần mềm CRM/WMS.',
    },
    {
      num: '(03)',
      tag: lang === 'zh' ? '合规资质' : lang === 'en' ? 'Legal & Compliance' : 'Pháp lý bản địa',
      title:
        lang === 'zh'
          ? '海外公司注册与合规资质办理'
          : lang === 'en'
          ? 'Company Incorporation & Regulatory Permits'
          : 'Thành Lập Công Ty & Pháp Lý Địa Phương',
      desc:
        lang === 'zh'
          ? '一站式咨询当地公司注册、营业执照、商品准入许可及全流程合规手续。'
          : lang === 'en'
          ? 'Guide local entity formation, business licensing, product circulation permits, and legal compliance.'
          : 'Tư vấn mở công ty bản địa, đăng ký kinh doanh, xin giấy phép lưu hành sản phẩm và hoàn thiện thủ tục pháp lý.',
    },
    {
      num: '(04)',
      tag: lang === 'zh' ? '跨境财务' : lang === 'en' ? 'Treasury & Cash Flow' : 'Tài chính xuyên biên giới',
      title:
        lang === 'zh'
          ? '跨境资金规划与财务治理'
          : lang === 'en'
          ? 'Cross-Border Cash Flow Governance'
          : 'Hoạch Định & Quản Lý Dòng Tiền Quốc Tế',
      desc:
        lang === 'zh'
          ? '提供跨境收支管理、财务报表体系与多币种现金流优化咨询。'
          : lang === 'en'
          ? 'Advise on multi-currency treasury, financial reporting, and sustainable cross-border cash flow.'
          : 'Tư vấn quản trị thu chi, chuẩn hóa báo cáo tài chính và tối ưu luân chuyển dòng tiền xuyên biên giới.',
    },
  ];

  // Slide 7: 6 Regional Hubs Matrix
  const asiaHubs = [
    {
      code: 'VN · HQ',
      name: lang === 'en' ? 'Vietnam (Global HQ)' : lang === 'zh' ? '越南 (全球总部)' : 'Việt Nam (Trụ Sở Chính)',
      addr: 'Liền kề B9-23, Gleximco B, Hà Đông, Hà Nội',
      foot: lang === 'en' ? 'Command Center · WMS R&D · Consolidation' : lang === 'zh' ? '全球调度中枢 · 数智研发 · 集运总仓' : 'Điều phối trung tâm · WMS · Gom hàng quốc tế',
    },
    {
      code: 'TH · ×2',
      name: lang === 'en' ? 'Thailand (Bangkok Dual-Hub)' : lang === 'zh' ? '泰国 (曼谷双核心仓)' : 'Thái Lan (Bangkok ×2)',
      addr: 'Bangchak & BangNa, Bangkok 10260, Thailand',
      foot: 'Flash Express · J&T Express (24h–48h)',
    },
    {
      code: 'PH · HUB',
      name: lang === 'en' ? 'Philippines (Metro Manila)' : lang === 'zh' ? '菲律宾 (马尼拉枢纽)' : 'Philippines (Metro Manila)',
      addr: 'Laguna Boulevard, Biñan, Laguna, Philippines',
      foot: 'J&T · Flash · SPX · LEX · Ninja Van',
    },
    {
      code: 'MY · HUB',
      name: lang === 'en' ? 'Malaysia (Johor Bahru)' : lang === 'zh' ? '马来西亚 (柔佛新山)' : 'Malaysia (Johor Bahru)',
      addr: 'Tebrau 4 Industrial Park, Johor Bahru, Malaysia',
      foot: 'Ninja Van · Flash Express (West & East MY)',
    },
    {
      code: 'MM · HUB',
      name: lang === 'en' ? 'Myanmar (Yangon)' : lang === 'zh' ? '缅甸 (仰光枢纽)' : 'Myanmar (Yangon)',
      addr: 'Star City Urban Complex, Thanlyin, Yangon',
      foot: 'Royal Express (Nationwide COD)',
    },
    {
      code: 'SA · GATE',
      name: lang === 'en' ? 'South Asia (PK & BD)' : lang === 'zh' ? '南亚 (拉合尔 & 达卡)' : 'Nam Á (Pakistan & Bangladesh)',
      addr: 'Eden Value, Lahore (PK) & Dhaka (BD)',
      foot: lang === 'en' ? 'Native Urdu / Bengali Telesales & COD' : lang === 'zh' ? '乌尔都语/孟加拉语本土电销与 COD' : 'Telesales Urdu / Bengali & COD bản địa',
    },
  ];

  const scrollToSlide = (slideId: string) => {
    const target = document.getElementById(slideId);
    if (!target) return;
    const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReduce ? 'auto' : 'smooth', block: 'start' });
  };

  // GSAP Entrance (Đầu vào) + Scrubbed Ending (Lướt khỏi section) Choreography on EVERY section
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Always keep right-edge slide dot rail synced with active viewport slide
      SLIDE_IDS.forEach((id, idx) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 52%',
          end: 'bottom 52%',
          onToggle: (self) => {
            if (!self.isActive) return;
            railDotRefs.current.forEach((dot, dIdx) => {
              if (!dot) return;
              const active = dIdx === idx;
              dot.classList.toggle('is-active', active);
              dot.setAttribute('aria-current', active ? 'true' : 'false');
            });
          },
        });
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // HERO ENTRANCE (Unchanged original behavior)
        gsap.from('.sc-hero-plane', {
          y: 35,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out',
        });

        // Shared Entrance Trigger Helper (plays on enter, cleanly resets when scrolled far above)
        const enterTrigger = (selector: string) => ({
          trigger: selector,
          start: 'top 80%',
          end: 'bottom 8%',
          toggleActions: 'play none none reset',
        });

        // Shared Ending (Exit) Scrubbed Choreography when scrolling past a slide
        const attachEndingExit = (selector: string) => {
          const slide = rootRef.current?.querySelector<HTMLElement>(selector);
          const stage = slide?.querySelector<HTMLElement>('.ff-slide-stage');
          if (!slide || !stage) return;

          gsap.fromTo(
            stage,
            { scale: 1, y: 0, opacity: 1, filter: 'blur(0px)' },
            {
              scale: 0.935,
              y: -36,
              opacity: 0.18,
              filter: 'blur(1.5px)',
              ease: 'none',
              immediateRender: false,
              scrollTrigger: {
                trigger: slide,
                start: 'bottom 76%',
                end: 'bottom 4%',
                scrub: 0.45,
              },
            }
          );
        };

        // SLIDE 2 (#fulfillment-overview): Entrance + Ending
        gsap
          .timeline({ scrollTrigger: enterTrigger('#fulfillment-overview'), defaults: { ease: 'power3.out' } })
          .from('#fulfillment-overview .ff-top-row > *', { y: 26, opacity: 0, duration: 0.65, stagger: 0.1 })
          .from('#fulfillment-overview .ff-kpi-panel', { x: -38, opacity: 0, duration: 0.76 }, 0.14)
          .fromTo(
            '#fulfillment-overview .ff-overview-media',
            { clipPath: 'inset(0 100% 0 0 round 16px)', opacity: 0.25 },
            { clipPath: 'inset(0 0% 0 0 round 16px)', opacity: 1, duration: 0.85 },
            0.16
          )
          .from('#fulfillment-overview .ff-overview-lead, #fulfillment-overview .ff-check-item', {
            y: 22,
            opacity: 0,
            duration: 0.56,
            stagger: 0.055,
          }, 0.28);
        attachEndingExit('#fulfillment-overview');

        // SLIDE 3 (#workflow): Entrance + Ending
        gsap
          .timeline({ scrollTrigger: enterTrigger('#workflow'), defaults: { ease: 'power3.out' } })
          .from('#workflow .ff-top-row > *', { y: 24, opacity: 0, duration: 0.62, stagger: 0.08 })
          .from('#workflow .ff-wf-tab', { y: 20, opacity: 0, duration: 0.5, stagger: 0.05 }, 0.14)
          .from('#workflow .ff-wf-stage-card', { y: 30, scale: 0.96, opacity: 0, duration: 0.78 }, 0.26);
        attachEndingExit('#workflow');

        // SLIDE 4 (#integrated-ops): Entrance + Ending
        gsap
          .timeline({ scrollTrigger: enterTrigger('#integrated-ops'), defaults: { ease: 'power3.out' } })
          .from('#integrated-ops .ff-top-row > *', { y: 24, opacity: 0, duration: 0.65, stagger: 0.1 })
          .from('#integrated-ops .ff-pillar-card', { y: 40, opacity: 0, duration: 0.78, stagger: 0.12 }, 0.16)
          .from('#integrated-ops .ff-pillar-img', { scale: 1.08, duration: 0.95, stagger: 0.12, ease: 'power2.out' }, 0.18);
        attachEndingExit('#integrated-ops');

        // SLIDE 5 (#market-intelligence): Entrance + Ending
        gsap
          .timeline({ scrollTrigger: enterTrigger('#market-intelligence'), defaults: { ease: 'power3.out' } })
          .from('#market-intelligence .ff-top-row > *', { y: 24, opacity: 0, duration: 0.62, stagger: 0.09 })
          .from('#market-intelligence .ff-sea-map-card', { x: -36, opacity: 0, duration: 0.78 }, 0.14)
          .from('#market-intelligence .ff-dossier-panel > *', { x: 44, opacity: 0, duration: 0.64, stagger: 0.09 }, 0.18);
        attachEndingExit('#market-intelligence');

        // SLIDE 6 (#enterprise-setup): Entrance + Ending
        gsap
          .timeline({ scrollTrigger: enterTrigger('#enterprise-setup'), defaults: { ease: 'power3.out' } })
          .from('#enterprise-setup .ff-top-row > *', { y: 24, opacity: 0, duration: 0.62, stagger: 0.09 })
          .from('#enterprise-setup .ff-ent-card', { y: 30, scale: 0.96, opacity: 0, duration: 0.68, stagger: 0.09 }, 0.14);
        attachEndingExit('#enterprise-setup');

        // SLIDE 7 (#asia-network): Entrance + Ending
        gsap
          .timeline({ scrollTrigger: enterTrigger('#asia-network'), defaults: { ease: 'power3.out' } })
          .from('#asia-network .ff-top-row > *', { y: 24, opacity: 0, duration: 0.62, stagger: 0.09 })
          .from('#asia-network .ff-hub-card', { y: 28, scale: 0.96, opacity: 0, duration: 0.6, stagger: 0.06 }, 0.14);
        attachEndingExit('#asia-network');

        // STANDALONE CARRIER PARTNER BANNER: Entrance + Ending
        gsap
          .timeline({ scrollTrigger: enterTrigger('#carrier-partners'), defaults: { ease: 'power3.out' } })
          .from('#carrier-partners .ff-partners-band-head > *', { y: 20, opacity: 0, duration: 0.58, stagger: 0.08 })
          .from('#carrier-partners .ff-carrier-marquee', { y: 18, opacity: 0, duration: 0.68 }, 0.14);
        attachEndingExit('#carrier-partners');

        // SLIDE 8 (#footer-ifg): Entrance & Reverse Exit
        gsap
          .timeline({
            scrollTrigger: {
              trigger: '#footer-ifg',
              start: 'top 84%',
              toggleActions: 'play none none reverse',
            },
            defaults: { ease: 'power3.out' },
          })
          .from('#footer-ifg .footer_top-left', { x: -32, opacity: 0, duration: 0.72 })
          .from('#footer-ifg .footer_top-right', { x: 32, opacity: 0, duration: 0.72 }, 0.08)
          .from('#footer-ifg .footer_bottom, #footer-ifg .footer_logo-text', {
            y: 26,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
          }, 0.2);

        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => ScrollTrigger.refresh());
        }
      });
    },
    { scope: rootRef, dependencies: [lang] }
  );

  const curMarket = marketDossiers[activeMarket];
  const curStage = lifecycleStations[activeStation];

  return (
    <div ref={rootRef} className="safeer-home-root safeer-fulfillment-page">
      {/* Right-Edge Presentation Slide Dot Rail (Desktop) */}
      <nav className="ff-slide-rail" aria-label="Slide navigation">
        {SLIDE_IDS.map((id, idx) => (
          <button
            key={id}
            type="button"
            ref={(el) => {
              railDotRefs.current[idx] = el;
            }}
            className={`ff-rail-dot${idx === 0 ? ' is-active' : ''}`}
            aria-label={railLabels[idx]}
            aria-current={idx === 0 ? 'true' : 'false'}
            onClick={() => scrollToSlide(id)}
          >
            <span className="ff-rail-tooltip">{railLabels[idx]}</span>
          </button>
        ))}
      </nav>

      <div className="page-wrapper">
        <div className="main-wrapper">
          {/* =====================================================================
              SAFEER TOP OVERLAID NAVBAR WITH SCULPTED NOTCH & ENLARGED LOGO
          ===================================================================== */}
          <SafeerNavbar />

          {/* =====================================================================
              SECTION 1: SAFEER PAGE HERO (.section_page-hero.is-about style)
              PRESERVED 100% UNCHANGED PER USER INSTRUCTION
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
              SLIDE 2: PROVEN BENCHMARKS & COST-EFFICIENCY OVERVIEW (1 WINDOW VIEW)
          ===================================================================== */}
          <section id="fulfillment-overview" className="ff-slide ff-slide--white">
            <div className="ff-slide-stage">
              <div className="ff-slide-inner">
                <div className="ff-top-row">
                  <div className="ff-heading-wrap">
                    <div className="ff-subtitle">
                      {lang === 'zh'
                        ? '(01 / 核心履约优势)'
                        : lang === 'en'
                        ? '(01 / Proven Fulfillment Advantage)'
                        : '(01 / Giải Pháp Fulfillment Toàn Diện)'}
                    </div>
                    <h2 className="ff-title">
                      {lang === 'zh'
                        ? '告别海外重资产建仓，专注前端增长'
                        : lang === 'en'
                        ? 'Eliminate Fixed Overseas Warehouse Overhead'
                        : 'Xóa Bỏ Chi Phí Cố Định Kho Bãi Nước Ngoài'}
                    </h2>
                  </div>

                  <a href="#workflow" className="button-primary w-inline-block">
                    <div className="button-primary_text-block">
                      <div className="button-primary_text">
                        {lang === 'zh' ? '查看 6 步流程' : lang === 'en' ? 'Explore 6 Steps' : 'Khám Phá Quy Trình'}
                      </div>
                    </div>
                    <div className="button-primary_icon-block">
                      <div className="button-primary_icon w-embed">
                        <SafeerDiagonalArrow />
                      </div>
                    </div>
                  </a>
                </div>

                <div className="ff-overview-grid">
                  {/* Left: 4 Safeer Hairline Industrial Benchmarks */}
                  <div className="ff-kpi-panel">
                    {overviewKpis.map((stat, idx) => (
                      <div key={idx} className="ff-kpi-row">
                        <div className="ff-kpi-num">{stat.num}</div>
                        <div className="ff-kpi-label">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Right: Authentic Warehouse Photo + Editorial Narrative + 6 Proofs */}
                  <div className="ff-overview-right">
                    <div className="ff-overview-media">
                      <img
                        src="/assets/02-dich-vu-fulfillment-kho-van/ff-smart-warehouse-wms.jpg"
                        alt="Hệ thống kho thông minh A-Warehouse IFG"
                        loading="eager"
                      />
                    </div>

                    <p className="ff-overview-lead">
                      {lang === 'zh'
                        ? '自建海外仓需承担高额租金、设备、WMS 系统及本土人力固定成本。IFG 提供从入库质检、本土电销、防震打包到 COD 回款的全托管履约，零起订量，让您全心聚焦选品与营销。'
                        : lang === 'en'
                        ? 'Running your own overseas warehouse demands heavy fixed CapEx in leases, equipment, WMS software, and local labor. IFG executes the entire fulfillment lifecycle end-to-end with zero MOQ so you stay 100% focused on products and marketing.'
                        : 'Tự thuê kho bãi, mua trang thiết bị bảo quản, triển khai phần mềm quản lý và tuyển dụng nhân sự bản địa đòi hỏi khoản đầu tư cố định rất lớn. IFG thay bạn hoàn thành trọn gói từ lưu kho, Telesales chốt đơn, đóng gói đến thu hộ COD với mô hình linh hoạt không yêu cầu sản lượng tối thiểu (No MOQ).'}
                    </p>

                    <div className="ff-check-grid">
                      {overviewChecks.map((item, i) => (
                        <div key={i} className="ff-check-item">
                          <span className="ff-check-index">0{i + 1}</span>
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
              SLIDE 3: 6-STEP CLOSED-LOOP FULFILLMENT WORKFLOW (1 WINDOW VIEW)
          ===================================================================== */}
          <section id="workflow" className="ff-slide ff-slide--offwhite">
            <div className="ff-slide-stage">
              <div className="ff-slide-inner">
                <div className="ff-top-row">
                  <div className="ff-heading-wrap">
                    <div className="ff-subtitle">
                      {lang === 'zh'
                        ? '(02 / 6 步闭环仓配流程)'
                        : lang === 'en'
                        ? '(02 / Closed-Loop Fulfillment Workflow)'
                        : '(02 / Quy Trình Vận Hành Khép Kín)'}
                    </div>
                    <h2 className="ff-title">
                      {lang === 'zh'
                        ? '6 步标准化作业与全链路透明对账'
                        : lang === 'en'
                        ? '6-Stage Standardized Fulfillment Workflow'
                        : 'Quy Trình 6 Bước Vận Hành Chuẩn Quốc Tế'}
                    </h2>
                  </div>

                  <div className="ff-wf-controls">
                    <span className="ff-wf-counter">
                      {curStage.step} / 0{lifecycleStations.length}
                    </span>
                    <button
                      type="button"
                      className="ff-icon-btn"
                      aria-label="Previous step"
                      onClick={() =>
                        setActiveStation((prev) => (prev === 0 ? lifecycleStations.length - 1 : prev - 1))
                      }
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      className="ff-icon-btn"
                      aria-label="Next step"
                      onClick={() => setActiveStation((prev) => (prev + 1) % lifecycleStations.length)}
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>

                {/* 6 Safeer Interactive Stage Tabs */}
                <div className="ff-wf-tabs" role="tablist" aria-label="6 Fulfillment Steps">
                  {lifecycleStations.map((st, idx) => {
                    const active = idx === activeStation;
                    return (
                      <button
                        key={st.step}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveStation(idx)}
                        className={`ff-wf-tab${active ? ' is-active' : ''}`}
                      >
                        <span className="ff-wf-tab-num">BƯỚC {st.step}</span>
                        <span className="ff-wf-tab-label">{st.short}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Stage Architectural Split Card */}
                <div className="ff-wf-stage-card">
                  <div className="ff-wf-body">
                    <div className="ff-wf-pill-row">
                      <span className="ff-wf-stage-badge">STAGE {curStage.step} / 06</span>
                      <span className="ff-wf-kpi-pill">{curStage.kpi}</span>
                    </div>

                    <h3 className="ff-wf-title">{curStage.title}</h3>
                    <p className="ff-wf-desc">{curStage.desc}</p>

                    <ul className="ff-wf-points">
                      {curStage.points.map((pt, i) => (
                        <li key={i}>
                          <span className="ff-wf-point-mark" aria-hidden="true">→</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="ff-wf-media">
                    <img
                      src={curStage.img}
                      alt={curStage.title}
                      style={{ objectPosition: curStage.pos }}
                      loading="eager"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SLIDE 4: INTEGRATED 3-PILLAR OMS SYSTEM (SAFEER LIGHT-DARK-LIGHT)
          ===================================================================== */}
          <section id="integrated-ops" className="ff-slide ff-slide--white">
            <div className="ff-slide-stage">
              <div className="ff-slide-inner">
                <div className="ff-top-row">
                  <div className="ff-heading-wrap">
                    <div className="ff-subtitle">
                      {lang === 'zh'
                        ? '(03 / 实时协同 OMS 体系)'
                        : lang === 'en'
                        ? '(03 / Real-Time Integrated OMS Architecture)'
                        : '(03 / Hệ Thống OMS Tích Hợp 3 Bộ Phận)'}
                    </div>
                    <h2 className="ff-title">
                      {lang === 'zh'
                        ? '本土电销 ➔ A-Warehouse 云仓 ➔ 运单与 COD'
                        : lang === 'en'
                        ? 'Telesales ➔ A-Warehouse ➔ Last-Mile COD'
                        : 'Telesales Bản Địa ➔ A-Warehouse ➔ COD'}
                    </h2>
                  </div>

                  <a href="#market-intelligence" className="button-primary w-inline-block">
                    <div className="button-primary_text-block">
                      <div className="button-primary_text">
                        {lang === 'zh' ? '探索 4 大市场' : lang === 'en' ? '4 Asian Hubs' : 'Xem 4 Thị Trường'}
                      </div>
                    </div>
                    <div className="button-primary_icon-block">
                      <div className="button-primary_icon w-embed">
                        <SafeerDiagonalArrow />
                      </div>
                    </div>
                  </a>
                </div>

                <div className="ff-pillars-grid">
                  {omsPillars.map((p, idx) => (
                    <article key={idx} className={`ff-pillar-card${p.dark ? ' is-dark' : ''}`}>
                      <div className="ff-pillar-top">
                        <span className="ff-pillar-num">{p.num}</span>
                      </div>

                      <div className="ff-pillar-media">
                        <img
                          src={p.img}
                          alt={p.title}
                          className="ff-pillar-img"
                          style={{ objectPosition: p.pos }}
                          loading="eager"
                        />
                      </div>

                      <h3 className="ff-pillar-title">{p.title}</h3>
                      <p className="ff-pillar-desc">{p.desc}</p>

                      <div className="ff-pillar-spec">
                        <span className="ff-pillar-spec-lbl">{p.specLabel}</span>
                        <span className="ff-pillar-spec-val">{p.specVal}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SLIDE 5: INTERACTIVE SOUTHEAST ASIA MAP & 4-MARKET DOSSIERS (1 WINDOW VIEW)
          ===================================================================== */}
          <section id="market-intelligence" className="ff-slide ff-slide--offwhite">
            <div className="ff-slide-stage">
              <div className="ff-slide-inner">
                <div className="ff-top-row">
                  <div className="ff-heading-wrap">
                    <div className="ff-subtitle">
                      {lang === 'zh'
                        ? '(04 / 东南亚核心市场档案)'
                        : lang === 'en'
                        ? '(04 / Regional Infrastructure Dossiers)'
                        : '(04 / Hồ Sơ Hạ Tầng 4 Thị Trường Trọng Điểm)'}
                    </div>
                    <h2 className="ff-title">
                      {lang === 'zh'
                        ? '四大东南亚本土仓配运营档案'
                        : lang === 'en'
                        ? 'Local Warehouse Dossier Across 4 Markets'
                        : 'Hạ Tầng Kho Vận Tại 4 Thị Trường Đông Nam Á'}
                    </h2>
                  </div>
                </div>

                <div className="ff-dossier-grid">
                  {/* Left Column: Interactive Natural Earth Southeast Asia Map */}
                  <SoutheastAsiaInteractiveMap
                    activeMarket={activeMarket}
                    onSelectMarket={setActiveMarket}
                    lang={lang}
                  />

                  {/* Right Column: Live Market Dossier synced to Clicked Territory */}
                  <div key={activeMarket} className="ff-dossier-panel">
                    {/* Compact Safeer Obsidian Market Summary Strip */}
                    <div className="ff-dossier-summary">
                      <div className="ff-dossier-summary-top">
                        <div>
                          <h3 className="ff-dossier-country">{curMarket.name}</h3>
                          <p className="ff-dossier-scale">{curMarket.scale}</p>
                        </div>
                        <span className="ff-dossier-code">{curMarket.code}</span>
                      </div>

                      <div className="ff-dossier-kpis">
                        <div className="ff-dossier-kpi">
                          <span className="ff-dossier-kpi-lbl">
                            {lang === 'en' ? 'Primary Hub' : lang === 'zh' ? '核心枢纽' : 'Trung tâm kho'}
                          </span>
                          <span className="ff-dossier-kpi-val">{curMarket.hub}</span>
                        </div>
                        <div className="ff-dossier-kpi">
                          <span className="ff-dossier-kpi-lbl">
                            {lang === 'en' ? 'Transit SLA' : lang === 'zh' ? '尾程时效' : 'Thời gian giao'}
                          </span>
                          <span className="ff-dossier-kpi-val">{curMarket.transit}</span>
                        </div>
                        <div className="ff-dossier-kpi">
                          <span className="ff-dossier-kpi-lbl">
                            {lang === 'en' ? 'Confirmation' : lang === 'zh' ? '电销响应' : 'Xác nhận đơn'}
                          </span>
                          <span className="ff-dossier-kpi-val">{curMarket.confirmSpeed}</span>
                        </div>
                        <div className="ff-dossier-kpi">
                          <span className="ff-dossier-kpi-lbl">
                            {lang === 'en' ? 'COD Payout' : lang === 'zh' ? '回款周期' : 'Đối soát COD'}
                          </span>
                          <span className="ff-dossier-kpi-val is-gold">{curMarket.payout}</span>
                        </div>
                      </div>
                    </div>

                    {/* 3 Structured Operational Pillar Cards */}
                    <div className="ff-dossier-cards">
                      <article className="ff-dossier-card">
                        <div className="ff-dossier-card-head">
                          <h4 className="ff-dossier-card-title">
                            {lang === 'zh'
                              ? '海外仓布局与 WMS 作业标准'
                              : lang === 'en'
                              ? 'Local Warehouse Hub & WMS Standards'
                              : 'Hạ Tầng Kho Bản Địa & Quản Trị WMS'}
                          </h4>
                          <span className="ff-dossier-card-meta">A-Warehouse</span>
                        </div>
                        <p className="ff-dossier-card-desc">{curMarket.warehouseText}</p>
                      </article>

                      <article className="ff-dossier-card">
                        <div className="ff-dossier-card-head">
                          <h4 className="ff-dossier-card-title">
                            {lang === 'zh'
                              ? '本土母语电销审单与地址核验'
                              : lang === 'en'
                              ? 'Native Telesales & Address Verification'
                              : 'Đội Ngũ Telesales Bản Địa & Xác Nhận Đơn'}
                          </h4>
                          <span className="ff-dossier-card-meta">{curMarket.confirmSpeed}</span>
                        </div>
                        <p className="ff-dossier-card-desc">{curMarket.telesalesText}</p>
                      </article>

                      <article className="ff-dossier-card">
                        <div className="ff-dossier-card-head">
                          <h4 className="ff-dossier-card-title">
                            {lang === 'zh'
                              ? '尾程配送网络与 COD 资金闭环'
                              : lang === 'en'
                              ? 'Last-Mile Couriers & COD Cash Flow'
                              : 'Vận Chuyển Chặng Cuối & Dòng Tiền COD'}
                          </h4>
                          <span className="ff-dossier-card-meta">{curMarket.carriers}</span>
                        </div>
                        <p className="ff-dossier-card-desc">{curMarket.lastMileText}</p>
                      </article>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SLIDE 6: ENTERPRISE SETUP — BALANCED FULL-WIDTH 2x2 SAFEER GRID (1 WINDOW VIEW)
          ===================================================================== */}
          <section id="enterprise-setup" className="ff-slide ff-slide--white">
            <div className="ff-slide-stage">
              <div className="ff-slide-inner">
                <div className="ff-top-row">
                  <div className="ff-heading-wrap">
                    <div className="ff-subtitle">
                      {lang === 'zh'
                        ? '(05 / 企业出海全案定制)'
                        : lang === 'en'
                        ? '(05 / Enterprise Setup Across Asia)'
                        : '(05 / Dịch Vụ Mở Rộng Doanh Nghiệp)'}
                    </div>
                    <h2 className="ff-title">
                      {lang === 'zh'
                        ? 'Enterprise Setup — 助力企业扎根亚洲市场'
                        : lang === 'en'
                        ? 'Enterprise Setup — Direct Presence Across Asia'
                        : 'Enterprise Setup — Hiện Diện Trực Tiếp Tại Châu Á'}
                    </h2>
                  </div>
                </div>

                {/* Balanced Full-Width 2x2 Architectural Grid (No House Photo, No Ecosystem Card, No Small Icons) */}
                <div className="ff-enterprise-cards">
                  {enterpriseModules.map((mod) => (
                    <article key={mod.num} className="ff-ent-card">
                      <div className="ff-ent-head">
                        <span className="ff-ent-num">{mod.num}</span>
                        <span className="ff-ent-tag">{mod.tag}</span>
                      </div>
                      <div className="ff-ent-body">
                        <h3 className="ff-ent-title">{mod.title}</h3>
                        <p className="ff-ent-desc">{mod.desc}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SLIDE 7: ASIA 6-HUB MATRIX (1 WINDOW VIEW)
          ===================================================================== */}
          <section id="asia-network" className="ff-slide ff-slide--offwhite">
            <div className="ff-slide-stage">
              <div className="ff-slide-inner">
                <div className="ff-top-row">
                  <div className="ff-heading-wrap">
                    <div className="ff-subtitle">
                      {lang === 'zh'
                        ? '(06 / 亚洲实体海外仓网络)'
                        : lang === 'en'
                        ? '(06 / Pan-Asia Fulfillment Hubs)'
                        : '(06 / Mạng Lưới Kho Vận Bản Địa)'}
                    </div>
                    <h2 className="ff-title">
                      {lang === 'zh'
                        ? '覆盖亚洲核心节点的 6 大实体海外仓'
                        : lang === 'en'
                        ? '6 Physical Fulfillment Hubs Across Asia'
                        : 'Mạng Lưới 6 Cụm Kho Bản Địa Trọng Điểm Châu Á'}
                    </h2>
                  </div>
                </div>

                <div className="ff-hub-matrix">
                  {asiaHubs.map((hub) => (
                    <article key={hub.code} className="ff-hub-card">
                      <div className="ff-hub-head">
                        <h3 className="ff-hub-name">{hub.name}</h3>
                        <span className="ff-hub-code">{hub.code}</span>
                      </div>
                      <p className="ff-hub-addr">{hub.addr}</p>
                      <div className="ff-hub-foot">{hub.foot}</div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              STANDALONE INDEPENDENT CARRIER PARTNER MARQUEE BANNER
          ===================================================================== */}
          <section id="carrier-partners" className="ff-partners-band" aria-label="IFG Regional Logistics Partners">
            <div className="ff-slide-stage">
              <div className="ff-slide-inner">
                <div className="ff-partners-band-head">
                  <div className="ff-subtitle">
                    {lang === 'zh'
                      ? '(尾程物流战略伙伴)'
                      : lang === 'en'
                      ? '(Regional Last-Mile Partners)'
                      : '(Đối Tác Vận Chuyển Chặng Cuối)'}
                  </div>
                  <h2 className="ff-title">
                    {lang === 'zh'
                      ? '直连东南亚与南亚头部快递网络'
                      : lang === 'en'
                      ? 'Direct Integration With Tier-1 Asian Carriers'
                      : 'Kết Nối Trực Tiếp Các Hãng Vận Chuyển Hàng Đầu Châu Á'}
                  </h2>
                </div>
              </div>

              <div className="ff-carrier-marquee">
                <div className="ff-carrier-track">
                  {[0, 1].map((loopIdx) => (
                    <div key={loopIdx} className="ff-carrier-group" aria-hidden={loopIdx === 1}>
                      {CARRIER_LOGOS.map((carrier) => (
                        <img
                          key={`${loopIdx}-${carrier.name}`}
                          src={carrier.src}
                          alt={loopIdx === 0 ? carrier.name : ''}
                          className="ff-carrier-logo"
                          loading="eager"
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SLIDE 8: SAFEER OBSIDIAN FOOTER (NO QUOTE FORM, GIANT IFG GLOBAL WATERMARK)
          ===================================================================== */}
          <section id="footer-ifg" className="footer">
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="footer_wrapper">
                  <div className="footer_top">
                    {/* Top Left: Heading + 2 Overlapping Tilted Photos + Direct Consultation Links (Zero Quote Form) */}
                    <div className="footer_top-left">
                      <div className="footer_hero-row">
                        <div className="footer_heading">
                          <h2 className="display-6xl text-color-white">
                            {lang === 'zh'
                              ? '立即开启您的跨境履约增长之旅'
                              : lang === 'en'
                              ? 'Scale Your Cross-Border Fulfillment With IFG'
                              : 'Đồng Hành Mở Rộng Chuỗi Cung Ứng Xuyên Biên Giới'}
                          </h2>
                        </div>

                        <div className="footer_images-block">
                          <div className="footer_images">
                            <img
                              alt="IFG Smart Warehouse"
                              src="/assets/02-dich-vu-fulfillment-kho-van/ff-smart-warehouse-wms.jpg"
                              className="footer_image _01"
                            />
                            <img
                              alt="IFG Express Dispatch"
                              src="/assets/02-dich-vu-fulfillment-kho-van/ff-express-dispatch-bay.jpg"
                              className="footer_image _02"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="ff-footer-actions">
                        <a
                          href="https://zalo.me/84977587736"
                          target="_blank"
                          rel="noreferrer"
                          className="ff-footer-direct-btn"
                        >
                          <span>
                            {lang === 'zh'
                              ? '直连 Zalo 专属顾问'
                              : lang === 'en'
                              ? 'Connect via Zalo OA'
                              : 'Kết Nối Zalo OA Trực Tiếp'}
                          </span>
                          <SafeerDiagonalArrow />
                        </a>
                        <a href="tel:0977587736" className="ff-footer-outline-btn">
                          <span>Hotline 24/7: 0977.587.736</span>
                        </a>
                      </div>
                    </div>

                    {/* Top Right: 4 Clean Contact Blocks */}
                    <div className="footer_top-right">
                      <div className="footer-top-right-block">
                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-regular text-color-white-secondary">
                              {lang === 'en' ? 'Hanoi Headquarters' : lang === 'zh' ? '河内总部地址' : 'Trụ sở chính Hà Nội'}
                            </p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white">
                              {lang === 'en'
                                ? '31 Le Van Luong, Thanh Xuan, Hanoi'
                                : lang === 'zh'
                                ? '河内市青春郡黎文良路 31 号'
                                : '31 Lê Văn Lương, Thanh Xuân, HN'}
                            </p>
                          </div>
                        </div>

                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-regular text-color-white-secondary">Email:</p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white">ifg.contact.services@gmail.com</p>
                          </div>
                        </div>
                      </div>

                      <div className="footer-top-right-block">
                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-regular text-color-white-secondary">Hotline / Zalo B2B:</p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white">0977.587.736</p>
                          </div>
                        </div>

                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-regular text-color-white-secondary">
                              {lang === 'en' ? 'COD Payout Schedule:' : lang === 'zh' ? 'COD 回款周期:' : 'Chu kỳ đối soát COD:'}
                            </p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white">
                              {lang === 'en'
                                ? 'Every Wednesday & Friday'
                                : lang === 'zh'
                                ? '每周三 & 周五定期回款'
                                : 'Thứ 4 & Thứ 6 hàng tuần'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="footer_divider" />

                  {/* Bottom Nav & Copyright */}
                  <div className="footer_bottom">
                    <div className="footer_copyright">
                      <p className="text-size-regular text-color-white">
                        ©2026 IFG Global. <br />
                        Infinity Fulfillment Global
                      </p>
                    </div>

                    <div className="footer_nav-group">
                      <div className="footer_nav-single-group">
                        <div className="footer_nav-label">
                          <p className="text-size-regular text-color-white-secondary">
                            {lang === 'en' ? 'Main Pages' : lang === 'zh' ? '主要页面' : 'Trang Chính'}
                          </p>
                        </div>
                        <div className="footer_nav-links">
                          <div className="footer_nav-link-wrapper">
                            <Link to="/" className="footer_nav-link w-inline-block">
                              <div>{lang === 'en' ? 'Home' : lang === 'zh' ? '首页' : 'Trang chủ'}</div>
                            </Link>
                            <Link to="/about-us" className="footer_nav-link w-inline-block">
                              <div>{lang === 'en' ? 'About IFG' : lang === 'zh' ? '关于 IFG' : 'Về IFG'}</div>
                            </Link>
                            <Link to="/tin-tuc" className="footer_nav-link w-inline-block">
                              <div>{lang === 'en' ? 'News' : lang === 'zh' ? '新闻动态' : 'Tin tức'}</div>
                            </Link>
                            <Link to="/dieu-khoan" className="footer_nav-link w-inline-block">
                              <div>{lang === 'en' ? 'Terms' : lang === 'zh' ? '服务条款' : 'Điều khoản'}</div>
                            </Link>
                          </div>
                        </div>
                      </div>

                      <div className="footer_nav-single-group">
                        <div className="footer_nav-label">
                          <p className="text-size-regular text-color-white-secondary">
                            {lang === 'en' ? 'IFG Services' : lang === 'zh' ? '核心服务' : 'Dịch Vụ IFG'}
                          </p>
                        </div>
                        <div className="footer_nav-links">
                          <div className="footer_nav-link-wrapper">
                            <Link to="/dich-vu/fulfillment" className="footer_nav-link w-inline-block">
                              <div>Fulfillment & Kho Bản Địa</div>
                            </Link>
                            <Link to="/dich-vu/van-chuyen" className="footer_nav-link w-inline-block">
                              <div>Cross-Border Shipping</div>
                            </Link>
                            <Link to="/dich-vu/nguyen-lieu-ecom" className="footer_nav-link w-inline-block">
                              <div>E-Com Materials</div>
                            </Link>
                          </div>
                        </div>
                      </div>

                      <div className="footer_nav-single-group">
                        <div className="footer_nav-label">
                          <p className="text-size-regular text-color-white-secondary">
                            {lang === 'en' ? 'Connect' : lang === 'zh' ? '官方社媒' : 'Kết Nối'}
                          </p>
                        </div>
                        <div className="footer_nav-links">
                          <div className="footer_nav-link-wrapper">
                            <a
                              href="https://zalo.me/84977587736"
                              target="_blank"
                              rel="noreferrer"
                              className="footer_nav-link w-inline-block"
                            >
                              <div>Zalo OA (0977.587.736)</div>
                            </a>
                            <a
                              href="https://www.facebook.com/share/1945z3YzkM/?mibextid=wwXIfr"
                              target="_blank"
                              rel="noreferrer"
                              className="footer_nav-link w-inline-block"
                            >
                              <div>Facebook Fanpage</div>
                            </a>
                            <a
                              href="https://www.tiktok.com/@ifg_hn"
                              target="_blank"
                              rel="noreferrer"
                              className="footer_nav-link w-inline-block"
                            >
                              <div>TikTok @ifg_hn</div>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Giant Full-Width IFG GLOBAL Brand Watermark */}
            <div className="footer_logo-text" style={{ marginTop: '12px', lineHeight: 0 }}>
              <div className="footer_logo-image-wrapper">
                <svg
                  viewBox="0 0 1440 220"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="footer_logo-image"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                >
                  <defs>
                    <linearGradient id="ifgFulfillmentWatermarkGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.16" />
                    </linearGradient>
                  </defs>
                  <text
                    x="50%"
                    y="182"
                    textAnchor="middle"
                    fill="url(#ifgFulfillmentWatermarkGrad)"
                    fontFamily="Saprona, 'Noto Sans SC', sans-serif"
                    fontWeight="700"
                    fontSize="205"
                    letterSpacing="-6"
                  >
                    IFG GLOBAL
                  </text>
                </svg>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ServiceFulfillmentPage;
