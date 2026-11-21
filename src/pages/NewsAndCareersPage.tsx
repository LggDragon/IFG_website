import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Briefcase, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { QuoteFormSection } from '../components/QuoteFormSection';

export const NewsAndCareersPage: React.FC = () => {
  const { lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const articles = [
    {
      category: 'FULFILLMENT',
      date: '15/03/2026',
      title:
        lang === 'zh'
          ? '东南亚 COD 电商破局：如何通过本土母语电销与每周三、周五两次回款提升资金周转率'
          : lang === 'en'
          ? 'Scaling SEA COD E-Commerce: How Native Telesales & Wed/Fri Payouts Accelerate Cashflow'
          : 'Tối Ưu Dòng Tiền COD Đông Nam Á: Kết Hợp Telesales Bản Địa & Đối Soát Thứ 4 - Thứ 6',
      excerpt:
        lang === 'zh'
          ? '深入解析菲律宾、泰国与马来西亚 COD 市场痛点，通过 Call Tagging 电销标签将签收率提升至新高度。'
          : lang === 'en'
          ? 'Overcoming high return rates and cashflow delays in Thailand, Malaysia, and the Philippines with native order confirmation and twice-weekly settlements.'
          : 'Phân tích giải pháp giảm tỷ lệ hoàn hàng và xoay vòng vốn nhanh tại Thái Lan, Malaysia, Philippines nhờ đội ngũ Telesales bản xứ và lịch đối soát cố định 2 lần/tuần.',
      img: '/assets/02-dich-vu-fulfillment-kho-van/van-hanh-dong-goi-kho-quoc-te.jpg',
    },
    {
      category: 'LOGISTICS',
      date: '28/02/2026',
      title:
        lang === 'zh'
          ? 'IFG 菲律宾尾程物流全面升级：直连 J&T、Flash、SPX、LEX (Lazada) 与 Ninja Van'
          : lang === 'en'
          ? 'IFG Upgrades Philippines Last-Mile Matrix: Direct Integration with J&T, Flash, SPX, LEX & Ninja Van'
          : 'IFG Nâng Cấp Mạng Lưới Giao Hàng Philippines: Kết Nối Trực Tiếp J&T, Flash, SPX, LEX & Ninja Van',
      excerpt:
        lang === 'zh'
          ? '依托五大主流快递智能分单路由，全面覆盖吕宋、维萨亚斯与棉兰老岛，实现 98% 准时履约。'
          : lang === 'en'
          ? 'Smart carrier routing across Luzon, Visayas, and Mindanao delivering 98% on-time SLA and preferential agency shipping rates.'
          : 'Phân bổ vận đơn thông minh qua 5 hãng chuyển phát nhanh hàng đầu tại Philippines giúp tối ưu cước phí đại lý và nâng tỷ lệ giao hàng đúng hạn lên 98%.',
      img: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/xe-tai-jnt-boc-xep-hang-ifg.jpg',
    },
    {
      category: 'ADVERTISING',
      date: '10/02/2026',
      title:
        lang === 'zh'
          ? '数据赋能跨境投放：如何利用 Call Tagging 通话标签提升 30% 广告 ROI 与复购率'
          : lang === 'en'
          ? 'Data-Driven Ad Scaling: How Call-Tagging Analytics Lifts Cross-Border Revenue by 30%'
          : 'Tối Ưu Quảng Cáo Xuyên Biên Giới: Tăng 30% Doanh Thu Nhờ Dữ Liệu Gắn Thẻ Cuộc Gọi (Call Tagging)',
      excerpt:
        lang === 'zh'
          ? '打通前端广告投放与后端电销审单数据，精准识别高转化受众与热销 SKU 组合。'
          : lang === 'en'
          ? 'Closing the loop between media buying and telesales call outcomes to identify high-converting demographics and upsell bundles.'
          : 'Đồng bộ dữ liệu giữa đội ngũ chạy Ads và phản hồi thực tế từ Telesales bản địa giúp nhà bán hàng tối ưu kịch bản chốt đơn và giá vốn.',
      img: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/kho-tap-ket-hang-quoc-te-2.jpg',
    },
    {
      category: 'LOGISTICS',
      date: '20/01/2026',
      title:
        lang === 'zh'
          ? '跨境干线提速：越南始发东南亚多国专线集运指南'
          : lang === 'en'
          ? 'Optimizing Export Freight Lines: Seamless Consolidation & Line-Haul to Southeast Asia'
          : 'Tối Ưu Tuyến Vận Chuyển Xuất Khẩu: Gom Hàng & Vận Tải Chuyên Tuyến Đi Đông Nam Á',
      excerpt:
        lang === 'zh'
          ? '从源头品控验货、防震减容集运包装到正规合规报关，直达曼谷、马尼拉与吉隆坡 IFG 智能海外仓。'
          : lang === 'en'
          ? 'Streamlining factory quality inspection, anti-shock packaging with volumetric DIM optimization, and fast customs clearance straight into IFG regional hubs.'
          : 'Quy trình kiểm định chất lượng xuất xưởng, đóng gói tiêu chuẩn chống sốc giảm thể tích DIM và thủ tục thông quan chính ngạch về thẳng hệ thống kho bản địa IFG.',
      img: '/assets/03-dich-vu-van-chuyen-va-nguyen-lieu/kho-tap-ket-hang-quoc-te-1.jpg',
    },
  ];

  const openJobs = [
    {
      title: 'Chuyên Viên Kinh Doanh / Tư Vấn Giải Pháp B2B Fulfillment (Sales B2B)',
      dept: 'B2B Commercial',
      loc: 'Hà Nội (Khu B Geleximco, Lê Trọng Tấn, Hà Đông)',
      desc: 'Tư vấn giải pháp kho vận thông minh IFG, vận chuyển quốc tế và báo giá cho các doanh nghiệp/chủ shop TMĐT xuyên biên giới.',
    },
    {
      title: 'Chuyên Viên Vận Hành Đơn Hàng & Đối Soát Quốc Tế ( Tiếng Thái / Tiếng Anh )',
      dept: 'Cross-Border Operations',
      loc: 'Hà Nội / Làm việc cùng các Hub Châu Á',
      desc: 'Điều phối luồng đơn hàng trên WMS/OMS, phối hợp cùng đội ngũ kho bản địa và các hãng vận chuyển J&T, Flash, SPX, LEX, Ninja Van.',
    },
    {
      title: 'Thực Tập Sinh / Chuyên Viên E-Commerce Đa Ngôn Ngữ (HANU Talent Track)',
      dept: 'Global E-Commerce',
      loc: 'Hà Nội',
      desc: 'Cơ hội dành cho sinh viên/cử nhân ngoại ngữ (Tiếng Anh, Tiếng Trung, Tiếng Thái...) phát triển sự nghiệp trong ngành TMĐT Đông Nam Á.',
    },
  ];

  const filteredArticles =
    activeCategory === 'ALL'
      ? articles
      : articles.filter((a) => a.category === activeCategory);

  return (
    <div>
      {/* Header */}
      <section className="bg-ifg-navy text-white py-16 border-b border-white/10 bg-technical-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link to="/" className="hover:text-white">
              HOME
            </Link>
            <span>/</span>
            <span className="text-ifg-red uppercase">MARKET INSIGHTS & CAREERS</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight">
            {lang === 'zh'
              ? '行业资讯与人才招聘 (Insights & Careers)'
              : lang === 'en'
              ? 'Market Insights & Careers at IFG'
              : 'Tin Tức Thị Trường & Cơ Hội Nghề Nghiệp Tại IFG'}
          </h1>
        </div>
      </section>

      {/* Part 1: Market News (Logistics, Fulfillment, Advertising) */}
      <section className="py-20 bg-white border-b border-ifg-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display font-extrabold text-3xl uppercase text-ifg-navy">
              {lang === 'zh'
                ? '跨境物流 · 仓配履约 · 广告投放深度洞察'
                : lang === 'en'
                ? 'Logistics · Fulfillment · E-Com Advertising Insights'
                : 'Chuyên Mục Tin Tức: Logistics · Fulfillment · Quảng Cáo TMĐT'}
            </h2>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {['ALL', 'FULFILLMENT', 'LOGISTICS', 'ADVERTISING'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded font-mono text-xs font-bold uppercase transition-colors ${
                    activeCategory === cat
                      ? 'bg-ifg-red text-white'
                      : 'bg-ifg-surface text-ifg-navy border border-ifg-border hover:border-ifg-navy'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredArticles.map((art, i) => (
              <article
                key={i}
                className="bg-ifg-surface border border-ifg-border rounded overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-56 overflow-hidden bg-ifg-navy">
                    <img
                      src={art.img}
                      alt={art.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="px-2.5 py-0.5 bg-ifg-navy text-white rounded-sm">
                        {art.category}
                      </span>
                      <span className="text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {art.date}
                      </span>
                    </div>
                    <h3 className="font-display font-extrabold text-2xl text-ifg-navy leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{art.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 py-3.5 border-t border-ifg-border flex items-center justify-between text-xs font-mono text-ifg-red font-bold">
                  <span>IFG RESEARCH DESK</span>
                  <a href="#quote-form" className="flex items-center gap-1 hover:underline">
                    Nhận tư vấn chuyên sâu <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Part 2: Careers & HANU Career Expo 2026 Highlights */}
      <section className="py-20 bg-ifg-surface border-b border-ifg-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-ifg-red font-bold mb-2">
              ∞ CAREERS · #IFG WE GROW TOGETHER
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase text-ifg-navy">
              {lang === 'zh'
                ? '加入 IFG 国际化团队 — 河内大学 HANU Career Expo 2026 战略合作伙伴'
                : lang === 'en'
                ? 'Join IFG Global Team — Highlighted at HANU Career Expo 2026'
                : 'Tin Tuyển Dụng & Dấu Ấn IFG Tại Ngày Hội Việc Làm HANU Career Expo 2026'}
            </h2>
          </div>

          {/* 4 Real Photos from HANU Career Expo 2026 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                img: '/assets/05-tin-tuc-va-tuyen-dung/gian-hang-tuyen-dung-ifg-tri-an-doi-tac.jpg',
                cap: 'IFG nhận chứng nhận Tri Ân Quý Đối Tác tại Đại học Hà Nội (HANU)',
              },
              {
                img: '/assets/05-tin-tuc-va-tuyen-dung/le-khai-mac-hanu-career-expo-2026.jpg',
                cap: 'Đại diện IFG trên sân khấu Lễ Khai mạc HANU Career Expo 2026',
              },
              {
                img: '/assets/05-tin-tuc-va-tuyen-dung/tu-van-ung-vien-hanu-career-expo.jpg',
                cap: 'Tư vấn cơ hội nghề nghiệp E-Commerce Đông Nam Á cho sinh viên',
              },
              {
                img: '/assets/05-tin-tuc-va-tuyen-dung/doi-ngu-tuyen-dung-ifg-hanu-career-expo.jpg',
                cap: 'Đội ngũ tuyển dụng trẻ trung của IFG (#IFG We Grow Together)',
              },
            ].map((p, idx) => (
              <div
                key={idx}
                className="bg-white border border-ifg-border rounded overflow-hidden flex flex-col justify-between"
              >
                <img
                  src={p.img}
                  alt={p.cap}
                  className="w-full h-56 object-cover object-top"
                />
                <div className="p-3 text-xs font-mono text-slate-700 border-t border-ifg-border">
                  {p.cap}
                </div>
              </div>
            ))}
          </div>

          {/* Open Positions List */}
          <div className="space-y-4 pt-4">
            <h3 className="font-display font-extrabold text-2xl uppercase text-ifg-navy">
              Vị Trí Đang Tuyển Dụng (Open Positions)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {openJobs.map((job, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-ifg-border rounded p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-0.5 bg-ifg-navy text-white rounded-sm">
                      <Briefcase className="w-3 h-3 text-ifg-red" /> {job.dept}
                    </span>
                    <h4 className="font-display font-bold text-xl text-ifg-navy">
                      {job.title}
                    </h4>
                    <div className="text-xs font-mono text-slate-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-ifg-red shrink-0" />
                      <span>{job.loc}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{job.desc}</p>
                  </div>

                  <div className="pt-3 border-t border-ifg-border flex items-center justify-between text-xs font-mono">
                    <span className="text-emerald-700 flex items-center gap-1 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Đang nhận CV
                    </span>
                    <a
                      href="mailto:ifg.contact.services@gmail.com?subject=Ung%20Tuyen%20IFG"
                      className="text-ifg-red font-bold hover:underline"
                    >
                      Ứng tuyển ngay →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <QuoteFormSection />
    </div>
  );
};
