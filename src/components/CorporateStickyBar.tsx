/**
 * @file src/corporate/components/CorporateStickyBar.tsx
 * @description Thanh thao tác nhanh di động (Mobile only) gọn nhẹ 44px giúp tổng chiều cao sticky luôn dưới 15% màn hình mobile, hỗ trợ Gọi Hotline, Chat Zalo và Mở Form Báo giá.
 */

import React from 'react';
import { FileText, MessageCircle, PhoneCall } from 'lucide-react';
import { trackCorporateConversion } from '../utils/conversionTracking';

interface CorporateStickyBarProps {
  hotline: string;
  zaloUrl: string;
  onOpenQuote: (source: string) => void;
}

export const CorporateStickyBar: React.FC<CorporateStickyBarProps> = ({
  hotline,
  zaloUrl,
  onOpenQuote,
}) => {
  return (
    <div
      aria-label="Hành động nhanh cho doanh nghiệp trên di động"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E4E4E7] bg-white/95 backdrop-blur-sm md:hidden"
    >
      <div className="mx-auto grid h-11 max-w-md grid-cols-3 divide-x divide-[#E4E4E7]">
        <a
          href={`tel:${hotline.replace(/[^\d+]/g, '')}`}
          onClick={() => trackCorporateConversion('hotline_click', 'corporate_mobile_sticky')}
          className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#0A0A0A] hover:text-[#DC2626] whitespace-nowrap"
        >
          <PhoneCall className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
          <span>{hotline}</span>
        </a>

        <a
          href={zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackCorporateConversion('zalo_click', 'corporate_mobile_sticky')}
          className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#0068FF] whitespace-nowrap"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Chat Zalo</span>
        </a>

        <button
          type="button"
          onClick={() => onOpenQuote('corporate_mobile_sticky')}
          className="flex items-center justify-center gap-1.5 bg-[#DC2626] text-xs font-bold text-white hover:bg-[#B91C1C] whitespace-nowrap cursor-pointer"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>Báo giá</span>
        </button>
      </div>
    </div>
  );
};
