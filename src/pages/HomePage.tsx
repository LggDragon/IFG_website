import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useLanguage } from '../i18n/LanguageContext';
import '../safeer-home.css';
import { SafeerNavbar, SafeerDiagonalArrow } from '../components/SafeerNavbar';
import { SafeerHero, SafeerGooeyFilter } from '../components/SafeerHero';

gsap.registerPlugin(ScrollTrigger);

/* Exact Safeer Star SVGs */
const SafeerSmallStar: React.FC = () => (
  <svg width="100%" height="100%" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.09112 2.40659C8.42712 1.59884 9.57312 1.59884 9.90912 2.40659L11.4706 6.16109L15.5236 6.48659C16.3966 6.55634 16.7506 7.64534 16.0854 8.21534L12.9976 10.8606L13.9404 14.8153C14.1436 15.6673 13.2174 16.3401 12.4704 15.8841L9.00012 13.7646L5.52987 15.8841C4.78287 16.3401 3.85662 15.6666 4.05987 14.8153L5.00262 10.8606L1.91487 8.21534C1.24962 7.64534 1.60362 6.55634 2.47662 6.48659L6.52962 6.16109L8.09112 2.40659Z"
      fill="currentColor"
    />
  </svg>
);

export const HomePage: React.FC = () => {
  const { lang, setLang, languages } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [selectedMarketIdx, setSelectedMarketIdx] = useState<number | null>(null);
  const [quickQuoteSent, setQuickQuoteSent] = useState(false);
  const [quickQuoteInput, setQuickQuoteInput] = useState('');

  /* Concise, Visual-First Safeer Copy in 3 Languages (VI / EN / 中文) */
  const copy = {
    vi: {
      nav: {
        home: 'Trang chủ',
        about: 'Về IFG',
        services: 'Dịch vụ',
        markets: 'Thị trường',
        news: 'Tin tức',
        terms: 'Điều khoản',
        bookNow: 'Nhận báo giá',
        serviceItems: [
          { label: '01. Fulfillment Kho Bản Địa', href: '/dich-vu/fulfillment' },
          { label: '02. Vận Chuyển Xuyên Biên Giới', href: '/dich-vu/van-chuyen' },
          { label: '03. Cung Ứng Nguyên Liệu Ecom', href: '/dich-vu/nguyen-lieu-ecom' },
        ],
      },
      hero: {
        title: 'Khám Phá Chuỗi Cung Ứng Xuyên Biên Giới',
        desc: 'Tổ chức kho vận thông minh IFG, tuyến vận chuyển quốc tế và đối soát COD Thứ 4 & Thứ 6 hàng tuần.',
        cta: 'Khám Phá Dịch Vụ',
      },
      about: {
        subtitle: '(Về IFG)',
        titleLine1: 'Vươn Xa Hơn Kết Nối',
        titleLine2: 'Thị Trường Khai Mở Tăng Trưởng',
        ratingNum: '4.9',
        ratingLabel: 'Đối Tác B2B Hài Lòng',
        subtext: 'Không yêu cầu đơn tối thiểu, vận hành khép kín dòng hàng và dòng tiền COD.',
        cta: 'Tìm Hiểu IFG',
      },
      tours: {
        subtitle: '(Dịch Vụ Cốt Lõi)',
        titleLine1: 'Giải Pháp Chuỗi Cung Ứng',
        titleLine2: 'Cho Mọi Nhà Bán Hàng',
        allBtn: 'Tất Cả Dịch Vụ',
        exploreBtn: 'Xem Chi Tiết',
        items: [
          {
            title: 'Fulfillment Kho Bản Địa',
            desc: 'Lưu kho thông minh IFG, Telesales bản địa và xử lý đơn tự động tại 6 quốc gia.',
            col1Label: 'Đối soát COD:',
            col1Val: 'Thứ 4 & Thứ 6',
            col2Label: 'Đơn tối thiểu:',
            col2Val: '0 Đơn (No MOQ)',
            priceSymbol: '99%',
            priceVal: '',
            priceUnit: 'SLA đúng hạn',
            href: '/dich-vu/fulfillment',
            img1: '/assets/02-dich-vu-fulfillment-kho-van/van-hanh-dong-goi-kho-quoc-te.jpg',
            img2: '/assets/02-dich-vu-fulfillment-kho-van/doi-ngu-nhan-su-kho-ban-dia-ifg.jpg',
          },
          {
            title: 'Vận Chuyển Xuyên Biên Giới',
            desc: 'Tuyến vận tải chuyên tuyến kết nối trực tiếp các hãng giao hàng hàng đầu Đông Nam Á.',
            col1Label: 'Tuyến vận tải:',
            col1Val: 'Việt Nam ➔ Châu Á',
            col2Label: 'Chặng cuối:',
            col2Val: 'J&T · Flash · SPX · LEX',
            priceSymbol: '2x',
            priceVal: '',
            priceUnit: 'đối soát / tuần',
            href: '/dich-vu/van-chuyen',
            img1: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/xe-tai-jnt-boc-xep-hang-ifg.jpg',
            img2: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/kho-tap-ket-hang-quoc-te-1.jpg',
          },
          {
            title: 'Cung Ứng Nguyên Liệu Ecom',
            desc: 'Săn nguồn hàng tận xưởng, kiểm định QC và cung ứng bao bì đóng gói chuẩn quốc tế.',
            col1Label: 'Nguồn hàng:',
            col1Val: 'Xưởng sản xuất uy tín',
            col2Label: 'Tối ưu vốn:',
            col2Val: '+30% Doanh thu',
            priceSymbol: '0đ',
            priceVal: '',
            priceUnit: 'phí lưu kho 30 ngày',
            href: '/dich-vu/nguyen-lieu-ecom',
            img1: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/kho-tap-ket-hang-quoc-te-2.jpg',
            img2: '/assets/02-dich-vu-fulfillment-kho-van/doi-ngu-nhan-su-kho-ban-dia-ifg.jpg',
          },
        ],
      },
      trips: {
        subtitle: '(Mạng Lưới Quốc Tế)',
        titleLine1: 'Khám Phá Tuyến Giao Nhận',
        titleLine2: 'Khắp Các Thị Trường Châu Á',
        items: [
          {
            name: 'Philippines Hub',
            badge: 'J&T · Flash · SPX · LEX · Ninja Van',
            hubAddress: 'B19 L14-16 spine road, Laguna boulevard binan laguna, Philippines',
            carriers: ['J&T Express', 'Flash Express', 'SPX Express', 'LEX (Lazada Express)', 'Ninja Van'],
            sla: 'Đối soát COD Thứ 4 & Thứ 6 · Không giới hạn đơn tối thiểu',
            img: '/assets/02-dich-vu-fulfillment-kho-van/van-hanh-dong-goi-kho-quoc-te.jpg',
          },
          {
            name: 'Thailand Hub',
            badge: 'J&T Express · Ninja Van',
            hubAddress: 'Bang Phli & Yannawa, Bangkok, Thailand (2 Kho trung tâm)',
            carriers: ['J&T Express', 'Ninja Van'],
            sla: 'Giao nội đô Bangkok 24h · Đối soát COD Thứ 4 & Thứ 6',
            img: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/xe-tai-jnt-boc-xep-hang-ifg.jpg',
          },
          {
            name: 'Malaysia Hub',
            badge: 'Flash Express · Ninja Van',
            hubAddress: '36 Jalan Firma 2, Kawasan Perindustrian Tebrau 4, Johor Bahru, Malaysia',
            carriers: ['Flash Express', 'Ninja Van'],
            sla: 'Phủ sóng Tây & Đông Malaysia · Đối soát COD Thứ 4 & Thứ 6',
            img: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/kho-tap-ket-hang-quoc-te-1.jpg',
          },
          {
            name: 'Myanmar Hub (Yangon)',
            badge: 'Royal Express',
            hubAddress: 'Star City, Mingaladon, Yangon, Myanmar',
            carriers: ['Royal Express (Myanmar)'],
            sla: 'Giao COD toàn Myanmar · Đối soát Thứ 4 & Thứ 6',
            img: '/assets/08-co-va-dia-danh/dia-danh-myanmar.jpg',
          },
        ],
      },
      brandVideo: {
        num: '98%',
        topTextLine1: 'Đơn hàng vận hành chuẩn SLA',
        topTextLine2: 'trên toàn mạng lưới Châu Á.',
        bottomText: 'Mỗi kiện hàng đi qua IFG đều được theo dõi thời gian thực — minh bạch, an toàn và tối ưu dòng tiền.',
      },
      faq: {
        subtitle: '(Câu Hỏi Thường Gặp)',
        titleLine1: 'Mọi Điều Bạn Cần Biết,',
        titleLine2: 'Được Giải Đáp Tại Đây',
        cardTitle: 'Cần bảng giá riêng?',
        cardDesc: 'Đội ngũ IFG luôn sẵn sàng hỗ trợ — nhắn Zalo hoặc gọi Hotline để nhận tư vấn ngay.',
        items: [
          {
            q: 'Chu kỳ đối soát và hoàn tiền COD của IFG diễn ra như thế nào?',
            a: 'IFG thực hiện đối soát và thanh toán tiền thu hộ COD định kỳ 2 lần/tuần vào Thứ 4 và Thứ 6 hàng tuần với bảng kê minh bạch từng mã vận đơn.',
          },
          {
            q: 'IFG có yêu cầu số lượng đơn hàng tối thiểu (MOQ) không?',
            a: 'Không. IFG không yêu cầu số đơn tối thiểu cho từng khách hàng, giúp bạn linh hoạt test sản phẩm mới hoặc mở rộng quy mô bất cứ lúc nào.',
          },
          {
            q: 'Đơn vị vận chuyển chặng cuối của IFG tại từng quốc gia là ai?',
            a: 'Philippines: J&T, Flash, SPX, LEX (Lazada Express), Ninja Van. Thái Lan: J&T, Ninja Van. Malaysia: Flash, Ninja Van. Myanmar: Royal Express.',
          },
          {
            q: 'Làm sao để theo dõi tồn kho và trạng thái đơn hàng theo thời gian thực?',
            a: 'Toàn bộ đối tác được cấp tài khoản WMS/OMS kho thông minh IFG để theo dõi tồn kho thực tế, lịch sử gọi Telesales và hành trình đơn 24/7.',
          },
          {
            q: 'Thời gian vận chuyển hàng hóa từ Việt Nam sang các kho bản địa mất bao lâu?',
            a: 'Tùy theo phương thức đường bộ, đường biển hoặc đường hàng không, thời gian vận chuyển chỉ từ 3 – 7 ngày làm việc với quy trình thông quan chính ngạch trọn gói.',
          },
          {
            q: 'Chính sách xử lý hàng hoàn (Return) tại kho bản địa ra sao?',
            a: 'Hàng hoàn được kiểm đếm, phân loại, chụp ảnh/quay video xác thực trên hệ thống để tái xuất đơn mới ngay tại kho bản địa, tiết kiệm tối đa chi phí.',
          },
        ],
      },
      footer: {
        heading: 'Khởi Đầu Hành Trình Bán Hàng Xuyên Biên Giới',
        inputPlaceholder: 'Số điện thoại / Email nhận báo giá...',
        contact1Label: 'Trụ sở chính Hà Nội',
        contact1Val: '31 Lê Văn Lương, Thanh Xuân, HN',
        contact2Label: 'Email:',
        contact2Val: 'ifg.contact.services@gmail.com',
        contact3Label: 'Hotline / Zalo B2B:',
        contact3Val: '0977.587.736',
        contact4Label: 'Chu kỳ đối soát COD:',
        contact4Val: 'Thứ 4 & Thứ 6 hàng tuần',
        col1Title: 'Trang Chính',
        col2Title: 'Dịch Vụ IFG',
        col3Title: 'Kết Nối',
      },
    },
    en: {
      nav: {
        home: 'Home',
        about: 'About',
        services: 'Services',
        markets: 'Markets',
        news: 'News',
        terms: 'Terms',
        bookNow: 'Get a Quote',
        serviceItems: [
          { label: '01. Local Smart Fulfillment', href: '/dich-vu/fulfillment' },
          { label: '02. Cross-Border Shipping', href: '/dich-vu/van-chuyen' },
          { label: '03. E-Com Materials & Sourcing', href: '/dich-vu/nguyen-lieu-ecom' },
        ],
      },
      hero: {
        title: 'Explore Seamless Cross-Border Fulfillment',
        desc: 'We organize smart local fulfillment, cross-border routes, and Wednesday & Friday COD payouts.',
        cta: 'Explore Services',
      },
      about: {
        subtitle: '(About Us)',
        titleLine1: 'Scale Deeper Connect',
        titleLine2: 'Markets Unlock Growth',
        ratingNum: '4.9',
        ratingLabel: 'Satisfied B2B Partners',
        subtext: 'Zero minimum order quantity, connecting local warehouses across 6 Asian markets.',
        cta: 'More About Us',
      },
      tours: {
        subtitle: '(Our Services)',
        titleLine1: 'Complete Supply Chain',
        titleLine2: 'Solutions for Sellers',
        allBtn: 'All Services',
        exploreBtn: 'Explore Now',
        items: [
          {
            title: 'Local Warehouse Fulfillment',
            desc: 'Smart local warehouse storage, native telesales, and automated dispatch across 6 countries.',
            col1Label: 'COD Payout:',
            col1Val: 'Wed & Fri',
            col2Label: 'Min. Order:',
            col2Val: '0 Orders (No MOQ)',
            priceSymbol: '99%',
            priceVal: '',
            priceUnit: 'on-time SLA',
            href: '/dich-vu/fulfillment',
            img1: '/assets/02-dich-vu-fulfillment-kho-van/van-hanh-dong-goi-kho-quoc-te.jpg',
            img2: '/assets/02-dich-vu-fulfillment-kho-van/doi-ngu-nhan-su-kho-ban-dia-ifg.jpg',
          },
          {
            title: 'Cross-Border Freight',
            desc: 'Dedicated cross-border line-haul seamlessly integrated with premier last-mile carriers across Southeast Asia.',
            col1Label: 'Main Routes:',
            col1Val: 'Vietnam ➔ Asia',
            col2Label: 'Last-Mile:',
            col2Val: 'J&T · Flash · SPX · LEX',
            priceSymbol: '2x',
            priceVal: '',
            priceUnit: 'payouts / week',
            href: '/dich-vu/van-chuyen',
            img1: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/xe-tai-jnt-boc-xep-hang-ifg.jpg',
            img2: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/kho-tap-ket-hang-quoc-te-1.jpg',
          },
          {
            title: 'E-Com Sourcing & Packaging',
            desc: 'Factory-direct product sourcing, QC inspection, and export-grade packaging materials.',
            col1Label: 'Sourcing:',
            col1Val: 'Direct Vetted Factories',
            col2Label: 'Capital ROI:',
            col2Val: '+30% Revenue',
            priceSymbol: '$0',
            priceVal: '',
            priceUnit: '30-day storage',
            href: '/dich-vu/nguyen-lieu-ecom',
            img1: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/kho-tap-ket-hang-quoc-te-2.jpg',
            img2: '/assets/02-dich-vu-fulfillment-kho-van/doi-ngu-nhan-su-kho-ban-dia-ifg.jpg',
          },
        ],
      },
      trips: {
        subtitle: '(Explore Network)',
        titleLine1: 'Explore Logistics Hubs',
        titleLine2: 'Across Asian Markets',
        items: [
          {
            name: 'Philippines Hub',
            badge: 'J&T · Flash · SPX · LEX · Ninja Van',
            hubAddress: 'B19 L14-16 spine road, Laguna boulevard binan laguna, Philippines',
            carriers: ['J&T Express', 'Flash Express', 'SPX Express', 'LEX (Lazada Express)', 'Ninja Van'],
            sla: 'Wednesday & Friday COD Payouts · No Minimum Order Quantity',
            img: '/assets/02-dich-vu-fulfillment-kho-van/van-hanh-dong-goi-kho-quoc-te.jpg',
          },
          {
            name: 'Thailand Hub',
            badge: 'J&T Express · Ninja Van',
            hubAddress: 'Bang Phli & Yannawa, Bangkok, Thailand (2 Central Hubs)',
            carriers: ['J&T Express', 'Ninja Van'],
            sla: '24h Bangkok Metro Delivery · Wed & Fri COD Payouts',
            img: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/xe-tai-jnt-boc-xep-hang-ifg.jpg',
          },
          {
            name: 'Malaysia Hub',
            badge: 'Flash Express · Ninja Van',
            hubAddress: '36 Jalan Firma 2, Kawasan Perindustrian Tebrau 4, Johor Bahru, Malaysia',
            carriers: ['Flash Express', 'Ninja Van'],
            sla: 'West & East Malaysia Coverage · Wed & Fri COD Payouts',
            img: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/kho-tap-ket-hang-quoc-te-1.jpg',
          },
          {
            name: 'Myanmar Hub (Yangon)',
            badge: 'Royal Express',
            hubAddress: 'Star City, Mingaladon, Yangon, Myanmar',
            carriers: ['Royal Express (Myanmar)'],
            sla: 'Nationwide Myanmar COD & Wednesday/Friday Payouts',
            img: '/assets/08-co-va-dia-danh/dia-danh-myanmar.jpg',
          },
        ],
      },
      brandVideo: {
        num: '98%',
        topTextLine1: 'Orders fulfilled on schedule',
        topTextLine2: 'across our Asian hubs.',
        bottomText: 'Every shipment leaves with real-time WMS visibility — fast, secure, and built for scale.',
      },
      faq: {
        subtitle: '(FAQ)',
        titleLine1: 'Everything You Need to',
        titleLine2: 'Know, Answered Here',
        cardTitle: 'Need a custom quote?',
        cardDesc: 'Our B2B team is here to help — reach out via Zalo or Hotline and we’ll reply shortly.',
        items: [
          {
            q: 'What is IFG’s COD reconciliation and payout schedule?',
            a: 'We reconcile and transfer COD payouts twice a week every Wednesday and Friday with transparent order-level statements.',
          },
          {
            q: 'Is there a minimum order quantity (MOQ) per seller?',
            a: 'No. IFG requires zero minimum order volume, allowing you to test products or scale campaigns freely.',
          },
          {
            q: 'Which last-mile carriers does IFG integrate with in each country?',
            a: 'Philippines: J&T, Flash, SPX, LEX (Lazada Express), Ninja Van. Thailand: J&T, Ninja Van. Malaysia: Flash, Ninja Van. Myanmar: Royal Express.',
          },
          {
            q: 'How do I track inventory and order statuses in real time?',
            a: 'Every partner receives a dedicated IFG smart warehouse WMS/OMS dashboard to monitor live stock, call logs, and tracking 24/7.',
          },
          {
            q: 'How long does cross-border shipping from Vietnam to local hubs take?',
            a: 'Depending on sea, air, or land routing, line-haul transit takes only 3 to 7 business days with end-to-end official customs clearance.',
          },
          {
            q: 'How are returned parcels handled at local warehouses?',
            a: 'Returned items are inspected, photographed, restocked in WMS, and ready for immediate re-dispatch to new orders.',
          },
        ],
      },
      footer: {
        heading: 'Discover Your Next Cross-Border Growth',
        inputPlaceholder: 'Phone / Email for B2B Rate Card...',
        contact1Label: 'Hanoi Headquarters',
        contact1Val: '31 Le Van Luong, Thanh Xuan, Hanoi',
        contact2Label: 'Email:',
        contact2Val: 'ifg.contact.services@gmail.com',
        contact3Label: 'Call Us / Zalo:',
        contact3Val: '+84 977.587.736',
        contact4Label: 'COD Payout Schedule:',
        contact4Val: 'Every Wednesday & Friday',
        col1Title: 'Main Pages',
        col2Title: 'IFG Services',
        col3Title: 'Social Links',
      },
    },
    zh: {
      nav: {
        home: '首页',
        about: '关于 IFG',
        services: '核心服务',
        markets: '海外仓网络',
        news: '新闻动态',
        terms: '服务条款',
        bookNow: '获取报价',
        serviceItems: [
          { label: '01. 本土海外仓一件代发 (Fulfillment)', href: '/dich-vu/fulfillment' },
          { label: '02. 跨境干线与尾程物流', href: '/dich-vu/van-chuyen' },
          { label: '03. 电商供应链与包材集采', href: '/dich-vu/nguyen-lieu-ecom' },
        ],
      },
      hero: {
        title: '探索无缝衔接的亚洲跨境履约网络',
        desc: '提供 IFG 智能海外仓、跨境专线，以及每周三与周五两次极速 COD 回款。',
        cta: '探索核心服务',
      },
      about: {
        subtitle: '(关于我们)',
        titleLine1: '深耕本土履约网络',
        titleLine2: '赋能品牌出海增长',
        ratingNum: '4.9',
        ratingLabel: 'B2B 卖家满意度',
        subtext: '无最低起发单量限制（0 MOQ），全面打通货物履约流与 COD 资金流。',
        cta: '了解 IFG',
      },
      tours: {
        subtitle: '(核心服务)',
        titleLine1: '全链路跨境物流方案',
        titleLine2: '助力每一位出海卖家',
        allBtn: '全部服务',
        exploreBtn: '查看详情',
        items: [
          {
            title: '本土海外仓一件代发',
            desc: 'IFG 智能仓储、本土母语电销审单，覆盖亚洲 4 大核心国家及更多海外市场。',
            col1Label: 'COD 对账回款:',
            col1Val: '每周三 & 周五',
            col2Label: '起发单量:',
            col2Val: '0 单限制 (No MOQ)',
            priceSymbol: '99%',
            priceVal: '',
            priceUnit: '履约准时率',
            href: '/dich-vu/fulfillment',
            img1: '/assets/02-dich-vu-fulfillment-kho-van/van-hanh-dong-goi-kho-quoc-te.jpg',
            img2: '/assets/02-dich-vu-fulfillment-kho-van/doi-ngu-nhan-su-kho-ban-dia-ifg.jpg',
          },
          {
            title: '跨境干线与尾程派送',
            desc: '越南直发东南亚各国核心口岸，无缝对接本土主流尾程快递。',
            col1Label: '核心干线:',
            col1Val: '越南 ➔ 亚洲各国',
            col2Label: '尾程伙伴:',
            col2Val: 'J&T · Flash · SPX · LEX',
            priceSymbol: '2次',
            priceVal: '',
            priceUnit: '每周极速回款',
            href: '/dich-vu/van-chuyen',
            img1: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/xe-tai-jnt-boc-xep-hang-ifg.jpg',
            img2: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/kho-tap-ket-hang-quoc-te-1.jpg',
          },
          {
            title: '电商货源与包材供应',
            desc: '源头工厂直采、到仓质检 QC 及国际标准电商包装耗材一站式供应。',
            col1Label: '供应链源头:',
            col1Val: '源头品质代工厂',
            col2Label: '资金周转:',
            col2Val: '+30% 营收增长',
            priceSymbol: '0元',
            priceVal: '',
            priceUnit: '前30天免仓租',
            href: '/dich-vu/nguyen-lieu-ecom',
            img1: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/kho-tap-ket-hang-quoc-te-2.jpg',
            img2: '/assets/02-dich-vu-fulfillment-kho-van/doi-ngu-nhan-su-kho-ban-dia-ifg.jpg',
          },
        ],
      },
      trips: {
        subtitle: '(海外仓网络)',
        titleLine1: '探索遍布亚洲的',
        titleLine2: '自营海外仓与派送专线',
        items: [
          {
            name: '菲律宾海外仓 (Philippines)',
            badge: 'J&T · Flash · SPX · LEX · Ninja Van',
            hubAddress: 'B19 L14-16 spine road, Laguna boulevard binan laguna, Philippines',
            carriers: ['J&T Express', 'Flash Express', 'SPX Express', 'LEX (Lazada Express)', 'Ninja Van'],
            sla: '每周三 & 周五两次 COD 回款 · 无最低单量要求',
            img: '/assets/02-dich-vu-fulfillment-kho-van/van-hanh-dong-goi-kho-quoc-te.jpg',
          },
          {
            name: '泰国海外仓 (Thailand)',
            badge: 'J&T Express · Ninja Van',
            hubAddress: 'Bang Phli & Yannawa, Bangkok, Thailand (曼谷双核心仓)',
            carriers: ['J&T Express', 'Ninja Van'],
            sla: '曼谷市区 24h 极速达 · 每周三 & 周五 COD 回款',
            img: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/xe-tai-jnt-boc-xep-hang-ifg.jpg',
          },
          {
            name: '马来西亚海外仓 (Malaysia)',
            badge: 'Flash Express · Ninja Van',
            hubAddress: '36 Jalan Firma 2, Kawasan Perindustrian Tebrau 4, Johor Bahru, Malaysia',
            carriers: ['Flash Express', 'Ninja Van'],
            sla: '覆盖西马与东马全境 · 每周三 & 周五 COD 回款',
            img: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/kho-tap-ket-hang-quoc-te-1.jpg',
          },
          {
            name: '缅甸海外仓 (Myanmar Hub)',
            badge: 'Royal Express',
            hubAddress: 'Mingaladon, Yangon (缅甸仰光 Star City)',
            carriers: ['Royal Express (缅甸本土快递)'],
            sla: '缅甸全境 COD 派送 & 每周三/周五固定回款',
            img: '/assets/08-co-va-dia-danh/dia-danh-myanmar.jpg',
          },
        ],
      },
      brandVideo: {
        num: '98%',
        topTextLine1: '订单准时履约交付率',
        topTextLine2: '覆盖全亚洲核心仓库。',
        bottomText: '每一票货物均由 WMS 系统实时追踪 — 安全、透明，让跨境资金高效回笼。',
      },
      faq: {
        subtitle: '(常见问题)',
        titleLine1: '您需要了解的一切，',
        titleLine2: '在这里为您清晰解答',
        cardTitle: '需要专属报价方案？',
        cardDesc: '我们的 B2B 团队随时为您服务 — 欢迎联系热线或 Zalo 快速获取报价。',
        items: [
          {
            q: 'IFG 的 COD 对账与回款周期是怎样的？',
            a: 'IFG 每周固定两次对账与回款（每周三和每周五），提供清晰透明的订单级结算账单。',
          },
          {
            q: '每个客户是否有最低发货单量（MOQ）限制？',
            a: '没有。IFG 不设最低单量门槛，支持卖家小批量测品或大促期间弹性扩容。',
          },
          {
            q: 'IFG 在各国合作的尾程快递伙伴有哪些？',
            a: '菲律宾：J&T, Flash, SPX, LEX (Lazada Express), Ninja Van。泰国：J&T, Ninja Van。马来西亚：Flash, Ninja Van。缅甸：Royal Express。',
          },
          {
            q: '如何实时查看海外仓库存与订单派送状态？',
            a: '所有合作卖家均可使用 IFG 智能 WMS/OMS 系统，24/7 实时监控库存、电销录音与物流轨迹。',
          },
          {
            q: '从越南发往东南亚海外仓通常需要多少天？',
            a: '根据海运、陆运或空运专线方式，干线通常仅需 3 至 7 个工作日，提供全流程正规报关与双清包税服务。',
          },
          {
            q: '海外仓退件（Return）如何处理与二次上架？',
            a: '退回包裹到仓后进行清点、拍照质检并重新录入 WMS 库存，随时可直接用于新订单二次派送。',
          },
        ],
      },
      footer: {
        heading: '立即开启您的跨境业务增长之旅',
        inputPlaceholder: '输入电话或邮箱获取报价表...',
        contact1Label: '河内总部地址',
        contact1Val: '河内市青春郡黎文良路 31 号',
        contact2Label: '电子邮箱:',
        contact2Val: 'ifg.contact.services@gmail.com',
        contact3Label: '热线 / Zalo:',
        contact3Val: '+84 977.587.736',
        contact4Label: 'COD 回款周期:',
        contact4Val: '每周三 & 周五定期回款',
        col1Title: '主要页面',
        col2Title: '核心服务',
        col3Title: '官方社媒',
      },
    },
  }[lang];

  /* 16 Alternating Flag + Landmark Items for the 4 Target Countries */
  const hero3DItems = [
    // Chu kỳ 1 (4 nước: Phil -> Thái -> Malay -> Myanmar)
    {
      src: '/assets/08-co-va-dia-danh/co-philippines.png',
      isFlag: true,
      country: 'PHILIPPINES',
      title: 'Quốc Kỳ Philippines',
      alt: 'Cờ Philippines',
    },
    {
      src: '/assets/08-co-va-dia-danh/dia-danh-philippines.jpg',
      isFlag: false,
      country: 'PHILIPPINES',
      title: 'El Nido · Palawan',
      alt: 'Địa danh Philippines - El Nido Palawan',
    },
    {
      src: '/assets/08-co-va-dia-danh/co-thai-lan.png',
      isFlag: true,
      country: 'THAILAND',
      title: 'Quốc Kỳ Thái Lan',
      alt: 'Cờ Thái Lan',
    },
    {
      src: '/assets/08-co-va-dia-danh/dia-danh-thai-lan.jpg',
      isFlag: false,
      country: 'THAILAND',
      title: 'Wat Arun · Bangkok',
      alt: 'Địa danh Thái Lan - Wat Arun Bangkok',
    },
    {
      src: '/assets/08-co-va-dia-danh/co-malaysia.png',
      isFlag: true,
      country: 'MALAYSIA',
      title: 'Quốc Kỳ Malaysia',
      alt: 'Cờ Malaysia',
    },
    {
      src: '/assets/08-co-va-dia-danh/dia-danh-malaysia.jpg',
      isFlag: false,
      country: 'MALAYSIA',
      title: 'Petronas Towers · KL',
      alt: 'Địa danh Malaysia - Tháp đôi Petronas',
    },
    {
      src: '/assets/08-co-va-dia-danh/co-myanmar.png',
      isFlag: true,
      country: 'MYANMAR',
      title: 'Quốc Kỳ Myanmar',
      alt: 'Cờ Myanmar',
    },
    {
      src: '/assets/08-co-va-dia-danh/dia-danh-myanmar.jpg',
      isFlag: false,
      country: 'MYANMAR',
      title: 'Bagan · Cố Đô Vàng',
      alt: 'Địa danh Myanmar - Quần thể di sản Bagan',
    },
    // Chu kỳ 2 (Lặp lại để vành khuyên 3D 16 thẻ tròn đều 360 độ)
    {
      src: '/assets/08-co-va-dia-danh/co-philippines.png',
      isFlag: true,
      country: 'PHILIPPINES',
      title: 'Quốc Kỳ Philippines',
      alt: 'Cờ Philippines',
    },
    {
      src: '/assets/08-co-va-dia-danh/dia-danh-philippines.jpg',
      isFlag: false,
      country: 'PHILIPPINES',
      title: 'Manila · Intramuros',
      alt: 'Địa danh Philippines - Manila',
    },
    {
      src: '/assets/08-co-va-dia-danh/co-thai-lan.png',
      isFlag: true,
      country: 'THAILAND',
      title: 'Quốc Kỳ Thái Lan',
      alt: 'Cờ Thái Lan',
    },
    {
      src: '/assets/08-co-va-dia-danh/dia-danh-thai-lan.jpg',
      isFlag: false,
      country: 'THAILAND',
      title: 'Grand Palace · Bangkok',
      alt: 'Địa danh Thái Lan - Cung điện Hoàng Gia',
    },
    {
      src: '/assets/08-co-va-dia-danh/co-malaysia.png',
      isFlag: true,
      country: 'MALAYSIA',
      title: 'Quốc Kỳ Malaysia',
      alt: 'Cờ Malaysia',
    },
    {
      src: '/assets/08-co-va-dia-danh/dia-danh-malaysia.jpg',
      isFlag: false,
      country: 'MALAYSIA',
      title: 'Batu Caves · Selangor',
      alt: 'Địa danh Malaysia - Động Batu',
    },
    {
      src: '/assets/08-co-va-dia-danh/co-myanmar.png',
      isFlag: true,
      country: 'MYANMAR',
      title: 'Quốc Kỳ Myanmar',
      alt: 'Cờ Myanmar',
    },
    {
      src: '/assets/08-co-va-dia-danh/dia-danh-myanmar.jpg',
      isFlag: false,
      country: 'MYANMAR',
      title: 'Shwedagon · Yangon',
      alt: 'Địa danh Myanmar - Chùa Vàng Shwedagon',
    },
  ];

  /* GSAP Scroll & Load Animations matching Safeer's Webflow IX3 Choreography */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Hero entrance
        gsap.from('.hero-title, .hero-desc, .hero-button, .hero-cards_wrapper', {
          y: 45,
          opacity: 0,
          duration: 1,
          stagger: 0.14,
          ease: 'power3.out',
        });

        // Section subtitles & headings scroll reveal
        gsap.utils.toArray<HTMLElement>('.section-title_wrapper, .about_left, .about_right').forEach((el) => {
          gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              toggleActions: 'play none none none',
            },
          });
        });

        // Tour rows & Trip cards stagger
        gsap.utils.toArray<HTMLElement>('.tour-item, .trip-item, .faq_accordion').forEach((item, idx) => {
          gsap.from(item, {
            y: 50,
            opacity: 0,
            duration: 0.85,
            delay: (idx % 4) * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          });
        });

        // Brand video smooth scale/clip reveal
        gsap.from('.brand-video_wrapper', {
          scale: 0.93,
          opacity: 0.85,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.section_brand-video',
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        });
      });
    },
    { scope: rootRef, dependencies: [lang] }
  );

  return (
    <div ref={rootRef} className="safeer-home-root">
      <div className="page-wrapper">
        <div className="main-wrapper">
          {/* =====================================================================
              TOP OVERLAID NAVBAR: 100% UNIFIED & CONSISTENT (SAFEER STYLE)
          ===================================================================== */}
          <SafeerNavbar />

          {/* =====================================================================
              HERO SECTION: 100% UNIFIED & CONSISTENT (SAFEER STYLE)
          ===================================================================== */}
          <SafeerHero
            title={copy.hero.title}
            desc={copy.hero.desc}
            ctaText={copy.hero.cta}
            ctaHref="#our-services"
          />

          {/* =====================================================================
              SECTION 2: .section_about (Safeer Split Trust Rating + 3-Col Image/Detail Cards)
          ===================================================================== */}
          <section className="section_about">
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-medium w-container">
                <div className="about_wrapper">
                  {/* Mobile Title */}
                  <div className="about_title-wrapper is-mobile">
                    <div className="section-title_wrapper is-about">
                      <div className="section-subtitle">
                        <div className="text-size-regular">{copy.about.subtitle}</div>
                      </div>
                      <div className="section-title is-about">
                        <h2 className="display-4xl">
                          {copy.about.titleLine1} {copy.about.titleLine2}
                        </h2>
                      </div>
                    </div>
                  </div>

                  {/* Left Column: Subtitle + Trust Rating & Client Avatars */}
                  <div className="about_left">
                    <div className="section-subtitle hide-mobile-landscape">
                      <div className="text-size-regular">{copy.about.subtitle}</div>
                    </div>

                    <div className="about_trust-block">
                      <div className="about_trust-rating">
                        <div className="about_trust-number">
                          <div className="display-5xl">{copy.about.ratingNum}</div>
                        </div>
                        <div className="about_trust-rating-icon">
                          <div className="rating-star-icon w-embed">
                            <SafeerSmallStar />
                          </div>
                          <div className="rating-star-icon w-embed">
                            <SafeerSmallStar />
                          </div>
                          <div className="rating-star-icon w-embed">
                            <SafeerSmallStar />
                          </div>
                          <div className="rating-star-icon w-embed">
                            <SafeerSmallStar />
                          </div>
                          <div className="rating-star-icon w-embed">
                            <SafeerSmallStar />
                          </div>
                        </div>
                      </div>

                      <div className="text-size-large">{copy.about.ratingLabel}</div>

                      <div className="about_trust-client-avatar-wrapper">
                        <div className="about_trust-client">
                          <img
                            src="/assets/06-khach-hang-va-dieu-khoan/nam1.png"
                            loading="lazy"
                            alt="IFG Partner 1"
                            className="about_trust-avatar"
                            style={{ borderRadius: '999px', objectFit: 'cover' }}
                          />
                        </div>
                        <div className="about_trust-client">
                          <img
                            src="/assets/06-khach-hang-va-dieu-khoan/nu.png"
                            loading="lazy"
                            alt="IFG Partner 2"
                            className="about_trust-avatar"
                            style={{ borderRadius: '999px', objectFit: 'cover' }}
                          />
                        </div>
                        <div className="about_trust-client">
                          <img
                            src="/assets/06-khach-hang-va-dieu-khoan/nam2.png"
                            loading="lazy"
                            alt="IFG Partner 3"
                            className="about_trust-avatar"
                            style={{ borderRadius: '999px', objectFit: 'cover' }}
                          />
                        </div>
                        <div className="about_trust-client is-text">
                          <div className="text-size-regular text-color-white">5K+</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Big 2-Line Display Heading + 3-Col Cards */}
                  <div className="about_right">
                    <div className="section-title hide-mobile-landscape">
                      <h2 className="display-4xl">
                        {copy.about.titleLine1} <br />
                        {copy.about.titleLine2}
                      </h2>
                    </div>

                    <div className="about-cards_wrapper">
                      <div className="about-card">
                        <div className="about-card_image-wrapper">
                          <img
                            src="/assets/02-dich-vu-fulfillment-kho-van/van-hanh-dong-goi-kho-quoc-te.jpg"
                            loading="lazy"
                            alt="IFG International Fulfillment Warehouse"
                            className="about-card_image _01"
                          />
                        </div>
                      </div>

                      <div className="about-card">
                        <div className="about-card_image-wrapper">
                          <img
                            src="/assets/04-about-us-van-hoa-va-cot-moc/tap-the-ifg-cua-khau-quoc-te-lao-cai.jpg"
                            loading="lazy"
                            alt="IFG Cross-Border Team at Lao Cai Border Gate"
                            className="about-card_image _02"
                            style={{ objectPosition: 'center bottom' }}
                          />
                        </div>
                      </div>

                      <div className="about-card is-details">
                        <div className="about-subtext">
                          <p className="display-xl">{copy.about.subtext}</p>
                        </div>

                        {/* Mobile Trust Block */}
                        <div className="about_trust-block is-mobile">
                          <div className="about_trust-rating">
                            <div className="about_trust-number">
                              <div className="display-5xl">{copy.about.ratingNum}</div>
                            </div>
                          </div>
                          <div className="about_trust-customer-label">
                            <div className="text-size-large">{copy.about.ratingLabel}</div>
                          </div>
                        </div>

                        <div className="about_cta-button">
                          <Link
                            to="/about-us"
                            className="button-primary w-variant-aa47f556-39e1-483f-bca7-de3d66f12e32 w-inline-block"
                          >
                            <div className="button-primary_text-block w-variant-aa47f556-39e1-483f-bca7-de3d66f12e32">
                              <div className="button-primary_text">{copy.about.cta}</div>
                            </div>
                            <div className="button-primary_icon-block w-variant-aa47f556-39e1-483f-bca7-de3d66f12e32">
                              <div className="button-primary_icon w-embed">
                                <SafeerDiagonalArrow />
                              </div>
                            </div>
                            <SafeerGooeyFilter />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 3: .section_our-tour (3 Core IFG Services in Alternating Dark Cards)
          ===================================================================== */}
          <section id="our-services" className="section_our-tour">
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="our-tour_wrapper">
                  {/* Top Row */}
                  <div className="our-tou_top-row">
                    <div className="section-title_wrapper is-tour">
                      <div className="section-subtitle is-tour">
                        <div className="text-size-regular">{copy.tours.subtitle}</div>
                      </div>
                      <div className="section-title is-tour">
                        <h2 className="display-6xl">
                          {copy.tours.titleLine1} <br />
                          {copy.tours.titleLine2}
                        </h2>
                      </div>
                    </div>

                    <div className="tour-home-cta">
                      <Link to="/dich-vu/fulfillment" className="button-primary w-inline-block">
                        <div className="button-primary_text-block">
                          <div className="button-primary_text">{copy.tours.allBtn}</div>
                        </div>
                        <div className="button-primary_icon-block">
                          <div className="button-primary_icon w-embed">
                            <SafeerDiagonalArrow />
                          </div>
                        </div>
                        <SafeerGooeyFilter />
                      </Link>
                    </div>
                  </div>

                  {/* 3 Alternating Service Rows (Row 2 automatically reverses via .tour-item:nth-child(even)) */}
                  <div className="our-tour_content-wrapper">
                    <div className="tour-list-wrapper w-dyn-list">
                      <div role="list" className="tour-list w-dyn-items">
                        {copy.tours.items.map((item, idx) => (
                          <div key={idx} role="listitem" className="tour-item w-dyn-item">
                            <div className="tour-cards_wrapper">
                              {/* Card 1: Dark Spec Card */}
                              <div className="tour-card is-details-dark">
                                <div className="tour-card_title">
                                  <h3 className="display-2xl text-color-white">{item.title}</h3>
                                </div>
                                <div className="tour-card_desc">
                                  <p className="text-size-regular text-color-white-secondary">{item.desc}</p>
                                </div>

                                <div className="tour-card_details-wrapper">
                                  <div className="tour-card_col">
                                    <div className="tour-card_col-title">
                                      <div className="text-size-large text-color-white">{item.col1Label}</div>
                                    </div>
                                    <div className="tour-card_col-details">
                                      <div className="text-size-regular text-color-white-secondary">
                                        {item.col1Val}
                                      </div>
                                    </div>
                                  </div>

                                  <div className="tour-card_line" />

                                  <div className="tour-card_col">
                                    <div className="tour-card_col-title">
                                      <div className="text-size-large text-color-white">{item.col2Label}</div>
                                    </div>
                                    <div className="tour-card_col-details">
                                      <div className="text-size-regular text-color-white-secondary">
                                        {item.col2Val}
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                <div className="tour-card_cta-wrapper">
                                  <div className="tour-card_price-wrapper">
                                    <div className="tour-price">
                                      <div className="display-xl text-color-white">{item.priceSymbol}</div>
                                      <div className="display-xl text-color-white">{item.priceVal}</div>
                                    </div>
                                    <div className="tour_member">
                                      <div className="text-size-regular text-color-white">/</div>
                                      <div className="text-size-regular text-color-white">{item.priceUnit}</div>
                                    </div>
                                  </div>

                                  <div className="tour-card_cta-button">
                                    <Link to={item.href} className="text-button w-inline-block">
                                      <div className="text-button-content">
                                        <div className="navigation-link_text">{copy.tours.exploreBtn}</div>
                                        <div className="text-button-icon">
                                          <div className="arrow-top-icon w-embed">
                                            <SafeerDiagonalArrow />
                                          </div>
                                          <div className="arrow-top-icon hover w-embed">
                                            <SafeerDiagonalArrow />
                                          </div>
                                        </div>
                                      </div>
                                      <div className="text-button_line" />
                                    </Link>
                                  </div>
                                </div>
                              </div>

                              {/* Card 2: Image 01 */}
                              <div className="tour-card image-01">
                                <Link to={item.href} className="tour-card_image-wrapper w-inline-block">
                                  <img
                                    src={item.img1}
                                    loading="lazy"
                                    alt={item.title}
                                    className="tour-card_image"
                                  />
                                </Link>
                              </div>

                              {/* Card 3: Image 02 */}
                              <div className="tour-card image-02">
                                <Link to={item.href} className="tour-card_image-wrapper w-inline-block">
                                  <img
                                    src={item.img2}
                                    loading="lazy"
                                    alt={item.title}
                                    className="tour-card_image"
                                    style={{ objectPosition: 'center top' }}
                                  />
                                </Link>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 4: .section_explore-trip (4 Asymmetric Asian Market Hub Cards)
          ===================================================================== */}
          <section id="explore-markets" className="section_explore-trip">
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="explore-trip_wrapper">
                  <div className="section-title_wrapper is-trip">
                    <div className="section-subtitle">
                      <div className="text-size-regular">{copy.trips.subtitle}</div>
                    </div>
                    <div className="section-title is-trip">
                      <h2 className="display-6xl">
                        {copy.trips.titleLine1} <br />
                        {copy.trips.titleLine2}
                      </h2>
                    </div>
                  </div>

                  <div className="trip_grid">
                    <div className="trip-list-wrapper w-dyn-list">
                      <div role="list" className="trip-list w-dyn-items">
                        {copy.trips.items.map((market, idx) => (
                          <div key={idx} role="listitem" className="trip-item w-dyn-item">
                            <div
                              onClick={() => setSelectedMarketIdx(idx)}
                              className="trip-card"
                              style={{ cursor: 'pointer' }}
                            >
                              <div className="trip-card_image-wrapper">
                                <img
                                  src={market.img}
                                  loading="lazy"
                                  alt={market.name}
                                  className="trip-card_image"
                                />
                                <div className="black-overlay is-trip" />
                              </div>

                              <div className="trip-card_content-wrapper">
                                <div className="trip-name">
                                  <div
                                    style={{
                                      fontSize: '11px',
                                      color: 'rgba(255,255,255,0.82)',
                                      marginBottom: '4px',
                                      letterSpacing: '0.02em',
                                    }}
                                  >
                                    {market.badge}
                                  </div>
                                  <h3 className="display-2xl text-color-white">{market.name}</h3>
                                </div>

                                <div className="trip-card_button">
                                  <button
                                    type="button"
                                    aria-label={market.name}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedMarketIdx(idx);
                                    }}
                                    className="arrow-button w-inline-block"
                                    style={{ border: 'none', cursor: 'pointer' }}
                                  >
                                    <div className="arrow-button-icons">
                                      <div className="arrow-button-icon w-embed">
                                        <SafeerDiagonalArrow />
                                      </div>
                                      <div className="arrow-button-icon is-hover w-embed">
                                        <SafeerDiagonalArrow />
                                      </div>
                                    </div>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 5: .section_brand-video (638px Rounded Visual Banner + Play Lightbox)
          ===================================================================== */}
          <section className="section_brand-video">
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="brand-video_wrapper">
                  <div className="brand-video_lightbox">
                    <div
                      onClick={() => setVideoModalOpen(true)}
                      className="brand-video_lightbox-link w-inline-block w-lightbox"
                      style={{ cursor: 'pointer' }}
                    >
                      <img
                        src="/assets/02-dich-vu-fulfillment-kho-van/hero-banner.jpeg"
                        loading="lazy"
                        alt="IFG Fulfillment Global Network"
                        className="brand-video_image"
                      />

                      <div className="brand-video_content-wrapper">
                        <div className="brand-video_top">
                          <div className="brand-video_number">
                            <div className="display-5xl text-color-white">{copy.brandVideo.num}</div>
                          </div>
                          <div className="brand-video_trust-text top">
                            <p className="display-xl text-color-white">
                              {copy.brandVideo.topTextLine1} <br />
                              {copy.brandVideo.topTextLine2}
                            </p>
                          </div>
                        </div>

                        <div className="brand-video_bottom">
                          <div className="brand-video_trust-text">
                            <p className="display-xl text-color-white">{copy.brandVideo.bottomText}</p>
                          </div>
                        </div>
                      </div>

                      <div className="brand-video_icon-wrapper">
                        <div className="brand-video-icon">
                          <div className="play-icon w-embed">
                            <svg
                              width="100%"
                              height="100%"
                              viewBox="0 0 13 14"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M11.6556 5.81253C12.4784 6.28626 12.4798 7.47303 11.6581 7.94872L1.86492 13.6185C1.04326 14.0942 0.0147783 13.502 0.0136423 12.5526L0.000102185 1.23653C-0.00103383 0.287115 1.02603 -0.307501 1.84882 0.166226L11.6556 5.81253Z"
                                fill="currentColor"
                              />
                            </svg>
                          </div>
                        </div>
                      </div>

                      <div className="black-overlay is-brand-video" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 6: .section_faq (Safeer Sticky Left Image Card + 6 Right Accordions)
          ===================================================================== */}
          <section className="section_faq">
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="faq_wrapper">
                  <div className="section-title_wrapper is-faq">
                    <div className="section-subtitle">
                      <div className="text-size-regular">{copy.faq.subtitle}</div>
                    </div>
                    <div className="section-title">
                      <h2 className="display-6xl">
                        {copy.faq.titleLine1} <br />
                        {copy.faq.titleLine2}
                      </h2>
                    </div>
                  </div>

                  <div className="faq-content_wrapper">
                    {/* Left Sticky Image with Floating Question Card */}
                    <div className="faq_left">
                      <div className="faq_featured-image-wrapper">
                        <img
                          loading="lazy"
                          src="/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/xe-tai-jnt-boc-xep-hang-ifg.jpg"
                          alt="IFG B2B Support"
                          className="faq_featured-image"
                        />
                        <div className="faq_featured-card-wrapper">
                          <a
                            href="https://zalo.me/84977587736"
                            target="_blank"
                            rel="noreferrer"
                            className="faq_featured-card w-inline-block"
                          >
                            <div
                              className="faq_featured-icon-wrapper"
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: '999px',
                                backgroundColor: '#f8f8f8',
                                margin: '0 auto',
                              }}
                            >
                              <span style={{ fontSize: '32px', fontWeight: 600, color: '#0f0a01' }}>?</span>
                            </div>
                            <div className="faq_featured-title" style={{ textAlign: 'center' }}>
                              <div className="display-2xl">{copy.faq.cardTitle}</div>
                            </div>
                            <div className="faq_featured-desc" style={{ textAlign: 'center' }}>
                              <div className="text-size-regular text-color-secondary">{copy.faq.cardDesc}</div>
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Right Accordion List */}
                    <div className="faq_right">
                      {copy.faq.items.map((item, idx) => {
                        const isOpen = openFaq === idx;
                        return (
                          <div
                            key={idx}
                            className={`faq_accordion ${isOpen ? 'is-open' : ''}`}
                            onClick={() => setOpenFaq(isOpen ? null : idx)}
                          >
                            <div className="faq_question-wrapper">
                              <div className="faq_question">
                                <div className="display-2xl">{item.q}</div>
                                <div className="faq_accordion-buton-wrapper">
                                  <div className="faq_line1" />
                                  <div className="faq_line3" />
                                </div>
                              </div>
                            </div>

                            {isOpen && (
                              <div className="faq_content-wrapper">
                                <div className="padding-top-16" style={{ paddingTop: '16px' }} />
                                <p className="text-size-regular text-color-neutral-secondary">{item.a}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 8: .footer (Safeer Dark Rounded Footer + Tilted Photos + Giant Watermark)
          ===================================================================== */}
          <section id="footer-quote" className="footer">
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="footer_wrapper">
                  <div className="footer_top">
                    {/* Top Left: Heading + 2 Overlapping Tilted Photos + Quick Quote Input */}
                    <div className="footer_top-left">
                      <div className="footer_heading">
                        <h2 className="display-6xl text-color-white">{copy.footer.heading}</h2>
                      </div>

                      <div className="footer_images-block">
                        <div className="footer_images">
                          <img
                            alt="IFG Warehouse"
                            src="/assets/02-dich-vu-fulfillment-kho-van/van-hanh-dong-goi-kho-quoc-te.jpg"
                            className="footer_image _01"
                          />
                          <img
                            alt="IFG Fleet"
                            src="/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/xe-tai-jnt-boc-xep-hang-ifg.jpg"
                            className="footer_image _02"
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
                              placeholder={copy.footer.inputPlaceholder}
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
                            <div style={{ color: '#febd1a', fontSize: '14px', marginTop: '8px' }}>
                              ✓ IFG B2B Desk đã nhận thông tin và sẽ liên hệ ngay!
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Top Right: 4 Clean Contact Blocks */}
                    <div className="footer_top-right">
                      <div className="footer-top-right-block">
                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-regular text-color-white-secondary">
                              {copy.footer.contact1Label}
                            </p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white">{copy.footer.contact1Val}</p>
                          </div>
                        </div>

                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-regular text-color-white-secondary">
                              {copy.footer.contact2Label}
                            </p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white">{copy.footer.contact2Val}</p>
                          </div>
                        </div>
                      </div>

                      <div className="footer-top-right-block">
                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-regular text-color-white-secondary">
                              {copy.footer.contact3Label}
                            </p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white">{copy.footer.contact3Val}</p>
                          </div>
                        </div>

                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-regular text-color-white-secondary">
                              {copy.footer.contact4Label}
                            </p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white">{copy.footer.contact4Val}</p>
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
                          <p className="text-size-regular text-color-white-secondary">{copy.footer.col1Title}</p>
                        </div>
                        <div className="footer_nav-links">
                          <div className="footer_nav-link-wrapper">
                            <Link to="/" className="footer_nav-link w-inline-block">
                              <div>{copy.nav.home}</div>
                            </Link>
                            <Link to="/about-us" className="footer_nav-link w-inline-block">
                              <div>{copy.nav.about}</div>
                            </Link>
                            <Link to="/tin-tuc" className="footer_nav-link w-inline-block">
                              <div>{copy.nav.news}</div>
                            </Link>
                            <Link to="/dieu-khoan" className="footer_nav-link w-inline-block">
                              <div>{copy.nav.terms}</div>
                            </Link>
                          </div>
                        </div>
                      </div>

                      <div className="footer_nav-single-group">
                        <div className="footer_nav-label">
                          <p className="text-size-regular text-color-white-secondary">{copy.footer.col2Title}</p>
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
                          <p className="text-size-regular text-color-white-secondary">{copy.footer.col3Title}</p>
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

            {/* Safeer Giant Full-Width Brand Watermark at the Very Bottom */}
            <div className="footer_logo-text" style={{ marginTop: '24px', lineHeight: 0 }}>
              <div className="footer_logo-image-wrapper">
                <svg
                  viewBox="0 0 1440 230"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="footer_logo-image"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                >
                  <text
                    x="50%"
                    y="195"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="Saprona, 'Be Vietnam Pro', sans-serif"
                    fontWeight="700"
                    fontSize="215"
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

      {/* =====================================================================
          LIGHTBOX MODAL 1: MARKET HUB & CARRIER DETAILS (When clicking a Trip Card)
      ===================================================================== */}
      {selectedMarketIdx !== null && (
        <div
          onClick={() => setSelectedMarketIdx(null)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(8,7,12,0.82)',
            backdropFilter: 'blur(8px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#0f0a01',
              color: '#fff',
              borderRadius: '16px',
              maxWidth: '580px',
              width: '100%',
              padding: '32px',
              border: '1px solid rgba(255,255,255,0.16)',
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedMarketIdx(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '36px',
                height: '36px',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'transparent',
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>

            <div style={{ fontSize: '13px', color: '#febd1a', marginBottom: '6px' }}>
              IFG VERIFIED LOGISTICS HUB
            </div>
            <h3 className="display-3xl text-color-white" style={{ marginBottom: '12px' }}>
              {copy.trips.items[selectedMarketIdx].name}
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '15px', marginBottom: '20px' }}>
              📍 {copy.trips.items[selectedMarketIdx].hubAddress}
            </p>

            <div
              style={{
                borderTop: '1px solid rgba(255,255,255,0.12)',
                borderBottom: '1px solid rgba(255,255,255,0.12)',
                padding: '16px 0',
                marginBottom: '20px',
              }}
            >
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', marginBottom: '10px' }}>
                ĐỐI TÁC GIAO HÀNG CHẶNG CUỐI (LAST-MILE CARRIERS):
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {copy.trips.items[selectedMarketIdx].carriers.map((c) => (
                  <span
                    key={c}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '999px',
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      fontSize: '13px',
                      color: '#fff',
                    }}
                  >
                    ✓ {c}
                  </span>
                ))}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <span style={{ fontSize: '13px', color: '#febd1a' }}>
                {copy.trips.items[selectedMarketIdx].sla}
              </span>
              <Link
                to="/dich-vu/van-chuyen"
                onClick={() => setSelectedMarketIdx(null)}
                style={{
                  backgroundColor: '#fff',
                  color: '#0f0a01',
                  padding: '10px 20px',
                  borderRadius: '999px',
                  fontSize: '14px',
                  fontWeight: 600,
                }}
              >
                {copy.tours.exploreBtn} ↗
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          LIGHTBOX MODAL 2: BRAND VIDEO SHOWCASE
      ===================================================================== */}
      {videoModalOpen && (
        <div
          onClick={() => setVideoModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(8,7,12,0.88)',
            backdropFilter: 'blur(10px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#0f0a01',
              borderRadius: '16px',
              maxWidth: '860px',
              width: '100%',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.2)',
              position: 'relative',
            }}
          >
            <div style={{ position: 'relative' }}>
              <img
                src="/assets/02-dich-vu-fulfillment-kho-van/kho-thong-minh-a-warehouse-hero.jpg"
                alt="IFG Smart Warehouse"
                style={{ width: '100%', height: '380px', objectFit: 'cover' }}
              />
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  width: '40px',
                  height: '40px',
                  borderRadius: '999px',
                  backgroundColor: '#fff',
                  color: '#0f0a01',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 700,
                }}
              >
                ✕
              </button>
            </div>
            <div
              style={{
                padding: '24px 32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div className="display-2xl text-color-white">
                  IFG Fulfillment Global — Smart Warehouse Network
                </div>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginTop: '4px' }}>
                  8.000.000+ {lang === 'zh' ? '年处理订单 · 每周三与周五两次 COD 回款' : lang === 'en' ? 'Orders/Year · Wed & Fri COD Payouts' : 'Đơn hàng/năm · Đối soát COD Thứ 4 & Thứ 6'}
                </p>
              </div>
              <Link
                to="/dich-vu/fulfillment"
                onClick={() => setVideoModalOpen(false)}
                style={{
                  backgroundColor: '#fff',
                  color: '#0f0a01',
                  padding: '12px 24px',
                  borderRadius: '999px',
                  fontWeight: 600,
                  fontSize: '14px',
                }}
              >
                {copy.hero.cta} ↗
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
