/**
 * @file src/corporate/components/CorporateHero.tsx
 * @description Khu vực Hero Corporate độc lập trên nền tối #141414 kết hợp điểm nhấn đỏ #DC2626 và trắng #FFFFFF theo đúng hệ thống thiết kế GPA Tools, mọi điều hướng nằm gọn trong Landing Page.
 */

import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, PhoneCall, Wrench } from 'lucide-react';
import { CORPORATE_ENTITY, CORPORATE_HERO_METRICS } from '../data/corporateData';
import { trackCorporateConversion } from '../utils/conversionTracking';

interface CorporateHeroProps {
  onOpenQuote: (source: string) => void;
  onJumpToSection: (sectionId: string) => void;
}

export const CorporateHero: React.FC<CorporateHeroProps> = ({
  onOpenQuote,
  onJumpToSection,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section
      aria-label="Giới thiệu giải pháp cung ứng thiết bị doanh nghiệp GPA Tools"
      className="relative overflow-hidden border-b border-[#27272A] bg-[#141414] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(220,38,38,0.16),transparent_48%)]"
      />

      <div className="relative mx-auto max-w-[1360px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Cột trái: Thông điệp định vị doanh nghiệp, CTA chuyển đổi tương phản cao và chỉ số xác thực */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FCA5A5]">
                {CORPORATE_ENTITY.legalName} · GPA Tools Việt Nam
              </p>

              <h1 className="mt-4 max-w-2xl text-[clamp(2.25rem,4vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                Chuẩn Thiết Bị Công Nghiệp Cho Mọi Công Trình.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D4D4D8] sm:text-[17px]">
                Đối tác phân phối máy hàn, dụng cụ dùng pin và thiết bị đo lường chính hãng từ
                Makita, Milwaukee, DeWalt, Bosch, Jasic, Dekton — đồng bộ công suất, sẵn kho phụ kiện
                và xuất hóa đơn VAT trong ngày.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenQuote('corporate_hero_cta')}
                  className="group inline-flex min-h-[54px] items-center justify-between gap-5 rounded-lg bg-white py-2 pr-2 pl-6 text-sm font-extrabold tracking-wide text-[#0A0A0A] uppercase shadow-md transition-colors hover:bg-[#FEF2F2] cursor-pointer"
                >
                  <span>Yêu cầu báo giá B2B</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#0A0A0A] text-white transition-colors group-hover:bg-[#DC2626]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onJumpToSection('giai-phap-doanh-nghiep')}
                  className="inline-flex min-h-[54px] items-center gap-2 rounded-lg border border-[#3F3F46] bg-[#18181B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#DC2626] hover:text-[#FCA5A5] whitespace-nowrap cursor-pointer"
                >
                  <span>Khám phá giải pháp</span>
                  <ArrowDownRight className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                </button>

                <a
                  href={`tel:${CORPORATE_ENTITY.hotlineDisplay.replace(/[^\d+]/g, '')}`}
                  onClick={() =>
                    trackCorporateConversion('hotline_click', 'corporate_hero_hotline', {
                      label: CORPORATE_ENTITY.hotlineDisplay,
                    })
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-2 py-2 font-mono text-sm font-bold text-[#E4E4E7] transition-colors hover:text-[#FCA5A5] tabular-nums whitespace-nowrap"
                >
                  <PhoneCall className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                  <span>{CORPORATE_ENTITY.hotlineDisplay}</span>
                </a>
              </div>
            </div>

            <div className="mt-10 border-t border-[#27272A] pt-7">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {CORPORATE_HERO_METRICS.map((metric) => (
                  <div key={metric.id} className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-block h-2 w-2 rounded-xs bg-[#DC2626]"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-2xl font-extrabold tracking-tight text-white tabular-nums sm:text-[30px]">
                        {metric.value}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-[#E4E4E7]">{metric.label}</div>
                    <p className="text-xs leading-snug text-[#A1A1AA]">{metric.sublabel}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Cột phải: Hình ảnh xưởng & thiết bị thực tế */}
          <div className="flex flex-col lg:col-span-5">
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#27272A] bg-[#0A0A0A] shadow-lg min-h-[300px] lg:h-full">
              {heroImgFailed ? (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-[#18181B] p-8 text-center">
                  <Wrench className="h-12 w-12 text-[#DC2626]" aria-hidden="true" />
                  <p className="mt-4 text-lg font-bold text-white">{CORPORATE_ENTITY.brandName}</p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">{CORPORATE_ENTITY.address}</p>
                </div>
              ) : (
                <img
                  src={CORPORATE_ENTITY.heroWorkshopImage}
                  alt="Không gian trưng bày và kiểm định thiết bị kỹ thuật công nghiệp GPA Tools"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FCA5A5]">
                  Trụ sở chính & Trung tâm kỹ thuật
                </p>
                <p className="mt-1 text-sm font-semibold leading-snug text-white">
                  {CORPORATE_ENTITY.address}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-[#D4D4D8]">
                  <span className="font-mono font-bold text-white tabular-nums">
                    Hotline {CORPORATE_ENTITY.hotlineDisplay}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{CORPORATE_ENTITY.hoursPurchase}</span>
                  <span aria-hidden="true">·</span>
                  <span>{CORPORATE_ENTITY.hoursWarranty}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
