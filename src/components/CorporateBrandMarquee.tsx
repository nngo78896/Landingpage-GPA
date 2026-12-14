/**
 * @file src/corporate/components/CorporateBrandMarquee.tsx
 * @description Dải thương hiệu ủy quyền chính hãng độc lập hoàn toàn cho Corporate Landing Page, sử dụng hiệu ứng `.brand-marquee-track` của hệ thống nhưng khi chọn thương hiệu sẽ điền trực tiếp vào Form báo giá B2B thay vì điều hướng sang Storefront.
 */

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CORPORATE_PARTNER_BRANDS } from '../data/corporateData';

interface CorporateBrandMarqueeProps {
  selectedBrand: string;
  onSelectBrandQuote: (brandName: string) => void;
}

function renderBrandWordmark(brandName: string): React.ReactNode {
  switch (brandName) {
    case 'Makita':
      return (
        <span className="font-black tracking-tight text-[#0097A7] text-lg uppercase">Makita</span>
      );
    case 'Milwaukee':
      return (
        <span className="font-black italic tracking-tight text-[#DC2626] text-base uppercase">
          Milwaukee
        </span>
      );
    case 'DeWalt':
      return (
        <span className="rounded bg-[#FACC15] px-2 py-0.5 font-black tracking-tight text-[#0A0A0A] text-sm uppercase">
          DeWALT
        </span>
      );
    case 'Bosch':
      return (
        <span className="font-black tracking-wide text-[#1D4ED8] text-base uppercase">BOSCH</span>
      );
    case 'Jasic':
      return (
        <span className="font-black tracking-tight text-[#EA580C] text-base uppercase">JASIC</span>
      );
    case 'Dekton':
      return (
        <span className="font-black italic tracking-tight text-[#15803D] text-base uppercase">
          DEKTON
        </span>
      );
    case 'Total':
      return (
        <span className="font-black tracking-tight text-[#0F766E] text-base uppercase">TOTAL</span>
      );
    case 'DCK':
      return (
        <span className="font-black tracking-wide text-[#0A0A0A] text-base uppercase">DCK</span>
      );
    default:
      return (
        <span className="font-bold text-[#0A0A0A] text-sm uppercase">{brandName}</span>
      );
  }
}

export const CorporateBrandMarquee: React.FC<CorporateBrandMarqueeProps> = ({
  selectedBrand,
  onSelectBrandQuote,
}) => {
  const [nudgeOffset, setNudgeOffset] = useState(0);

  const handleManualScroll = (direction: 'left' | 'right') => {
    setNudgeOffset((prev) => {
      const next = direction === 'left' ? prev + 180 : prev - 180;
      if (next > 360 || next < -360) return 0;
      return next;
    });
  };

  return (
    <div className="mt-5 rounded-xl border border-[#E4E4E7] bg-white p-3.5 sm:p-4">
      <div className="relative flex items-center gap-2">
        <button
          type="button"
          onClick={() => handleManualScroll('left')}
          aria-label="Trượt sang trái xem thương hiệu"
          className="z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] text-[#0A0A0A] hover:border-[#DC2626] hover:text-[#DC2626] transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="relative min-w-0 flex-1 overflow-hidden py-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-white to-transparent"
          />

          <div
            className="transition-transform duration-300 ease-out"
            style={{ transform: `translateX(${nudgeOffset}px)` }}
          >
            <div className="brand-marquee-track">
              {[0, 1].map((copyIndex) => (
                <div
                  key={copyIndex}
                  aria-hidden={copyIndex === 1}
                  className="flex shrink-0 items-center gap-3 pr-3"
                >
                  {CORPORATE_PARTNER_BRANDS.map((brand) => {
                    const isSelected = selectedBrand === brand.name;
                    return (
                      <button
                        key={`${copyIndex}-${brand.name}`}
                        type="button"
                        onClick={() => onSelectBrandQuote(brand.name)}
                        title={`Yêu cầu báo giá thiết bị ${brand.name} chính hãng`}
                        className={`flex h-[76px] w-[184px] shrink-0 flex-col items-center justify-center rounded-lg border bg-[#FAFAFA] px-3 transition-all hover:border-[#DC2626] hover:bg-white cursor-pointer ${
                          isSelected
                            ? 'border-[#DC2626] ring-2 ring-[#DC2626]/30'
                            : 'border-[#E4E4E7]'
                        }`}
                      >
                        {renderBrandWordmark(brand.name)}
                        <span className="mt-1 truncate text-[11px] font-medium text-[#52525B]">
                          {brand.origin}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleManualScroll('right')}
          aria-label="Trượt sang phải xem thương hiệu"
          className="z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] text-[#0A0A0A] hover:border-[#DC2626] hover:text-[#DC2626] transition-colors cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Lưới tóm tắt chuyên môn từng hãng */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#F4F4F5] pt-4 sm:grid-cols-4">
        {CORPORATE_PARTNER_BRANDS.map((brand) => (
          <button
            key={brand.name}
            type="button"
            onClick={() => onSelectBrandQuote(brand.name)}
            className="rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2.5 text-left transition-colors hover:border-[#DC2626] hover:bg-white cursor-pointer"
          >
            <div className="text-xs font-extrabold text-[#0A0A0A]">{brand.name}</div>
            <div className="mt-0.5 truncate text-[11px] text-[#52525B]">{brand.specialty}</div>
          </button>
        ))}
      </div>
    </div>
  );
};
