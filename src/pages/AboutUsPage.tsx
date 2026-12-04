import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useLanguage } from '../i18n/LanguageContext';
import '../safeer-home.css';
import { SafeerNavbar, SafeerDiagonalArrow } from '../components/SafeerNavbar';
import { SafeerHero, SafeerGooeyFilter } from '../components/SafeerHero';

gsap.registerPlugin(ScrollTrigger);

/* Play Icon SVG for About Video Lightbox */
const SafeerPlayIcon: React.FC = () => (
  <svg width="100%" height="100%" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M11.6556 5.81253C12.4784 6.28626 12.4798 7.47303 11.6581 7.94872L1.86492 13.6185C1.04326 14.0942 0.0147783 13.502 0.0136423 12.5526L0.000102185 1.23653C-0.00103383 0.287115 1.02603 -0.307501 1.84882 0.166226L11.6556 5.81253Z"
      fill="currentColor"
    />
  </svg>
);

/* Star Icon for Testimonials */
const SafeerStarIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="#E73F32" xmlns="http://www.w3.org/2000/svg">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.9896 2.67313C9.36293 1.77562 10.6363 1.77562 11.0096 2.67313L12.7446 6.84479L17.2479 7.20646C18.2179 7.28396 18.6113 8.49396 17.8721 9.12729L14.4413 12.0665L15.4888 16.4606C15.7146 17.4073 14.6854 18.1548 13.8554 17.6481L9.9996 15.2931L6.14376 17.6481C5.31376 18.1548 4.2846 17.4065 4.51043 16.4606L5.55793 12.0665L2.1271 9.12729C1.38793 8.49396 1.78126 7.28396 2.75126 7.20646L7.2546 6.84479L8.9896 2.67313Z"
    />
  </svg>
);

/* Question Mark Icon for FAQ */
const QuestionMarkIcon: React.FC = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

export const AboutUsPage: React.FC = () => {
  const { lang, setLang, languages } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const cultureActRef = useRef<HTMLElement>(null);
  const cueCardRefs = useRef<(HTMLElement | null)[]>([]);
  const valChipRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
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
        title: '5 Giá Trị Cốt Lõi Định Hình Bản Sắc Người IFG',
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
        heading: 'Sẵn Sàng Khai Phá Thị Trường Châu Á Cùng IFG?',
        inputPlaceholder: 'Nhập SĐT / Zalo để nhận bảng giá...',
        contact1Label: 'Trụ Sở Điều Hành',
        contact1Val: 'Liền kề B9-23, Khu B Gleximco, Đ. Lê Trọng Tấn, P. Dương Nội, Q. Hà Đông, Hà Nội',
        contact2Label: 'Email B2B Desk',
        contact2Val: 'ifg.contact.services@gmail.com',
        contact3Label: 'Hotline / Zalo 24/7',
        contact3Val: '0977.587.736',
        contact4Label: 'Lịch Đối Soát COD',
        contact4Val: 'Thứ 4 & Thứ 6 hàng tuần',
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
        heading: 'Ready to Expand Your Cross-Border Footprint?',
        inputPlaceholder: 'Enter Phone / Email for rate card...',
        contact1Label: 'Executive Headquarters',
        contact1Val: 'B9-23 Geleximco B, Le Trong Tan St, Duong Noi, Ha Dong, Hanoi',
        contact2Label: 'B2B Email Desk',
        contact2Val: 'ifg.contact.services@gmail.com',
        contact3Label: 'Hotline / Zalo 24/7',
        contact3Val: '0977.587.736',
        contact4Label: 'COD Settlement Schedule',
        contact4Val: 'Every Wednesday & Friday',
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
        heading: '准备好与 IFG 携手开启跨境新征程了吗？',
        inputPlaceholder: '输入手机号 / 邮箱获取报价表...',
        contact1Label: '河内总部地址',
        contact1Val: '河内市河东区杨内坊黎仲迅路 Gleximco B 区 B9-23',
        contact2Label: 'B2B 业务邮箱',
        contact2Val: 'ifg.contact.services@gmail.com',
        contact3Label: '热线 / Zalo 24/7',
        contact3Val: '0977.587.736',
        contact4Label: 'COD 对账回款周期',
        contact4Val: '每周固定周三与周五两次',
      },
    },
  };

  const c = copy[lang] || copy.vi;

  /* GSAP Scroll & Entrance Animations matching Safeer Webflow IX3 */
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
        gsap.utils.toArray<HTMLElement>('.section-title_wrapper, .story_left, .story_right').forEach((el) => {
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

        // Cards stagger animation
        gsap.utils.toArray<HTMLElement>('.wc-card, .timeline-card, .faq_accordion, .network-card').forEach((item, idx) => {
          gsap.from(item, {
            y: 45,
            opacity: 0,
            duration: 0.85,
            delay: (idx % 3) * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          });
        });
      });
    },
    { scope: rootRef, dependencies: [lang] }
  );

  // ScrollCraft Pinned Cue Deck engine for Section 6 (Vision & 5 Core Values)
  useEffect(() => {
    const actEl = cultureActRef.current;
    if (!actEl) return;

    const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    const CUE_WINDOWS: [number, number, number, number][] = [
      [0.0, 0.24, 0.0, 0.25],
      [0.18, 0.43, 0.22, 0.22],
      [0.37, 0.62, 0.22, 0.22],
      [0.56, 0.80, 0.22, 0.22],
      [0.74, 1.0, 0.22, 0.0],
    ];
    const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
    const smooth = (x: number) => {
      const t = clamp01(x);
      return t * t * (3 - 2 * t);
    };

    const updateCues = () => {
      const reduce = reduceMQ.matches;
      const rect = actEl.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const travel = Math.max(actEl.offsetHeight - window.innerHeight, 1);
      const p = clamp01((window.scrollY - top) / travel);
      actEl.style.setProperty('--sc-p', p.toFixed(4));

      cueCardRefs.current.forEach((card, idx) => {
        if (!card) return;
        if (reduce) {
          card.style.opacity = '1';
          card.style.transform = 'none';
          card.style.pointerEvents = 'auto';
          return;
        }
        const [from, to, rIn, rOut] = CUE_WINDOWS[idx] || [0, 1, 0.2, 0.2];
        const win = Math.max(to - from, 0.001);
        const inEnd = from + win * rIn;
        const outStart = to - win * rOut;
        let vis = 0;
        if (p < inEnd) {
          vis = smooth((p - from) / Math.max(inEnd - from, 0.001));
        } else if (p <= outStart) {
          vis = 1;
        } else {
          vis = smooth(1 - (p - outStart) / Math.max(to - outStart, 0.001));
        }
        vis = clamp01(vis);
        card.style.opacity = vis.toFixed(3);
        card.style.transform = `translate3d(0,${((1 - vis) * 2.4).toFixed(2)}vh,0)`;
        card.style.pointerEvents = vis > 0.5 ? 'auto' : 'none';
      });

      const activeIdx = p < 0.20 ? 0 : p < 0.39 ? 1 : p < 0.58 ? 2 : p < 0.76 ? 3 : 4;
      valChipRefs.current.forEach((chip, idx) => {
        if (!chip) return;
        const isAct = idx === activeIdx;
        chip.classList.toggle('is-active', isAct);
        chip.setAttribute('aria-pressed', isAct ? 'true' : 'false');
      });
    };

    let rafId = 0;
    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateCues();
      });
    };

    const onResize = () => {
      schedule();
      ScrollTrigger.refresh();
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    updateCues();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
    };
  }, [lang]);

  const handleSelectValueChip = (idx: number) => {
    const actEl = cultureActRef.current;
    if (!actEl) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cueCardRefs.current[idx]?.scrollIntoView({ behavior: 'auto', block: 'center' });
      return;
    }
    const rect = actEl.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const travel = Math.max(actEl.offsetHeight - window.innerHeight, 1);
    const targets = [0.06, 0.30, 0.50, 0.68, 0.88];
    const targetP = targets[idx] ?? 0;
    window.scrollTo({ top: Math.round(top + travel * targetP), behavior: 'smooth' });
  };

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
              (3D Rotating ring removed as requested on About page)
          ===================================================================== */}
          <SafeerHero
            title={c.hero.title}
            desc={c.hero.desc}
            ctaText={c.hero.cta}
            ctaHref="#our-story"
            show3DRing={false}
          />

          {/* =====================================================================
              SECTION 2: .section_our-story (Exact Safeer Split Story + Stats Block)
          ===================================================================== */}
          <section id="our-story" className="section_our-story">
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="story-wrapper">
                  <div className="story_title-wrapper is-story">
                    <div className="section-subtitle">
                      <div className="text-size-regular">{c.ourStory.subtitle}</div>
                    </div>
                    <div className="section-title">
                      <h2 className="display-6xl">{c.ourStory.title}</h2>
                    </div>
                  </div>

                  <div className="black-divider is-story" />

                  <div className="story_content-wrapper">
                    {/* Left: Featured Image */}
                    <div className="story_left">
                      <div className="story_left-image-wrapper">
                        <img
                          className="story_left-image"
                          src="/assets/04-about-us-van-hoa-va-cot-moc/su-kien-gala-tap-the-ifg-viet-nam.jpg"
                          alt="Tập thể ban lãnh đạo và cán bộ nhân viên IFG Gala"
                          sizes="100vw"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    <div className="story_line" />

                    {/* Right: Narrative Details + Key Metric Counters */}
                    <div className="story_right" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
                      <div className="story_content-details">
                        <p className="story-text" style={{ fontSize: '18px', lineHeight: 1.6, color: '#334155', marginBottom: '16px' }}>
                          {c.ourStory.leadText}
                        </p>
                        <p className="story-text" style={{ fontSize: '16px', lineHeight: 1.6, color: '#64748b' }}>
                          {c.ourStory.bodyText}
                        </p>
                      </div>

                      <div className="black-divider is-story _02" />

                      <div className="story_stats-block">
                        {c.ourStory.stats.map((s, idx) => (
                          <div key={idx} className="story_stats-item" style={{ minWidth: '130px' }}>
                            <div className="story_stats-number">
                              <div className="display-5xl text-color-white" style={{ color: '#0A1633', fontWeight: 800 }}>
                                {s.num}
                              </div>
                            </div>
                            <div className="story_stats-item-text">
                              <p className="text-size-regular text-color-secondary" style={{ fontSize: '13px', lineHeight: 1.4 }}>
                                {s.label}
                              </p>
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
              SECTION 3: .section_about-video (Exact Safeer Cinematic Lightbox Video)
          ===================================================================== */}
          <div className="section_about-video" style={{ marginTop: '72px' }}>
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="about_video-wrapper" style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden' }}>
                  <div
                    onClick={() => setVideoModalOpen(true)}
                    className="about-video_lightbox"
                    style={{ cursor: 'pointer', display: 'block', position: 'relative' }}
                    role="button"
                    tabIndex={0}
                  >
                    <img
                      src="/assets/02-dich-vu-fulfillment-kho-van/van-hanh-dong-goi-kho-quoc-te.jpg"
                      loading="lazy"
                      alt="Quy trình đóng gói và vận hành kho thông minh IFG"
                      className="about-video_image"
                      style={{ width: '100%', height: '520px', objectFit: 'cover' }}
                    />

                    <div className="about-video_icon-wrapper">
                      <div className="about-video-icon">
                        <div className="play-icon w-embed">
                          <SafeerPlayIcon />
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        position: 'absolute',
                        bottom: '28px',
                        left: '28px',
                        zIndex: 2,
                        background: 'rgba(15, 10, 1, 0.72)',
                        backdropFilter: 'blur(12px)',
                        padding: '14px 24px',
                        borderRadius: '999px',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                      }}
                    >
                      <span
                        style={{
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          backgroundColor: '#E73F32',
                          boxShadow: '0 0 12px #E73F32',
                          display: 'inline-block',
                        }}
                      />
                      <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        {c.video.badge}
                      </span>
                    </div>

                    <div className="black-overlay is-brand-video" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================================
              SECTION 4: .section_why-choose (Exact Safeer 3-Card Commitment Bento)
          ===================================================================== */}
          <section className="section_why-choose" style={{ marginTop: '96px' }}>
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-medium w-container">
                <div className="why-choose_wrapper">
                  <div className="section-title_wrapper is-why-choose">
                    <div className="section-subtitle">
                      <div className="text-size-regular">{c.whyChoose.subtitle}</div>
                    </div>
                    <div className="section-title is-why-choose">
                      <h2 className="display-6xl">{c.whyChoose.title}</h2>
                    </div>
                  </div>

                  <div className="wc-cards_wrapper">
                    {/* Large Left Card: 01 */}
                    <div className="wc-cards_col _01">
                      <div className="wc-card _01" style={{ height: '512px', position: 'relative', borderRadius: '24px', overflow: 'hidden' }}>
                        <div className="wc-card_image-wrapper _01" style={{ width: '100%', height: '100%' }}>
                          <img
                            src="/assets/02-dich-vu-fulfillment-kho-van/doi-ngu-nhan-su-kho-ban-dia-ifg.jpg"
                            loading="lazy"
                            alt="Đội ngũ nhân sự kho bản địa IFG"
                            className="wc-card_image is-01"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                          <div className="black-overlay is-wc-card is-01" style={{ opacity: 0.7 }} />
                          <div className="wc-card_content" style={{ position: 'absolute', bottom: '32px', left: '32px', right: '32px', zIndex: 2 }}>
                            <div className="wc-card_number">
                              <div className="text-size-regular text-color-white" style={{ fontSize: '18px', fontWeight: 700, color: '#E73F32' }}>
                                {c.whyChoose.card1.num}
                              </div>
                            </div>
                            <div className="wc-card_details" style={{ marginTop: '12px' }}>
                              <div className="wc-card_title">
                                <div className="display-2xl text-color-white" style={{ fontSize: '26px', fontWeight: 800 }}>
                                  {c.whyChoose.card1.title}
                                </div>
                              </div>
                              <div className="wc-card_desc" style={{ marginTop: '10px' }}>
                                <p className="text-size-regular text-color-white" style={{ fontSize: '15px', lineHeight: 1.6, opacity: 0.9 }}>
                                  {c.whyChoose.card1.desc}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Stacked 2 Cards: 02 & 03 */}
                    <div className="wc-cards_col _02">
                      {/* Card 02 */}
                      <div className="wc-card _02" style={{ flex: 1, position: 'relative', borderRadius: '20px', overflow: 'hidden' }}>
                        <div className="wc-card_image-wrapper" style={{ width: '100%', height: '100%' }}>
                          <img
                            src="/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/xe-tai-jnt-boc-xep-hang-ifg.jpg"
                            loading="lazy"
                            alt="Xe tải bốc xếp hàng hóa IFG"
                            className="wc-card_image"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                          <div className="black-overlay is-wc-card" style={{ opacity: 0.75 }} />
                          <div className="wc-card_content" style={{ position: 'absolute', bottom: '24px', left: '24px', right: '24px', zIndex: 2 }}>
                            <div className="wc-card_number">
                              <div className="text-size-regular text-color-white" style={{ fontSize: '16px', fontWeight: 700, color: '#E73F32' }}>
                                {c.whyChoose.card2.num}
                              </div>
                            </div>
                            <div className="wc-card_details" style={{ marginTop: '8px' }}>
                              <div className="wc-card_title">
                                <div className="display-2xl text-color-white" style={{ fontSize: '20px', fontWeight: 800 }}>
                                  {c.whyChoose.card2.title}
                                </div>
                              </div>
                              <div className="wc-card_desc" style={{ marginTop: '6px' }}>
                                <p className="text-size-regular text-color-white" style={{ fontSize: '14px', lineHeight: 1.5, opacity: 0.9 }}>
                                  {c.whyChoose.card2.desc}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Card 03 */}
                      <div className="wc-card _02" style={{ flex: 1, position: 'relative', borderRadius: '20px', overflow: 'hidden' }}>
                        <div className="wc-card_image-wrapper" style={{ width: '100%', height: '100%' }}>
                          <img
                            src="/assets/04-about-us-van-hoa-va-cot-moc/doi-ngu-ban-dia-pakistan-nam-a.jpg"
                            loading="lazy"
                            alt="Đội ngũ nhân sự bản địa Pakistan Nam Á IFG"
                            className="wc-card_image"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                          <div className="black-overlay is-wc-card" style={{ opacity: 0.75 }} />
                          <div className="wc-card_content" style={{ position: 'absolute', bottom: '24px', left: '24px', right: '24px', zIndex: 2 }}>
                            <div className="wc-card_number">
                              <div className="text-size-regular text-color-white" style={{ fontSize: '16px', fontWeight: 700, color: '#E73F32' }}>
                                {c.whyChoose.card3.num}
                              </div>
                            </div>
                            <div className="wc-card_details" style={{ marginTop: '8px' }}>
                              <div className="wc-card_title">
                                <div className="display-2xl text-color-white" style={{ fontSize: '20px', fontWeight: 800 }}>
                                  {c.whyChoose.card3.title}
                                </div>
                              </div>
                              <div className="wc-card_desc" style={{ marginTop: '6px' }}>
                                <p className="text-size-regular text-color-white" style={{ fontSize: '14px', lineHeight: 1.5, opacity: 0.9 }}>
                                  {c.whyChoose.card3.desc}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 5: .section_our-journey (Exact Safeer Journey: Left Mission/Vision + Right 7 Milestones)
          ===================================================================== */}
          <section className="section_our-journey" style={{ marginTop: '96px' }}>
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="our-journey_wrapper" style={{ alignItems: 'flex-start' }}>
                  {/* Left Column: Featured Image & Mission / Vision Box */}
                  <div className="journey_featured" style={{ flex: '0 0 380px', position: 'sticky', top: '100px' }}>
                    <div className="journey_featured-image-wrapper" style={{ borderRadius: '24px', overflow: 'hidden' }}>
                      <img
                        className="journey_featured-image"
                        src="/assets/04-about-us-van-hoa-va-cot-moc/tap-the-ifg-cua-khau-quoc-te-lao-cai.jpg"
                        alt="Tập thể IFG tại Cửa khẩu Quốc tế Lào Cai - Hà Khẩu"
                        sizes="100vw"
                        loading="lazy"
                        style={{ width: '100%', height: '320px', objectFit: 'cover' }}
                      />
                    </div>

                    <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      <div
                        style={{
                          backgroundColor: '#0f0a01',
                          padding: '24px',
                          borderRadius: '20px',
                          color: '#fff',
                          border: '1px solid rgba(255,255,255,0.12)',
                        }}
                      >
                        <div style={{ color: '#E73F32', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                          MISSION
                        </div>
                        <h3 style={{ fontSize: '18px', fontWeight: 800, marginTop: '6px', color: '#fff' }}>
                          {c.journey.missionTitle}
                        </h3>
                        <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#94a3b8', marginTop: '8px' }}>
                          {c.journey.missionDesc}
                        </p>
                      </div>

                      <div
                        style={{
                          backgroundColor: '#0f0a01',
                          padding: '24px',
                          borderRadius: '20px',
                          color: '#fff',
                          border: '1px solid rgba(255,255,255,0.12)',
                        }}
                      >
                        <div style={{ color: '#0537C6', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                          VISION
                        </div>
                        <h3 style={{ fontSize: '18px', fontWeight: 800, marginTop: '6px', color: '#fff' }}>
                          {c.journey.visionTitle}
                        </h3>
                        <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#94a3b8', marginTop: '8px' }}>
                          {c.journey.visionDesc}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Title + 7 Historic Expansion Milestones */}
                  <div className="journey_content-wrapper" style={{ flex: 1 }}>
                    <div className="section-title_wrapper">
                      <div className="section-subtitle">
                        <div className="text-size-regular">{c.journey.subtitle}</div>
                      </div>
                      <div className="section-title">
                        <h2 className="display-6xl">{c.journey.title}</h2>
                      </div>
                    </div>

                    <div className="black-divider is-journey" style={{ margin: '24px 0 36px 0' }} />

                    {/* Timeline Cards Container */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      {c.journey.milestones.map((m, idx) => (
                        <div
                          key={idx}
                          className="timeline-card"
                          style={{
                            display: 'flex',
                            gap: '24px',
                            backgroundColor: '#ffffff',
                            borderRadius: '20px',
                            padding: '24px',
                            border: '1px solid #e2e8f0',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                            transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px)';
                            e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.08)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.04)';
                          }}
                        >
                          <div style={{ flex: '0 0 160px', height: '120px', borderRadius: '14px', overflow: 'hidden' }}>
                            <img
                              src={m.img}
                              alt={m.market}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                              loading="lazy"
                            />
                          </div>

                          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <span
                                style={{
                                  backgroundColor: '#0f0a01',
                                  color: '#fff',
                                  fontSize: '12px',
                                  fontWeight: 800,
                                  padding: '4px 10px',
                                  borderRadius: '999px',
                                }}
                              >
                                {m.year}
                              </span>
                              <span style={{ color: '#E73F32', fontWeight: 800, fontSize: '14px', letterSpacing: '0.04em' }}>
                                {m.market}
                              </span>
                            </div>
                            <p style={{ marginTop: '10px', fontSize: '15px', lineHeight: 1.6, color: '#334155' }}>
                              {m.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 6: .section_culture (Pinned Split Vision & 5 Core Values — ScrollCraft)
          ===================================================================== */}
          <section
            id="van-hoa"
            ref={cultureActRef}
            className="section_culture ifg-tw-pin-act"
            aria-label={c.culture.heading}
          >
            <div className="ifg-tw-culture-stage">
              <div className="ifg-tw-grain" aria-hidden="true" />
              <div className="ifg-tw-culture-grid">
                <div className="ifg-tw-vision-panel">
                  <h2 className="ifg-tw-display">{c.culture.heading}</h2>
                  <p className="ifg-tw-vision-quote">{c.culture.visionLead}</p>
                  <p className="ifg-tw-vision-quote">{c.culture.visionSub}</p>
                  <div className="ifg-tw-val-index" role="group" aria-label={c.culture.heading}>
                    {c.culture.chips.map((label, idx) => (
                      <button
                        key={idx}
                        type="button"
                        ref={(el) => {
                          valChipRefs.current[idx] = el;
                        }}
                        className={`ifg-tw-val-chip${idx === 0 ? ' is-active' : ''}`}
                        aria-pressed={idx === 0 ? 'true' : 'false'}
                        onClick={() => handleSelectValueChip(idx)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ifg-tw-cue-deck">
                  {c.culture.values.map((v, idx) => (
                    <article
                      key={v.num}
                      ref={(el) => {
                        cueCardRefs.current[idx] = el;
                      }}
                      className="ifg-tw-value-card"
                      style={{
                        opacity: idx === 0 ? 1 : 0,
                        pointerEvents: idx === 0 ? 'auto' : 'none',
                      }}
                    >
                      <div className="ifg-tw-value-num">
                        {c.culture.valPrefix} {v.num}
                      </div>
                      <h3>{v.name}</h3>
                      <p>{v.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 7: .section_testimonial (Exact Safeer Testimonials + Carrier Partners)
          ===================================================================== */}
          <section className="section_testimonial" style={{ marginTop: '96px' }}>
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-medium w-container">
                <div className="testimonial_wrapper">
                  <div className="section-title_wrapper is-testimonial">
                    <div className="section-subtitle">
                      <div className="text-size-regular">{c.testimonials.subtitle}</div>
                    </div>
                    <div className="section-title is-testimonial">
                      <h2 className="display-6xl">{c.testimonials.title}</h2>
                    </div>
                  </div>

                  <div className="testimonail_content-wrapper" style={{ marginTop: '48px' }}>
                    {/* Left Column: Featured Image with Trust Stats & Avatars */}
                    <div className="testimonial_left" style={{ flex: '0 0 380px' }}>
                      <div className="testimonail_featured-image-wrapper" style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', height: '440px' }}>
                        <img
                          loading="lazy"
                          src="/assets/02-dich-vu-fulfillment-kho-van/kho-thong-minh-a-warehouse-hero.jpg"
                          alt="Kho thông minh IFG Fulfillment"
                          className="testimonial_featured-image"
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <div className="black-overlay is-testimonial" style={{ opacity: 0.65 }} />

                        <div style={{ position: 'absolute', bottom: '32px', left: '28px', right: '28px', zIndex: 2 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '-8px', marginBottom: '16px' }}>
                            {c.testimonials.cases.map((cs, idx) => (
                              <img
                                key={idx}
                                src={cs.avatar}
                                alt={cs.author}
                                style={{
                                  width: '42px',
                                  height: '42px',
                                  borderRadius: '50%',
                                  border: '2px solid #fff',
                                  marginLeft: idx > 0 ? '-10px' : 0,
                                  objectFit: 'cover',
                                }}
                              />
                            ))}
                          </div>

                          <div style={{ fontSize: '36px', fontWeight: 800, color: '#fff', lineHeight: 1 }}>
                            {c.testimonials.satStat}
                          </div>
                          <div style={{ fontSize: '14px', color: '#e2e8f0', marginTop: '6px' }}>
                            {c.testimonials.satLabel}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Interactive Testimonial Cards */}
                    <div className="testimonial_right" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      {/* Active Testimonial Card */}
                      <div
                        style={{
                          backgroundColor: '#ffffff',
                          borderRadius: '24px',
                          padding: '36px',
                          border: '1px solid #e2e8f0',
                          boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                        }}
                      >
                        <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
                          {[...Array(5)].map((_, i) => (
                            <SafeerStarIcon key={i} />
                          ))}
                        </div>

                        <p style={{ fontSize: '18px', lineHeight: 1.6, color: '#1e293b', fontStyle: 'italic' }}>
                          "{c.testimonials.cases[activeTestimonialIdx].quote}"
                        </p>

                        <div style={{ marginTop: '28px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <img
                            src={c.testimonials.cases[activeTestimonialIdx].avatar}
                            alt={c.testimonials.cases[activeTestimonialIdx].author}
                            style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover' }}
                          />
                          <div>
                            <div style={{ fontSize: '18px', fontWeight: 800, color: '#0A1633' }}>
                              {c.testimonials.cases[activeTestimonialIdx].author}
                            </div>
                            <div style={{ fontSize: '13px', fontWeight: 700, color: '#E73F32', letterSpacing: '0.04em' }}>
                              {c.testimonials.cases[activeTestimonialIdx].role}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Client Selector Buttons */}
                      <div style={{ display: 'flex', gap: '10px', marginTop: '24px', flexWrap: 'wrap' }}>
                        {c.testimonials.cases.map((cs, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveTestimonialIdx(idx)}
                            style={{
                              padding: '8px 16px',
                              borderRadius: '999px',
                              border: '1px solid',
                              borderColor: activeTestimonialIdx === idx ? '#0A1633' : '#e2e8f0',
                              backgroundColor: activeTestimonialIdx === idx ? '#0A1633' : '#ffffff',
                              color: activeTestimonialIdx === idx ? '#ffffff' : '#475569',
                              fontSize: '13px',
                              fontWeight: 700,
                              cursor: 'pointer',
                              transition: 'all 0.2s ease',
                            }}
                          >
                            {cs.author}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Strategic Carrier Partners Strip */}
                  <div
                    style={{
                      marginTop: '60px',
                      padding: '32px',
                      backgroundColor: '#f8fafc',
                      borderRadius: '20px',
                      border: '1px solid #e2e8f0',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-around',
                      gap: '28px',
                    }}
                  >
                    <img src="/assets/01-logo-va-doi-tac/jnt.webp" alt="J&T Express" style={{ height: '36px', width: 'auto', filter: 'grayscale(20%)' }} />
                    <img src="/assets/01-logo-va-doi-tac/flash.webp" alt="Flash Express" style={{ height: '32px', width: 'auto', filter: 'grayscale(20%)' }} />
                    <img src="/assets/01-logo-va-doi-tac/ninja.webp" alt="Ninja Van" style={{ height: '34px', width: 'auto', filter: 'grayscale(20%)' }} />
                    <img src="/assets/01-logo-va-doi-tac/royal.png" alt="Royal Mail / Royal Express" style={{ height: '36px', width: 'auto' }} />
                    <img src="/assets/01-logo-va-doi-tac/qicheng.svg" alt="Qicheng Yuntong Logistics" style={{ height: '32px', width: 'auto' }} />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 8: .section_faq (Exact Safeer FAQ Accordion)
          ===================================================================== */}
          <section className="section_faq" style={{ marginTop: '96px' }}>
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="faq_wrapper">
                  <div className="section-title_wrapper is-faq">
                    <div className="section-subtitle">
                      <div className="text-size-regular">{c.faq.subtitle}</div>
                    </div>
                    <div className="section-title">
                      <h2 className="display-6xl">{c.faq.title}</h2>
                    </div>
                  </div>

                  <div className="faq-content_wrapper" style={{ marginTop: '48px' }}>
                    {/* Left Question Card */}
                    <div className="faq_left" style={{ flex: '0 0 340px' }}>
                      <div
                        className="faq_featured-card"
                        style={{
                          backgroundColor: '#0f0a01',
                          color: '#fff',
                          borderRadius: '24px',
                          padding: '36px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '16px',
                        }}
                      >
                        <div style={{ color: '#E73F32' }}>
                          <QuestionMarkIcon />
                        </div>
                        <div className="display-2xl" style={{ fontSize: '22px', fontWeight: 800 }}>
                          {c.faq.leftCardTitle}
                        </div>
                        <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#94a3b8' }}>
                          {c.faq.leftCardDesc}
                        </p>
                        <a
                          href="#footer-quote"
                          className="button-primary w-inline-block"
                          style={{ marginTop: '12px', display: 'inline-flex' }}
                        >
                          <div className="button-primary_text-block">
                            <div className="button-primary_text">{c.faq.leftCardBtn}</div>
                          </div>
                          <div className="button-primary_icon-block">
                            <div className="button-primary_icon w-embed">
                              <SafeerDiagonalArrow />
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>

                    {/* Right Accordion Items */}
                    <div className="faq_right" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {c.faq.items.map((item, idx) => {
                        const isOpen = openFaqIndex === idx;
                        return (
                          <div
                            key={idx}
                            className="faq_accordion"
                            style={{
                              backgroundColor: '#ffffff',
                              borderRadius: '16px',
                              border: '1px solid #e2e8f0',
                              padding: '20px 24px',
                              cursor: 'pointer',
                              transition: 'all 0.2s ease',
                            }}
                            onClick={() => toggleFaq(idx)}
                          >
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                gap: '16px',
                              }}
                            >
                              <div style={{ fontSize: '17px', fontWeight: 700, color: '#0A1633' }}>
                                {item.q}
                              </div>
                              <div
                                style={{
                                  width: '28px',
                                  height: '28px',
                                  borderRadius: '50%',
                                  backgroundColor: isOpen ? '#0A1633' : '#f1f5f9',
                                  color: isOpen ? '#ffffff' : '#0A1633',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontSize: '18px',
                                  fontWeight: 600,
                                  flexShrink: 0,
                                  transition: 'all 0.2s ease',
                                }}
                              >
                                {isOpen ? '−' : '+'}
                              </div>
                            </div>

                            {isOpen && (
                              <div style={{ marginTop: '14px', paddingTop: '14px', borderTop: '1px solid #f1f5f9' }}>
                                <p style={{ fontSize: '15px', lineHeight: 1.6, color: '#475569' }}>
                                  {item.a}
                                </p>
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
              SECTION 9: .section_network (150% EXPANSION: International Hubs Grid)
          ===================================================================== */}
          <section id="explore-markets" className="section_network" style={{ marginTop: '96px', padding: '80px 0', backgroundColor: '#f8fafc' }}>
            <span id="network-hubs" style={{ position: 'relative', top: '-80px' }} />
            <div className="padding-global">
              <div className="w-layout-blockcontainer container-large w-container">
                <div className="section-title_wrapper" style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 48px auto' }}>
                  <div className="section-subtitle">
                    <div className="text-size-regular">{c.network.subtitle}</div>
                  </div>
                  <div className="section-title" style={{ marginTop: '10px' }}>
                    <h2 className="display-6xl">{c.network.title}</h2>
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                    gap: '24px',
                  }}
                >
                  {c.network.hubs.map((h, idx) => (
                    <div
                      key={idx}
                      className="network-card"
                      style={{
                        backgroundColor: '#ffffff',
                        padding: '28px',
                        borderRadius: '20px',
                        border: '1px solid #e2e8f0',
                        boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '24px' }}>{h.flag}</span>
                        <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0A1633', letterSpacing: '0.02em' }}>
                          {h.country}
                        </h3>
                      </div>
                      <div style={{ marginTop: '14px', fontSize: '14px', fontWeight: 600, color: '#334155' }}>
                        📍 {h.address}
                      </div>
                      <p style={{ marginTop: '8px', fontSize: '13px', lineHeight: 1.5, color: '#64748b' }}>
                        {h.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 10: .footer (Exact Safeer Footer + Fast Quote Submission)
          ===================================================================== */}
          <footer id="footer-quote" className="footer" style={{ marginTop: '96px' }}>
            <div className="padding-global">
              <div className="container-large w-container">
                <div className="footer_wrapper">
                  <div className="footer_top">
                    {/* Left: Heading & Quick Form */}
                    <div className="footer_top-left">
                      <div className="footer_heading">
                        <h2 className="display-4xl text-color-white">{c.footer.heading}</h2>
                      </div>

                      <div className="footer_email-block" style={{ marginTop: '24px' }}>
                        <div className="footer_email-form-wrapper w-form">
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              if (quickQuoteInput.trim()) {
                                setQuickQuoteSent(true);
                              }
                            }}
                            className="footer_email-form"
                          >
                            <input
                              type="text"
                              required
                              value={quickQuoteInput}
                              onChange={(e) => setQuickQuoteInput(e.target.value)}
                              placeholder={c.footer.inputPlaceholder}
                              className="email-input-field w-input"
                            />
                            <div className="footer_email-submit-button-wrapper">
                              <button type="submit" className="button-primary is-email w-inline-block" style={{ border: 'none', cursor: 'pointer' }}>
                                <div className="button-primary_text-block">
                                  <div className="button-primary_text">
                                    {quickQuoteSent ? '✓ Đã Gửi' : 'Gửi'}
                                  </div>
                                </div>
                                <div className="button-primary_icon-block">
                                  <div className="button-primary_icon w-embed">
                                    <SafeerDiagonalArrow />
                                  </div>
                                </div>
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                    </div>

                    {/* Right: Contact Desks */}
                    <div className="footer_top-right">
                      <div className="footer-top-right-block">
                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-regular text-color-white-secondary">{c.footer.contact1Label}</p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white">{c.footer.contact1Val}</p>
                          </div>
                        </div>

                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-regular text-color-white-secondary">{c.footer.contact2Label}</p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white">{c.footer.contact2Val}</p>
                          </div>
                        </div>
                      </div>

                      <div className="footer-top-right-block">
                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-regular text-color-white-secondary">{c.footer.contact3Label}</p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white">{c.footer.contact3Val}</p>
                          </div>
                        </div>

                        <div className="footer_contact-item">
                          <div className="footer_contact-label">
                            <p className="text-size-regular text-color-white-secondary">{c.footer.contact4Label}</p>
                          </div>
                          <div className="footer_contact-value">
                            <p className="text-size-regular text-color-white">{c.footer.contact4Val}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="footer_divider" />

                  {/* Bottom Navigation Links & Copyright */}
                  <div className="footer_bottom">
                    <div className="footer_copyright">
                      <p className="text-size-regular text-color-white">
                        © 2026 Infinity Fulfillment Global (IFG). All Rights Reserved.
                      </p>
                    </div>

                    <div className="footer_nav-group">
                      <div className="footer_nav-single-group">
                        <div className="footer_nav-label">
                          <p className="text-size-regular text-color-white-secondary">Trang Chính</p>
                        </div>
                        <div className="footer_nav-links">
                          <div className="footer_nav-link-wrapper">
                            <Link to="/" className="footer_nav-link w-inline-block">
                              <div>Trang chủ</div>
                            </Link>
                            <Link to="/about-us" className="footer_nav-link w-inline-block">
                              <div>Về IFG</div>
                            </Link>
                            <Link to="/dich-vu/fulfillment" className="footer_nav-link w-inline-block">
                              <div>Fulfillment</div>
                            </Link>
                            <Link to="/tin-tuc" className="footer_nav-link w-inline-block">
                              <div>Tin tức</div>
                            </Link>
                          </div>
                        </div>
                      </div>

                      <div className="footer_nav-single-group">
                        <div className="footer_nav-label">
                          <p className="text-size-regular text-color-white-secondary">Pháp Lý & Hỗ Trợ</p>
                        </div>
                        <div className="footer_nav-links">
                          <div className="footer_nav-link-wrapper">
                            <Link to="/dieu-khoan" className="footer_nav-link w-inline-block">
                              <div>Điều khoản dịch vụ</div>
                            </Link>
                            <a href="#faq" className="footer_nav-link w-inline-block">
                              <div>FAQ Hỏi đáp</div>
                            </a>
                            <a href="tel:0977587736" className="footer_nav-link w-inline-block">
                              <div>Hotline CSKH</div>
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className="footer_nav-single-group">
                        <div className="footer_nav-label">
                          <p className="text-size-regular text-color-white-secondary">Mạng Xã Hội</p>
                        </div>
                        <div className="footer_nav-links">
                          <div className="footer_nav-link-wrapper">
                            <a href="https://www.facebook.com/share/1945z3YzkM/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="footer_nav-link w-inline-block">
                              <div>Facebook</div>
                            </a>
                            <a href="https://www.tiktok.com/@ifg_hn" target="_blank" rel="noopener noreferrer" className="footer_nav-link w-inline-block">
                              <div>TikTok</div>
                            </a>
                            <a href="https://zalo.me/84977587736" target="_blank" rel="noopener noreferrer" className="footer_nav-link w-inline-block">
                              <div>Zalo OA</div>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Giant Center Sculpted IFG Mark in Footer */}
                  <div className="footer_logo-text" style={{ marginTop: '48px', textAlign: 'center' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '16px' }}>
                      <img
                        src="/assets/01-logo-va-doi-tac/main-logo.svg"
                        alt="IFG Logo"
                        style={{ height: '60px', width: 'auto', opacity: 0.95 }}
                      />
                      <span
                        style={{
                          fontWeight: 900,
                          fontSize: '48px',
                          letterSpacing: '-0.03em',
                          color: '#ffffff',
                          opacity: 0.98,
                        }}
                      >
                        IFG GLOBAL
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </footer>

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
