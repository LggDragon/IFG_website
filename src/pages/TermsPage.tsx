import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, ShieldAlert, FileCheck2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const TermsPage: React.FC = () => {
  const { lang } = useLanguage();

  const sections = [
    {
      id: 'sec-1',
      title: '1. Giới thiệu chung / General Introduction',
      content:
        'Chào mừng Quý Đối tác đến với Công ty Cổ phần Infinity Fulfillment Global (IFG). Khi sử dụng dịch vụ Fulfillment, Vận chuyển xuyên biên giới và Cung cấp nguyên liệu Ecom của IFG, Quý Đối tác đồng ý tuân thủ các điều khoản và quy định vận hành được nêu rõ trong văn bản này.',
    },
    {
      id: 'sec-2',
      title: '2. Định nghĩa thuật ngữ / Key Definitions',
      content:
        '• Công ty (IFG): Công ty Cổ phần Infinity Fulfillment Global.\n• Khách hàng (Đối tác B2B): Tổ chức, doanh nghiệp hoặc cá nhân sử dụng dịch vụ của IFG.\n• Dịch vụ: Lưu kho thông minh IFG, kiểm định hàng hóa, Telesales bản địa, đóng gói, vận chuyển quốc tế & nội địa, thu hộ COD và đối soát dòng tiền.',
    },
    {
      id: 'sec-3',
      title: '3. Quyền và nghĩa vụ của Khách hàng / Client Obligations',
      content:
        '• Cung cấp thông tin chính xác về tên hàng, số lượng SKU, giá trị khai báo và địa chỉ người nhận.\n• Đảm bảo hàng hóa có nguồn gốc hợp pháp, không nằm trong danh mục hàng cấm xuất nhập khẩu hoặc vi phạm sở hữu trí tuệ tại nước sở tại.\n• Thanh toán đầy đủ phí dịch vụ theo thỏa thuận hợp đồng.',
    },
    {
      id: 'sec-4',
      title: '4. Quyền và nghĩa vụ của IFG / IFG Commitments',
      content:
        '• Cung cấp dịch vụ kho vận thông minh IFG, Telesales và vận chuyển đúng chất lượng cam kết.\n• Không yêu cầu số lượng đơn tối thiểu (No MOQ) đối với từng khách hàng.\n• Thực hiện đối soát và thanh toán tiền thu hộ COD cố định 2 lần/tuần vào Thứ 4 và Thứ 6 một cách minh bạch, chính xác.\n• Bảo mật tuyệt đối dữ liệu sản phẩm, nguồn hàng và danh sách khách hàng của Đối tác.',
    },
    {
      id: 'sec-5',
      title: '5. Chính sách phí, Thu hộ COD & Đối soát Thứ 4 - Thứ 6',
      content:
        '• Mô hình phí Pay-as-you-go: Khách hàng chỉ trả phí theo đúng khối lượng/số lượng đơn thực tế phát sinh.\n• Lịch đối soát COD cố định: Thứ 4 và Thứ 6 hàng tuần. Tiền COD sau khi khấu trừ phí dịch vụ theo bảng kê chi tiết sẽ được quy đổi sang VNĐ theo tỷ giá niêm yết của IFG và chuyển khoản về tài khoản ngân hàng đã đăng ký của Đối tác.',
    },
    {
      id: 'sec-6',
      title: '6. Chính sách bồi thường & Giới hạn trách nhiệm / Liability & Claims',
      content:
        '• IFG chịu trách nhiệm bồi thường trong trường hợp hàng hóa bị mất mát hoặc hư hỏng do lỗi lưu kho hoặc đóng gói của IFG theo hạn mức bảo hiểm hàng hóa trong hợp đồng.\n• IFG được miễn trừ trách nhiệm trong các trường hợp bất khả kháng (thiên tai, dịch bệnh, chiến tranh, thay đổi chính sách hải quan đột xuất) hoặc lỗi do Khách hàng khai báo sai chủng loại hàng hóa.',
    },
    {
      id: 'sec-7',
      title: '7. Giải quyết tranh chấp / Dispute Resolution',
      content:
        'Mọi vướng mắc phát sinh trong quá trình hợp tác sẽ được ưu tiên giải quyết thông qua thương lượng thiện chí giữa hai bên. Trường hợp không đạt được thỏa thuận, vụ việc sẽ được đưa ra cơ quan có thẩm quyền tại Việt Nam theo quy định của pháp luật.',
    },
  ];

  return (
    <div className="bg-ifg-surface min-h-screen">
      {/* Header */}
      <section className="bg-ifg-navy text-white py-14 border-b border-white/10 bg-technical-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link to="/" className="hover:text-white">
              HOME
            </Link>
            <span>/</span>
            <span className="text-ifg-red uppercase">TERMS & CONDITIONS</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl uppercase">
            {lang === 'zh'
              ? '服务条款与运营规范 (Terms & Conditions)'
              : lang === 'en'
              ? 'B2B Terms & Operational Policies'
              : 'Điều Khoản Và Quy Định Dịch Vụ B2B'}
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Table of Contents */}
          <aside className="lg:col-span-4 bg-white border border-ifg-border rounded p-6 lg:sticky lg:top-28 space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-ifg-red">
              <Scale className="w-4 h-4" />
              <span>DANH MỤC ĐIỀU KHOẢN</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm font-medium text-ifg-navy">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="block p-2 rounded hover:bg-ifg-surface hover:text-ifg-red transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-ifg-border text-xs text-slate-500 space-y-1">
              <div className="font-semibold text-ifg-navy flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-emerald-600" />
                <span>Hiệu lực áp dụng: 2026</span>
              </div>
              <p>Công ty Cổ phần Infinity Fulfillment Global</p>
            </div>
          </aside>

          {/* Right Clauses */}
          <div className="lg:col-span-8 space-y-5">
            <div className="bg-amber-50 border border-amber-200 rounded p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
              <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong>Tóm tắt các cam kết vận hành quan trọng:</strong> Đối soát & thanh toán COD cố định <strong>2 lần/tuần (Thứ 4 & Thứ 6)</strong> · <strong>Không yêu cầu số lượng đơn tối thiểu (No MOQ)</strong> · Bảo mật tuyệt đối thông tin sản phẩm và nguồn hàng của Đối tác.
              </div>
            </div>

            {sections.map((s) => (
              <div
                key={s.id}
                id={s.id}
                className="bg-white border border-ifg-border rounded p-6 sm:p-8 space-y-3"
              >
                <h2 className="font-display font-extrabold text-2xl text-ifg-navy">
                  {s.title}
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {s.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
