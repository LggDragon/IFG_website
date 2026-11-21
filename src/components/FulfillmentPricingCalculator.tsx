import React, { useState, useMemo } from 'react';
import { SafeerDiagonalArrow } from './SafeerNavbar';
import { useLanguage } from '../i18n/LanguageContext';

export type SupportedMarket = 'thailand' | 'philippines' | 'malaysia' | 'myanmar';

interface MarketData {
  id: SupportedMarket;
  name: string;
  flag: string;
  currency: string;
  currencySymbol: string;
  rateToVND: number;
  baseFFMNoSales: number;
  baseFFMWithSales: number;
  isPercentageSales?: boolean;
  salesNote?: string;
  avgShipping: string;
  payoutSchedule: string;
  payoutDetail: string;
  codFeePercent: number;
  freeStorage: boolean;
  notes: string[];
}

const MARKETS: Record<SupportedMarket, MarketData> = {
  thailand: {
    id: 'thailand',
    name: 'Thái Lan',
    flag: '🇹🇭',
    currency: 'THB',
    currencySymbol: '฿',
    rateToVND: 730,
    baseFFMNoSales: 30, // 30 THB
    baseFFMWithSales: 30, // 30 THB + 6% COD telesales
    salesNote: '+6% COD Telesales bản địa chốt đơn',
    avgShipping: '30 ฿ (Flash / J&T)',
    payoutSchedule: 'Thứ 4 & Thứ 6 hàng tuần',
    payoutDetail: 'Cố định 2 lần/tuần, tỷ giá tối ưu',
    codFeePercent: 2.8,
    freeStorage: true,
    notes: [
      'Miễn phí 100% phí lưu trữ kho IFG',
      'Không yêu cầu sản lượng tối thiểu (No MOQ)',
      'Telesales người Thái bản xứ gọi xác nhận & chốt đơn',
    ],
  },
  philippines: {
    id: 'philippines',
    name: 'Philippines',
    flag: '🇵🇭',
    currency: 'PHP',
    currencySymbol: '₱',
    rateToVND: 440,
    baseFFMNoSales: 35, // 35 PHP
    baseFFMWithSales: 70, // Tham chiếu gói 10% COD (đơn chuẩn 700P)
    salesNote: 'Gói trọn gói 10% COD (Miễn 100% phí DVTK)',
    avgShipping: 'Từ 43 ₱ (Metro Manila) - 75 ₱ (Tỉnh)',
    payoutSchedule: 'Thứ 4 & Thứ 6 hàng tuần',
    payoutDetail: 'Cố định 2 lần/tuần, chuyển khoản trực tiếp',
    codFeePercent: 1.5,
    freeStorage: true,
    notes: [
      'Chiết khấu FFM đến 10% cho sản lượng lớn (>50k đơn)',
      'Miễn phí 100% chi phí lưu kho tại Manila',
      'Đội ngũ Telesales Tagalog bản địa giàu kinh nghiệm',
    ],
  },
  malaysia: {
    id: 'malaysia',
    name: 'Malaysia',
    flag: '🇲🇾',
    currency: 'MYR',
    currencySymbol: 'RM',
    rateToVND: 5750,
    baseFFMNoSales: 4, // 4 RM
    baseFFMWithSales: 5, // 5 RM (chỉ thêm 1 RM có ngay Telesales)
    salesNote: 'Chỉ +1 RM/đơn có ngay Telesales bản xứ',
    avgShipping: '5 RM (NinjaVan / J&T)',
    payoutSchedule: 'HÀNG NGÀY (DAILY)',
    payoutDetail: '⚡ Đối soát và thanh toán tiền thu hộ COD mỗi ngày',
    codFeePercent: 2.8,
    freeStorage: true,
    notes: [
      '⚡ Đặc quyền độc quyền: Đối soát COD HÀNG NGÀY',
      'Kho vận chiến lược tại Selangor kết nối toàn Malaysia',
      'Miễn phí 100% lưu kho, cấp tài khoản WMS 24/7',
    ],
  },
  myanmar: {
    id: 'myanmar',
    name: 'Myanmar',
    flag: '🇲🇲',
    currency: 'MMK',
    currencySymbol: 'Ks',
    rateToVND: 5.9,
    baseFFMNoSales: 2500, // 2500 Kyat
    baseFFMWithSales: 2500, // 2500 Kyat + 4% COD telesales
    salesNote: '+4% COD Telesales (hoặc 6% Chat chốt đơn)',
    avgShipping: '4.500 Ks (Royal Express độc quyền)',
    payoutSchedule: 'Cố định 1 lần / tuần',
    payoutDetail: 'Đối soát minh bạch, bảo lãnh tỷ giá an toàn',
    codFeePercent: 2.0,
    freeStorage: true,
    notes: [
      'Kho hàng hiện đại tại Star City, Yangon',
      'Hợp tác độc quyền hãng vận chuyển quốc gia Royal Express',
      'Miễn phí 100% lưu kho, hỗ trợ mở thị trường',
    ],
  },
};

export const FulfillmentPricingCalculator: React.FC = () => {
  const { lang } = useLanguage();
  const [activeMarket, setActiveMarket] = useState<SupportedMarket>('thailand');
  const [servicePackage, setServicePackage] = useState<'warehouse-only' | 'full-sales'>('full-sales');
  const [orderTier, setOrderTier] = useState<number>(1500);

  // Lead capture form
  const [contactPhone, setContactPhone] = useState('');
  const [shopName, setShopName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const market = MARKETS[activeMarket];

  // Calculation
  const calculation = useMemo(() => {
    let baseUnitFee = servicePackage === 'warehouse-only' ? market.baseFFMNoSales : market.baseFFMWithSales;
    let discountPercent = 0;

    // Volume discount for Philippines
    if (activeMarket === 'philippines') {
      if (orderTier >= 50000) discountPercent = 10;
      else if (orderTier >= 20000) discountPercent = 6;
      else if (orderTier >= 10000) discountPercent = 3;

      if (discountPercent > 0) {
        baseUnitFee = baseUnitFee * (1 - discountPercent / 100);
      }
    }

    const feeInVND = Math.round(baseUnitFee * market.rateToVND);

    return {
      baseUnitFee,
      discountPercent,
      feeInVND,
    };
  }, [activeMarket, servicePackage, orderTier, market]);

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    const phone = contactPhone.trim();
    if (!phone) return;

    setIsSubmitting(true);
    try {
      const endpoint =
        'https://script.google.com/macros/s/AKfycbwpza_xT3V0ksN9AR0PoXWsYd5ofnODU0Bzs19o0mMYA5wGlydX1zPnQUNr1Mdm/exec';
      const params = new URLSearchParams({
        name: `${shopName || 'B2B Partner'} [Dự toán FFM ${market.name} - ${orderTier} đơn/tháng]`,
        email: 'b2b-fulfillment@ifgglobal.vn',
        phone,
        timestamp: new Date().toISOString(),
      });
      await fetch(`${endpoint}?${params.toString()}`, {
        method: 'GET',
        mode: 'no-cors',
      });
      setIsSubmitted(true);
      setContactPhone('');
      setShopName('');
    } catch {
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="pricing-benchmark"
      style={{
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid rgba(15, 10, 1, 0.08)',
        borderBottom: '1px solid rgba(15, 10, 1, 0.08)',
        paddingTop: 'clamp(64px, 8vw, 100px)',
        paddingBottom: 'clamp(64px, 8vw, 100px)',
      }}
    >
      <div className="padding-global">
        <div className="w-layout-blockcontainer container-large w-container">
          {/* SECTION HEADER - 100% SAFEER EDITORIAL GRAMMAR */}
          <div style={{ maxWidth: '780px', marginBottom: 'clamp(36px, 5vw, 56px)' }}>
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
                (02 / KHUNG PHÍ DỊCH VỤ & DỰ TOÁN NGÂN SÁCH)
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
                  ? '透明透明的标准仓配费率与预算预估'
                  : lang === 'en'
                  ? 'Transparent Service Benchmark & Cost Projection'
                  : 'Khung Phí Dịch Vụ Minh Bạch & Dự Toán Ngân Sách'}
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
                ? '告别重资产海外仓固定租金与人员沉没成本。IFG 提供按单计费的标准化履约服务，全流程无隐形费用，免费仓储，支持 1 单起发。'
                : lang === 'en'
                ? 'Eliminate fixed overseas leases and overhead. IFG provides pay-per-order fulfillment with zero hidden fees, free storage, and no MOQ.'
                : 'Xóa bỏ chi phí cố định thuê kho và nhân sự ở nước ngoài. IFG áp dụng mô hình tính phí theo số lượng đơn thực tế, miễn phí 100% lưu kho, không chi phí ẩn và không ép sản lượng tối thiểu.'}
            </p>
          </div>

          {/* 4 MARKET TABS - CRISP RESTRAINED SAFEER BUTTONS */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              marginBottom: '32px',
              borderBottom: '1px solid rgba(15, 10, 1, 0.08)',
              paddingBottom: '20px',
            }}
          >
            {(Object.keys(MARKETS) as SupportedMarket[]).map((mKey) => {
              const m = MARKETS[mKey];
              const isSelected = activeMarket === mKey;
              return (
                <button
                  key={mKey}
                  type="button"
                  onClick={() => setActiveMarket(mKey)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 20px',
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
                  <span style={{ fontSize: '18px' }}>{m.flag}</span>
                  <span>{m.name}</span>
                  <span
                    style={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '11px',
                      opacity: isSelected ? 0.75 : 0.5,
                    }}
                  >
                    ({m.currency})
                  </span>
                </button>
              );
            })}
          </div>

          {/* 2-COLUMN EDITORIAL BENTO GRID (7 COLS CONTROLS / 5 COLS SUMMARY CARD) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, 1fr)',
              gap: 'clamp(24px, 3vw, 40px)',
              alignItems: 'stretch',
            }}
          >
            {/* LEFT COLUMN: 7 COLS - RESTRAINED, INTUITIVE CHOICES */}
            <div
              style={{
                gridColumn: 'span 12',
                display: 'flex',
                flexDirection: 'column',
                gap: '28px',
              }}
              className="lg:!col-span-7"
            >
              {/* Option 1: Gói Dịch Vụ */}
              <div>
                <label
                  style={{
                    display: 'block',
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#0F0A01',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    marginBottom: '10px',
                  }}
                >
                  1. CHỌN GÓI DỊCH VỤ FULFILLMENT
                </label>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: '12px',
                  }}
                >
                  {/* Package A: Kho */}
                  <div
                    onClick={() => setServicePackage('warehouse-only')}
                    style={{
                      padding: '18px',
                      borderRadius: '8px',
                      border:
                        servicePackage === 'warehouse-only'
                          ? '2px solid #0F0A01'
                          : '1px solid rgba(15, 10, 1, 0.12)',
                      backgroundColor:
                        servicePackage === 'warehouse-only' ? '#F8F8F8' : '#FFFFFF',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'Saprona, sans-serif',
                          fontSize: '15px',
                          fontWeight: 700,
                          color: '#0F0A01',
                        }}
                      >
                        Gói Kho Cơ Bản
                      </span>
                      <span
                        style={{
                          fontFamily: '"JetBrains Mono", monospace',
                          fontSize: '13px',
                          fontWeight: 700,
                          color: '#0F0A01',
                        }}
                      >
                        {market.baseFFMNoSales} {market.currency}
                      </span>
                    </div>
                    <p
                      style={{
                        fontFamily: 'Saprona, sans-serif',
                        fontSize: '13px',
                        color: 'rgba(15, 10, 1, 0.6)',
                        margin: '8px 0 0',
                        lineHeight: 1.45,
                      }}
                    >
                      Nhận hàng, lưu kho thông minh, kiểm đếm SKU, đóng gói chống sốc và bàn giao vận chuyển.
                    </p>
                  </div>

                  {/* Package B: Full Telesales */}
                  <div
                    onClick={() => setServicePackage('full-sales')}
                    style={{
                      padding: '18px',
                      borderRadius: '8px',
                      border:
                        servicePackage === 'full-sales'
                          ? '2px solid #0F0A01'
                          : '1px solid rgba(15, 10, 1, 0.12)',
                      backgroundColor:
                        servicePackage === 'full-sales' ? '#F8F8F8' : '#FFFFFF',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'Saprona, sans-serif',
                          fontSize: '15px',
                          fontWeight: 700,
                          color: '#0F0A01',
                        }}
                      >
                        Gói Full Kèm Telesales
                      </span>
                      <span
                        style={{
                          fontFamily: '"JetBrains Mono", monospace',
                          fontSize: '11px',
                          fontWeight: 700,
                          color: '#E73F32',
                          padding: '2px 6px',
                          backgroundColor: 'rgba(231, 63, 50, 0.08)',
                          borderRadius: '4px',
                        }}
                      >
                        KHUYÊN DÙNG
                      </span>
                    </div>
                    <p
                      style={{
                        fontFamily: 'Saprona, sans-serif',
                        fontSize: '13px',
                        color: 'rgba(15, 10, 1, 0.6)',
                        margin: '8px 0 0',
                        lineHeight: 1.45,
                      }}
                    >
                      Trọn gói lưu kho + Đội ngũ nhân sự bản địa gọi điện xác nhận đơn & Call Tagging giúp tăng 30% doanh thu.
                    </p>
                  </div>
                </div>
              </div>

              {/* Option 2: Quy mô đơn hàng / tháng */}
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '10px',
                  }}
                >
                  <label
                    style={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#0F0A01',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      margin: 0,
                    }}
                  >
                    2. DỰ KIẾN SẢN LƯỢNG ĐƠN HÀNG / THÁNG
                  </label>
                  <span
                    style={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '12px',
                      color: '#E73F32',
                      fontWeight: 700,
                    }}
                  >
                    {orderTier.toLocaleString()} đơn/tháng
                  </span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '8px',
                  }}
                >
                  {[500, 1500, 5000, 15000].map((tier) => {
                    const isSelected = orderTier === tier;
                    return (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setOrderTier(tier)}
                        style={{
                          padding: '10px 4px',
                          borderRadius: '6px',
                          border: isSelected ? '1px solid #0F0A01' : '1px solid rgba(15, 10, 1, 0.12)',
                          backgroundColor: isSelected ? '#0F0A01' : '#FFFFFF',
                          color: isSelected ? '#FFFFFF' : '#0F0A01',
                          fontFamily: '"JetBrains Mono", monospace',
                          fontSize: '12px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                          textAlign: 'center',
                        }}
                      >
                        {tier < 1000 ? `${tier} đơn` : `${tier / 1000}k đơn`}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Standard Commitments - Hairline List */}
              <div
                style={{
                  borderTop: '1px solid rgba(15, 10, 1, 0.08)',
                  paddingTop: '20px',
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '12px',
                  }}
                >
                  {market.notes.map((note, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        fontFamily: 'Saprona, sans-serif',
                        fontSize: '13px',
                        color: '#0F0A01',
                        fontWeight: 500,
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
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: 5 COLS - SAFEER MONOLITHIC RECEIPT CARD */}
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
                {/* Top Meta Line */}
                <div>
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
                      <span style={{ fontSize: '18px' }}>{market.flag}</span>
                      <span
                        style={{
                          fontFamily: 'Saprona, sans-serif',
                          fontSize: '14px',
                          fontWeight: 700,
                          color: '#FFFFFF',
                        }}
                      >
                        {market.name} · Bảng Giá Dự Kiến
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: '11px',
                        color: '#FEBD1A',
                        fontWeight: 700,
                        padding: '2px 8px',
                        border: '1px solid rgba(254, 189, 26, 0.35)',
                        borderRadius: '4px',
                      }}
                    >
                      {market.currency}
                    </span>
                  </div>

                  {/* Main Display Number */}
                  <div style={{ marginTop: '24px' }}>
                    <div
                      style={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: '11px',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: 'rgba(255, 255, 255, 0.5)',
                        marginBottom: '6px',
                      }}
                    >
                      CƯỚC XỬ LÝ FULFILLMENT THAM CHIẾU
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: '8px',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'Saprona, sans-serif',
                          fontSize: 'clamp(36px, 4vw, 52px)',
                          fontWeight: 700,
                          lineHeight: 1,
                          color: '#FFFFFF',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {calculation.baseUnitFee.toLocaleString()}
                      </span>
                      <span
                        style={{
                          fontFamily: 'Saprona, sans-serif',
                          fontSize: '20px',
                          fontWeight: 600,
                          color: '#FEBD1A',
                        }}
                      >
                        {market.currency} / đơn
                      </span>
                    </div>

                    <div
                      style={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: '13px',
                        color: 'rgba(255, 255, 255, 0.7)',
                        marginTop: '6px',
                      }}
                    >
                      ≈ {calculation.feeInVND.toLocaleString()} VNĐ / đơn
                      {calculation.discountPercent > 0 && (
                        <span style={{ color: '#4ADE80', marginLeft: '8px' }}>
                          (Đã giảm {calculation.discountPercent}%)
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Breakdown Table - Clean Hairline Rows */}
                  <div
                    style={{
                      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                      margin: '24px 0',
                      padding: '12px 0',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '6px 0',
                        fontSize: '13px',
                        fontFamily: 'Saprona, sans-serif',
                      }}
                    >
                      <span style={{ color: 'rgba(255, 255, 255, 0.65)' }}>Chi phí lưu kho:</span>
                      <span style={{ color: '#4ADE80', fontWeight: 600 }}>Miễn phí 100% (0đ)</span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '6px 0',
                        fontSize: '13px',
                        fontFamily: 'Saprona, sans-serif',
                      }}
                    >
                      <span style={{ color: 'rgba(255, 255, 255, 0.65)' }}>Vận chuyển nội địa TB:</span>
                      <span style={{ color: '#FFFFFF', fontWeight: 500 }}>{market.avgShipping}</span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '6px 0',
                        fontSize: '13px',
                        fontFamily: 'Saprona, sans-serif',
                      }}
                    >
                      <span style={{ color: 'rgba(255, 255, 255, 0.65)' }}>Chu kỳ đối soát COD:</span>
                      <span style={{ color: '#FEBD1A', fontWeight: 600 }}>{market.payoutSchedule}</span>
                    </div>

                    {market.salesNote && servicePackage === 'full-sales' && (
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          padding: '6px 0',
                          fontSize: '12px',
                          fontFamily: 'Saprona, sans-serif',
                        }}
                      >
                        <span style={{ color: 'rgba(255, 255, 255, 0.65)' }}>Dịch vụ Telesales:</span>
                        <span style={{ color: '#FFFFFF', fontWeight: 500 }}>{market.salesNote}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Action: Clean High-Conversion Safeer Lead Capture */}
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
                    Nhận biểu phí chiết khấu chính thức theo kích thước & ngành hàng:
                  </div>

                  {isSubmitted ? (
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
                      ✓ Chuyên viên B2B IFG đã nhận thông tin và sẽ gửi bảng báo giá chi tiết qua Zalo của bạn trong 15 phút!
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitLead} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <input
                          type="tel"
                          placeholder="Số điện thoại / Zalo của bạn *"
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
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
                          placeholder="Tên Shop (tùy chọn)"
                          value={shopName}
                          onChange={(e) => setShopName(e.target.value)}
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
                            {isSubmitting ? 'Đang gửi...' : 'Nhận Báo Giá Chi Tiết Qua Zalo'}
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
                    Bảo mật thông tin đối tác 100% · Tư vấn 1:1 miễn phí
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
