/**
 * @file src/corporate/components/CorporateProofAndContact.tsx
 * @description Chứa Mục 9 (Partners & Brands), Mục 11 (Kiểm chứng vận hành thực tế) và Mục 12 (Form yêu cầu báo giá B2B, Hotline, Zalo) hoàn toàn độc lập không điều hướng ra ngoài Landing Page.
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  PlayCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  CORE_PRODUCT_GROUPS,
  CORPORATE_ENTITY,
  CORPORATE_FIELD_REVIEWS,
  CORPORATE_TRADE_SOLUTIONS,
} from '../data/corporateData';
import { trackCorporateConversion } from '../utils/conversionTracking';
import { CorporateBrandMarquee } from './CorporateBrandMarquee';

interface CorporateProofAndContactProps {
  preselectedSubject: string;
  selectedSolutionId: string;
  selectedBrand: string;
  onSelectBrandQuote: (brandName: string) => void;
  onPreselectTestedEquipment: (productName: string) => void;
}

const QUANTITY_TIERS = [
  '5 – 15 thiết bị',
  '16 – 50 thiết bị',
  'Trên 50 thiết bị / Dự án',
] as const;

export const CorporateProofAndContact: React.FC<CorporateProofAndContactProps> = ({
  preselectedSubject,
  selectedSolutionId,
  selectedBrand,
  onSelectBrandQuote,
  onPreselectTestedEquipment,
}) => {
  const [fullName, setFullName] = useState('');
  const [companyOrTeam, setCompanyOrTeam] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [interestTopic, setInterestTopic] = useState(
    preselectedSubject || CORPORATE_TRADE_SOLUTIONS[0].title
  );
  const [quantityTier, setQuantityTier] = useState<(typeof QUANTITY_TIERS)[number]>(
    QUANTITY_TIERS[0]
  );
  const [requireVat, setRequireVat] = useState(true);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedRefCode, setSubmittedRefCode] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedSubject) {
      setInterestTopic(preselectedSubject);
      setSubmittedRefCode(null);
    }
  }, [preselectedSubject, selectedSolutionId, selectedBrand]);

  const topicOptions = useMemo(() => {
    const solutionTitles = CORPORATE_TRADE_SOLUTIONS.map((s) => s.title);
    const groupTitles = CORE_PRODUCT_GROUPS.map((g) => g.title);
    return Array.from(
      new Set([
        ...(preselectedSubject ? [preselectedSubject] : []),
        ...solutionTitles,
        ...groupTitles,
        'Trang bị tổng hợp cho xưởng / công trình',
      ])
    );
  }, [preselectedSubject]);

  const handleSubmitLead = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanPhone = contactPhone.replace(/\s+/g, '');
    const cleanEmail = contactEmail.trim();

    if (cleanName.length < 2) {
      setFormError('Vui lòng nhập họ tên người liên hệ hoặc tên doanh nghiệp.');
      return;
    }
    if (!/^[0-9+]{9,14}$/.test(cleanPhone)) {
      setFormError('Vui lòng nhập số điện thoại hợp lệ (9–11 chữ số) để kỹ thuật viên gọi lại.');
      return;
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Địa chỉ email nhận báo giá chưa đúng định dạng.');
      return;
    }

    setFormError('');
    const refCode = `GPA-B2B-${String(Date.now()).slice(-6)}`;
    setSubmittedRefCode(refCode);

    trackCorporateConversion('lead_form_submit', 'corporate_lead_form', {
      label: `${interestTopic} (${quantityTier})`,
      solutionId: selectedSolutionId || undefined,
    });
  };

  return (
    <>
      {/* 9. Partners & Brands — Đại lý ủy quyền chính hãng */}
      <section
        id="doi-tac-thuong-hieu"
        aria-label="Thương hiệu phân phối ủy quyền chính hãng"
        className="scroll-mt-24 mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
              Thương hiệu ủy quyền chính thức
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-3xl [text-wrap:balance]">
              Đối tác thiết bị toàn cầu phân phối tại GPA Tools
            </h2>
          </div>
          <span className="text-xs font-semibold text-[#52525B]">
            Chọn thương hiệu bất kỳ để gửi yêu cầu báo giá chính hãng
          </span>
        </div>

        <CorporateBrandMarquee
          selectedBrand={selectedBrand}
          onSelectBrandQuote={onSelectBrandQuote}
        />
      </section>

      {/* 11. Testimonials / Field Proof — Kiểm chứng vận hành thực tế */}
      <section
        id="kiem-chung-thuc-te"
        aria-label="Kiểm chứng thực tế thiết bị tại xưởng GPA Tools"
        className="scroll-mt-24 mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="rounded-2xl border border-[#E4E4E7] bg-white p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-4 border-b border-[#E4E4E7] pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                Kiểm chứng vận hành thực tế
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-3xl [text-wrap:balance]">
                Thử tải trực tiếp trước khi bàn giao thiết bị
              </h2>
            </div>

            <div className="flex items-center gap-2.5 text-xs font-semibold text-[#15803D]">
              <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Hỗ trợ chạy thử không tải & kiểm tra tem QR khi giao nhận</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {CORPORATE_FIELD_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#52525B]">
                    <span className="inline-flex items-center gap-1.5 font-mono font-bold text-[#0A0A0A]">
                      <PlayCircle className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                      <span>{review.reviewer}</span>
                    </span>
                    <span className="font-mono tabular-nums">
                      {review.duration} · {review.viewsLabel}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base font-bold text-[#0A0A0A]">{review.title}</h3>

                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#3F3F46] sm:text-[13px]">
                    {review.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E4E4E7] pt-3">
                  <span className="truncate text-xs font-semibold text-[#52525B]">
                    Mẫu kiểm định: {review.testedProductName}
                  </span>
                  <button
                    type="button"
                    onClick={() => onPreselectTestedEquipment(review.testedProductName)}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#DC2626] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    <span>Báo giá mẫu này</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Contact / Lead Generation — Nhận báo giá B2B, Hotline & Zalo */}
      <section
        id="bao-gia"
        aria-label="Đăng ký nhận báo giá doanh nghiệp và liên hệ tư vấn"
        className="scroll-mt-24 mx-auto max-w-[1360px] px-4 pt-6 pb-12 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Cột trái: Kênh kết nối trực tiếp B2B */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#27272A] bg-[#141414] p-6 text-white sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#FCA5A5]">
                Kênh hỗ trợ doanh nghiệp & nhà thầu
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
                Nhận bảng báo giá chiết khấu & tư vấn kỹ thuật
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D4D4D8]">
                Liên hệ trực tiếp đội ngũ kỹ thuật của {CORPORATE_ENTITY.legalName} để đối chiếu
                công suất máy, kiểm tra tồn kho số lượng lớn và nhận báo giá VAT trong ngày.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={`tel:${CORPORATE_ENTITY.hotlineDisplay.replace(/[^\d+]/g, '')}`}
                  onClick={() =>
                    trackCorporateConversion('hotline_click', 'corporate_lead_panel', {
                      label: CORPORATE_ENTITY.hotlineDisplay,
                    })
                  }
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#27272A] bg-[#18181B] px-4 py-3.5 transition-colors hover:border-[#DC2626]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#DC2626] text-white">
                      <PhoneCall className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-xs text-[#A1A1AA]">Tổng đài báo giá & kỹ thuật</div>
                      <div className="font-mono text-base font-extrabold text-white tabular-nums">
                        {CORPORATE_ENTITY.hotlineDisplay} · {CORPORATE_ENTITY.phoneDisplay}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#FCA5A5]" aria-hidden="true" />
                </a>

                <a
                  href={CORPORATE_ENTITY.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackCorporateConversion('zalo_click', 'corporate_lead_panel', {
                      label: CORPORATE_ENTITY.phoneDisplay,
                    })
                  }
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#27272A] bg-[#18181B] px-4 py-3.5 transition-colors hover:border-[#0068FF]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0068FF] text-white">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-xs text-[#A1A1AA]">Gửi danh mục vật tư qua Zalo</div>
                      <div className="font-mono text-sm font-bold text-white tabular-nums">
                        Zalo GPA Tools ({CORPORATE_ENTITY.phoneDisplay})
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#93C5FD]" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-[#27272A] pt-5 text-xs text-[#D4D4D8]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" aria-hidden="true" />
                  <span>{CORPORATE_ENTITY.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#EF4444]" aria-hidden="true" />
                  <a
                    href={`mailto:${CORPORATE_ENTITY.email}`}
                    className="hover:text-white hover:underline"
                  >
                    {CORPORATE_ENTITY.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[#27272A] bg-[#18181B] p-4 text-xs text-[#D4D4D8]">
              <div className="font-bold text-white">Thời gian tiếp nhận báo giá & bảo hành</div>
              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[#A1A1AA]">
                <span>{CORPORATE_ENTITY.hoursPurchase}</span>
                <span aria-hidden="true">·</span>
                <span>{CORPORATE_ENTITY.hoursWarranty}</span>
              </div>
            </div>
          </div>

          {/* Cột phải: Biểu mẫu yêu cầu báo giá B2B */}
          <div className="rounded-2xl border border-[#E4E4E7] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <div className="border-b border-[#F4F4F5] pb-4">
              <h3 className="text-xl font-extrabold text-[#0A0A0A]">
                Biểu mẫu yêu cầu báo giá doanh nghiệp
              </h3>
              <p className="mt-0.5 text-xs text-[#52525B]">
                Phản hồi trong giờ làm việc ({CORPORATE_ENTITY.hoursPurchase}) · Hỗ trợ xuất VAT
                điện tử
              </p>
            </div>

            {submittedRefCode ? (
              <div
                role="status"
                className="mt-6 space-y-4 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="text-base font-extrabold text-[#0A0A0A]">
                      Đã ghi nhận yêu cầu báo giá #{submittedRefCode}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#27272A]">
                      Cảm ơn <strong>{fullName}</strong>. Bộ phận B2B của{' '}
                      {CORPORATE_ENTITY.legalName} đã tiếp nhận nhu cầu về{' '}
                      <strong>{interestTopic}</strong> ({quantityTier}) và sẽ liên hệ qua số{' '}
                      <strong className="font-mono tabular-nums">{contactPhone}</strong>.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href={`tel:${CORPORATE_ENTITY.hotlineDisplay.replace(/[^\d+]/g, '')}`}
                    onClick={() =>
                      trackCorporateConversion('hotline_click', 'corporate_form_success_call')
                    }
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#DC2626] px-4 py-2 text-xs font-bold text-white hover:bg-[#B91C1C]"
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    <span>Gọi ngay {CORPORATE_ENTITY.hotlineDisplay}</span>
                  </a>
                  <a
                    href={CORPORATE_ENTITY.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackCorporateConversion('zalo_click', 'corporate_form_success_zalo')
                    }
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0068FF] px-4 py-2 text-xs font-bold text-white hover:opacity-90"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Gửi file danh sách qua Zalo</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRefCode(null);
                      setNotes('');
                    }}
                    className="inline-flex min-h-[42px] items-center rounded-lg border border-[#D4D4D8] bg-white px-4 py-2 text-xs font-semibold text-[#0A0A0A] hover:bg-[#FAFAFA] cursor-pointer"
                  >
                    Gửi yêu cầu khác
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitLead} className="mt-5 space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="corp-lead-name"
                      className="block text-xs font-semibold text-[#27272A]"
                    >
                      Họ và tên người liên hệ <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="corp-lead-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="VD: Anh Minh — Phòng vật tư"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#D4D4D8] bg-white px-3.5 text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:border-[#DC2626] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="corp-lead-company"
                      className="block text-xs font-semibold text-[#27272A]"
                    >
                      Tên công ty / Xưởng / Đội thi công
                    </label>
                    <input
                      id="corp-lead-company"
                      type="text"
                      value={companyOrTeam}
                      onChange={(e) => setCompanyOrTeam(e.target.value)}
                      placeholder="VD: Công ty Cơ khí..."
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#D4D4D8] bg-white px-3.5 text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:border-[#DC2626] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="corp-lead-phone"
                      className="block text-xs font-semibold text-[#27272A]"
                    >
                      Số điện thoại / Zalo <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="corp-lead-phone"
                      type="tel"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="09xx xxx xxx"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#D4D4D8] bg-white px-3.5 font-mono text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:border-[#DC2626] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="corp-lead-email"
                      className="block text-xs font-semibold text-[#27272A]"
                    >
                      Email nhận bảng báo giá
                    </label>
                    <input
                      id="corp-lead-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="muahang@congty.vn"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#D4D4D8] bg-white px-3.5 text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:border-[#DC2626] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="corp-lead-topic"
                      className="block text-xs font-semibold text-[#27272A]"
                    >
                      Nhóm sản phẩm / Giải pháp quan tâm
                    </label>
                    <select
                      id="corp-lead-topic"
                      value={interestTopic}
                      onChange={(e) => setInterestTopic(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#D4D4D8] bg-white px-3 text-sm text-[#0A0A0A] focus:border-[#DC2626] focus:outline-none"
                    >
                      {topicOptions.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#27272A]">
                      Quy mô đơn hàng dự kiến
                    </span>
                    <div className="mt-1.5 grid grid-cols-3 gap-1.5 rounded-lg bg-[#F4F4F5] p-1">
                      {QUANTITY_TIERS.map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setQuantityTier(tier)}
                          className={`min-h-[34px] rounded-md px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                            quantityTier === tier
                              ? 'bg-white text-[#0A0A0A] shadow-xs'
                              : 'text-[#52525B] hover:text-[#0A0A0A]'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="corp-lead-notes"
                    className="block text-xs font-semibold text-[#27272A]"
                  >
                    Danh sách model, số lượng hoặc yêu cầu kỹ thuật cụ thể
                  </label>
                  <textarea
                    id="corp-lead-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="VD: Cần báo giá 10 máy khoan pin 18V kèm pin 5.0Ah, 03 máy hàn MIG 250 và bộ tuýp 108 chi tiết giao về KCN Phú Mỹ..."
                    className="mt-1.5 w-full rounded-lg border border-[#D4D4D8] bg-white p-3 text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA] focus:border-[#DC2626] focus:outline-none"
                  />
                </div>

                <label className="flex items-center gap-2.5 text-xs font-medium text-[#3F3F46] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={requireVat}
                    onChange={(e) => setRequireVat(e.target.checked)}
                    className="h-4 w-4 rounded border-[#D4D4D8] accent-[#DC2626]"
                  />
                  <span>Cần xuất hóa đơn VAT điện tử & biên bản bàn giao thiết bị</span>
                </label>

                {formError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-semibold text-[#B91C1C]"
                  >
                    {formError}
                  </div>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#D70018] px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-sm transition-colors hover:bg-[#B91C1C] cursor-pointer"
                  >
                    <span>Gửi yêu cầu báo giá B2B</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <span className="text-[11px] text-[#52525B]">
                    Thông tin được bảo mật theo chính sách của GPA Tools.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
