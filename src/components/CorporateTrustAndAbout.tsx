/**
 * @file src/corporate/components/CorporateTrustAndAbout.tsx
 * @description Mục 3 (Trust Bar), Mục 4 (About Company) và Mục 5 (Core Products / Services) hoàn toàn độc lập với xem chi tiết cấu hình tại chỗ (không điều hướng sang website bán hàng hay Admin).
 */

import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ListChecks,
  Maximize2,
  Pause,
  Play,
  ShieldCheck,
  Truck,
  Wrench,
  X,
} from 'lucide-react';
import {
  CORE_PRODUCT_GROUPS,
  CoreProductGroupCard,
  CORPORATE_ENTITY,
  CORPORATE_TRUST_PILLARS,
  CORPORATE_WORKSHOP_SLIDES,
} from '../data/corporateData';

interface CorporateTrustAndAboutProps {
  onSelectCategoryQuote: (categoryTitle: string, source: string) => void;
  onJumpToSection: (sectionId: string) => void;
}

function formatSeconds(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export const CorporateTrustAndAbout: React.FC<CorporateTrustAndAboutProps> = ({
  onSelectCategoryQuote,
  onJumpToSection,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedSeconds, setElapsedSeconds] = useState(6);
  const [expandedMedia, setExpandedMedia] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [inspectedGroup, setInspectedGroup] = useState<CoreProductGroupCard | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const totalSeconds = 48;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => (prev + 1) % totalSeconds);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    if (!expandedMedia && !profileModalOpen && !inspectedGroup) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpandedMedia(false);
        setProfileModalOpen(false);
        setInspectedGroup(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedMedia, profileModalOpen, inspectedGroup]);

  const activeSlideIndex =
    Math.floor((elapsedSeconds / totalSeconds) * CORPORATE_WORKSHOP_SLIDES.length) %
    CORPORATE_WORKSHOP_SLIDES.length;
  const currentSlide = CORPORATE_WORKSHOP_SLIDES[activeSlideIndex];
  const progressPercent = Math.round(((elapsedSeconds + 1) / totalSeconds) * 100);

  return (
    <>
      {/* 3. Trust Bar — Cam kết pháp lý & tiêu chuẩn cung ứng */}
      <section
        aria-label="Cam kết vận hành và bảo chứng thương hiệu GPA Tools"
        className="mx-auto max-w-[1360px] px-4 pt-8 sm:px-6 lg:px-8"
      >
        <div className="rounded-2xl border border-[#E4E4E7] bg-white px-5 py-6 shadow-xs sm:px-7">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-[#E4E4E7]">
            {CORPORATE_TRUST_PILLARS.map((item, idx) => (
              <div
                key={item.id}
                className={
                  idx === 0
                    ? 'lg:pr-5'
                    : idx === CORPORATE_TRUST_PILLARS.length - 1
                      ? 'lg:pl-5'
                      : 'lg:px-5'
                }
              >
                <div className="font-mono text-lg font-extrabold tracking-tight text-[#DC2626] tabular-nums">
                  {item.metric}
                </div>
                <div className="mt-1 text-sm font-bold text-[#0A0A0A]">{item.title}</div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#52525B]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. About Company — Về Công Ty TNHH Gia Phúc Ân (GPA Tools) */}
      <section
        id="ve-gpa-tools"
        aria-label="Giới thiệu doanh nghiệp GPA Tools"
        className="scroll-mt-24 mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="relative overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white p-5 sm:p-8 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 hidden h-full w-1/2 lg:block"
          >
            <div className="absolute top-6 right-16 h-64 w-56 bg-[#F4F4F5]/75" />
            <div className="absolute top-28 right-0 h-52 w-36 bg-[#FEF2F2]/60" />
            <div className="absolute right-10 bottom-0 h-44 w-44 rounded-tl-full bg-[#F4F4F5]/80" />
          </div>

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Trình chiếu ảnh xưởng & showroom bo góc bất đối xứng */}
            <div className="lg:col-span-6">
              <div className="relative pb-3.5 pr-3.5 sm:pb-4 sm:pr-4">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-3 translate-y-3 rounded-tl-none rounded-tr-[56px] rounded-br-xl rounded-bl-[56px] bg-[#E4E4E7]/75 sm:translate-x-4 sm:translate-y-4 sm:rounded-tr-[88px] sm:rounded-bl-[88px]"
                />
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-tl-none rounded-tr-[56px] rounded-br-xl rounded-bl-[56px] bg-[#0A0A0A] shadow-md sm:rounded-tr-[88px] sm:rounded-bl-[88px]">
                  <img
                    src={currentSlide.src}
                    alt={currentSlide.caption}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pt-10 pb-3 text-white sm:px-6">
                    <div className="mb-2 flex items-center justify-between gap-2 text-xs font-medium text-white/95">
                      <span className="truncate">{currentSlide.caption}</span>
                      <span className="shrink-0 font-mono text-[11px] font-bold text-[#FCA5A5] uppercase">
                        GPA Showroom
                      </span>
                    </div>

                    <div
                      role="slider"
                      tabIndex={0}
                      aria-label="Tiến độ trình chiếu hình ảnh xưởng GPA Tools"
                      aria-valuemin={0}
                      aria-valuemax={totalSeconds}
                      aria-valuenow={elapsedSeconds}
                      className="mb-2.5 h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-white/30"
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
                        setElapsedSeconds(Math.floor(ratio * (totalSeconds - 1)));
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') {
                          setElapsedSeconds((prev) => (prev + 12) % totalSeconds);
                        } else if (e.key === 'ArrowLeft') {
                          setElapsedSeconds((prev) => (prev - 12 + totalSeconds) % totalSeconds);
                        }
                      }}
                    >
                      <div
                        className="h-full rounded-full bg-white transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setIsPlaying((p) => !p)}
                          aria-label={isPlaying ? 'Tạm dừng trình chiếu' : 'Phát trình chiếu'}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
                        >
                          {isPlaying ? (
                            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Play className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                        <span className="font-mono text-xs font-medium text-white/95 tabular-nums">
                          {formatSeconds(elapsedSeconds)} / {formatSeconds(totalSeconds)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setExpandedMedia(true)}
                        aria-label="Phóng to hình ảnh giới thiệu GPA Tools"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/90 hover:bg-white/15 cursor-pointer"
                      >
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Cột phải: Giới thiệu doanh nghiệp */}
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                Giới thiệu doanh nghiệp
              </p>
              <h2 className="mt-2 text-2xl font-extrabold uppercase tracking-tight leading-[1.2] text-[#0A0A0A] sm:text-3xl lg:text-[34px] [text-wrap:balance]">
                ĐỐI TÁC THIẾT BỊ <span className="text-[#DC2626]">GPA TOOLS</span> VIỆT NAM
              </h2>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#3F3F46] sm:text-[15px]">
                <p>
                  <strong className="font-semibold text-[#0A0A0A]">
                    {CORPORATE_ENTITY.legalName} (GPA Tools)
                  </strong>{' '}
                  chuyên phân phối dụng cụ cầm tay, máy khoan pin, máy hàn công nghiệp và thiết bị đo
                  lường chính hãng cho thợ kỹ thuật, xưởng cơ khí và nhà thầu công trình trên toàn
                  quốc từ trụ sở tại {CORPORATE_ENTITY.address}.
                </p>
                <p>
                  Chúng tôi tập trung vào{' '}
                  <strong className="font-semibold text-[#0A0A0A]">
                    giải pháp thiết bị đồng bộ công suất – sẵn phụ kiện thay thế
                  </strong>{' '}
                  kèm chính sách kiểm hàng không tải trước khi thanh toán, bảo hành điện tử theo số
                  điện thoại và xuất hóa đơn VAT điện tử trong ngày cho doanh nghiệp.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setProfileModalOpen(true)}
                  className="inline-flex items-center gap-3 rounded-full bg-[#DC2626] py-2 pr-2 pl-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B91C1C] cursor-pointer"
                >
                  <span>Xem hồ sơ năng lực</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#DC2626]">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onJumpToSection('nang-luc-cung-ung')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4D4D8] bg-white px-4 py-2 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#DC2626] hover:text-[#DC2626] cursor-pointer"
                >
                  <ListChecks className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                  <span>Quy trình cung ứng B2B</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Core Products / Services — Danh mục thiết bị cốt lõi */}
      <section
        id="san-pham-cot-loi"
        aria-label="Danh mục thiết bị cốt lõi GPA Tools"
        className="scroll-mt-24 mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
              Danh mục thiết bị & dịch vụ kỹ thuật
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-3xl [text-wrap:balance]">
              Nhóm sản phẩm cung ứng chủ lực
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategoryQuote('Danh mục thiết bị tổng hợp B2B', 'core_products_header')}
            className="inline-flex min-h-[40px] items-center gap-1.5 self-start text-sm font-bold text-[#DC2626] hover:underline whitespace-nowrap shrink-0 sm:self-auto cursor-pointer"
          >
            <span>Nhận bảng giá sỉ & chiết khấu dự án</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CORE_PRODUCT_GROUPS.map((group) => {
            const imgBroken = Boolean(failedImages[group.id]);

            return (
              <article
                key={group.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#DC2626]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E4E4E7] bg-[#F4F4F5]">
                  {imgBroken ? (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4F4F5] p-6 text-center">
                      <Wrench className="h-9 w-9 text-[#DC2626]" aria-hidden="true" />
                      <span className="mt-2 text-sm font-bold text-[#0A0A0A]">{group.title}</span>
                    </div>
                  ) : (
                    <img
                      src={group.imageUrl}
                      alt={group.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((prev) => ({ ...prev, [group.id]: true }))}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#52525B]">
                    <span className="font-mono font-bold text-[#DC2626]">{group.index}</span>
                    <span>{group.brandsText}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-[#0A0A0A]">{group.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#3F3F46]">
                    {group.summary}
                  </p>

                  <p className="mt-3 text-xs font-semibold text-[#52525B]">{group.specsHighlight}</p>

                  <div className="mt-5 flex items-center gap-2.5 border-t border-[#F4F4F5] pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectCategoryQuote(group.title, `core_product_${group.id}`)
                      }
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-lg bg-[#DC2626] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#B91C1C] whitespace-nowrap cursor-pointer"
                    >
                      Báo giá nhóm này
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectedGroup(group)}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#D4D4D8] bg-white px-3.5 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] whitespace-nowrap cursor-pointer"
                    >
                      Xem cấu hình
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Modal phóng to hình ảnh showroom */}
      {expandedMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Hình ảnh xưởng và thiết bị GPA Tools"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setExpandedMedia(false)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-[#0A0A0A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setExpandedMedia(false)}
              aria-label="Đóng khung xem ảnh"
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <img
              src={currentSlide.src}
              alt={currentSlide.caption}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-full object-contain"
            />
            <div className="flex items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-xs text-white/90">
              <span>{currentSlide.caption}</span>
              <span className="font-mono text-white/70 tabular-nums">
                {activeSlideIndex + 1}/{CORPORATE_WORKSHOP_SLIDES.length}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Modal xem cấu hình thiết bị tiêu biểu tại chỗ (độc lập 100%) */}
      {inspectedGroup && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="corp-group-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setInspectedGroup(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E4E4E7] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#F4F4F5] p-5">
              <div>
                <p className="font-mono text-xs font-bold uppercase text-[#DC2626]">
                  Nhóm {inspectedGroup.index} · {inspectedGroup.brandsText}
                </p>
                <h3 id="corp-group-modal-title" className="mt-0.5 text-lg font-bold text-[#0A0A0A]">
                  {inspectedGroup.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectedGroup(null)}
                aria-label="Đóng thông số cấu hình"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#71717A] hover:bg-[#F4F4F5] hover:text-[#0A0A0A] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <p className="text-sm leading-relaxed text-[#3F3F46]">{inspectedGroup.summary}</p>

              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#52525B]">
                  Model tiêu biểu sẵn kho doanh nghiệp
                </div>
                {inspectedGroup.typicalModels.map((model) => (
                  <div
                    key={model.sku}
                    className="flex flex-col justify-between gap-1.5 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-3.5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="text-sm font-bold text-[#0A0A0A]">{model.name}</div>
                      <div className="mt-0.5 text-xs text-[#52525B]">
                        <span className="font-mono font-semibold text-[#27272A]">{model.sku}</span>
                        {' · '}
                        {model.spec}
                      </div>
                    </div>
                    <div className="shrink-0 font-mono text-sm font-extrabold text-[#DC2626] tabular-nums">
                      {model.referencePrice}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    const title = inspectedGroup.title;
                    setInspectedGroup(null);
                    onSelectCategoryQuote(title, `group_modal_${title}`);
                  }}
                  className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#DC2626] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#B91C1C] cursor-pointer"
                >
                  Yêu cầu báo giá chiết khấu nhóm này
                </button>
                <button
                  type="button"
                  onClick={() => setInspectedGroup(null)}
                  className="inline-flex items-center justify-center rounded-lg border border-[#D4D4D8] bg-white px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:bg-[#FAFAFA] cursor-pointer"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal hồ sơ năng lực GPA Tools */}
      {profileModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="corp-profile-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setProfileModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E4E4E7] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#F4F4F5] p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                  {CORPORATE_ENTITY.legalName}
                </p>
                <h3 id="corp-profile-modal-title" className="mt-0.5 text-xl font-bold text-[#0A0A0A]">
                  Hồ sơ cung ứng & Chính sách doanh nghiệp
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setProfileModalOpen(false)}
                aria-label="Đóng hồ sơ năng lực"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#71717A] hover:bg-[#F4F4F5] hover:text-[#0A0A0A] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4 p-5 text-sm leading-relaxed text-[#27272A]">
              <p>
                {CORPORATE_ENTITY.legalName} đáp ứng nhu cầu trang bị máy móc cầm tay, máy hàn công
                nghiệp và vật tư tiêu hao cho doanh nghiệp, gara và đội thi công công trình với đầy
                đủ chứng từ chính hãng và hóa đơn VAT điện tử.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-3.5">
                  <ShieldCheck className="h-5 w-5 text-[#DC2626]" aria-hidden="true" />
                  <div className="mt-2 font-mono text-lg font-bold text-[#0A0A0A] tabular-nums">
                    100%
                  </div>
                  <div className="text-xs text-[#52525B]">Chính hãng tem QR, đền 200% nếu hàng giả</div>
                </div>
                <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-3.5">
                  <Award className="h-5 w-5 text-[#DC2626]" aria-hidden="true" />
                  <div className="mt-2 font-mono text-lg font-bold text-[#0A0A0A] tabular-nums">
                    15 ngày
                  </div>
                  <div className="text-xs text-[#52525B]">Đổi mới tận nơi, bảo hành điện tử theo SĐT</div>
                </div>
                <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-3.5">
                  <Truck className="h-5 w-5 text-[#DC2626]" aria-hidden="true" />
                  <div className="mt-2 font-mono text-lg font-bold text-[#0A0A0A] tabular-nums">
                    2 giờ
                  </div>
                  <div className="text-xs text-[#52525B]">Giao nhanh nội thành, đồng kiểm COD toàn quốc</div>
                </div>
              </div>

              <ul className="space-y-2 text-xs sm:text-[13px]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <span>
                    Đại lý ủy quyền chính thức: Makita, Milwaukee, DeWalt, Bosch, Jasic, Dekton,
                    Total, Hukan.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <span>
                    Địa chỉ trụ sở: {CORPORATE_ENTITY.address} · Hotline:{' '}
                    {CORPORATE_ENTITY.hotlineDisplay} ({CORPORATE_ENTITY.hoursPurchase}).
                  </span>
                </li>
              </ul>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setProfileModalOpen(false);
                    onSelectCategoryQuote('Trọn gói thiết bị doanh nghiệp', 'about_modal_quote');
                  }}
                  className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#DC2626] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#B91C1C] cursor-pointer"
                >
                  Yêu cầu báo giá B2B ngay
                </button>
                <a
                  href={`tel:${CORPORATE_ENTITY.hotlineDisplay.replace(/[^\d+]/g, '')}`}
                  className="inline-flex flex-1 items-center justify-center rounded-lg border border-[#D4D4D8] bg-white px-4 py-2.5 text-xs font-bold text-[#0A0A0A] hover:bg-[#FAFAFA]"
                >
                  Gọi tổng đài {CORPORATE_ENTITY.hotlineDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
