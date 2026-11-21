import React, { useState } from 'react';
import {
  Warehouse,
  Headphones,
  Truck,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Globe,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { SafeerDiagonalArrow } from './SafeerNavbar';
import { useLanguage } from '../i18n/LanguageContext';

export type IntelligenceMarket = 'thailand' | 'philippines' | 'malaysia' | 'myanmar';

interface CountryDossier {
  id: IntelligenceMarket;
  name: string;
  flag: string;
  capital: string;
  ecomScale: string;
  codPopularity: string;
  primarySalesChannels: string;
  highDemandSectors: string[];

  // 1. Warehouse & Storage Infrastructure
  warehouseHub: {
    location: string;
    advantage: string;
    storagePolicy: string;
    wmsFeatures: string[];
    dispatchSLA: string;
  };

  // 2. Native Operations & Telesales
  nativeOps: {
    languages: string;
    teamProfile: string;
    keyCapabilities: string[];
    avgConfirmationSpeed: string;
  };

  // 3. Last-Mile Logistics & Cash Flow Governance
  lastMileCashFlow: {
    courierPartners: string[];
    coverageScope: string;
    payoutSchedule: string;
    payoutDetail: string;
    insuranceCoverage: string;
  };

  // Factsheet Specs
  factsheet: {
    hubName: string;
    transitTime: string;
    reFulfillmentSupport: boolean;
    nativeStaffRatio: string;
    payoutCadence: string;
  };
}

const COUNTRY_DOSSIERS: Record<IntelligenceMarket, CountryDossier> = {
  thailand: {
    id: 'thailand',
    name: 'Thái Lan',
    flag: '🇹🇭',
    capital: 'Bangkok',
    ecomScale: 'Quy mô TMĐT top 2 Đông Nam Á',
    codPopularity: '65%+ giao dịch ưu tiên tiền mặt COD',
    primarySalesChannels: 'TikTok Shop, Live Commerce, Facebook Ads, Shopee',
    highDemandSectors: ['Mỹ phẩm & Chăm sóc da', 'Thực phẩm chức năng', 'Thời trang', 'Gia dụng thông minh'],

    warehouseHub: {
      location: 'Tổng kho Trung tâm Bangkok (Gần trục cao tốc liên tỉnh)',
      advantage: 'Bán kính xuất kho phủ sóng toàn bộ 76 tỉnh thành Thái Lan với thời gian kết nối nhanh nhất.',
      storagePolicy: 'Miễn phí 100% chi phí lưu trữ kho IFG tiêu chuẩn quốc tế',
      wmsFeatures: [
        'Hệ thống WMS điện toán đám mây theo dõi SKU theo thời gian thực 24/7',
        'Kiểm định ngoại quan & đối chiếu mã vạch 100% kiện hàng đầu vào (Inbound QC)',
        'Quy trình đóng gói chống sốc chuyên dụng cho sản phẩm mỹ phẩm và chất lỏng',
      ],
      dispatchSLA: '100% đơn hàng phát sinh trước 15:00 được đóng gói và bàn giao trong ngày',
    },

    nativeOps: {
      languages: 'Tiếng Thái chuẩn phổ thông (Bangkok Thai)',
      teamProfile: '100% nhân sự người Thái bản xứ được đào tạo chuyên sâu về tâm lý mua sắm online.',
      keyCapabilities: [
        'Gọi điện xác nhận đơn hàng trong vòng 15 phút từ lúc phát sinh trên hệ thống',
        'Chuẩn hóa địa chỉ hành chính Tambon / Amphoe / Tỉnh để triệt tiêu lỗi giao nhầm',
        'Gắn thẻ cuộc gọi Call Tagging phân loại lý do từ chối để tối ưu tệp khách hàng',
      ],
      avgConfirmationSpeed: '< 15 phút / đơn mới',
    },

    lastMileCashFlow: {
      courierPartners: ['Flash Express', 'J&T Express Thailand'],
      coverageScope: 'Phủ sóng toàn diện nội thành Bangkok và 76 tỉnh thành toàn quốc',
      payoutSchedule: 'Thứ 4 & Thứ 6 hàng tuần',
      payoutDetail: 'Chuyển khoản cố định 2 lần/tuần, đối soát chi tiết từng mã vận đơn',
      insuranceCoverage: 'Bảo hiểm hàng hóa 100% giá trị khai báo khi có rủi ro thất lạc',
    },

    factsheet: {
      hubName: 'IFG Bangkok Logistics Hub',
      transitTime: '24h - 48h toàn Thái Lan',
      reFulfillmentSupport: true,
      nativeStaffRatio: '100% Nhân sự bản địa',
      payoutCadence: '2 lần / tuần (Thứ 4 & Thứ 6)',
    },
  },

  philippines: {
    id: 'philippines',
    name: 'Philippines',
    flag: '🇵🇭',
    capital: 'Manila',
    ecomScale: 'Thị trường 115 triệu dân với tốc độ tăng trưởng TMĐT > 25%/năm',
    codPopularity: '75%+ đơn hàng thanh toán tiền mặt khi nhận hàng (COD)',
    primarySalesChannels: 'TikTok Shop, Facebook Marketplace & Shopee PH',
    highDemandSectors: ['Sức khỏe & Làm đẹp', 'Điện tử gia dụng', 'Giày dép & Phụ kiện', 'Mẹ & Bé'],

    warehouseHub: {
      location: 'Tổng kho Metro Manila (Trục kết nối Luzon, Visayas & Mindanao)',
      advantage: 'Tối ưu tốc độ giao hàng hỏa tốc trong vùng thủ đô và làm trung tâm điều phối đường biển/hàng không ra các vùng đảo.',
      storagePolicy: 'Miễn phí lưu trữ kho, hỗ trợ tái kiểm định & nhập kho hàng hoàn (Re-fulfillment)',
      wmsFeatures: [
        'Hệ thống quản lý vị trí kệ (Bin Location) thông minh, truy xuất SKU tự động',
        'Quy trình xử lý hàng hoàn siêu tốc: Kiểm tra ngoại quan, dán nhãn mới và tái xuất kho',
        'Tích hợp API trực tiếp với các sàn TMĐT và nền tảng bán hàng đa kênh',
      ],
      dispatchSLA: 'Đóng gói và bàn giao ngay trong ca làm việc, tỷ lệ xuất kho đúng hẹn 98.5%',
    },

    nativeOps: {
      languages: 'Tiếng Tagalog & Tiếng Anh bản địa (Filipino English)',
      teamProfile: 'Đội ngũ chuyên viên bản xứ am hiểu sâu sắc văn hóa mua sắm và thói quen nghe máy của người Philippines.',
      keyCapabilities: [
        'Thẩm định kỹ lưỡng số nhà, tên đường, Barangay và Landmark lân cận qua điện thoại',
        'Kỹ năng thuyết phục và xử lý khéo léo khi khách hàng đổi ý hoặc muốn đổi địa chỉ giao',
        'Cung cấp báo cáo tỷ lệ chốt đơn và nguyên nhân hoàn đơn theo từng khu vực địa lý',
      ],
      avgConfirmationSpeed: '< 20 phút / đơn mới',
    },

    lastMileCashFlow: {
      courierPartners: ['J&T Express Philippines', 'Ninja Van PH'],
      coverageScope: 'Kết nối 5 vùng địa lý: Metro Manila, Luzon, Visayas, Mindanao và Tuyến Đảo',
      payoutSchedule: 'Thứ 4 & Thứ 6 hàng tuần',
      payoutDetail: 'Đối soát chuẩn mực, chuyển đổi ngoại tệ linh hoạt và an toàn tuyệt đối',
      insuranceCoverage: 'Bảo lãnh an toàn kiện hàng, bồi hoàn nhanh chóng theo chứng từ',
    },

    factsheet: {
      hubName: 'IFG Manila Central Hub',
      transitTime: '24h nội đô · 2-4 ngày tuyến đảo',
      reFulfillmentSupport: true,
      nativeStaffRatio: '100% Nhân sự bản địa',
      payoutCadence: '2 lần / tuần (Thứ 4 & Thứ 6)',
    },
  },

  malaysia: {
    id: 'malaysia',
    name: 'Malaysia',
    flag: '🇲🇾',
    capital: 'Kuala Lumpur',
    ecomScale: 'Thu nhập bình quân cao, cơ sở hạ tầng giao thông và logistics phát triển vượt bậc',
    codPopularity: 'Cân bằng giữa COD và thanh toán số (E-wallet / Online Banking)',
    primarySalesChannels: 'TikTok Shop Malaysia, Shopee MY, Website D2C',
    highDemandSectors: ['Mỹ phẩm Halal & Chăm sóc da', 'Thiết bị công nghệ', 'Đồ gia dụng', 'Thời trang thiết kế'],

    warehouseHub: {
      location: 'Tổng kho Logistics bang Selangor (Cạnh Cảng Klang & Thủ đô Kuala Lumpur)',
      advantage: 'Vị trí vàng của logistics Malaysia, kết nối thông suốt Bán đảo Tây Malaysia và kết nối hàng không sang Đông Malaysia.',
      storagePolicy: 'Miễn phí 100% chi phí lưu kho, bảo quản môi trường điều hòa nhiệt độ',
      wmsFeatures: [
        'Hệ thống quản lý xuất nhập kho chuẩn mã vạch công nghiệp quốc tế',
        'Giám sát an ninh camera đa góc 24/7, phòng chống cháy nổ và bảo hiểm toàn diện',
        'Cập nhật số dư tồn kho thời gian thực, cảnh báo ngưỡng tồn an toàn tự động',
      ],
      dispatchSLA: 'Giao hàng cùng ngày (Same-day dispatch) cho mọi đơn hàng nội vùng Klang Valley',
    },

    nativeOps: {
      languages: 'Tiếng Bahasa Melayu, Tiếng Anh & Tiếng Hoa (Mandarin)',
      teamProfile: 'Nhân sự bản địa đa ngôn ngữ, phục vụ chuẩn mực cả khách hàng Mã Lai, Hoa và Ấn Độ.',
      keyCapabilities: [
        'Tư vấn sản phẩm chuyên nghiệp, giải đáp thắc mắc về xuất xứ và tiêu chuẩn thành phần',
        'Tối ưu hóa thời gian gọi theo khung giờ sinh hoạt của người bản địa',
        'Chăm sóc sau bán hàng và hỗ trợ khách hàng theo dõi hành trình bưu kiện',
      ],
      avgConfirmationSpeed: '< 15 phút / đơn mới',
    },

    lastMileCashFlow: {
      courierPartners: ['Ninja Van Malaysia', 'J&T Express Malaysia', 'DHL eCommerce'],
      coverageScope: 'Phủ sóng Tây Malaysia (Peninsular) và Đông Malaysia (Sabah & Sarawak)',
      payoutSchedule: '⚡ ĐỐI SOÁT HÀNG NGÀY (DAILY PAYOUT)',
      payoutDetail: 'Đặc quyền đối soát và thanh toán tiền thu hộ COD mỗi ngày làm việc, tối ưu vòng quay vốn',
      insuranceCoverage: 'Bảo hiểm bồi hoàn 100% giá trị hàng hóa theo hợp đồng vận chuyển',
    },

    factsheet: {
      hubName: 'IFG Selangor Logistics Center',
      transitTime: '24h Tây Malaysia · 48h Đông Malaysia',
      reFulfillmentSupport: true,
      nativeStaffRatio: '100% Nhân sự bản địa đa ngữ',
      payoutCadence: '⚡ HÀNG NGÀY (DAILY)',
    },
  },

  myanmar: {
    id: 'myanmar',
    name: 'Myanmar',
    flag: '🇲🇲',
    capital: 'Yangon',
    ecomScale: 'Thị trường tiềm năng với sức mua lớn, độ cạnh tranh thấp hơn các nước trong khu vực',
    codPopularity: '90%+ người tiêu dùng mua hàng thanh toán tiền mặt COD',
    primarySalesChannels: 'Facebook Page, Facebook Messenger, TikTok',
    highDemandSectors: ['Mỹ phẩm dưỡng trắng & Trị liệu', 'Thời trang', 'Gia dụng tiện ích', 'Đồng hồ & Phụ kiện'],

    warehouseHub: {
      location: 'Khu phức hợp hiện đại Star City, Thanlyin, Yangon',
      advantage: 'Khu vực an ninh biệt lập, hạ tầng viễn thông ổn định và hệ thống máy phát điện công nghiệp dự phòng 24/7.',
      storagePolicy: 'Miễn phí lưu trữ kho, bảo mật thông tin nguồn hàng và sản phẩm của đối tác',
      wmsFeatures: [
        'Vận hành ổn định không phụ thuộc vào tình trạng mất điện cục bộ của địa phương',
        'Đóng gói cẩn trọng nhiều lớp chống bụi và chống va đập trên đường vận chuyển xa',
        'Theo dõi dữ liệu xuất nhập tồn kho qua cổng thông tin WMS trực tuyến',
      ],
      dispatchSLA: 'Xuất kho đều đặn hàng ngày, bàn giao trực tiếp cho đơn vị chuyển phát độc quyền',
    },

    nativeOps: {
      languages: 'Tiếng Myanmar (Burmese)',
      teamProfile: 'Đội ngũ nhân sự người Miến am hiểu thị hiếu, giao tiếp thân thiện và có kỹ năng chốt sales cao.',
      keyCapabilities: [
        'Trực tin nhắn Messenger và gọi điện tư vấn chốt đơn cho khách hàng 1:1',
        'Xử lý khéo léo văn hóa mua sắm bản địa, nâng cao tỷ lệ khách đồng ý nhận hàng',
        'Báo cáo chi tiết phản hồi của khách hàng về sản phẩm để hỗ trợ đối tác tối ưu mẫu mã',
      ],
      avgConfirmationSpeed: '< 10 phút (Chat) / < 30 phút (Gọi)',
    },

    lastMileCashFlow: {
      courierPartners: ['Royal Express (Hãng chuyển phát quốc gia Myanmar)'],
      coverageScope: 'Mạng lưới chuyển phát phủ sóng Yangon, Mandalay và các bang trên toàn quốc',
      payoutSchedule: 'Cố định 1 lần / tuần',
      payoutDetail: 'Kiểm toán minh bạch, bảo lãnh an toàn tỷ giá và chuyển khoản an toàn về Việt Nam',
      insuranceCoverage: 'Cam kết bồi hoàn nguyên giá trị hàng hóa nếu xảy ra thất lạc do vận chuyển',
    },

    factsheet: {
      hubName: 'IFG Yangon Star City Hub',
      transitTime: '24h - 72h tùy khu vực',
      reFulfillmentSupport: true,
      nativeStaffRatio: '100% Nhân sự bản xứ',
      payoutCadence: '1 lần / tuần định kỳ',
    },
  },
};

export const CountryMarketIntelligenceSection: React.FC = () => {
  const { lang } = useLanguage();
  const [selectedMarket, setSelectedMarket] = useState<IntelligenceMarket>('thailand');

  // Form State
  const [leadPhone, setLeadPhone] = useState('');
  const [leadShop, setLeadShop] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const dossier = COUNTRY_DOSSIERS[selectedMarket];

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadPhone.trim()) return;

    setIsSubmitting(true);
    try {
      const endpoint =
        'https://script.google.com/macros/s/AKfycbwpza_xT3V0ksN9AR0PoXWsYd5ofnODU0Bzs19o0mMYA5wGlydX1zPnQUNr1Mdm/exec';
      const params = new URLSearchParams({
        name: `${leadShop || 'B2B Merchant'} [Yêu cầu Hồ sơ Thị trường ${dossier.name}]`,
        email: 'b2b-fulfillment@ifgglobal.vn',
        phone: leadPhone.trim(),
        timestamp: new Date().toISOString(),
      });
      await fetch(`${endpoint}?${params.toString()}`, {
        method: 'GET',
        mode: 'no-cors',
      });
      setIsSuccess(true);
      setLeadPhone('');
      setLeadShop('');
    } catch {
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="market-intelligence"
      style={{
        backgroundColor: '#F8F8F8',
        borderTop: '1px solid rgba(15, 10, 1, 0.08)',
        borderBottom: '1px solid rgba(15, 10, 1, 0.08)',
        paddingTop: 'clamp(64px, 8vw, 104px)',
        paddingBottom: 'clamp(64px, 8vw, 104px)',
      }}
    >
      <div className="padding-global">
        <div className="w-layout-blockcontainer container-large w-container">
          {/* SECTION HEADER - 100% SAFEER EDITORIAL GRAMMAR */}
          <div style={{ maxWidth: '820px', marginBottom: 'clamp(36px, 5vw, 56px)' }}>
            <div className="section-subtitle">
              <div
                style={{
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#E73F32',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                (03 / HỒ SƠ NĂNG LỰC THỊ TRƯỜNG & VẬN HÀNH BẢN ĐỊA)
              </div>
            </div>

            <div className="section-title" style={{ marginTop: '12px' }}>
              <h2
                style={{
                  fontFamily: 'Saprona, sans-serif',
                  fontSize: 'clamp(28px, 3.2vw, 44px)',
                  lineHeight: 1.18,
                  fontWeight: 700,
                  color: '#0F0A01',
                  letterSpacing: '-0.02em',
                  margin: 0,
                }}
              >
                {lang === 'zh'
                  ? '亚洲四大核心市场本土仓配与运营深度档案'
                  : lang === 'en'
                  ? 'Pan-Asia Market Intelligence & Native Operations Dossier'
                  : 'Hạ Tầng Kho Vận & Năng Lực Vận Hành Thực Chiến 4 Thị Trường'}
              </h2>
            </div>

            <p
              style={{
                fontFamily: 'Saprona, sans-serif',
                fontSize: 'clamp(15px, 1.1vw, 17px)',
                lineHeight: 1.6,
                color: 'rgba(15, 10, 1, 0.65)',
                marginTop: '16px',
                marginRight: 0,
                marginBottom: 0,
                marginLeft: 0,
              }}
            >
              {lang === 'zh'
                ? '出海成功的关键不在于低价竞争，而在于本土交付力、签收率与回款安全性。深入了解 IFG 在泰国、菲律宾、马来西亚与缅甸的自建海外仓、本土母语团队与专线尾程网络。'
                : lang === 'en'
                ? 'Success in cross-border commerce hinges on native fulfillment execution, doorstep delivery rates, and cash flow governance. Explore IFG’s proprietary warehouse hubs, native telesales, and carrier integrations.'
                : 'Thành bại khi mở thị trường nước ngoài không nằm ở giá rẻ, mà nằm ở năng lực vận hành bản địa, tỷ lệ giao thành công và tính an toàn của dòng tiền COD. Khám phá chi tiết hạ tầng kho vận, đội ngũ nhân sự bản xứ và mạng lưới chuyển phát chặng cuối của IFG tại từng quốc gia.'}
            </p>
          </div>

          {/* 4 COUNTRY SELECTOR TABS - CRISP RESTRAINED SAFEER BUTTONS */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              marginBottom: '36px',
              borderBottom: '1px solid rgba(15, 10, 1, 0.08)',
              paddingBottom: '20px',
            }}
          >
            {(Object.keys(COUNTRY_DOSSIERS) as IntelligenceMarket[]).map((mKey) => {
              const item = COUNTRY_DOSSIERS[mKey];
              const isSelected = selectedMarket === mKey;
              return (
                <button
                  key={mKey}
                  type="button"
                  onClick={() => setSelectedMarket(mKey)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '11px 22px',
                    borderRadius: '8px',
                    border: isSelected ? '1px solid #0F0A01' : '1px solid rgba(15, 10, 1, 0.12)',
                    backgroundColor: isSelected ? '#0F0A01' : '#FFFFFF',
                    color: isSelected ? '#FFFFFF' : '#0F0A01',
                    fontFamily: 'Saprona, sans-serif',
                    fontSize: '14px',
                    fontWeight: isSelected ? 700 : 500,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span style={{ fontSize: '18px' }}>{item.flag}</span>
                  <span>{item.name}</span>
                  <span
                    style={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '11px',
                      color: isSelected ? '#FEBD1A' : '#E73F32',
                      fontWeight: 700,
                    }}
                  >
                    · {item.capital}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 12-COLUMN SWISS EDITORIAL BENTO GRID */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, 1fr)',
              gap: 'clamp(24px, 3vw, 40px)',
              alignItems: 'stretch',
            }}
          >
            {/* LEFT COLUMN: 7 COLS - 3 DETAILED OPERATIONAL PILLARS */}
            <div
              style={{
                gridColumn: 'span 12',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
              }}
              className="lg:!col-span-7"
            >
              {/* PILLAR 1: HẠ TẦNG KHO BÃI & TIÊU CHUẨN XUẤT KHO */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '12px',
                  border: '1px solid rgba(15, 10, 1, 0.08)',
                  padding: 'clamp(20px, 2.5vw, 28px)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '6px',
                      backgroundColor: 'rgba(15, 10, 1, 0.05)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#0F0A01',
                    }}
                  >
                    <Warehouse style={{ width: '18px', height: '18px' }} />
                  </div>
                  <div>
                    <span
                      style={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: '11px',
                        fontWeight: 700,
                        color: '#E73F32',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                      }}
                    >
                      TRỤ CỘT 01
                    </span>
                    <h3
                      style={{
                        fontFamily: 'Saprona, sans-serif',
                        fontSize: '18px',
                        fontWeight: 700,
                        color: '#0F0A01',
                        margin: 0,
                      }}
                    >
                      Hạ Tầng Tổng Kho & Tiêu Chuẩn Vận Hành WMS
                    </h3>
                  </div>
                </div>

                <div
                  style={{
                    fontFamily: 'Saprona, sans-serif',
                    fontSize: '14px',
                    lineHeight: 1.55,
                    color: '#0F0A01',
                    fontWeight: 600,
                    marginBottom: '8px',
                  }}
                >
                  📍 {dossier.warehouseHub.location}
                </div>

                <p
                  style={{
                    fontFamily: 'Saprona, sans-serif',
                    fontSize: '13.5px',
                    lineHeight: 1.6,
                    color: 'rgba(15, 10, 1, 0.65)',
                    margin: '0 0 14px',
                  }}
                >
                  {dossier.warehouseHub.advantage}
                </p>

                <div
                  style={{
                    backgroundColor: '#F8F8F8',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    borderLeft: '3px solid #0F0A01',
                    marginBottom: '14px',
                  }}
                >
                  <div
                    style={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#0F0A01',
                      textTransform: 'uppercase',
                    }}
                  >
                    CAM KẾT LƯU KHO & TỐC ĐỘ XUẤT HÀNG (SLA):
                  </div>
                  <div
                    style={{
                      fontFamily: 'Saprona, sans-serif',
                      fontSize: '13px',
                      color: '#0F0A01',
                      marginTop: '4px',
                      fontWeight: 500,
                    }}
                  >
                    ✓ {dossier.warehouseHub.storagePolicy}
                    <br />✓ {dossier.warehouseHub.dispatchSLA}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {dossier.warehouseHub.wmsFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        fontFamily: 'Saprona, sans-serif',
                        fontSize: '13px',
                        color: 'rgba(15, 10, 1, 0.8)',
                      }}
                    >
                      <span
                        style={{
                          color: '#E73F32',
                          fontFamily: '"JetBrains Mono", monospace',
                          fontWeight: 700,
                          flexShrink: 0,
                        }}
                      >
                        •
                      </span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* PILLAR 2: ĐỘI NGŨ TELESALES & VẬN HÀNH BẢN ĐỊA */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '12px',
                  border: '1px solid rgba(15, 10, 1, 0.08)',
                  padding: 'clamp(20px, 2.5vw, 28px)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '6px',
                      backgroundColor: 'rgba(15, 10, 1, 0.05)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#0F0A01',
                    }}
                  >
                    <Headphones style={{ width: '18px', height: '18px' }} />
                  </div>
                  <div>
                    <span
                      style={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: '11px',
                        fontWeight: 700,
                        color: '#E73F32',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                      }}
                    >
                      TRỤ CỘT 02
                    </span>
                    <h3
                      style={{
                        fontFamily: 'Saprona, sans-serif',
                        fontSize: '18px',
                        fontWeight: 700,
                        color: '#0F0A01',
                        margin: 0,
                      }}
                    >
                      Telesales Người Bản Xứ & Thẩm Định Đơn Hàng
                    </h3>
                  </div>
                </div>

                <div
                  style={{
                    fontFamily: 'Saprona, sans-serif',
                    fontSize: '13.5px',
                    color: '#0F0A01',
                    fontWeight: 600,
                    marginBottom: '8px',
                  }}
                >
                  🗣 Ngôn ngữ vận hành: <span style={{ color: '#E73F32' }}>{dossier.nativeOps.languages}</span>
                </div>

                <p
                  style={{
                    fontFamily: 'Saprona, sans-serif',
                    fontSize: '13.5px',
                    lineHeight: 1.6,
                    color: 'rgba(15, 10, 1, 0.65)',
                    margin: '0 0 14px',
                  }}
                >
                  {dossier.nativeOps.teamProfile}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {dossier.nativeOps.keyCapabilities.map((cap, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        fontFamily: 'Saprona, sans-serif',
                        fontSize: '13px',
                        color: 'rgba(15, 10, 1, 0.8)',
                      }}
                    >
                      <span
                        style={{
                          color: '#E73F32',
                          fontFamily: '"JetBrains Mono", monospace',
                          fontWeight: 700,
                          flexShrink: 0,
                        }}
                      >
                        ✓
                      </span>
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* PILLAR 3: MẠNG LƯỚI CHUYỂN PHÁT & DÒNG TIỀN COD */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '12px',
                  border: '1px solid rgba(15, 10, 1, 0.08)',
                  padding: 'clamp(20px, 2.5vw, 28px)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '6px',
                      backgroundColor: 'rgba(15, 10, 1, 0.05)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#0F0A01',
                    }}
                  >
                    <Truck style={{ width: '18px', height: '18px' }} />
                  </div>
                  <div>
                    <span
                      style={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: '11px',
                        fontWeight: 700,
                        color: '#E73F32',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                      }}
                    >
                      TRỤ CỘT 03
                    </span>
                    <h3
                      style={{
                        fontFamily: 'Saprona, sans-serif',
                        fontSize: '18px',
                        fontWeight: 700,
                        color: '#0F0A01',
                        margin: 0,
                      }}
                    >
                      Mạng Lưới Chặng Cuối & Kỷ Luật Dòng Tiền COD
                    </h3>
                  </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <div
                    style={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '11px',
                      color: 'rgba(15, 10, 1, 0.5)',
                      textTransform: 'uppercase',
                      marginBottom: '6px',
                    }}
                  >
                    ĐỐI TÁC VẬN CHUYỂN BẢN ĐỊA LIÊN KẾT API:
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {dossier.lastMileCashFlow.courierPartners.map((partner, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontFamily: 'Saprona, sans-serif',
                          fontSize: '12.5px',
                          fontWeight: 700,
                          padding: '4px 10px',
                          borderRadius: '6px',
                          backgroundColor: '#F8F8F8',
                          border: '1px solid rgba(15, 10, 1, 0.1)',
                          color: '#0F0A01',
                        }}
                      >
                        🚚 {partner}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: '#0F0A01',
                    color: '#FFFFFF',
                    borderRadius: '8px',
                    padding: '14px 18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar style={{ width: '14px', height: '14px', color: '#FEBD1A' }} />
                    <span
                      style={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: '11px',
                        color: '#FEBD1A',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                      }}
                    >
                      LỊCH ĐỐI SOÁT COD: {dossier.lastMileCashFlow.payoutSchedule}
                    </span>
                  </div>
                  <p
                    style={{
                      fontFamily: 'Saprona, sans-serif',
                      fontSize: '13px',
                      color: 'rgba(255, 255, 255, 0.8)',
                      margin: 0,
                    }}
                  >
                    {dossier.lastMileCashFlow.payoutDetail} · {dossier.lastMileCashFlow.insuranceCoverage}.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: 5 COLS - SAFEER MONOLITHIC COUNTRY DOSSIER FACTSHEET */}
            <div
              style={{
                gridColumn: 'span 12',
              }}
              className="lg:!col-span-5"
            >
              <div
                style={{
                  backgroundColor: '#0F0A01',
                  color: '#FFFFFF',
                  borderRadius: '12px',
                  padding: 'clamp(24px, 3vw, 36px)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '100%',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div>
                  {/* Top Header Badge */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
                      paddingBottom: '16px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '22px' }}>{dossier.flag}</span>
                      <span
                        style={{
                          fontFamily: 'Saprona, sans-serif',
                          fontSize: '16px',
                          fontWeight: 700,
                          color: '#FFFFFF',
                        }}
                      >
                        Hồ Sơ Thị Trường {dossier.name}
                      </span>
                    </div>

                    <span
                      style={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: '10px',
                        color: '#FEBD1A',
                        fontWeight: 700,
                        padding: '3px 8px',
                        border: '1px solid rgba(254, 189, 26, 0.35)',
                        borderRadius: '4px',
                        textTransform: 'uppercase',
                      }}
                    >
                      BẢN ĐỊA 100%
                    </span>
                  </div>

                  {/* Market Overview Highlights */}
                  <div style={{ margin: '20px 0 24px' }}>
                    <div
                      style={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: '11px',
                        color: 'rgba(255, 255, 255, 0.45)',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        marginBottom: '6px',
                      }}
                    >
                      ĐẶC TRƯNG HÀNH VI TIÊU DÙNG:
                    </div>
                    <div
                      style={{
                        fontFamily: 'Saprona, sans-serif',
                        fontSize: '15px',
                        fontWeight: 600,
                        color: '#FFFFFF',
                        lineHeight: 1.45,
                      }}
                    >
                      {dossier.codPopularity}
                    </div>
                    <div
                      style={{
                        fontFamily: 'Saprona, sans-serif',
                        fontSize: '13px',
                        color: 'rgba(255, 255, 255, 0.65)',
                        marginTop: '4px',
                      }}
                    >
                      Kênh bán hàng: {dossier.primarySalesChannels}
                    </div>
                  </div>

                  {/* High Demand Sectors Chips */}
                  <div style={{ marginBottom: '24px' }}>
                    <div
                      style={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: '11px',
                        color: 'rgba(255, 255, 255, 0.45)',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        marginBottom: '8px',
                      }}
                    >
                      NGÀNH HÀNG XUẤT SẮC TẠI THỊ TRƯỜNG NÀY:
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {dossier.highDemandSectors.map((sector, idx) => (
                        <span
                          key={idx}
                          style={{
                            fontFamily: 'Saprona, sans-serif',
                            fontSize: '11.5px',
                            padding: '4px 10px',
                            borderRadius: '4px',
                            backgroundColor: 'rgba(255, 255, 255, 0.08)',
                            color: '#FFFFFF',
                            border: '1px solid rgba(255, 255, 255, 0.12)',
                          }}
                        >
                          {sector}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Factsheet Data Table (Safeer Style) */}
                  <div
                    style={{
                      borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
                      padding: '12px 0',
                      marginBottom: '24px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '6px 0',
                        fontSize: '12.5px',
                        fontFamily: 'Saprona, sans-serif',
                      }}
                    >
                      <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Trung tâm kho vận:</span>
                      <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{dossier.factsheet.hubName}</span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '6px 0',
                        fontSize: '12.5px',
                        fontFamily: 'Saprona, sans-serif',
                      }}
                    >
                      <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Thời gian giao chặng cuối:</span>
                      <span style={{ color: '#FFFFFF', fontWeight: 500 }}>{dossier.factsheet.transitTime}</span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '6px 0',
                        fontSize: '12.5px',
                        fontFamily: 'Saprona, sans-serif',
                      }}
                    >
                      <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Chu kỳ chuyển khoản COD:</span>
                      <span style={{ color: '#FEBD1A', fontWeight: 700 }}>{dossier.factsheet.payoutCadence}</span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '6px 0',
                        fontSize: '12.5px',
                        fontFamily: 'Saprona, sans-serif',
                      }}
                    >
                      <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Hỗ trợ xử lý hàng hoàn:</span>
                      <span style={{ color: '#4ADE80', fontWeight: 600 }}>Có (Re-fulfillment)</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Action: Consultation Request Lead Form */}
                <div>
                  <div
                    style={{
                      fontFamily: 'Saprona, sans-serif',
                      fontSize: '13px',
                      color: 'rgba(255, 255, 255, 0.85)',
                      marginBottom: '12px',
                      lineHeight: 1.4,
                    }}
                  >
                    Yêu cầu nhận Bản Báo Cáo Phân Tích Ngành Hàng & Tư Vấn Mở Thị Trường {dossier.name}:
                  </div>

                  {isSuccess ? (
                    <div
                      style={{
                        padding: '12px 16px',
                        borderRadius: '8px',
                        backgroundColor: 'rgba(74, 222, 128, 0.1)',
                        border: '1px solid rgba(74, 222, 128, 0.3)',
                        color: '#4ADE80',
                        fontSize: '13px',
                        fontFamily: 'Saprona, sans-serif',
                      }}
                    >
                      ✓ Đã tiếp nhận yêu cầu! Chuyên viên phụ trách thị trường {dossier.name} của IFG sẽ gửi hồ sơ và liên hệ tư vấn qua Zalo của bạn.
                    </div>
                  ) : (
                    <form onSubmit={handleLeadSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <input
                          type="tel"
                          placeholder="Số điện thoại / Zalo của bạn *"
                          value={leadPhone}
                          onChange={(e) => setLeadPhone(e.target.value)}
                          required
                          style={{
                            flex: '1 1 180px',
                            padding: '12px 14px',
                            borderRadius: '8px',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            backgroundColor: 'rgba(255, 255, 255, 0.06)',
                            color: '#FFFFFF',
                            fontFamily: 'Saprona, sans-serif',
                            fontSize: '13px',
                            outline: 'none',
                          }}
                        />

                        <input
                          type="text"
                          placeholder="Tên Shop / Sản phẩm"
                          value={leadShop}
                          onChange={(e) => setLeadShop(e.target.value)}
                          style={{
                            flex: '1 1 120px',
                            padding: '12px 14px',
                            borderRadius: '8px',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            backgroundColor: 'rgba(255, 255, 255, 0.06)',
                            color: '#FFFFFF',
                            fontFamily: 'Saprona, sans-serif',
                            fontSize: '13px',
                            outline: 'none',
                          }}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="button-primary w-inline-block"
                        style={{
                          marginTop: '4px',
                          border: 'none',
                          cursor: 'pointer',
                          width: '100%',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div
                          className="button-primary_text-block"
                          style={{
                            flex: 1,
                            textAlign: 'center',
                            backgroundColor: '#FFFFFF',
                            color: '#0F0A01',
                            fontFamily: 'Saprona, sans-serif',
                            fontWeight: 700,
                            fontSize: '13px',
                            padding: '12px 16px',
                          }}
                        >
                          <div className="button-primary_text">
                            {isSubmitting ? 'Đang gửi yêu cầu...' : `Nhận Hồ Sơ Thị Trường ${dossier.name}`}
                          </div>
                        </div>
                        <div
                          className="button-primary_icon-block"
                          style={{
                            backgroundColor: '#FFFFFF',
                            color: '#0F0A01',
                            width: '44px',
                            height: '44px',
                          }}
                        >
                          <div className="button-primary_icon w-embed">
                            <SafeerDiagonalArrow />
                          </div>
                        </div>
                      </button>
                    </form>
                  )}

                  <div
                    style={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '11px',
                      color: 'rgba(255, 255, 255, 0.4)',
                      marginTop: '10px',
                      textAlign: 'center',
                    }}
                  >
                    Bảo mật tuyệt đối thông tin · Tư vấn mở thị trường 1:1 chuyên sâu
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
