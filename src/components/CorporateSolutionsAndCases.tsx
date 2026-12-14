/**
 * @file src/corporate/components/CorporateSolutionsAndCases.tsx
 * @description Chứa Mục 6 (Business Solutions), Mục 7 (Why Choose Us), Mục 8 (Business Capabilities) và Mục 10 (Customers / Sector Equipment Profiles) độc lập 100%, không import hay liên kết tới Storefront.
 */

import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Gauge,
  History,
  ShoppingCart,
  Wrench,
} from 'lucide-react';
import {
  CAPABILITY_PROCESS_STEPS,
  CORPORATE_TRADE_SOLUTIONS,
  SECTOR_EQUIPMENT_PROFILES,
  WHY_CHOOSE_PILLARS,
} from '../data/corporateData';

interface CorporateSolutionsAndCasesProps {
  selectedSolutionId: string;
  onSelectSolutionForQuote: (solutionId: string, solutionLabel: string, source: string) => void;
}

export const CorporateSolutionsAndCases: React.FC<CorporateSolutionsAndCasesProps> = ({
  selectedSolutionId,
  onSelectSolutionForQuote,
}) => {
  const [expandedSolIds, setExpandedSolIds] = useState<Record<string, boolean>>({});
  const [failedSectorImgs, setFailedSectorImgs] = useState<Record<string, boolean>>({});

  const toggleDeliverables = (id: string) => {
    setExpandedSolIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* 6. Business Solutions — Giải pháp đồng bộ theo ngành nghề */}
      <section
        id="giai-phap-doanh-nghiep"
        aria-label="Giải pháp thiết bị theo ngành nghề và tổ đội"
        className="scroll-mt-24 mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="rounded-2xl border border-[#E4E4E7] bg-white p-5 shadow-xs sm:p-8 lg:p-10">
          <div className="flex flex-col gap-3 border-b border-[#E4E4E7] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                Giải pháp chuyên ngành
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-3xl [text-wrap:balance]">
                Cấu hình thiết bị tối ưu cho từng đội thi công
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#52525B] sm:text-sm">
              Chọn gói giải pháp phù hợp để điền sẵn vào biểu mẫu yêu cầu báo giá B2B bên dưới.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
            {CORPORATE_TRADE_SOLUTIONS.map((sol, idx) => {
              const isSelected = selectedSolutionId === sol.id;
              const isExpanded = Boolean(expandedSolIds[sol.id]);
              return (
                <div
                  key={sol.id}
                  className={`flex flex-col justify-between rounded-xl border p-5 transition-all duration-200 ${
                    idx <= 1 ? 'lg:col-span-6' : 'lg:col-span-4'
                  } ${
                    isSelected
                      ? 'border-[#DC2626] bg-[#FEF2F2]'
                      : 'border-[#E4E4E7] bg-[#FAFAFA] hover:border-[#DC2626]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#52525B]">
                      <span className="font-mono font-bold text-[#DC2626]">
                        0{idx + 1}. {sol.audience}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold text-[#0A0A0A]">{sol.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3F3F46]">{sol.summary}</p>

                    <div className="mt-3 text-xs text-[#52525B]">
                      <span className="font-semibold text-[#0A0A0A]">Mã gợi ý: </span>
                      <span className="font-mono">{sol.recommendedSkus.join(' · ')}</span>
                    </div>

                    {isExpanded && (
                      <ul className="mt-3 space-y-1.5 border-t border-[#E4E4E7] pt-3 text-xs text-[#27272A]">
                        {sol.deliverables.map((item, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#E4E4E7]/80 pt-3">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectSolutionForQuote(sol.id, sol.title, `solution_${sol.id}`)
                      }
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#DC2626] whitespace-nowrap cursor-pointer"
                    >
                      <span>{isSelected ? 'Đã chọn báo giá' : 'Nhận báo giá gói này'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleDeliverables(sol.id)}
                      className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-[#3F3F46] hover:text-[#DC2626] whitespace-nowrap cursor-pointer"
                    >
                      <span>{isExpanded ? 'Thu gọn chi tiết' : 'Chi tiết bàn giao'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Why Choose Us — Lợi thế hợp tác dài hạn cùng GPA Tools */}
      <section
        aria-label="Lý do doanh nghiệp lựa chọn GPA Tools"
        className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
              Vì sao chọn GPA Tools
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-3xl [text-wrap:balance]">
              Tiêu chuẩn cung ứng rõ ràng từ khâu tư vấn đến hậu mãi
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
              Mọi đơn hàng doanh nghiệp và tổ đội thi công đều được kiểm tra tải thực tế, bảo chứng
              nguồn gốc chính hãng và chăm sóc kỹ thuật xuyên suốt vòng đời thiết bị.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-5 shadow-xs"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#DC2626]">
                    {pillar.index}. TIÊU CHUẨN GPA
                  </span>
                  <h3 className="mt-2 text-base font-bold text-[#0A0A0A]">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3F3F46]">{pillar.summary}</p>
                </div>
                <div className="mt-4 flex items-start gap-2 border-t border-[#F4F4F5] pt-3 text-xs font-semibold text-[#15803D]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{pillar.commitment}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Business Capabilities — Quy trình cung ứng & chỉ số năng lực thực tế */}
      <section
        id="nang-luc-cung-ung"
        aria-label="Năng lực cung ứng và quy trình B2B GPA Tools"
        className="scroll-mt-24 mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="rounded-2xl border border-[#E4E4E7] bg-white p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                Năng lực vận hành & Quy trình B2B
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-3xl [text-wrap:balance]">
                Quy trình cung ứng 4 bước minh bạch
              </h2>
            </div>
            <span className="text-xs font-semibold text-[#52525B]">
              Áp dụng cho xưởng, gara, nhà thầu & đơn vị bảo trì
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITY_PROCESS_STEPS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold text-[#DC2626]">{item.step}</span>
                    <span className="font-medium text-[#52525B]">{item.slaLabel}</span>
                  </div>
                  <h3 className="mt-2.5 text-base font-bold text-[#0A0A0A]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3F3F46]">{item.summary}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            aria-label="Chỉ số năng lực cung ứng GPA Tools"
            className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3"
          >
            <div className="flex flex-col items-center justify-center rounded-xl border border-[#334155] bg-[#1E2B3E] px-5 py-7 text-center text-white shadow-sm">
              <Gauge className="h-9 w-9 text-white" strokeWidth={2.2} aria-hidden="true" />
              <div className="mt-3 font-mono text-2xl font-extrabold tracking-tight tabular-nums sm:text-[26px]">
                30.000
              </div>
              <p className="mt-1.5 text-xs font-medium text-white/90 sm:text-[13px]">
                Công suất bộ sản phẩm trong 24 giờ
              </p>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-[#FCA5A5]/40 bg-[#ED1C24] px-5 py-7 text-center text-white shadow-sm">
              <History className="h-9 w-9 text-white" strokeWidth={2.2} aria-hidden="true" />
              <div className="mt-3 font-mono text-2xl font-extrabold tracking-tight tabular-nums sm:text-[26px]">
                9 Năm
              </div>
              <p className="mt-1.5 text-xs font-medium text-white/95 sm:text-[13px]">
                Hoạt động liên tục phục vụ ngành kỹ thuật
              </p>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-[#334155] bg-[#1E2B3E] px-5 py-7 text-center text-white shadow-sm">
              <ShoppingCart className="h-9 w-9 text-white" strokeWidth={2.2} aria-hidden="true" />
              <div className="mt-3 font-mono text-2xl font-extrabold tracking-tight tabular-nums sm:text-[26px]">
                21.254.572 +
              </div>
              <p className="mt-1.5 text-xs font-medium text-white/90 sm:text-[13px]">
                bộ sản phẩm đã bán ra thị trường
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Customers / Projects — Hồ sơ cấu hình thiết bị theo khối khách hàng */}
      <section
        id="khach-hang-ung-dung"
        aria-label="Hồ sơ thiết bị theo mô hình khách hàng doanh nghiệp"
        className="scroll-mt-24 mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
              Khối khách hàng & Ứng dụng công trình
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-3xl [text-wrap:balance]">
              Cấu hình thực tế cho từng mô hình vận hành
            </h2>
          </div>
          <p className="max-w-md text-xs text-[#52525B] sm:text-sm">
            Cấu hình thiết bị tham khảo cho từng mô hình xưởng, đội thi công và trung tâm bảo
            dưỡng.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SECTOR_EQUIPMENT_PROFILES.map((profile) => {
            const isImgBroken = Boolean(failedSectorImgs[profile.id]);

            return (
              <article
                key={profile.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white shadow-xs sm:flex-row"
              >
                <div className="relative aspect-[4/3] w-full shrink-0 bg-[#F4F4F5] sm:aspect-auto sm:w-48">
                  {isImgBroken ? (
                    <div className="flex h-full min-h-[180px] w-full items-center justify-center bg-[#F4F4F5]">
                      <Wrench className="h-8 w-8 text-[#DC2626]" aria-hidden="true" />
                    </div>
                  ) : (
                    <img
                      src={profile.imageUrl}
                      alt={profile.sectorName}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedSectorImgs((prev) => ({ ...prev, [profile.id]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-bold text-[#DC2626]">{profile.sectorName}</p>
                    <h3 className="mt-1 text-base font-bold text-[#0A0A0A]">{profile.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#3F3F46] sm:text-[13px]">
                      {profile.scopeSummary}
                    </p>

                    <div className="mt-3 space-y-1.5 border-t border-[#F4F4F5] pt-3">
                      <div className="text-[11px] font-bold uppercase tracking-wide text-[#52525B]">
                        Cấu hình thiết bị tiêu biểu
                      </div>
                      {profile.featuredConfigs.map((cfg) => (
                        <div
                          key={cfg.sku}
                          className="flex items-center justify-between gap-2 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-2.5 py-1.5 text-xs"
                        >
                          <span className="truncate font-semibold text-[#0A0A0A]">{cfg.name}</span>
                          <span className="shrink-0 font-mono font-bold text-[#DC2626] tabular-nums">
                            {cfg.referencePrice}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectSolutionForQuote(
                          profile.solutionId,
                          profile.sectorName,
                          `sector_quote_${profile.id}`
                        )
                      }
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#DC2626] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#B91C1C] whitespace-nowrap cursor-pointer"
                    >
                      <span>Lập dự toán nhóm này</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
};
