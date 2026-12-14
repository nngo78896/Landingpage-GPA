/**
 * @file src/corporate/components/CorporateFooter.tsx
 * @description Chân trang độc lập hoàn toàn cho Corporate Landing Page, kế thừa 100% Design System Footer của GPA Tools (thông tin Công Ty TNHH Gia Phúc Ân, chính sách hợp tác, hình thức thanh toán, đại lý ủy quyền JASIC/DEKTON, bản đồ TX Phú Mỹ) nhưng toàn bộ thao tác chỉ diễn ra nội bộ trang Landing Page.
 */

import React, { useState } from 'react';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  PhoneCall,
  X,
} from 'lucide-react';
import { CORPORATE_ENTITY } from '../data/corporateData';
import { trackCorporateConversion } from '../utils/conversionTracking';

interface CorporateFooterProps {
  onJumpToSection: (sectionId: string) => void;
  onSelectBrandQuote: (brandName: string) => void;
}

const SHOWROOM = {
  label: 'TX Phú Mỹ (Trụ sở chính)',
  city: CORPORATE_ENTITY.cityLabel,
  address: CORPORATE_ENTITY.address,
  hours: `${CORPORATE_ENTITY.hoursPurchase} · ${CORPORATE_ENTITY.hoursWarranty}`,
  phone: CORPORATE_ENTITY.phoneDisplay,
  lat: 10.5928,
  lng: 107.0496,
  bbox: '107.0410%2C10.5865%2C107.0585%2C10.5990',
};

const CORPORATE_POLICY_DETAILS: Record<string, string> = {
  'Chính sách thanh toán':
    'Công Ty TNHH Gia Phúc Ân hỗ trợ đa dạng hình thức thanh toán doanh nghiệp & công trình: chuyển khoản công ty xuất hóa đơn VAT điện tử, COD đồng kiểm, VNPAY, MoMo, ZaloPay, thẻ VISA và mPOS.',
  'Chính sách xử lí khiếu nại':
    'Mọi phản ánh về chất lượng thiết bị, phụ kiện hoặc tiến độ bàn giao được tiếp nhận trực tiếp qua số 0977446556 (8h - 22h) và email sale.giaphucan@gmail.com, cam kết xử lý dứt điểm trong 24 giờ.',
  'Chính sách vận chuyển và giao nhận':
    'Giao hỏa tốc trong ngày tại TX Phú Mỹ, Bà Rịa - Vũng Tàu, TP.HCM và gửi chành xe / chuyển phát toàn quốc 1–3 ngày kèm đóng gói chống sốc tiêu chuẩn.',
  'Chính sách kiểm hàng':
    'Khách hàng và đại diện đơn vị nhận hàng được mở kiện kiểm tra đúng model, tem chống giả QR, đủ phụ kiện và chạy thử không tải trước khi nghiệm thu.',
  'Chính sách bảo hành':
    'Thiết bị điện và máy pin chính hãng bảo hành điện tử theo số điện thoại từ 6 đến 36 tháng theo tiêu chuẩn Jasic, Dekton, Makita, Milwaukee, DeWalt, Bosch tại 352 Độc Lập (QL 51), TX Phú Mỹ.',
  'Chính sách bảo mật thông tin':
    'Thông tin doanh nghiệp, số điện thoại và hồ sơ báo giá chỉ phục vụ cho việc tư vấn kỹ thuật, giao nhận và xuất hóa đơn VAT; tuyệt đối không chia sẻ cho bên thứ ba.',
  'Kênh Facebook chính thức GPA Tools':
    'Fanpage Facebook chính thức của Công Ty TNHH Gia Phúc Ân (GPA Tools) cập nhật video thử tải thiết bị, hướng dẫn vận hành an toàn và bảng tin kỹ thuật.',
  'Kênh Zalo chính thức GPA Tools':
    'Kết nối trực tiếp Zalo GPA Tools qua số 0977446556 (8h - 22h) để gửi danh sách vật tư, hình ảnh phụ kiện cần tìm và nhận báo giá B2B nhanh.',
};

const PaymentMethodTiles: React.FC = () => (
  <div
    className="mt-3 flex flex-wrap items-center gap-2"
    aria-label="Các hình thức thanh toán được chấp nhận"
  >
    <div
      title="AlePay"
      className="flex h-11 w-11 flex-col items-center justify-center rounded-lg border border-[#E4E4E7] bg-white px-1 shadow-xs"
    >
      <div className="flex items-center text-[10px] font-extrabold leading-none tracking-tight">
        <span className="text-[#F59E0B]">Ale</span>
        <span className="text-[#0284C7]">Pay</span>
      </div>
      <span className="mt-0.5 text-[5.5px] font-medium leading-none text-[#71717A]">
        payment simplified
      </span>
    </div>

    <div
      title="VNPAY"
      className="flex h-11 w-11 flex-col items-center justify-center rounded-lg border border-[#E4E4E7] bg-white px-1 shadow-xs"
    >
      <div className="flex items-center justify-center">
        <span className="inline-block h-2.5 w-2.5 -rotate-45 rounded-[2px] bg-[#005BAA]" />
        <span className="-ml-1 inline-block h-2.5 w-2.5 -rotate-45 rounded-[2px] bg-[#ED1C24]" />
      </div>
      <div className="mt-1 text-[8px] font-black leading-none tracking-tight">
        <span className="text-[#ED1C24]">VN</span>
        <span className="text-[#005BAA]">PAY</span>
      </div>
    </div>

    <div
      title="MoMo"
      className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white p-1.5 shadow-xs"
    >
      <div className="flex h-full w-full flex-col items-center justify-center rounded-[5px] bg-[#A50064] text-[9px] font-black leading-[0.88] text-white">
        <span>mo</span>
        <span>mo</span>
      </div>
    </div>

    <div
      title="mPOS.vn"
      className="flex h-11 w-11 flex-col items-center justify-center rounded-lg border border-[#E4E4E7] bg-white px-0.5 shadow-xs"
    >
      <div className="flex items-center gap-0.5 text-[7.5px] font-black leading-none">
        <span className="rounded-[2px] bg-[#EA580C] px-1 py-0.5 text-white">m</span>
        <span className="text-[#D97706]">POS</span>
        <span className="text-[6px] font-semibold text-[#71717A]">.vn</span>
      </div>
    </div>

    <div
      title="VISA"
      className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#1E3A8A] bg-[#1434CB] shadow-xs"
    >
      <span className="text-[11px] font-black italic tracking-wider text-white">VISA</span>
    </div>

    <div
      title="ZaloPay"
      className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#0068FF] bg-[#0068FF] p-[3px] shadow-xs"
    >
      <div className="flex h-full w-full flex-col items-center justify-center rounded-[5px] bg-white leading-none">
        <span className="text-[8.5px] font-extrabold text-[#0068FF]">Zalo</span>
        <span className="mt-0.5 rounded-[2px] bg-[#00B14F] px-1 py-[1px] text-[7.5px] font-extrabold text-white">
          Pay
        </span>
      </div>
    </div>
  </div>
);

export const CorporateFooter: React.FC<CorporateFooterProps> = ({
  onJumpToSection,
  onSelectBrandQuote,
}) => {
  const [callbackEmail, setCallbackEmail] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackFeedback, setCallbackFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [activePolicyModal, setActivePolicyModal] = useState<{
    title: string;
    body: string;
  } | null>(null);

  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${SHOWROOM.bbox}&layer=mapnik&marker=${SHOWROOM.lat}%2C${SHOWROOM.lng}`;
  const externalMapUrl = `https://www.openstreetmap.org/?mlat=${SHOWROOM.lat}&mlon=${SHOWROOM.lng}#map=17/${SHOWROOM.lat}/${SHOWROOM.lng}`;

  const handleQuickProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailTrim = callbackEmail.trim();
    const phoneTrim = callbackPhone.trim();

    if (!emailTrim.includes('@') || emailTrim.length < 5) {
      setCallbackFeedback({
        type: 'error',
        message: 'Vui lòng nhập email hợp lệ để nhận hồ sơ năng lực & bảng giá B2B.',
      });
      return;
    }
    if (!/^[0-9+\s]{9,14}$/.test(phoneTrim)) {
      setCallbackFeedback({
        type: 'error',
        message: 'Vui lòng nhập số điện thoại hợp lệ (9–11 chữ số).',
      });
      return;
    }

    trackCorporateConversion('lead_form_submit', 'corporate_footer_quick_request');
    setCallbackFeedback({
      type: 'success',
      message: `Đã ghi nhận yêu cầu gửi bảng giá B2B! Hỗ trợ gấp vui lòng gọi ${CORPORATE_ENTITY.phoneDisplay} hoặc gửi mail về ${CORPORATE_ENTITY.email}.`,
    });
  };

  const openPolicyInfo = (title: string) => {
    setActivePolicyModal({
      title,
      body:
        CORPORATE_POLICY_DETAILS[title] ??
        `${CORPORATE_ENTITY.legalName} cam kết cung cấp thiết bị chính hãng, xuất VAT đầy đủ và bảo hành điện tử theo số điện thoại.`,
    });
  };

  return (
    <footer className="border-t border-[#E4E4E7] bg-white text-[#27272A]">
      <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Cột 1: Thông tin pháp nhân Công Ty TNHH Gia Phúc Ân */}
          <div className="space-y-5">
            <div>
              <h2 className="text-[16px] font-bold text-[#0A0A0A]">{CORPORATE_ENTITY.legalName}</h2>
              <ul className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-[#3F3F46]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                  <span>{CORPORATE_ENTITY.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                  <a
                    href={`tel:${CORPORATE_ENTITY.phoneDisplay}`}
                    onClick={() =>
                      trackCorporateConversion('hotline_click', 'corporate_footer_phone')
                    }
                    className="font-mono font-medium text-[#27272A] hover:text-[#DC2626] transition-colors tabular-nums"
                  >
                    {CORPORATE_ENTITY.phoneDisplay} (8h - 22h)
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                  <a
                    href={`mailto:${CORPORATE_ENTITY.email}`}
                    className="text-[#27272A] hover:text-[#DC2626] transition-colors"
                  >
                    {CORPORATE_ENTITY.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                  <div>
                    <div>Thời gian làm việc:</div>
                    <div>{CORPORATE_ENTITY.hoursPurchase}</div>
                    <div>{CORPORATE_ENTITY.hoursWarranty}</div>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[14px] font-bold text-[#0A0A0A]">Kết nối với GPA Tools</h3>
              <div className="mt-2.5 flex items-center gap-2.5">
                <button
                  type="button"
                  aria-label="Kết nối GPA Tools trên Facebook"
                  onClick={() => openPolicyInfo('Kênh Facebook chính thức GPA Tools')}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-xs transition-opacity hover:opacity-90 cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2V11H7.5v3h2.6v8h3.4z" />
                  </svg>
                </button>

                <a
                  href={CORPORATE_ENTITY.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat Zalo trực tiếp với GPA Tools"
                  onClick={() => trackCorporateConversion('zalo_click', 'corporate_footer_icon')}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0068FF] text-white shadow-xs transition-opacity hover:opacity-90"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M12 3C6.8 3 2.5 6.6 2.5 11.1c0 2.5 1.3 4.8 3.5 6.3-.2 1.2-.8 2.4-1.5 3.2 1.6-.1 3.3-.7 4.4-1.4 1 .3 2 .4 3.1.4 5.2 0 9.5-3.6 9.5-8.5S17.2 3 12 3z"
                      fill="#FFFFFF"
                    />
                    <text
                      x="12"
                      y="13.2"
                      textAnchor="middle"
                      fill="#0068FF"
                      fontSize="5.8"
                      fontWeight="900"
                      fontFamily="sans-serif"
                    >
                      Zalo
                    </text>
                  </svg>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <div className="inline-flex h-8 items-center gap-1 rounded bg-[#007BC1] px-2 text-white shadow-2xs">
                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/70 text-[10px] font-black">
                  ✓
                </span>
                <div className="leading-[0.95]">
                  <div className="text-[7px] font-bold uppercase tracking-tight">ĐÃ THÔNG BÁO</div>
                  <div className="text-[6.5px] font-semibold uppercase text-white/90">
                    BỘ CÔNG THƯƠNG
                  </div>
                </div>
              </div>

              <div
                title="Chứng nhận thương hiệu chính hãng"
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#DC2626] bg-[#FEF2F2] text-[7px] font-black uppercase leading-none text-[#DC2626]"
              >
                <span className="text-center">
                  GPA
                  <br />
                  100%
                </span>
              </div>

              <div className="inline-flex h-8 overflow-hidden rounded border border-[#65A30D] bg-white shadow-2xs">
                <span className="flex items-center bg-[#65A30D] px-1.5 text-[8px] font-black tracking-tight text-white">
                  DMCA
                </span>
                <span className="flex items-center px-1.5 text-[7px] font-extrabold text-[#365314]">
                  PROTECTED
                </span>
              </div>

              <div className="inline-flex h-8 items-center gap-1 rounded border border-[#EAB308] bg-white px-1.5 shadow-2xs">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#CA8A04] text-[8px] font-black text-white">
                  ★
                </span>
                <div className="leading-[0.95]">
                  <div className="text-[7px] font-black text-[#1E3A8A]">NCSC</div>
                  <div className="text-[6px] font-bold text-[#92400E]">TÍN NHIỆM MẠNG</div>
                </div>
              </div>
            </div>
          </div>

          {/* Cột 2: Chính sách hợp tác & bán hàng */}
          <div className="space-y-4">
            <div>
              <h2 className="text-[16px] font-bold text-[#0A0A0A]">Chính sách bán hàng</h2>
              <ul className="mt-3 space-y-2.5 text-[13.5px] text-[#3F3F46]">
                {[
                  'Chính sách thanh toán',
                  'Chính sách xử lí khiếu nại',
                  'Chính sách vận chuyển và giao nhận',
                  'Chính sách kiểm hàng',
                  'Chính sách bảo hành',
                  'Chính sách bảo mật thông tin',
                ].map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => openPolicyInfo(label)}
                      className="text-left hover:text-[#DC2626] hover:underline transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => onJumpToSection('bao-gia')}
                className="rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2 text-xs font-semibold text-[#27272A] hover:border-[#DC2626] hover:text-[#DC2626] transition-colors cursor-pointer"
              >
                Đăng ký nhận báo giá B2B
              </button>
            </div>
          </div>

          {/* Cột 3: Điều hướng nội bộ trang + Thanh toán + Cửa hàng ủy quyền */}
          <div className="space-y-5">
            <div>
              <h2 className="text-[16px] font-bold text-[#0A0A0A]">Danh mục trang</h2>
              <ul className="mt-3 space-y-2.5 text-[13.5px] text-[#3F3F46]">
                <li>
                  <button
                    type="button"
                    onClick={() => onJumpToSection('ve-gpa-tools')}
                    className="text-left hover:text-[#DC2626] hover:underline transition-colors cursor-pointer"
                  >
                    Giới thiệu công ty
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onJumpToSection('san-pham-cot-loi')}
                    className="text-left hover:text-[#DC2626] hover:underline transition-colors cursor-pointer"
                  >
                    Thiết bị cốt lõi
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onJumpToSection('giai-phap-doanh-nghiep')}
                    className="text-left hover:text-[#DC2626] hover:underline transition-colors cursor-pointer"
                  >
                    Giải pháp doanh nghiệp
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onJumpToSection('doi-tac-thuong-hieu')}
                    className="text-left hover:text-[#DC2626] hover:underline transition-colors cursor-pointer"
                  >
                    Đối tác thương hiệu
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[15px] font-bold text-[#0A0A0A]">Hình thức thanh toán</h3>
              <PaymentMethodTiles />
            </div>

            <div>
              <h3 className="text-[15px] font-bold text-[#0A0A0A]">Cửa hàng uỷ quyền</h3>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectBrandQuote('Jasic')}
                  title="Yêu cầu báo giá máy hàn JASIC chính hãng"
                  className="flex h-12 items-center justify-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-white px-2.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#EA580C] cursor-pointer"
                >
                  <svg viewBox="0 0 36 28" className="h-5 w-6 shrink-0" aria-hidden="true">
                    <polygon points="10,2 2,20 18,12" fill="#EA580C" />
                    <polygon points="18,12 2,20 14,26 30,10" fill="#27272A" />
                  </svg>
                  <span className="text-[15px] font-black tracking-tight text-[#27272A]">
                    JASIC
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectBrandQuote('Dekton')}
                  title="Yêu cầu báo giá thiết bị DEKTON chính hãng"
                  className="flex h-12 items-center justify-center gap-1.5 rounded-lg border border-[#14532D] bg-[#1B4332] px-2.5 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#14532D] cursor-pointer"
                >
                  <svg viewBox="0 0 26 24" className="h-5 w-5 shrink-0" aria-hidden="true">
                    <path
                      d="M6 3h11c5 0 7 3.5 5.5 9S17 21 11 21H2l1.2-4.2h7c2.7 0 4.5-1.8 5.2-4.8.7-3-.4-4.8-3.2-4.8H4.8L6 3z"
                      fill="#FFFFFF"
                    />
                  </svg>
                  <div className="text-left leading-none">
                    <div className="text-[12px] font-black italic tracking-tight text-[#EF4444]">
                      DEKTON<sup className="ml-0.5 text-[6px] font-normal text-white">®</sup>
                    </div>
                    <div className="mt-0.5 border-t border-white/40 pt-0.5 text-[7px] font-medium italic text-white/95">
                      by Robert Metabo
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Cột 4: Nhận hồ sơ năng lực & bảng giá */}
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-wide text-[#0A0A0A]">
              NHẬN HỒ SƠ NĂNG LỰC & BẢNG GIÁ
            </h3>
            <div className="mt-2 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] p-2.5 text-xs">
              <p className="font-bold text-[#DC2626]">Ưu đãi báo giá doanh nghiệp</p>
              <p className="mt-0.5 text-[11px] text-[#52525B]">
                Áp dụng chính sách chiết khấu theo số lượng từ 5 thiết bị & xuất VAT trong ngày
              </p>
            </div>

            <form onSubmit={handleQuickProfileSubmit} className="mt-2.5 space-y-2.5">
              <div>
                <label
                  htmlFor="corp-footer-email"
                  className="block text-xs font-medium text-[#3F3F46]"
                >
                  Email doanh nghiệp / Cá nhân
                </label>
                <input
                  id="corp-footer-email"
                  type="email"
                  value={callbackEmail}
                  onChange={(e) => setCallbackEmail(e.target.value)}
                  placeholder="Nhập email nhận bảng giá"
                  className="mt-1 h-9 w-full rounded-lg border border-[#D4D4D8] bg-white px-3 text-xs text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:border-[#DC2626] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="corp-footer-phone"
                  className="block text-xs font-medium text-[#3F3F46]"
                >
                  Số điện thoại / Zalo
                </label>
                <input
                  id="corp-footer-phone"
                  type="tel"
                  value={callbackPhone}
                  onChange={(e) => setCallbackPhone(e.target.value)}
                  placeholder="Nhập số điện thoại liên hệ"
                  className="mt-1 h-9 w-full rounded-lg border border-[#D4D4D8] bg-white px-3 text-xs text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:border-[#DC2626] focus:outline-none"
                />
              </div>

              <p className="text-[11px] leading-snug text-[#52525B]">
                Bằng việc gửi thông tin, bạn đồng ý với{' '}
                <button
                  type="button"
                  onClick={() => openPolicyInfo('Chính sách bảo mật thông tin')}
                  className="font-semibold text-[#DC2626] hover:underline cursor-pointer"
                >
                  Chính sách bảo mật của GPA Tools.
                </button>
              </p>

              {callbackFeedback && (
                <div
                  role="status"
                  className={`rounded-lg border px-2.5 py-2 text-[11px] font-medium ${
                    callbackFeedback.type === 'success'
                      ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]'
                      : 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]'
                  }`}
                >
                  {callbackFeedback.message}
                </div>
              )}

              <button
                type="submit"
                className="h-10 w-full rounded-lg bg-[#D70018] text-xs font-bold uppercase tracking-wide text-white hover:bg-[#B91C1C] transition-colors cursor-pointer"
              >
                NHẬN BẢNG GIÁ NGAY
              </button>
            </form>
          </div>
        </div>

        {/* Khối Trụ sở chính & Bản đồ OpenStreetMap */}
        <div
          id="showrooms"
          className="mt-8 rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-4 sm:p-5"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2 lg:max-w-md">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                <h3 className="text-sm font-bold text-[#0A0A0A]">Trụ sở & Khu thử tải thiết bị</h3>
              </div>
              <p className="text-xs leading-relaxed text-[#52525B]">
                Quý đối tác và kỹ sư công trình có thể đến trực tiếp trụ sở để kiểm tra tải máy,
                thử dòng hàn và trao đổi phương án cung ứng thiết bị.
              </p>

              <div className="inline-flex items-center rounded-lg bg-[#DC2626] px-3 py-1.5 text-xs font-semibold text-white">
                {SHOWROOM.label}
              </div>

              <div className="space-y-1.5 rounded-xl border border-[#E4E4E7] bg-white p-3 text-xs">
                <div className="font-bold text-[#0A0A0A]">{SHOWROOM.address}</div>
                <div className="flex items-center gap-1.5 text-[#52525B]">
                  <Clock className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
                  <span>{SHOWROOM.hours}</span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <a
                    href={`tel:${SHOWROOM.phone}`}
                    className="inline-flex items-center gap-1 font-mono font-bold text-[#0A0A0A] hover:text-[#DC2626] tabular-nums"
                  >
                    <PhoneCall className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
                    <span>{SHOWROOM.phone}</span>
                  </a>
                  <a
                    href={externalMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0A0A0A] px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#DC2626] transition-colors"
                  >
                    <span>Mở bản đồ lớn</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-hidden rounded-xl border border-[#E4E4E7] bg-white">
              <iframe
                title={`Bản đồ Showroom GPA Tools ${SHOWROOM.city}`}
                src={osmEmbedUrl}
                loading="lazy"
                className="h-48 w-full border-0 sm:h-56"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Dải thông tin pháp lý cuối trang */}
      <div className="border-t border-[#E4E4E7] bg-[#F4F4F5] py-7 text-[#52525B]">
        <div className="mx-auto max-w-[1360px] px-4 text-center sm:px-6 lg:px-8">
          <p className="mx-auto max-w-4xl text-[11px] leading-relaxed text-[#52525B]">
            {CORPORATE_ENTITY.legalName} (GPA Tools) — Địa chỉ: {CORPORATE_ENTITY.address}. Điện
            thoại: {CORPORATE_ENTITY.phoneDisplay} (8h - 22h) · Email: {CORPORATE_ENTITY.email}.
          </p>
        </div>
      </div>

      {/* Hộp thoại xem chi tiết chính sách */}
      {activePolicyModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="corp-footer-policy-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setActivePolicyModal(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#E4E4E7] bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 id="corp-footer-policy-title" className="text-base font-bold text-[#0A0A0A]">
                {activePolicyModal.title}
              </h3>
              <button
                type="button"
                onClick={() => setActivePolicyModal(null)}
                aria-label="Đóng thông báo"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#52525B] hover:bg-[#F4F4F5] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#3F3F46]">{activePolicyModal.body}</p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setActivePolicyModal(null)}
                className="min-h-[38px] rounded-lg bg-[#0A0A0A] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#DC2626] cursor-pointer"
              >
                Đã hiểu
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
