import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Play,
  Plus,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import '../safeer-home.css';
import '../about-ifg.css';
import { SafeerNavbar, SafeerDiagonalArrow } from '../components/SafeerNavbar';

gsap.registerPlugin(ScrollTrigger);

const SLIDE_IDS = [
  'about-hero',
  'our-story',
  'warehouse-video',
  'why-choose',
  'mission',
  'our-journey',
  'van-hoa',
  'partners',
  'faq',
  'explore-markets',
  'footer-quote',
] as const;

const PARTNER_LOGOS = [
  { name: 'J&T Express', src: '/assets/01-logo-va-doi-tac/jnt.webp' },
  { name: 'Flash Express', src: '/assets/01-logo-va-doi-tac/flash.webp' },
  { name: 'Ninja Van', src: '/assets/01-logo-va-doi-tac/ninja.webp' },
  { name: 'Royal Express', src: '/assets/01-logo-va-doi-tac/royal.png' },
  { name: 'Qicheng Yuntong Logistics', src: '/assets/01-logo-va-doi-tac/qicheng.svg' },
  { name: 'Lazada Express (LEX)', src: '/assets/01-logo-va-doi-tac/lex.svg' },
  { name: 'Shopee Express (SPX)', src: '/assets/01-logo-va-doi-tac/spx.svg' },
] as const;

const HUB_CODES = ['VN', 'TH-01', 'TH-02', 'MM', 'MY', 'PK'] as const;

export const AboutUsPage: React.FC = () => {
  const { lang } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const railDotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panActRef = useRef<HTMLElement>(null);
  const panStageRef = useRef<HTMLDivElement>(null);
  const panRailRef = useRef<HTMLDivElement>(null);
  const panMapRef = useRef<HTMLDivElement>(null);
  const panCardRefs = useRef<(HTMLElement | null)[]>([]);

  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [quickQuoteSent, setQuickQuoteSent] = useState(false);
  const [quickQuoteInput, setQuickQuoteInput] = useState('');

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  
  /* Comprehensive Multilingual Copy (VI / EN / ZH) */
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
        title: 'Khám Phá Hành Trình & Chuỗi Cung Ứng Quốc Tế',
        desc: 'Hơn 8 năm kiến tạo hạ tầng kho vận thông minh, mạng lưới logistics đa quốc gia và đối soát COD Thứ 4 & Thứ 6 minh bạch.',
        cta: 'Khám Phá Hành Trình',
      },
      ourStory: {
        subtitle: '(Câu Chuyện IFG)',
        title: 'Infinity Fulfillment Global Được Khởi Tạo Từ Khát Vọng Kết Nối',
        leadText:
          'Tại IFG, chúng tôi tin rằng chuỗi cung ứng xuyên biên giới không đơn thuần là vận chuyển hàng hóa — đó là hành trình khai phá tiềm năng, kết nối tinh hoa sản phẩm Việt Nam với thị trường Châu Á, tháo gỡ rào cản ngôn ngữ, thủ tục hải quan và quản trị an toàn dòng tiền COD cho từng nhà bán hàng.',
        bodyText:
          'IFG cung cấp giải pháp cho việc hoàn tất đơn hàng trên một hệ thống duy nhất (All-in-One Platform) giúp cho việc quản lý đơn hàng, tồn kho, hoàn trả theo thời gian thực (Real-time). Với hơn 8 năm kinh nghiệm thực chiến TMĐT đa nền tảng kết hợp cùng đội ngũ cổ đông hơn 10 năm kinh nghiệm ngân hàng - tài chính, chúng tôi mang lại sự an tâm tuyệt đối cho mọi chiến dịch bán hàng xuyên biên giới.',
        stats: [
          { num: '8+', label: 'Năm Thực Chiến TMĐT Đa Quốc Gia' },
          { num: '10+', label: 'Năm Quản Trị Tài Chính – Ngân Hàng' },
          { num: '0 MOQ', label: 'Không Yêu Cầu Sản Lượng Tối Thiểu' },
          { num: '2x', label: 'Lần/Tuần Đối Soát COD Cố Định' },
        ],
      },
      video: {
        badge: 'IFG GLOBAL A-WAREHOUSE SYSTEM',
        title: 'Quy Trình Vận Hành & Đóng Gói Kho Bản Địa Chuẩn Quốc Tế',
        ctaPlay: 'BẤM ĐỂ XEM VIDEO VẬN HÀNH THỰC TẾ',
      },
      whyChoose: {
        subtitle: '(Tại Sao Chọn IFG)',
        title: '3 Cam Kết Vàng Tạo Nên Sự Khác Biệt Của IFG',
        card1: {
          num: '(01)',
          title: 'Bảo Mật & Uy Tín Tuyệt Đối',
          desc: 'IFG luôn luôn đặt niềm tin của khách hàng và uy tín của công ty lên đầu. Cam kết bảo mật tuyệt đối thông tin khách hàng, nguồn hàng và dữ liệu kinh doanh của đối tác.',
        },
        card2: {
          num: '(02)',
          title: 'Tin Cậy & Quản Trị Rủi Ro',
          desc: 'IFG luôn tuân thủ theo hợp đồng, đảm bảo tuyệt đối về vấn đề rủi ro cho khách hàng trong toàn bộ quá trình vận hành; đối soát minh bạch dòng tiền COD định kỳ Thứ 4 & Thứ 6.',
        },
        card3: {
          num: '(03)',
          title: 'Sáng Tạo & Đội Ngũ Bản Địa',
          desc: 'Luôn làm việc bài bản theo quy trình vận hành đã được tối ưu bằng đội ngũ nhân sự bản địa am hiểu sâu sắc văn hóa lối sống kết hợp cùng tư duy định hướng chiến lược của đội ngũ lãnh đạo tại Việt Nam.',
        },
      },
      journey: {
        subtitle: '(Hành Trình & Tầm Nhìn)',
        title: 'Tầm Nhìn Vươn Tầm Quốc Tế & Những Cột Mốc Đáng Nhớ',
        missionTitle: 'Sứ Mệnh (Our Mission):',
        missionDesc:
          '1. Tối ưu hóa chuỗi cung ứng, cung cấp dịch vụ logistics toàn diện, hiệu quả và đáng tin cậy. 2. Đồng hành cùng doanh nghiệp Việt Nam, mở rộng cơ hội kinh doanh, chinh phục thị trường Châu Á và vươn ra thế giới. 3. Không ngừng đổi mới, ứng dụng công nghệ tiên tiến, nâng cao chất lượng dịch vụ.',
        visionTitle: 'Tầm Nhìn (Our Vision):',
        visionDesc:
          'IFG tiên phong kiến tạo hệ sinh thái logistics thông minh, kết nối tinh hoa Việt Nam với thị trường Châu Á và vươn tầm toàn cầu. Trở thành đối tác chiến lược hàng đầu, mang đến giải pháp tối ưu, thúc đẩy sự phát triển bền vững cho doanh nghiệp Việt Nam trên trường quốc tế.',
        milestones: [
          {
            year: 'Năm 2021',
            market: 'BRAZIL (NAM MỸ)',
            desc: 'Ban giám đốc và cộng sự sang Brazil mở kho vận hành cho khách hàng tại Sao Paulo Brazil sau đó hỗ trợ khách hàng mở cửa hàng tại sàn TMĐT Mercado Libre.',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/new7.png',
          },
          {
            year: '02 / 2022',
            market: 'MYANMAR',
            desc: 'Quyết định mở rộng thị trường sang Myanmar, thiết lập trung tâm vận hành tại KĐT Star City, Thanlyin, Yangon.',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/myanmar.jpg',
          },
          {
            year: '01 / 06 / 2023',
            market: 'MALAYSIA',
            desc: 'Quyết định mở rộng thị trường Malaysia, thiết lập kho vận hành thông minh tại thành phố chiến lược Johor Bahru.',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/new9.png',
          },
          {
            year: '03 / 2024',
            market: 'TRUNG QUỐC (THÂM QUYẾN)',
            desc: 'Quyết định mở rộng mảng vận chuyển quốc tế: Ký kết hợp tác chiến lược với công ty vận chuyển hàng hóa Qicheng Yuntong, Thâm Quyến.',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/new8.png',
          },
          {
            year: '09 / 2024',
            market: 'INDONESIA',
            desc: 'Quyết định mở rộng thị trường và thiết lập mạng lưới kho vận, đội ngũ Telesales bản địa tại Indonesia.',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/new6.png',
          },
          {
            year: '10 / 2024',
            market: 'THÁI LAN & CAMPUCHIA',
            desc: 'Mở rộng quy mô hoạt động tại Thái Lan với 2 cụm kho Bangkok (Bangchak & BangNa) và mở rộng sang thị trường Campuchia.',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/new10.png',
          },
          {
            year: '01 / 12 / 2024',
            market: 'NAM Á (PAKISTAN & BANGLADESH)',
            desc: 'Tiếp tục vươn sang khu vực Nam Á: Quyết định mở rộng thị trường tại Lahore (Pakistan) và Dhaka (Bangladesh).',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/bangladesh.jpg',
          },
        ],
      },
      culture: {
        subtitle: '(Văn Hóa & Giá Trị Cốt Lõi)',
        title: '5 Giá Trị Cốt Lõi Định Hình Bản Sắc IFG',
        heading: 'Tầm nhìn & 5 giá trị cốt lõi',
        visionLead:
          'IFG tiên phong kiến tạo hệ sinh thái kho vận, logistics và fulfillment thông minh, kết nối tinh hoa sản phẩm Việt Nam với thị trường Châu Á và vươn tầm toàn cầu. Chúng tôi đồng hành cùng doanh nghiệp biến chuỗi hậu cần xuyên biên giới phức tạp thành lợi thế cạnh tranh bền vững.',
        visionSub:
          'Tầm nhìn của chúng tôi là xóa bỏ mọi rào cản vận hành thông qua một nền tảng dữ liệu thời gian thực duy nhất (All-in-One WMS/OMS), nơi mọi biến động nhập kho, tồn kho, xử lý đơn hàng, giao vận và đối soát dòng tiền COD Thứ 4 & Thứ 6 đều minh bạch, chính xác và sẵn sàng mở rộng quy mô tức thì.',
        valPrefix: 'GIÁ TRỊ',
        chips: ['1. Khách hàng', '2. Bảo mật', '3. Đổi mới', '4. Chính trực', '5. Trách nhiệm'],
        values: [
          {
            num: '01',
            name: 'Khách Hàng Là Trọng Tâm',
            text: 'Chúng tôi đặt khách hàng lên hàng đầu, lắng nghe và thấu hiểu mọi nhu cầu, mang đến dịch vụ vượt trội và trải nghiệm tốt nhất.',
          },
          {
            num: '02',
            name: 'An Toàn Và Bảo Mật Tuyệt Đối',
            text: 'Chúng tôi cam kết bảo vệ toàn diện hàng hóa và thông tin của khách hàng bằng các biện pháp an ninh nghiêm ngặt và công nghệ bảo mật tiên tiến. Sự an tâm của khách hàng là ưu tiên hàng đầu của chúng tôi.',
          },
          {
            num: '03',
            name: 'Đổi Mới Và Ứng Dụng Công Nghệ',
            text: 'Chúng tôi không ngừng đổi mới và ứng dụng công nghệ số vào vận hành và quản trị, tối ưu hóa quy trình, nâng cao hiệu quả và mang đến giải pháp tiên tiến cho khách hàng. Sự đổi mới là động lực phát triển của IFG.',
          },
          {
            num: '04',
            name: 'Chính Thực Và Cẩn Trọng',
            text: 'Chúng tôi hoạt động dựa trên nguyên tắc chính trực, minh bạch và cẩn trọng trong mọi hành động. Sự tin cậy và uy tín là nền tảng của mối quan hệ hợp tác bền vững.',
          },
          {
            num: '05',
            name: 'Trách Nhiệm Và Tin Cậy',
            text: 'Chúng tôi cam kết thực hiện đúng trách nhiệm, đảm bảo tính tin cậy và sự hài lòng của khách hàng. Sự tin tưởng của khách hàng là tài sản quý giá nhất của IFG.',
          },
        ],
      },
      testimonials: {
        subtitle: '(Khách Hàng & Đối Tác)',
        title: 'Những Bước Ngoặt Tăng Trưởng Cùng Khách Hàng Đồng Hành',
        satStat: '99%',
        satLabel: 'Tỷ lệ SLA Giao Hàng & Hoàn Hảo',
        clientCount: '500+',
        clientLabel: 'Doanh Nghiệp Bán Hàng Xuyên Biên Giới',
        cases: [
          {
            author: 'Mr. Hoàng',
            role: 'FOUNDER BABY',
            avatar: '/assets/06-khach-hang-va-dieu-khoan/nam1.png',
            quote:
              'Chúng tôi đã sử dụng dịch vụ hoàn tất đơn hàng của IFG trong nhiều năm tại Thái Lan, Malaysia và Philippines và thực sự hoạt động kinh doanh của chúng tôi đã có nhiều bước ngoặt to lớn. Dịch vụ theo quy trình rõ ràng, hiệu quả và luôn đảm bảo sản phẩm đến tay người tiêu dùng nhanh nhất. Chúng tôi đánh giá cao về điều này!',
          },
          {
            author: 'Mrs. Nguyễn Hương',
            role: 'CEO & FOUNDER PH4M VIỆT NAM',
            avatar: '/assets/06-khach-hang-va-dieu-khoan/nu.png',
            quote:
              'Vì tự kinh doanh online nên mình đã phân vân khi quyết định mở rộng kinh doanh sang các thị trường nước ngoài. Nhưng khi tìm hiểu và lựa chọn dịch vụ tại IFG thì thực sự ngoài mong đợi. Đội ngũ chuyên môn cao, phản hồi nhanh chóng đã giúp mình giảm bớt gánh nặng về logistics để tập trung hơn vào phát triển kinh doanh.',
          },
          {
            author: 'Mr. Văn Quân',
            role: 'CEO XDP',
            avatar: '/assets/06-khach-hang-va-dieu-khoan/nam2.png',
            quote:
              'Tôi đã sử dụng dịch vụ telesales của nhiều đơn vị khác nhau trước đây, nhưng đến với IFG thì thật sự nổi bật. Đội ngũ quốc tế chuyên môn cao và luôn cập nhật thông tin tức thì cho tôi về tiến độ. Tỉ lệ chốt đơn của chúng tôi đã cải thiện nhờ sự tận tình của đội ngũ.',
          },
          {
            author: 'Mr. Cường',
            role: 'CEO & FOUNDER M.O.S',
            avatar: '/assets/06-khach-hang-va-dieu-khoan/nam5.png',
            quote:
              'Chúng tôi đã tăng trưởng 30% doanh thu và tối ưu lợi nhuận khi tiếp cận đến thị trường nước ngoài nhờ dữ liệu bán hàng đã được xử lý gắn thẻ cuộc gọi và phân tích từ IFG.',
          },
          {
            author: 'Mr. Mạnh',
            role: 'FOUNDER Lysilk',
            avatar: '/assets/06-khach-hang-va-dieu-khoan/nam4.png',
            quote:
              'Thay vì dành quá nhiều thời gian để xử lý data và có thể tập trung vào việc kinh doanh, IFG đã đưa ra giải pháp giúp chúng tôi hoàn thành đơn hàng từ lúc telesales đến kho bãi, vận chuyển và người tiêu dùng.',
          },
        ],
        generalQuotes: [
          'Trở thành đối tác với IFG Fulfillment mang lại cho chúng tôi nhiều lợi ích hơn chúng tôi tưởng tượng. Chúng tôi rất hài lòng với dịch vụ của IFG Fulfillment.',
          'Để thành công ở thị trường Châu Á, không thể thiếu người bạn đồng hành IFG Fulfillment. Chúng tôi rất tin tưởng với dịch vụ của IFG Fulfillment.',
          'Trước đây tôi gặp rất nhiều khó khăn trong việc tìm nguồn hàng chất lượng và vận chuyển hàng hóa sang ĐNA. Nhưng từ khi sử dụng dịch vụ của IFG Fulfillment, chúng tôi đã không còn gặp phải những khó khăn đó nữa.',
        ],
      },
      faq: {
        subtitle: '(FAQ)',
        title: 'Mọi Thắc Mắc Về Dịch Vụ IFG, Được Giải Đáp Tại Đây',
        leftCardTitle: 'Chưa thấy câu hỏi của bạn?',
        leftCardDesc: 'Đội ngũ tư vấn viên IFG trực 24/7 sẵn sàng hỗ trợ giải đáp mọi thắc mắc và cung cấp bảng giá chi tiết.',
        leftCardBtn: 'Nhận Tư Vấn Ngay',
        items: [
          {
            q: 'IFG có yêu cầu số lượng đơn tối thiểu (MOQ) khi bắt đầu không?',
            a: 'Không. IFG hỗ trợ khách hàng từ 1 đơn hàng đầu tiên (0 MOQ). Chúng tôi đồng hành cùng các nhà bán hàng từ giai đoạn thử nghiệm thị trường đến quy mô hàng ngàn đơn mỗi ngày mà không áp đặt bất kỳ ngưỡng sản lượng bắt buộc nào.',
          },
          {
            q: 'Lịch đối soát và hoàn tiền COD quốc tế diễn ra như thế nào?',
            a: 'IFG thực hiện đối soát và chi trả dòng tiền thu hộ COD cố định 2 lần/tuần vào Thứ 4 và Thứ 6 qua tài khoản ngân hàng Việt Nam, đảm bảo dòng vốn lưu động của nhà bán hàng luôn thông suốt, an toàn và minh bạch tuyệt đối.',
          },
          {
            q: 'Chính sách miễn phí lưu kho tại các nước bản địa là bao lâu?',
            a: 'IFG áp dụng chính sách miễn phí 30 ngày lưu kho đầu tiên cho toàn bộ hàng hóa nhập vào mạng lưới kho A-Warehouse tại Thái Lan, Malaysia, Philippines, Indonesia, Myanmar, Pakistan, Bangladesh và Brazil.',
          },
          {
            q: 'Đội ngũ Telesales bản địa của IFG hỗ trợ những gì?',
            a: 'Đội ngũ Telesales bản địa 100% người bản xứ thành thạo tiếng Thái, tiếng Mã, tiếng Urdu, tiếng Bengali... hỗ trợ gọi xác nhận đơn, tư vấn chốt đơn (Upsell), xử lý địa chỉ khó và chăm sóc sau bán nhằm nâng tỷ lệ giao hàng thành công lên cao nhất.',
          },
          {
            q: 'IFG hiện đã có mặt tại những quốc gia nào?',
            a: 'Mạng lưới kho và đại diện IFG đã hiện diện tại 10+ thị trường trọng điểm: Việt Nam (trụ sở & kho trung chuyển), Thái Lan, Malaysia, Indonesia, Campuchia, Myanmar, Pakistan (Lahore), Bangladesh (Dhaka), Trung Quốc (Thâm Quyến) và Brazil (São Paulo).',
          },
          {
            q: 'Hàng hóa gửi qua IFG được bảo hiểm và quản lý rủi ro ra sao?',
            a: 'IFG cam kết tuân thủ hợp đồng dịch vụ, bảo hiểm hàng hóa theo điều khoản rõ ràng, đền bù 100% giá trị trong trường hợp rủi ro thất thoát tại kho và có quy trình lưu kho, hoàn hàng chuyên nghiệp giúp tối ưu chi phí cho nhà bán.',
          },
        ],
      },
      network: {
        subtitle: '(Mạng Lưới Toàn Cầu)',
        title: 'Hệ Thống Trụ Sở & Mạng Lưới Kho Vận Quốc Tế',
        hubs: [
          {
            country: 'VIỆT NAM (TRỤ SỞ CHÍNH)',
            flag: '🇻🇳',
            address: 'Liền kề B9 - 23, Khu B Gleximco, Đ. Lê Trọng Tấn, P. Dương Nội, Q. Hà Đông, Hà Nội',
            role: 'Trung tâm chỉ huy chiến lược, quản trị tài chính, công nghệ số và tổng kho xuất khẩu.',
          },
          {
            country: 'THÁI LAN (KHO 1 - BANGCHAK)',
            flag: '🇹🇭',
            address: '4 Soi Wachiratham 36, Bangchak, Khet Phra Khanong, Bangkok, Thailand',
            role: 'Kho phân phối trung tâm Bangkok, kết nối giao hỏa tốc 24h cùng Flash & J&T Express.',
          },
          {
            country: 'THÁI LAN (KHO 2 - BANGNA)',
            flag: '🇹🇭',
            address: 'Udomsuk Soi 50 Yak 7, BangNa, BangNa, Bangkok 10260, Thailand',
            role: 'Kho trung chuyển hàng hóa thương mại điện tử quy mô lớn và xử lý đóng gói tự động.',
          },
          {
            country: 'MYANMAR (YANGON)',
            flag: '🇲🇲',
            address: 'KĐT Star City, Thanlyin (Thaylin), Yangon, Myanmar',
            role: 'Kho bản địa kết nối độc quyền mạng lưới chuyển phát Royal Express trên toàn lãnh thổ Myanmar.',
          },
          {
            country: 'MALAYSIA (JOHOR BAHRU)',
            flag: '🇲🇾',
            address: 'Johor Bahru, Malaysia',
            role: 'Kho trung tâm miền Nam Malaysia kết nối thông suốt Tây Mã và Đông Mã qua Ninja Van & Flash.',
          },
          {
            country: 'PAKISTAN (LAHORE)',
            flag: '🇵🇰',
            address: 'Eden Value, Lahore, Pakistan',
            role: 'Trung tâm khai phá thị trường Nam Á với đội ngũ Telesales bản địa tiếng Urdu chuyên sâu.',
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
        about: 'About IFG',
        services: 'Services',
        markets: 'Markets',
        news: 'News',
        terms: 'Terms',
        bookNow: 'Get a Quote',
        serviceItems: [
          { label: '01. Local Warehouse Fulfillment', href: '/dich-vu/fulfillment' },
          { label: '02. Cross-Border Freight', href: '/dich-vu/van-chuyen' },
          { label: '03. E-Com Sourcing & Materials', href: '/dich-vu/nguyen-lieu-ecom' },
        ],
      },
      hero: {
        title: 'Discover Our Journey & Global Supply Chain',
        desc: 'Over 8 years building intelligent warehousing infrastructure, cross-border logistics, and banking-grade COD settlements.',
        cta: 'Explore Our Journey',
      },
      ourStory: {
        subtitle: '(Our Story)',
        title: 'Infinity Fulfillment Global Was Born to Connect International Trade',
        leadText:
          'At IFG, we believe cross-border commerce goes far beyond parcel shipping — it is a mission to unlock merchant growth, bridge local languages and customs, and safeguard cash flows.',
        bodyText:
          'IFG provides an all-in-one platform for real-time inventory, order fulfillment, and COD reconciliation. Backed by 8+ years of cross-border operations and founders with 10+ years of banking governance.',
        stats: [
          { num: '8+', label: 'Years Cross-Border Execution' },
          { num: '10+', label: 'Years Banking Governance' },
          { num: '0 MOQ', label: 'No Minimum Order Volume' },
          { num: '2x', label: 'Weekly COD Payouts (Wed & Fri)' },
        ],
      },
      video: {
        badge: 'IFG GLOBAL A-WAREHOUSE SYSTEM',
        title: 'International Standard Warehousing & Native Packaging Operations',
        ctaPlay: 'CLICK TO WATCH LIVE OPERATIONS VIDEO',
      },
      whyChoose: {
        subtitle: '(Why Choose Us)',
        title: '3 Core Commitments That Set IFG Apart',
        card1: {
          num: '(01)',
          title: 'Absolute Confidentiality & Integrity',
          desc: 'We put merchant trust first, ensuring 100% data confidentiality for supply chains and customer information.',
        },
        card2: {
          num: '(02)',
          title: 'Reliability & Risk Governance',
          desc: 'Strict adherence to service contracts, proactive risk control, and transparent twice-a-week COD payouts.',
        },
        card3: {
          num: '(03)',
          title: 'Innovation & Native Operations',
          desc: 'Operations run by native local personnel fluent in consumer culture, combined with strategic oversight from Vietnam.',
        },
      },
      journey: {
        subtitle: '(Our Journey)',
        title: 'Continental Vision & Strategic Milestones',
        missionTitle: 'Our Mission:',
        missionDesc:
          '1. Optimize end-to-end supply chains with reliable logistics. 2. Empower merchants to scale across Asia and globally. 3. Continuously innovate through WMS technology and data analytics.',
        visionTitle: 'Our Vision:',
        visionDesc:
          'Pioneering intelligent logistics connecting regional commerce with Asian and worldwide markets, recognized as the premier strategic partner for cross-border expansion.',
        milestones: [
          {
            year: 'Year 2021',
            market: 'BRAZIL (SOUTH AMERICA)',
            desc: 'Established warehousing operations in São Paulo and launched merchant stores on Mercado Libre.',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/new7.png',
          },
          {
            year: '02 / 2022',
            market: 'MYANMAR',
            desc: 'Expanded into Myanmar, opening an operational hub at Star City, Thanlyin, Yangon.',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/myanmar.jpg',
          },
          {
            year: '01 / 06 / 2023',
            market: 'MALAYSIA',
            desc: 'Expanded into Malaysia with a strategic fulfillment center in Johor Bahru.',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/new9.png',
          },
          {
            year: '03 / 2024',
            market: 'CHINA (SHENZHEN)',
            desc: 'Formed strategic freight alliance with Qicheng Yuntong Logistics in Shenzhen.',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/new8.png',
          },
          {
            year: '09 / 2024',
            market: 'INDONESIA',
            desc: 'Established local warehouse network and native Bahasa Telesales in Indonesia.',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/new6.png',
          },
          {
            year: '10 / 2024',
            market: 'THAILAND & CAMBODIA',
            desc: 'Scaled Bangkok operations with 2 hubs (Bangchak & BangNa) and opened Cambodia trade lines.',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/new10.png',
          },
          {
            year: '01 / 12 / 2024',
            market: 'SOUTH ASIA (PAKISTAN & BANGLADESH)',
            desc: 'Expanded into South Asia with local offices in Lahore (Pakistan) and Dhaka (Bangladesh).',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/bangladesh.jpg',
          },
        ],
      },
      culture: {
        subtitle: '(Culture & Values)',
        title: '5 Core Values Defining IFG Culture',
        heading: 'Vision & 5 Core Values',
        visionLead:
          'IFG pioneers an intelligent cross-border warehousing, logistics, and fulfillment ecosystem, connecting premier products with Asian markets and scaling globally. Across 6+ local warehouse hubs, we turn complex cross-border supply chains into a durable competitive advantage.',
        visionSub:
          'Our vision is to remove operational friction through a single real-time WMS/OMS platform—where inbound stock, live inventory, native telesales, dispatch, returns, and twice-weekly Wednesday & Friday COD payouts stay transparent, accurate, and ready to scale on demand.',
        valPrefix: 'VALUE',
        chips: ['1. Client-First', '2. Security', '3. Innovation', '4. Integrity', '5. Accountability'],
        values: [
          {
            num: '01',
            name: 'Customer-Centric First',
            text: 'We prioritize our clients in every decision, listening deeply to deliver outstanding experiences.',
          },
          {
            num: '02',
            name: 'Absolute Safety & Security',
            text: 'Safeguarding goods and partner data with rigorous security standards and advanced IT safeguards.',
          },
          {
            num: '03',
            name: 'Digital Innovation',
            text: 'Continuously modernizing operations through WMS software, analytics, and operational streamlining.',
          },
          {
            num: '04',
            name: 'Integrity & Due Diligence',
            text: 'Operating with unwavering transparency, precision accounting, and careful quality inspections.',
          },
          {
            num: '05',
            name: 'Accountability & Reliability',
            text: 'Honoring every contractual commitment; partner confidence is our most cherished asset.',
          },
        ],
      },
      testimonials: {
        subtitle: '(Testimonials)',
        title: 'Growth Milestones Shared by Trusted Partners',
        satStat: '99%',
        satLabel: 'On-Time Fulfillment SLA',
        clientCount: '500+',
        clientLabel: 'Active Cross-Border Sellers',
        cases: [
          {
            author: 'Mr. Hoang',
            role: 'FOUNDER BABY',
            avatar: '/assets/06-khach-hang-va-dieu-khoan/nam1.png',
            quote:
              'Partnering with IFG across Thailand, Malaysia, and Philippines has transformed our brand expansion. Clear SOPs, rapid parcel turnaround, and reliable cash return.',
          },
          {
            author: 'Mrs. Nguyen Huong',
            role: 'CEO & FOUNDER PH4M VIETNAM',
            avatar: '/assets/06-khach-hang-va-dieu-khoan/nu.png',
            quote:
              'Venturing into regional markets was daunting until we teamed up with IFG. Highly responsive operations and complete peace of mind on overseas logistics.',
          },
          {
            author: 'Mr. Van Quan',
            role: 'CEO XDP',
            avatar: '/assets/06-khach-hang-va-dieu-khoan/nam2.png',
            quote:
              'Native telesales quality is top-tier. Conversion rates jumped significantly thanks to swift customer follow-ups and prompt shipment tagging.',
          },
          {
            author: 'Mr. Cuong',
            role: 'CEO & FOUNDER M.O.S',
            avatar: '/assets/06-khach-hang-va-dieu-khoan/nam5.png',
            quote:
              'We scaled sales by 30% while maximizing margins through IFG’s structured call-tagging and real-time order analytics.',
          },
          {
            author: 'Mr. Manh',
            role: 'FOUNDER Lysilk',
            avatar: '/assets/06-khach-hang-va-dieu-khoan/nam4.png',
            quote:
              'IFG lifts the entire burden of data processing and warehousing so we can dedicate 100% of our energy to marketing and brand growth.',
          },
        ],
        generalQuotes: [
          'Partnering with IFG Fulfillment brought us far greater business velocity than imagined.',
          'To win in Asian e-commerce, IFG is the indispensable bridge partner.',
          'Sourcing high-quality goods and managing cross-border logistics is now effortless with IFG.',
        ],
      },
      faq: {
        subtitle: '(FAQ)',
        title: 'Everything You Need to Know, Answered Here',
        leftCardTitle: 'Didn’t find your question?',
        leftCardDesc: 'Our B2B team is available 24/7 to provide rate sheets and custom logistics consultations.',
        leftCardBtn: 'Contact Support',
        items: [
          {
            q: 'Does IFG require a minimum order quantity (MOQ)?',
            a: 'No MOQ required. You can start with a single test order and scale freely to thousands per day.',
          },
          {
            q: 'What is IFG’s COD settlement schedule?',
            a: 'We reconcile and wire COD funds twice weekly every Wednesday and Friday directly to bank accounts.',
          },
          {
            q: 'How long is the complimentary storage window?',
            a: 'All inventory enjoys 30 days of free warehousing upon inbound at our regional A-Warehouse hubs.',
          },
          {
            q: 'What services does the native Telesales team provide?',
            a: '100% native local speakers verify orders, upsell bundles, correct difficult delivery addresses, and manage return prevention.',
          },
          {
            q: 'Which countries does IFG operate in?',
            a: 'Vietnam, Thailand, Malaysia, Indonesia, Cambodia, Myanmar, Pakistan, Bangladesh, China, and Brazil.',
          },
          {
            q: 'How are shipments insured against loss?',
            a: 'Comprehensive cargo insurance with 100% value compensation for any warehouse loss under contractual SLA.',
          },
        ],
      },
      network: {
        subtitle: '(Global Network)',
        title: 'International Head Office & Local Warehouse Network',
        hubs: [
          {
            country: 'VIETNAM (GLOBAL HQ)',
            flag: '🇻🇳',
            address: 'B9-23 Geleximco B, Le Trong Tan St, Duong Noi, Ha Dong, Hanoi, Vietnam',
            role: 'Global strategic command, financial governance, IT innovation, and export hub.',
          },
          {
            country: 'THAILAND (HUB 1 - BANGCHAK)',
            flag: '🇹🇭',
            address: '4 Soi Wachiratham 36, Bangchak, Khet Phra Khanong, Bangkok, Thailand',
            role: 'Central Bangkok fulfillment center with 24h metro delivery via Flash & J&T Express.',
          },
          {
            country: 'THAILAND (HUB 2 - BANGNA)',
            flag: '🇹🇭',
            address: 'Udomsuk Soi 50 Yak 7, BangNa, BangNa, Bangkok 10260, Thailand',
            role: 'High-volume automated sorting, packaging, and regional e-commerce consolidation.',
          },
          {
            country: 'MYANMAR (YANGON)',
            flag: '🇲🇲',
            address: 'Star City Urban Complex, Thanlyin, Yangon, Myanmar',
            role: 'Exclusive Royal Express line-haul integration covering all townships across Myanmar.',
          },
          {
            country: 'MALAYSIA (JOHOR BAHRU)',
            flag: '🇲🇾',
            address: 'Johor Bahru, Malaysia',
            role: 'Strategic southern hub delivering West & East Malaysia seamlessly via Ninja Van & Flash.',
          },
          {
            country: 'PAKISTAN (LAHORE)',
            flag: '🇵🇰',
            address: 'Eden Value, Lahore, Pakistan',
            role: 'South Asian gateway with native Urdu telesales and localized cash-on-delivery channels.',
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
          { label: '01. 本土海外仓一件代发', href: '/dich-vu/fulfillment' },
          { label: '02. 跨境干线与尾程物流', href: '/dich-vu/van-chuyen' },
          { label: '03. 电商供应链与包材集采', href: '/dich-vu/nguyen-lieu-ecom' },
        ],
      },
      hero: {
        title: '探索 IFG 全球跨境履约与发展征程',
        desc: '逾8年深耕跨国智能仓储、多边物流网络与周三周五固定COD极速对账回款。',
        cta: '探索发展历程',
      },
      ourStory: {
        subtitle: '(IFG 故事)',
        title: 'Infinity Fulfillment Global 始于连接国际贸易的初心',
        leadText:
          '在 IFG，我们坚信跨境电商物流不仅是包裹运输，更是赋能商家出海、消除语言与关税障碍、守护资金链安全的重要桥梁。',
        bodyText:
          'IFG 提供一站式全流程协同系统，实现订单、库存、退换与货款的实时管理。依托8年跨平台实操积淀与超10年金融风控治理经验。',
        stats: [
          { num: '8+', label: '年跨境电商实战经验' },
          { num: '10+', label: '年金融与银行风控管理' },
          { num: '0 MOQ', label: '零起订量 自由测品' },
          { num: '2x', label: '每周固定周三周五回款' },
        ],
      },
      video: {
        badge: 'IFG 全球 A 级智能仓储体系',
        title: '国际化标准化仓储管理与本土打包作业实录',
        ctaPlay: '点击观看仓储实景视频',
      },
      whyChoose: {
        subtitle: '(选择 IFG)',
        title: '三大核心承诺 构筑 IFG 独特优势',
        card1: {
          num: '(01)',
          title: '严密安全与信誉保障',
          desc: '以客户信任为基石，严格履行保密承诺，全方位守护合作伙伴的商业机密与货源数据。',
        },
        card2: {
          num: '(02)',
          title: '履约可靠与全程风控',
          desc: '严格遵循合同条款，前置化规避跨境合规风险，每周三与周五准时高效对账结款。',
        },
        card3: {
          num: '(03)',
          title: '本土运营与创新赋能',
          desc: '本土母语团队深入理解目标国文化习惯，辅以总部全局战略与标准化 SOP 深度赋能。',
        },
      },
      journey: {
        subtitle: '(征程与愿景)',
        title: '迈向全球的战略愿景与发展里程碑',
        missionTitle: '企业使命 (Mission):',
        missionDesc:
          '1. 全面优化供应链，提供透明高效的国际履约。 2. 陪伴商家拓展东南亚与南亚新高地。 3. 持续数字创新，提高妥投成功率。',
        visionTitle: '企业愿景 (Vision):',
        visionDesc:
          '构建智能跨境生态，连接优质国货与亚洲及全球市场，成为最具信赖的跨境履约与供应链战略伙伴。',
        milestones: [
          {
            year: '2021 年',
            market: '巴西 (南美洲)',
            desc: '管理团队前往圣保罗设立海外仓，并协助卖家入驻拉美第一电商平台 Mercado Libre。',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/new7.png',
          },
          {
            year: '02 / 2022',
            market: '缅甸',
            desc: '正式开拓缅甸市场，在仰光 Star City 建立智能仓储中枢。',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/myanmar.jpg',
          },
          {
            year: '01 / 06 / 2023',
            market: '马来西亚',
            desc: '进军马来西亚，在柔佛新山（Johor Bahru）设立现代化大型分拨仓。',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/new9.png',
          },
          {
            year: '03 / 2024',
            market: '中国 (深圳)',
            desc: '与深圳启诚运通货运代理有限公司建立跨境专线战略合作。',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/new8.png',
          },
          {
            year: '09 / 2024',
            market: '印度尼西亚',
            desc: '设立印尼本地仓储设施并组建印尼语母语客服与电销团队。',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/new6.png',
          },
          {
            year: '10 / 2024',
            market: '泰国与柬埔寨',
            desc: '全面扩建泰国曼谷双仓（Bangchak 与 BangNa），并拓展柬埔寨直达专线。',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/new10.png',
          },
          {
            year: '01 / 12 / 2024',
            market: '南亚 (巴基斯坦与孟加拉国)',
            desc: '挺进南亚新兴市场，在巴基斯坦拉合尔及孟加拉国达卡布局仓储枢纽。',
            img: '/assets/04-about-us-van-hoa-va-cot-moc/bangladesh.jpg',
          },
        ],
      },
      culture: {
        subtitle: '(企业文化)',
        title: '塑造 IFG 精神的五大核心价值观',
        heading: '战略愿景与五大核心价值观',
        visionLead:
          'IFG 致力于打造智能化跨境物流与本土海外仓生态体系，连接优质商品与亚洲各大市场并迈向全球。依托多国自营海外仓网络，我们将复杂的跨境供应链转化为卖家持久的竞争优势。',
        visionSub:
          '我们的愿景是通过统一的实时 WMS/OMS 数据平台消除一切运营壁垒——让入库质检、实时库存、本土审单、尾程派送及每周三与周五固定 COD 对账回款全程透明、精准且随时弹性扩容。',
        valPrefix: '核心价值',
        chips: ['1. 客户至上', '2. 安全保密', '3. 技术创新', '4. 正直审慎', '5. 责任担当'],
        values: [
          {
            num: '01',
            name: '以客户为中心',
            text: '始终将客户需求置于首位，倾听关切，提供卓越的一站式服务与超预期体验。',
          },
          {
            num: '02',
            name: '安全与绝对保密',
            text: '以高标准物理防护与数字加密技术，全方位保障货物安全与商户数据机密。',
          },
          {
            num: '03',
            name: '创新与技术驱动',
            text: '持续迭代自主 WMS 仓储管理系统与大数据分析模型，为运营降本增效。',
          },
          {
            num: '04',
            name: '正直与严谨审慎',
            text: '秉持透明正直原则，每一笔账目清晰核对，每一道质检严格把关。',
          },
          {
            num: '05',
            name: '担当与值得托付',
            text: '一诺千金，全力践行契约承诺，合作伙伴的信赖是 IFG 最宝贵的资产。',
          },
        ],
      },
      testimonials: {
        subtitle: '(伙伴心声)',
        title: '见证跨境卖家与战略伙伴的卓越跃迁',
        satStat: '99%',
        satLabel: '准时履约 SLA 履约率',
        clientCount: '500+',
        clientLabel: '出海战略合作品牌商',
        cases: [
          {
            author: 'Mr. Hoang',
            role: 'BABY 创始人',
            avatar: '/assets/06-khach-hang-va-dieu-khoan/nam1.png',
            quote:
              '我们在泰国、马来和菲律宾与 IFG 合作多年，业务迎来飞跃。标准化流程与极速尾程派送让我们在目标市场口碑领先！',
          },
          {
            author: 'Mrs. Nguyen Huong',
            role: 'PH4M 越南 CEO & 创始人',
            avatar: '/assets/06-khach-hang-va-dieu-khoan/nu.png',
            quote:
              '初次涉足海外本有诸多顾虑，IFG 团队的专业度远超预期，让我们免去海外仓配后顾之忧，专注于营销拓展。',
          },
          {
            author: 'Mr. Van Quan',
            role: 'XDP 首席执行官',
            avatar: '/assets/06-khach-hang-va-dieu-khoan/nam2.png',
            quote:
              'IFG 本土母语电销团队表现抢眼，信息即时通报，促使我们出海订单转化率与签收率实现质的飞跃。',
          },
          {
            author: 'Mr. Cuong',
            role: 'M.O.S 创始人',
            avatar: '/assets/06-khach-hang-va-dieu-khoan/nam5.png',
            quote:
              '依托 IFG 提供的大数据通话标签与退单原因深度分析，我们营收增长 30% 且净利率显著提升。',
          },
          {
            author: 'Mr. Manh',
            role: 'Lysilk 创始人',
            avatar: '/assets/06-khach-hang-va-dieu-khoan/nam4.png',
            quote:
              'IFG 帮我们打通了从客服打单、海外仓配到本地签收全链路，让我们可以把精力全情投入到产品打磨上。',
          },
        ],
        generalQuotes: [
          '与 IFG 合作所带来的业务赋能远超我们最初的预期。',
          '想要在亚洲新兴市场立足，IFG 是不可或缺的跨境出海同行者。',
          '优质供应链与海外履约不再是难题，IFG 提供了坚实可靠的支撑。',
        ],
      },
      faq: {
        subtitle: '(常见问题)',
        title: '您所关心的所有疑问，在此为您解答',
        leftCardTitle: '未找到您的问题？',
        leftCardDesc: 'IFG 专业顾问团队 24/7 竭诚为您服务，提供定制化跨境物流出海方案与详细报价单。',
        leftCardBtn: '立即咨询顾问',
        items: [
          {
            q: '起步是否有最低发货单量限制 (MOQ)？',
            a: '完全无起订量门槛。从每天1单的初试水到每日数千单的大促爆发，IFG 全程伴随并给予同等高规格服务。',
          },
          {
            q: '海外 COD 回款与结汇对账周期是怎样的？',
            a: '我们实行固定每周三与周五两次极速回款，对账明细清晰可查，直接结算至中国/越南指定银行账户。',
          },
          {
            q: '本土海外仓免仓租期有多长？',
            a: '所有入驻 IFG 泰国、马来、印尼、菲律宾、巴基斯坦等 A 级海外仓的货品，均享有入库首 30 天免费仓储。',
          },
          {
            q: 'IFG 本土母语电销团队具体支持哪些工作？',
            a: '100% 目标国母语坐席负责审单促成、加购升单 (Upsell)、疑难地址校正与防退跟进，显著提升终签率。',
          },
          {
            q: '目前在哪些国家拥有直属仓库与实体运营？',
            a: '已在越南总部、泰国双仓、马来西亚、印度尼西亚、柬埔寨、缅甸、巴基斯坦、孟加拉国、中国深圳与巴西设立实体节点。',
          },
          {
            q: '货物在仓配过程中的保险与赔偿政策？',
            a: '严格遵循合同服务标准，提供全程货损与遗失险保障，若在仓储环节发生丢件，按约定价值 100% 赔付。',
          },
        ],
      },
      network: {
        subtitle: '(全球网络)',
        title: '国际总部与本土实体海外仓网络布局',
        hubs: [
          {
            country: '越南 (全球战略总部)',
            flag: '🇻🇳',
            address: '河内市河东区杨内坊黎仲迅路 Gleximco B 区 B9-23',
            role: '全球调度指挥中枢、金融结算、数智系统研发与第一出海集运总仓。',
          },
          {
            country: '泰国 (曼谷一仓 - Bangchak)',
            flag: '🇹🇭',
            address: '4 Soi Wachiratham 36, Bangchak, Khet Phra Khanong, Bangkok, Thailand',
            role: '曼谷市区核心仓，无缝联通 Flash Express 与 J&T Express 实现 24h 极速配送。',
          },
          {
            country: '泰国 (曼谷二仓 - BangNa)',
            flag: '🇹🇭',
            address: 'Udomsuk Soi 50 Yak 7, BangNa, BangNa, Bangkok 10260, Thailand',
            role: '大宗电商货物中转基地，配备自动化扫码流水线与恒温存贮专区。',
          },
          {
            country: '缅甸 (仰光星城仓)',
            flag: '🇲🇲',
            address: 'KĐT Star City, Thanlyin, Yangon, Myanmar',
            role: '独家深度集成缅甸第一快递 Royal Express，覆盖全国各主要镇区。',
          },
          {
            country: '马来西亚 (柔佛新山仓)',
            flag: '🇲🇾',
            address: 'Johor Bahru, Malaysia',
            role: '马新陆运枢纽节点，一仓通发西马各州及东马沙巴砂拉越。',
          },
          {
            country: '巴基斯坦 (拉合尔仓)',
            flag: '🇵🇰',
            address: 'Eden Value, Lahore, Pakistan',
            role: '南亚战略要塞，配备专业乌尔都语坐席与本土化 COD 收付款闭环。',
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
  };

  const c = copy[lang] || copy.vi;

  const uiMeta = {
    vi: {
      storyCaption: 'Tập thể ban lãnh đạo & đội ngũ vận hành IFG Việt Nam',
      missionKicker: '(Sứ Mệnh)',
      missionTitle: 'Sứ Mệnh Của IFG',
      missionPhotoTag: 'Cửa khẩu Quốc tế Lào Cai · Hành trình xuyên biên giới',
      partnersKicker: '(Đối Tác Chiến Lược)',
      partnersTitle: 'Đối Tác Đồng Hành Cùng IFG',
      missionPillars: [
        'Tối ưu hóa chuỗi cung ứng, cung cấp dịch vụ logistics toàn diện, hiệu quả và đáng tin cậy.',
        'Đồng hành cùng doanh nghiệp Việt Nam, mở rộng cơ hội kinh doanh, chinh phục thị trường Châu Á và vươn ra thế giới.',
        'Không ngừng đổi mới, ứng dụng công nghệ tiên tiến, nâng cao chất lượng dịch vụ.',
      ],
      milestonesKicker: 'Hành trình mở rộng đa quốc gia · 7 cột mốc',
      milestonesTitle: 'Những Cột Mốc Đáng Nhớ',
      milestonesLead:
        'Từ bước chân đầu tiên tại Nam Mỹ năm 2021 đến mạng lưới kho vận xuyên biên giới phủ khắp Đông Nam Á, Trung Quốc và Nam Á — mỗi cột mốc là một dấu ấn thực chiến của IFG.',
      milestoneStepPrefix: 'MỐC',
      milestoneMeta: [
        { short: 'Brazil', tags: ['São Paulo', 'Mercado Libre', 'Kho bản địa'], foot: 'MỐC 01 · KHỞI ĐẦU NAM MỸ' },
        { short: 'Myanmar', tags: ['Yangon', 'Star City', 'Royal Express'], foot: 'MỐC 02 · MỞ RỘNG ĐÔNG NAM Á' },
        { short: 'Malaysia', tags: ['Johor Bahru', 'Kho thông minh', 'Tây & Đông Mã'], foot: 'MỐC 03 · TRUNG TÂM MIỀN NAM MALAYSIA' },
        { short: 'Trung Quốc', tags: ['Thâm Quyến', 'Qicheng Yuntong', 'Vận tải quốc tế'], foot: 'MỐC 04 · ĐỐI TÁC CHIẾN LƯỢC THÂM QUYẾN' },
        { short: 'Indonesia', tags: ['Kho bản địa', 'Telesales bản xứ', 'Đa nền tảng'], foot: 'MỐC 05 · THIẾT LẬP HẠ TẦNG INDONESIA' },
        { short: 'Thái Lan & CPC', tags: ['Bangkok ×2', 'Bangchak & BangNa', 'Campuchia'], foot: 'MỐC 06 · CỤM KHO KÉP BANGKOK & CAMPUCHIA' },
        { short: 'Nam Á', tags: ['Lahore · Pakistan', 'Dhaka · Bangladesh', 'Telesales Urdu'], foot: 'MỐC 07 · VƯƠN TẦM THỊ TRƯỜNG NAM Á' },
      ],
      networkSummary: '6 Trung tâm vận hành chiến lược tại Việt Nam, Thái Lan, Myanmar, Malaysia & Pakistan',
      hotlineLabel: 'Hotline / Zalo 24/7: 0977.587.736',
      railLabels: [
        'Mở đầu · Về IFG',
        'Câu chuyện IFG',
        'Vận hành thực tế',
        '3 Cam kết vàng',
        'Sứ mệnh IFG',
        '7 Cột mốc đáng nhớ',
        '5 Giá trị cốt lõi',
        'Đối tác đồng hành',
        'Câu hỏi thường gặp',
        'Mạng lưới kho vận',
        'Liên hệ báo giá',
      ],
    },
    en: {
      storyCaption: 'IFG Vietnam leadership and cross-border operations team',
      missionKicker: '(Our Mission)',
      missionTitle: 'IFG Mission',
      missionPhotoTag: 'Lao Cai International Border Gate · Cross-Border Expansion',
      partnersKicker: '(Strategic Partners)',
      partnersTitle: 'Logistics & Ecosystem Partners',
      missionPillars: [
        'Optimize end-to-end supply chains with comprehensive, efficient, and reliable logistics.',
        'Empower Vietnamese enterprises to expand across Asia and scale onto the global stage.',
        'Continuously innovate through WMS technology and analytics to elevate service quality.',
      ],
      milestonesKicker: 'Cross-border expansion corridor · 7 milestones',
      milestonesTitle: 'Strategic Milestones That Defined IFG',
      milestonesLead:
        'From our first international warehouse in São Paulo in 2021 to a unified fulfillment corridor spanning Southeast Asia, Shenzhen, and South Asia.',
      milestoneStepPrefix: 'STEP',
      milestoneMeta: [
        { short: 'Brazil', tags: ['São Paulo', 'Mercado Libre', 'Local Hub'], foot: 'MILESTONE 01 · SOUTH AMERICA LAUNCH' },
        { short: 'Myanmar', tags: ['Yangon', 'Star City', 'Royal Express'], foot: 'MILESTONE 02 · MYANMAR OPERATIONS HUB' },
        { short: 'Malaysia', tags: ['Johor Bahru', 'Smart Fulfillment', 'East & West MY'], foot: 'MILESTONE 03 · SOUTHERN MALAYSIA GATEWAY' },
        { short: 'China', tags: ['Shenzhen', 'Qicheng Yuntong', 'Freight Line'], foot: 'MILESTONE 04 · SHENZHEN FREIGHT ALLIANCE' },
        { short: 'Indonesia', tags: ['Local Warehouse', 'Native Telesales', 'Omnichannel'], foot: 'MILESTONE 05 · INDONESIA NETWORK' },
        { short: 'Thailand & KH', tags: ['Bangkok ×2', 'Bangchak & BangNa', 'Cambodia'], foot: 'MILESTONE 06 · DUAL BANGKOK HUBS & CAMBODIA' },
        { short: 'South Asia', tags: ['Lahore · PK', 'Dhaka · BD', 'Urdu Telesales'], foot: 'MILESTONE 07 · SOUTH ASIA EXPANSION' },
      ],
      networkSummary: '6 strategic operational hubs across Vietnam, Thailand, Myanmar, Malaysia & Pakistan',
      hotlineLabel: '24/7 Hotline / Zalo: 0977.587.736',
      railLabels: [
        'Overview · About IFG',
        'Our Story',
        'Live Operations',
        '3 Core Commitments',
        'Our Mission',
        '7 Milestones',
        '5 Core Values',
        'Strategic Partners',
        'FAQ',
        'Global Network',
        'Get a Quote',
      ],
    },
    zh: {
      storyCaption: 'IFG 越南总部管理层与跨境履约运营团队',
      missionKicker: '(企业使命)',
      missionTitle: 'IFG 企业使命',
      missionPhotoTag: '老街国际口岸 · 跨境出海征程',
      partnersKicker: '(战略合作伙伴)',
      partnersTitle: '携手同行的全球物流伙伴',
      missionPillars: [
        '全面优化跨境供应链，提供透明、高效、值得信赖的一站式履约服务。',
        '陪伴品牌与卖家深耕东南亚与南亚市场，拓展全球化增长新空间。',
        '持续投入数智仓储与数据分析创新，全面提升妥投与服务标准。',
      ],
      milestonesKicker: '全球海外仓拓展走廊 · 七大里程碑',
      milestonesTitle: '发展征程与七大战略里程碑',
      milestonesLead:
        '从 2021 年巴西圣保罗首座海外仓起步，逐步构建起覆盖东南亚、中国深圳与南亚新兴市场的跨国智慧履约网络。',
      milestoneStepPrefix: '节点',
      milestoneMeta: [
        { short: '巴西', tags: ['圣保罗', 'Mercado Libre', '海外仓'], foot: '里程碑 01 · 南美首站落地' },
        { short: '缅甸', tags: ['仰光', 'Star City', 'Royal Express'], foot: '里程碑 02 · 缅甸核心仓网' },
        { short: '马来西亚', tags: ['柔佛新山', '智能分拨仓', '东西马覆盖'], foot: '里程碑 03 · 马来南部枢纽' },
        { short: '中国深圳', tags: ['启诚运通', '跨境干线', '战略合作'], foot: '里程碑 04 · 深圳专线联盟' },
        { short: '印度尼西亚', tags: ['本地仓储', '母语电销', '全渠道'], foot: '里程碑 05 · 印尼本土化运营' },
        { short: '泰国与柬埔寨', tags: ['曼谷双仓', 'Bangchak/BangNa', '柬埔寨'], foot: '里程碑 06 · 曼谷双仓与柬埔寨' },
        { short: '南亚市场', tags: ['拉合尔', '达卡', '乌尔都语坐席'], foot: '里程碑 07 · 挺进南亚新高地' },
      ],
      networkSummary: '覆盖越南、泰国、缅甸、马来西亚与巴基斯坦的 6 大核心海外仓枢纽',
      hotlineLabel: '24/7 热线 / Zalo：0977.587.736',
      railLabels: [
        '关于 IFG',
        '品牌故事',
        '实景仓储',
        '三大承诺',
        '企业使命',
        '七大里程碑',
        '核心价值观',
        '合作伙伴',
        '常见问题',
        '全球仓网',
        '获取报价',
      ],
    },
  }[lang] || {
    storyCaption: 'Tập thể ban lãnh đạo & đội ngũ vận hành IFG Việt Nam',
    missionKicker: '(Sứ Mệnh)',
    missionTitle: 'Sứ Mệnh Của IFG',
    missionPhotoTag: 'Cửa khẩu Quốc tế Lào Cai · Hành trình xuyên biên giới',
    partnersKicker: '(Đối Tác Chiến Lược)',
    partnersTitle: 'Đối Tác Đồng Hành Cùng IFG',
    missionPillars: [
      'Tối ưu hóa chuỗi cung ứng, cung cấp dịch vụ logistics toàn diện, hiệu quả và đáng tin cậy.',
      'Đồng hành cùng doanh nghiệp Việt Nam, mở rộng cơ hội kinh doanh, chinh phục thị trường Châu Á và vươn ra thế giới.',
      'Không ngừng đổi mới, ứng dụng công nghệ tiên tiến, nâng cao chất lượng dịch vụ.',
    ],
    milestonesKicker: 'Hành trình mở rộng đa quốc gia · 7 cột mốc',
    milestonesTitle: 'Những Cột Mốc Đáng Nhớ',
    milestonesLead:
      'Từ bước chân đầu tiên tại Nam Mỹ năm 2021 đến mạng lưới kho vận xuyên biên giới phủ khắp Đông Nam Á, Trung Quốc và Nam Á — mỗi cột mốc là một dấu ấn thực chiến của IFG.',
    milestoneStepPrefix: 'MỐC',
    milestoneMeta: [
      { short: 'Brazil', tags: ['São Paulo', 'Mercado Libre', 'Kho bản địa'], foot: 'MỐC 01 · KHỞI ĐẦU NAM MỸ' },
      { short: 'Myanmar', tags: ['Yangon', 'Star City', 'Royal Express'], foot: 'MỐC 02 · MỞ RỘNG ĐÔNG NAM Á' },
      { short: 'Malaysia', tags: ['Johor Bahru', 'Kho thông minh', 'Tây & Đông Mã'], foot: 'MỐC 03 · TRUNG TÂM MIỀN NAM MALAYSIA' },
      { short: 'Trung Quốc', tags: ['Thâm Quyến', 'Qicheng Yuntong', 'Vận tải quốc tế'], foot: 'MỐC 04 · ĐỐI TÁC CHIẾN LƯỢC THÂM QUYẾN' },
      { short: 'Indonesia', tags: ['Kho bản địa', 'Telesales bản xứ', 'Đa nền tảng'], foot: 'MỐC 05 · THIẾT LẬP HẠ TẦNG INDONESIA' },
      { short: 'Thái Lan & CPC', tags: ['Bangkok ×2', 'Bangchak & BangNa', 'Campuchia'], foot: 'MỐC 06 · CỤM KHO KÉP BANGKOK & CAMPUCHIA' },
      { short: 'Nam Á', tags: ['Lahore · Pakistan', 'Dhaka · Bangladesh', 'Telesales Urdu'], foot: 'MỐC 07 · VƯƠN TẦM THỊ TRƯỜNG NAM Á' },
    ],
    networkSummary: '6 Trung tâm vận hành chiến lược tại Việt Nam, Thái Lan, Myanmar, Malaysia & Pakistan',
    hotlineLabel: 'Hotline / Zalo 24/7: 0977.587.736',
    railLabels: [
      'Mở đầu · Về IFG',
      'Câu chuyện IFG',
      'Vận hành thực tế',
      '3 Cam kết vàng',
      'Sứ mệnh IFG',
      '7 Cột mốc đáng nhớ',
      '5 Giá trị cốt lõi',
      'Đối tác đồng hành',
      'Câu hỏi thường gặp',
      'Mạng lưới kho vận',
      'Liên hệ báo giá',
    ],
  };

  const handlePillarSpotlight = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${Math.round(e.clientX - rect.left)}px`);
    e.currentTarget.style.setProperty('--my', `${Math.round(e.clientY - rect.top)}px`);
  };

  // Lateral Corridor Pan Engine for Slide 6 (#our-journey) — exact ladipage pan mechanics adapted to 7 IFG milestones
  useEffect(() => {
    const actEl = panActRef.current;
    const stageEl = panStageRef.current;
    const railEl = panRailRef.current;
    if (!actEl || !stageEl || !railEl) return;

    const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fineMQ = window.matchMedia('(hover: hover) and (pointer: fine)');
    const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);

    const updatePan = () => {
      const reduce = reduceMQ.matches;
      if (reduce) {
        railEl.style.transform = 'none';
        if (panMapRef.current) panMapRef.current.style.transform = 'none';
        panCardRefs.current.forEach((card) => {
          if (!card) return;
          card.style.opacity = '1';
          card.style.transform = 'none';
        });
        return;
      }

      const rect = actEl.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const travel = Math.max(actEl.offsetHeight - window.innerHeight, 1);
      const p = clamp01((window.scrollY - top) / travel);
      actEl.style.setProperty('--sc-p', p.toFixed(4));

      const maxX = Math.max(railEl.scrollWidth - stageEl.clientWidth + 24, 0);
      railEl.style.transform = `translate3d(${(-p * maxX).toFixed(2)}px, 0, 0)`;
      if (panMapRef.current) {
        panMapRef.current.style.transform = `translate3d(${(-p * 84).toFixed(2)}px, 0, 0)`;
      }

      const activeStep =
        p < 0.16 ? 0 : p < 0.30 ? 1 : p < 0.44 ? 2 : p < 0.58 ? 3 : p < 0.72 ? 4 : p < 0.86 ? 5 : 6;

      const total = panCardRefs.current.length || 7;
      panCardRefs.current.forEach((card, idx) => {
        if (!card) return;
        card.classList.toggle('is-active', idx === activeStep);
        const start = Math.max(0, ((idx - 0.5) / total) * 0.78);
        const local = clamp01((p - start) / 0.22);
        card.style.opacity = (0.62 + 0.38 * local).toFixed(3);
      });
    };

    let rafId = 0;
    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updatePan();
      });
    };

    const onResize = () => {
      schedule();
      ScrollTrigger.refresh();
    };

    // Subtle 3D Pointer Tilt (data-sc-tilt="5" mechanic) on desktop fine pointers
    const onPointerMove = (e: PointerEvent) => {
      if (reduceMQ.matches || !fineMQ.matches || e.pointerType !== 'mouse') return;
      const vh = window.innerHeight;
      panCardRefs.current.forEach((card) => {
        if (!card) return;
        const r = card.getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) {
          card.style.transform = 'none';
          return;
        }
        const nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        const inside = Math.abs(nx) < 1.15 && Math.abs(ny) < 1.15;
        if (inside) {
          const rx = Math.max(-1, Math.min(1, ny)) * -4.2;
          const ry = Math.max(-1, Math.min(1, nx)) * 4.2;
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        } else {
          card.style.transform = 'none';
        }
      });
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    updatePan();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [lang]);

  const scrollToSlide = (slideId: string) => {
    const target = document.getElementById(slideId);
    if (!target) return;
    const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReduce ? 'auto' : 'smooth', block: 'start' });
  };

  /* GSAP Presentation-Slide Entrance Choreography + Hero Dimensional Depth */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Always keep right-edge slide dot rail synced with viewport (even on reduced motion)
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
        // SLIDE 1: Minimalist Hero Camera Settle + Title Reveal
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        heroTl
          .fromTo('.about-hero-bg-img', { scale: 1.08 }, { scale: 1, duration: 1.35 })
          .from(
            '.about-hero-title',
            {
              y: 34,
              opacity: 0,
              duration: 0.95,
            },
            0.16
          );

        // Hero Scroll-Linked Dimensional Parallax (background & title move at distinct depth rates)
        gsap.to('.about-hero-bg-plane', {
          yPercent: 10,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '#about-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });

        gsap.to('.about-hero-center', {
          yPercent: -22,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: '#about-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });

        const slideTrigger = (selector: string) => ({
          trigger: selector,
          start: 'top 78%',
          end: 'bottom 8%',
          toggleActions: 'play none none reset',
        });

        // SLIDE 2: Our Story — Curtain Photo Wipe + Right Narrative & KPI Rise
        gsap
          .timeline({ scrollTrigger: slideTrigger('#our-story'), defaults: { ease: 'power3.out' } })
          .from('#our-story .about-slide-header', { y: 26, opacity: 0, duration: 0.65 })
          .fromTo(
            '#our-story .about-story-media',
            { clipPath: 'inset(0 100% 0 0 round 18px)', opacity: 0.2 },
            { clipPath: 'inset(0 0% 0 0 round 18px)', opacity: 1, duration: 0.88 },
            0.12
          )
          .from('#our-story .about-story-lead, #our-story .about-story-copy', { x: 34, opacity: 0, duration: 0.72, stagger: 0.1 }, 0.2)
          .from('#our-story .about-stat-tile', { y: 24, scale: 0.96, opacity: 0, duration: 0.6, stagger: 0.07 }, 0.34);

        // SLIDE 3: Live Warehouse Video — Scale-In Theater Stage
        gsap
          .timeline({ scrollTrigger: slideTrigger('#warehouse-video'), defaults: { ease: 'power3.out' } })
          .from('#warehouse-video .about-video-topbar > *', { y: 24, opacity: 0, duration: 0.65, stagger: 0.1 })
          .from('#warehouse-video .about-video-stage', { scale: 0.94, y: 26, opacity: 0, duration: 0.82 }, 0.14)
          .from('#warehouse-video .about-video-play-btn', { scale: 0.86, opacity: 0, duration: 0.55 }, 0.42);

        // SLIDE 4: Why Choose IFG — Safeer Editorial Header + 3 Staggered Architectural Cards + Image Settle
        gsap
          .timeline({ scrollTrigger: slideTrigger('#why-choose'), defaults: { ease: 'power3.out' } })
          .from('#why-choose .safeer-why-top > *', { y: 26, opacity: 0, duration: 0.72, stagger: 0.1 })
          .from(
            '#why-choose .safeer-why-card',
            { y: 38, opacity: 0, duration: 0.82, stagger: 0.12, clearProps: 'transform,opacity' },
            0.14
          )
          .from(
            '#why-choose .safeer-why-img',
            { scale: 1.08, duration: 1.0, stagger: 0.12, ease: 'power2.out', clearProps: 'transform' },
            0.16
          );

        // SLIDE 5: Dedicated Mission Section — Route Bar + Field Photo Reveal + 3 Spotlight Mission Pillars
        gsap
          .timeline({ scrollTrigger: slideTrigger('#mission'), defaults: { ease: 'power3.out' } })
          .from('#mission .about-slide-header > span, #mission .about-slide-header > h2', {
            y: 26,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
          })
          .from('#mission .about-mv-route-fill', { scaleX: 0, duration: 0.9, ease: 'power2.out' }, 0.14)
          .fromTo(
            '#mission .about-mission-photo-card',
            { clipPath: 'inset(0 100% 0 0 round 22px)', opacity: 0.2 },
            { clipPath: 'inset(0 0% 0 0 round 22px)', opacity: 1, duration: 0.85 },
            0.18
          )
          .from(
            '#mission .about-mission-pillar',
            { x: 56, opacity: 0, duration: 0.66, stagger: 0.12, clearProps: 'transform,opacity' },
            0.22
          );

        // SLIDE 6: 7 Milestones Lateral Corridor — Arrival Reveal on Lead Block
        gsap
          .timeline({ scrollTrigger: slideTrigger('#our-journey'), defaults: { ease: 'power3.out' } })
          .from('#our-journey .ifg-rail-lead > *', { y: 24, opacity: 0, duration: 0.65, stagger: 0.08 });

        // SLIDE 7: 5 Core Values — Left Elevated Vision Panel + Right 5 Cards Gliding In From Right
        gsap
          .timeline({ scrollTrigger: slideTrigger('#van-hoa'), defaults: { ease: 'power3.out' } })
          .from('#van-hoa .ifg-values-vision-panel', { y: 24, opacity: 0, duration: 0.72 })
          .from(
            '#van-hoa .ifg-val-card',
            {
              x: 92,
              opacity: 0,
              duration: 0.72,
              stagger: 0.11,
              clearProps: 'transform,opacity',
            },
            0.14
          );

        // SLIDE 8: Infinite Horizontal Partner Marquee Banner — Subtle Header Reveal
        gsap
          .timeline({ scrollTrigger: slideTrigger('#partners'), defaults: { ease: 'power3.out' } })
          .from('#partners .ifg-partners-header > *', { y: 20, opacity: 0, duration: 0.6, stagger: 0.08 })
          .from('#partners .ifg-partner-marquee', { opacity: 0, y: 18, duration: 0.7 }, 0.16);

        // SLIDE 8: FAQ — Support Left + 6 Rows Sequential Cascade
        gsap
          .timeline({ scrollTrigger: slideTrigger('#faq'), defaults: { ease: 'power3.out' } })
          .from('#faq .about-slide-header', { y: 24, opacity: 0, duration: 0.6 })
          .from('#faq .about-faq-card', { x: -36, opacity: 0, duration: 0.78 }, 0.14)
          .from('#faq .about-faq-item', { y: 20, opacity: 0, duration: 0.55, stagger: 0.055 }, 0.18);

        // SLIDE 9: Global Network — 3x2 Hub Matrix Wave
        gsap
          .timeline({ scrollTrigger: slideTrigger('#explore-markets'), defaults: { ease: 'power3.out' } })
          .from('#explore-markets .about-slide-header', { y: 24, opacity: 0, duration: 0.6 })
          .from('#explore-markets .about-hub-card', { y: 30, scale: 0.96, opacity: 0, duration: 0.65, stagger: 0.065 }, 0.14);

        // SLIDE 10: Executive Footer Close
        gsap
          .timeline({ scrollTrigger: slideTrigger('#footer-quote'), defaults: { ease: 'power3.out' } })
          .from('#footer-quote .footer_top-left', { x: -30, opacity: 0, duration: 0.72 })
          .from('#footer-quote .footer_top-right', { x: 30, opacity: 0, duration: 0.72 }, 0.08)
          .from('#footer-quote .footer_bottom, #footer-quote .footer_logo-text', { y: 24, opacity: 0, duration: 0.7, stagger: 0.1 }, 0.22);

        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => ScrollTrigger.refresh());
        }
      });
    },
    { scope: rootRef, dependencies: [lang] }
  );

  return (
    <div ref={rootRef} className="safeer-home-root about-ifg-page">
      {/* Right-Edge Presentation Slide Dot Rail (Desktop) */}
      <nav className="about-slide-rail" aria-label="Slide navigation">
        {SLIDE_IDS.map((id, idx) => (
          <button
            key={id}
            type="button"
            ref={(el) => {
              railDotRefs.current[idx] = el;
            }}
            className={`about-rail-dot${idx === 0 ? ' is-active' : ''}`}
            aria-label={uiMeta.railLabels[idx]}
            aria-current={idx === 0 ? 'true' : 'false'}
            onClick={() => scrollToSlide(id)}
          >
            <span className="about-rail-tooltip">{uiMeta.railLabels[idx]}</span>
          </button>
        ))}
      </nav>

      <div className="page-wrapper">
        <div className="main-wrapper">
          {/* =====================================================================
              TOP OVERLAID NAVBAR (SAFEER STYLE — UNIFIED ACROSS SITE)
          ===================================================================== */}
          <SafeerNavbar />

          {/* =====================================================================
              SLIDE 1: FULL-VIEWPORT MINIMALIST DOCUMENTARY HERO (TITLE ONLY)
          ===================================================================== */}
          <section id="about-hero" className="about-hero-slide" aria-label={c.hero.title}>
            {/* Layer 0: Bright Clear-Daylight Minimalist Logistics Terminal Photograph */}
            <div className="about-hero-bg-plane" aria-hidden="true">
              <img
                src="/assets/04-about-us-van-hoa-va-cot-moc/about-hero-ifg-daylight.jpg"
                alt="Trung tâm kho vận và logistics quốc tế IFG Fulfillment Global"
                className="about-hero-bg-img"
                loading="eager"
              />
            </div>

            {/* Layer 1: Light Sky-Matched Top Readability Scrim (Zero Darkening on Building) */}
            <div className="about-hero-scrim" aria-hidden="true" />

            {/* Layer 2: Sole Monumental Hero Title anchored in open sky negative space */}
            <div className="about-hero-inner">
              <div className="about-hero-center">
                <h1 className="about-hero-title">{c.hero.title}</h1>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SLIDE 2: OUR STORY (1 WINDOW VIEW — SPLIT PHOTO + NARRATIVE + KPI)
          ===================================================================== */}
          <section id="our-story" className="about-slide about-slide--light">
            <div className="about-slide-inner">
              <div className="about-slide-header">
                <span className="about-kicker">{c.ourStory.subtitle}</span>
                <h2 className="about-slide-title">{c.ourStory.title}</h2>
              </div>

              <div className="about-story-grid">
                <div className="about-story-media">
                  <img
                    src="/assets/04-about-us-van-hoa-va-cot-moc/su-kien-gala-tap-the-ifg-viet-nam.jpg"
                    alt="Tập thể ban lãnh đạo và cán bộ nhân viên IFG Gala"
                    loading="lazy"
                  />
                  <div className="about-story-caption">{uiMeta.storyCaption}</div>
                </div>

                <div className="about-story-body">
                  <div>
                    <p className="about-story-lead">{c.ourStory.leadText}</p>
                    <p className="about-story-copy">{c.ourStory.bodyText}</p>
                  </div>

                  <div className="about-story-divider" />

                  <div className="about-story-stats">
                    {c.ourStory.stats.map((s, idx) => (
                      <div key={idx} className="about-stat-tile">
                        <div className="about-stat-num">{s.num}</div>
                        <div className="about-stat-lbl">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SLIDE 3: LIVE WAREHOUSE OPERATIONS VIDEO STAGE (1 WINDOW VIEW)
          ===================================================================== */}
          <section id="warehouse-video" className="about-slide about-slide--dark">
            <div className="about-slide-inner">
              <div className="about-video-topbar">
                <h2 className="about-slide-title" style={{ maxWidth: '24ch' }}>
                  {c.video.title}
                </h2>
                <div className="about-video-pill">
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: '#E73F32',
                      display: 'inline-block',
                    }}
                    aria-hidden="true"
                  />
                  <span>{c.video.badge}</span>
                </div>
              </div>

              <div
                onClick={() => setVideoModalOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setVideoModalOpen(true);
                  }
                }}
                className="about-video-stage"
                role="button"
                tabIndex={0}
                aria-label={c.video.ctaPlay}
              >
                <img
                  src="/assets/02-dich-vu-fulfillment-kho-van/van-hanh-dong-goi-kho-quoc-te.jpg"
                  loading="lazy"
                  alt="Quy trình đóng gói và vận hành kho thông minh IFG"
                />
                <div className="about-video-scrim" aria-hidden="true" />

                <div className="about-video-play-btn" aria-hidden="true">
                  <Play size={26} fill="currentColor" style={{ marginLeft: '3px' }} />
                </div>

                <div className="about-video-bottombar">
                  <div className="about-video-cta-label">
                    <span
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: '#E73F32',
                        display: 'inline-block',
                      }}
                      aria-hidden="true"
                    />
                    <span>{c.video.ctaPlay}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SLIDE 4: WHY CHOOSE IFG — SAFEER 3-COLUMN ARCHITECTURAL COMMITMENT CARDS
          ===================================================================== */}
          <section id="why-choose" className="about-slide about-slide--safeer-why" aria-label={c.whyChoose.title}>
            <div className="about-slide-inner">
              {/* Safeer Top Header Row: Left Subtitle + Display Title | Right Pill CTA */}
              <div className="safeer-why-top">
                <div className="safeer-why-heading-wrap">
                  <div className="safeer-why-subtitle">{c.whyChoose.subtitle}</div>
                  <h2 className="safeer-why-title">{c.whyChoose.title}</h2>
                </div>

                <a href="#footer-quote" className="button-primary safeer-why-cta w-inline-block">
                  <div className="button-primary_text-block">
                    <div className="button-primary_text">{c.nav.bookNow}</div>
                  </div>
                  <div className="button-primary_icon-block">
                    <div className="button-primary_icon w-embed">
                      <SafeerDiagonalArrow />
                    </div>
                  </div>
                </a>
              </div>

              {/* Safeer 3-Column Architectural Grid (Light — Obsidian Dark — Light) */}
              <div className="safeer-why-grid">
                {[
                  {
                    card: c.whyChoose.card1,
                    img: '/assets/02-dich-vu-fulfillment-kho-van/doi-ngu-nhan-su-kho-ban-dia-ifg.jpg',
                    alt: 'Đội ngũ nhân sự kho bản địa IFG',
                    pos: 'center 22%',
                    dark: false,
                    spec:
                      lang === 'en'
                        ? { label: 'Security Standard', val: '100% NDA Protected' }
                        : lang === 'zh'
                        ? { label: '保密合规标准', val: '100% 严密保护' }
                        : { label: 'Tiêu chuẩn bảo mật', val: '100% Cam Kết NDA' },
                  },
                  {
                    card: c.whyChoose.card2,
                    img: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/xe-tai-jnt-boc-xep-hang-ifg.jpg',
                    alt: 'Xe tải bốc xếp hàng hóa IFG',
                    pos: 'center 46%',
                    dark: true,
                    spec:
                      lang === 'en'
                        ? { label: 'COD Settlement', val: 'Every Wed & Fri' }
                        : lang === 'zh'
                        ? { label: 'COD 回款周期', val: '每周三 & 周五固定' }
                        : { label: 'Chu kỳ đối soát COD', val: 'Thứ 4 & Thứ 6 Cố Định' },
                  },
                  {
                    card: c.whyChoose.card3,
                    img: '/assets/04-about-us-van-hoa-va-cot-moc/doi-ngu-ban-dia-pakistan-nam-a.jpg',
                    alt: 'Đội ngũ nhân sự bản địa Pakistan Nam Á IFG',
                    pos: 'center 22%',
                    dark: false,
                    spec:
                      lang === 'en'
                        ? { label: 'Local Operations', val: '10+ Native Markets' }
                        : lang === 'zh'
                        ? { label: '本土运营团队', val: '覆盖 10+ 国家节点' }
                        : { label: 'Mạng lưới vận hành', val: 'Nhân Sự Bản Địa 10+ Quốc Gia' },
                  },
                ].map((item, idx) => (
                  <article
                    key={idx}
                    className={`safeer-why-card${item.dark ? ' is-dark' : ''}`}
                  >
                    <div className="safeer-why-card-top">
                      <span className="safeer-why-num">{item.card.num}</span>
                    </div>

                    <div className="safeer-why-media">
                      <img
                        src={item.img}
                        loading="lazy"
                        alt={item.alt}
                        className="safeer-why-img"
                        style={{ objectPosition: item.pos }}
                      />
                    </div>

                    <div className="safeer-why-body">
                      <h3 className="safeer-why-card-title">{item.card.title}</h3>
                      <p className="safeer-why-card-desc">{item.card.desc}</p>
                    </div>

                    <div className="safeer-why-spec">
                      <span className="safeer-why-spec-label">{item.spec.label}</span>
                      <span className="safeer-why-spec-val">{item.spec.val}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* =====================================================================
              SLIDE 5: DEDICATED MISSION SECTION (1 WINDOW VIEW)
          ===================================================================== */}
          <section id="mission" className="about-slide about-slide--light" aria-label={uiMeta.missionTitle}>
            <div className="about-slide-inner">
              <div className="about-slide-header">
                <span className="about-kicker">{uiMeta.missionKicker}</span>
                <h2 className="about-slide-title">{uiMeta.missionTitle}</h2>
                <div className="about-mv-route-bar" aria-hidden="true">
                  <div className="about-mv-route-fill" />
                </div>
              </div>

              <div className="about-mission-stage">
                {/* Left Column: Authentic IFG Field Showcase Photograph */}
                <div className="about-mission-photo-card">
                  <img
                    src="/assets/04-about-us-van-hoa-va-cot-moc/tap-the-ifg-cua-khau-quoc-te-lao-cai.jpg"
                    alt="Tập thể IFG tại Cửa khẩu Quốc tế Lào Cai - Hà Khẩu"
                    loading="lazy"
                  />
                  <div className="about-mission-photo-caption">{uiMeta.missionPhotoTag}</div>
                </div>

                {/* Right Column: 3 Interactive Spotlight Mission Pillars */}
                <div className="about-mission-pillars">
                  {uiMeta.missionPillars.map((pillar, idx) => (
                    <article
                      key={idx}
                      className="about-mission-pillar"
                      onMouseMove={handlePillarSpotlight}
                    >
                      <div className="about-mission-pillar-body">
                        <div className="about-mission-pillar-num">0{idx + 1}</div>
                        <p className="about-mission-pillar-text">{pillar}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SLIDE 6: 7 HISTORIC MILESTONES — PINNED LATERAL CORRIDOR RAIL
              (Applies ladipage 6-step fulfillment workflow layout & scroll-pan motion in IFG style)
          ===================================================================== */}
          <section
            id="our-journey"
            ref={panActRef}
            className="ifg-pan-act"
            aria-label={uiMeta.milestonesTitle}
          >
            <div ref={panStageRef} className="ifg-pan-stage">
              {/* Subtle Monochrome Tone-on-Tone World Map Backdrop */}
              <div ref={panMapRef} className="ifg-pan-map-bg" aria-hidden="true">
                <img
                  src="/assets/04-about-us-van-hoa-va-cot-moc/world-map-minimal.png"
                  alt=""
                  className="ifg-pan-map-img"
                  loading="lazy"
                />
              </div>

              {/* Horizontal Scroll-Driven Rail */}
              <div ref={panRailRef} className="ifg-pan-rail">
                {/* Lead Intro Block at Head of Rail */}
                <div className="ifg-rail-lead">
                  <span className="about-kicker">{uiMeta.milestonesKicker}</span>
                  <h2 className="ifg-rail-lead-title">{uiMeta.milestonesTitle}</h2>
                  <p className="ifg-rail-lead-desc">{uiMeta.milestonesLead}</p>
                  <img
                    src="/assets/02-dich-vu-fulfillment-kho-van/doi-ngu-nhan-su-kho-ban-dia-ifg.jpg"
                    alt="Đội ngũ vận hành kho bản địa IFG quốc tế"
                    className="ifg-rail-lead-img"
                    loading="lazy"
                  />
                </div>

                {/* 7 Milestone Cards (Lateral Corridor + Opacity Settle + 3D Pointer Tilt) */}
                {c.journey.milestones.map((m, idx) => {
                  const isFlagship = idx === c.journey.milestones.length - 1;
                  return (
                    <article
                      key={idx}
                      ref={(el) => {
                        panCardRefs.current[idx] = el;
                      }}
                      className={`ifg-ms-card${idx === 0 ? ' is-active' : ''}${isFlagship ? ' ifg-ms-card--flagship' : ''}`}
                    >
                      <div className="ifg-ms-head">
                        <span className="ifg-ms-date">{m.year}</span>
                      </div>

                      <div className="ifg-ms-photo">
                        <img src={m.img} alt={m.market} loading="lazy" />
                      </div>

                      <div className="ifg-ms-body">
                        <h3 className="ifg-ms-title">{m.market}</h3>
                        <p className="ifg-ms-desc">{m.desc}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* =====================================================================
              SLIDE 7: 5 CORE VALUES — ELEVATED SPLIT (LEFT VISION + RIGHT 5 CARDS)
          ===================================================================== */}
          <section id="van-hoa" className="about-slide about-slide--values" aria-label={c.culture.title}>
            <div className="about-slide-inner">
              <div className="ifg-values-split">
                {/* Left Half: Prominent 5 Core Values Title + Original Vision Narrative */}
                <div className="ifg-values-vision-panel">
                  <span className="about-kicker">{c.culture.subtitle}</span>
                  <h2 className="ifg-values-title">{c.culture.title}</h2>
                  <div className="ifg-values-accent-bar" aria-hidden="true" />
                  <p className="ifg-values-vision-lead">{c.culture.visionLead}</p>
                  <p className="ifg-values-vision-sub">{c.culture.visionSub}</p>
                </div>

                {/* Right Half: 5 Elevated Core Value Cards Gliding In From Right */}
                <div className="ifg-values-list">
                  {c.culture.values.map((v, idx) => (
                    <article key={v.num} className={`ifg-val-card ifg-val-card--${idx + 1}`}>
                      <div className="ifg-val-card-body">
                        <div className="ifg-val-card-head">
                          <h3 className="ifg-val-card-title">{v.name}</h3>
                          <span className="ifg-val-card-num">
                            {c.culture.valPrefix} {v.num}
                          </span>
                        </div>
                        <p className="ifg-val-card-desc">{v.text}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SLIDE 8: INFINITE HORIZONTAL PARTNER MARQUEE BANNER
          ===================================================================== */}
          <section id="partners" className="ifg-partners-banner" aria-label={uiMeta.partnersTitle}>
            <div className="about-slide-inner">
              <div className="ifg-partners-header">
                <span className="about-kicker">{uiMeta.partnersKicker}</span>
                <h2 className="ifg-partners-title">{uiMeta.partnersTitle}</h2>
              </div>
            </div>

            <div className="ifg-partner-marquee" aria-label={uiMeta.partnersTitle}>
              <div className="ifg-partner-track">
                {[0, 1].map((loopIdx) => (
                  <div key={loopIdx} className="ifg-partner-group" aria-hidden={loopIdx === 1}>
                    {PARTNER_LOGOS.map((partner) => (
                      <img
                        key={`${loopIdx}-${partner.name}`}
                        src={partner.src}
                        alt={loopIdx === 0 ? partner.name : ''}
                        className="ifg-partner-logo"
                        loading="eager"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* =====================================================================
              SLIDE 8: FAQ ACCORDION (1 WINDOW VIEW)
          ===================================================================== */}
          <section id="faq" className="about-slide about-slide--tinted">
            <div className="about-slide-inner">
              <div className="about-slide-header">
                <span className="about-kicker">{c.faq.subtitle}</span>
                <h2 className="about-slide-title">{c.faq.title}</h2>
              </div>

              <div className="about-faq-grid">
                <aside className="about-faq-card">
                  <h3 style={{ margin: 0, fontSize: 'clamp(22px, 1.8vw, 28px)', fontWeight: 700, color: '#FFFFFF', lineHeight: 1.25 }}>
                    {c.faq.leftCardTitle}
                  </h3>
                  <p style={{ margin: 0, fontSize: 'clamp(14.5px, 1.04vw, 16.5px)', lineHeight: 1.62, color: '#B4C0D3' }}>
                    {c.faq.leftCardDesc}
                  </p>
                  <div style={{ marginTop: '6px' }}>
                    <a href="#footer-quote" className="about-cta-primary">
                      <span>{c.faq.leftCardBtn}</span>
                      <span className="about-cta-arrow" aria-hidden="true">
                        <SafeerDiagonalArrow />
                      </span>
                    </a>
                  </div>
                  <div
                    style={{
                      marginTop: '10px',
                      paddingTop: '14px',
                      borderTop: '1px solid rgba(255,255,255,0.12)',
                      fontSize: '12.5px',
                      fontFamily: "'JetBrains Mono', monospace",
                      color: '#CBD5E1',
                    }}
                  >
                    {uiMeta.hotlineLabel}
                  </div>
                </aside>

                <div className="about-faq-list">
                  {c.faq.items.map((item, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className={`about-faq-item${isOpen ? ' is-open' : ''}`}
                        onClick={() => toggleFaq(idx)}
                        role="button"
                        tabIndex={0}
                        aria-expanded={isOpen}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleFaq(idx);
                          }
                        }}
                      >
                        <div className="about-faq-q-row">
                          <div className="about-faq-q">{item.q}</div>
                          <span className="about-faq-toggle" aria-hidden="true">
                            <Plus size={16} />
                          </span>
                        </div>
                        {isOpen && <div className="about-faq-answer">{item.a}</div>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SLIDE 9: GLOBAL WAREHOUSE NETWORK (PRECISION 3x2 GRID — 1 WINDOW VIEW)
          ===================================================================== */}
          <section id="explore-markets" className="about-slide about-slide--light">
            <span id="network-hubs" style={{ position: 'absolute', top: 0 }} />
            <div className="about-slide-inner">
              <div className="about-slide-header about-slide-header--center">
                <h2 className="about-slide-title">{c.network.title}</h2>
                <p className="about-slide-subtitle">{uiMeta.networkSummary}</p>
              </div>

              <div className="about-network-grid">
                {c.network.hubs.map((h, idx) => (
                  <article key={idx} className="about-hub-card">
                    <div className="about-hub-head">
                      <span className="about-hub-code">{HUB_CODES[idx] || `0${idx + 1}`}</span>
                      <h3 className="about-hub-country">{h.country}</h3>
                    </div>
                    <div className="about-hub-address">
                      <span>{h.address}</span>
                    </div>
                    <p className="about-hub-role">{h.role}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* =====================================================================
              SLIDE 10: .footer (100% SYNCHRONIZED WITH HOMEPAGE SAFEER FOOTER + GIANT IFG GLOBAL)
          ===================================================================== */}
          <section id="footer-quote" className="footer">
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="footer_wrapper">
                  <div className="footer_top">
                    {/* Top Left: Heading + 2 Overlapping Tilted Photos + Quick Quote Input */}
                    <div className="footer_top-left">
                      <div className="footer_hero-row">
                        <div className="footer_heading">
                          <h2 className="display-6xl text-color-white">{c.footer.heading}</h2>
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
                              placeholder={c.footer.inputPlaceholder}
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
                              {c.footer.contact1Label}
                            </p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white">{c.footer.contact1Val}</p>
                          </div>
                        </div>

                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-regular text-color-white-secondary">
                              {c.footer.contact2Label}
                            </p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white">{c.footer.contact2Val}</p>
                          </div>
                        </div>
                      </div>

                      <div className="footer-top-right-block">
                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-regular text-color-white-secondary">
                              {c.footer.contact3Label}
                            </p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white">{c.footer.contact3Val}</p>
                          </div>
                        </div>

                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-regular text-color-white-secondary">
                              {c.footer.contact4Label}
                            </p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white">{c.footer.contact4Val}</p>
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
                          <p className="text-size-regular text-color-white-secondary">{c.footer.col1Title}</p>
                        </div>
                        <div className="footer_nav-links">
                          <div className="footer_nav-link-wrapper">
                            <Link to="/" className="footer_nav-link w-inline-block">
                              <div>{c.nav.home}</div>
                            </Link>
                            <Link to="/about-us" className="footer_nav-link w-inline-block">
                              <div>{c.nav.about}</div>
                            </Link>
                            <Link to="/tin-tuc" className="footer_nav-link w-inline-block">
                              <div>{c.nav.news}</div>
                            </Link>
                            <Link to="/dieu-khoan" className="footer_nav-link w-inline-block">
                              <div>{c.nav.terms}</div>
                            </Link>
                          </div>
                        </div>
                      </div>

                      <div className="footer_nav-single-group">
                        <div className="footer_nav-label">
                          <p className="text-size-regular text-color-white-secondary">{c.footer.col2Title}</p>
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
                          <p className="text-size-regular text-color-white-secondary">{c.footer.col3Title}</p>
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
                    <linearGradient id="ifgAboutFooterWatermarkGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.16" />
                    </linearGradient>
                  </defs>
                  <text
                    x="50%"
                    y="182"
                    textAnchor="middle"
                    fill="url(#ifgAboutFooterWatermarkGrad)"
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

          {/* =====================================================================
              VIDEO MODAL LIGHTBOX
          ===================================================================== */}
          {videoModalOpen && (
            <div
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 9999,
                backgroundColor: 'rgba(0,0,0,0.85)',
                backdropFilter: 'blur(8px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px',
              }}
              onClick={() => setVideoModalOpen(false)}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '900px',
                  aspectRatio: '16/9',
                  backgroundColor: '#000',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(false)}
                  aria-label="Close video"
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    zIndex: 10,
                    background: 'rgba(0,0,0,0.6)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '50%',
                    width: '36px',
                    height: '36px',
                    fontSize: '18px',
                    cursor: 'pointer',
                  }}
                >
                  ✕
                </button>
                <iframe
                  src="https://drive.google.com/file/d/1XLB59OK2Nc0kT6IEDgKTHe09xZ3FWjf_/preview"
                  title="IFG Warehouse Operations Video"
                  style={{ width: '100%', height: '100%', border: 'none' }}
                  allow="autoplay; fullscreen"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;
