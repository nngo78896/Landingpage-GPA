/**
 * @file src/corporate/components/CorporateHeader.tsx
 * @description Thanh đầu trang hoàn toàn độc lập cho Corporate Landing Page, chỉ điều hướng nội bộ trong trang và kết nối trực tiếp Hotline/Báo giá (không có liên kết sang website bán hàng hay Admin).
 */

import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Menu,
  PhoneCall,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import { CORPORATE_ENTITY } from '../data/corporateData';
import { trackCorporateConversion } from '../utils/conversionTracking';
import { CorporateLogoMark, CorporateWordmark } from './CorporateBrandMark';

interface CorporateHeaderProps {
  onJumpToSection: (sectionId: string) => void;
  onOpenQuote: (source: string) => void;
}

const CORPORATE_NAV_LINKS = [
  { id: 've-gpa-tools', label: 'Giới thiệu' },
  { id: 'san-pham-cot-loi', label: 'Sản phẩm' },
  { id: 'giai-phap-doanh-nghiep', label: 'Giải pháp' },
  { id: 'nang-luc-cung-ung', label: 'Năng lực' },
  { id: 'doi-tac-thuong-hieu', label: 'Đối tác' },
];

export const CorporateHeader: React.FC<CorporateHeaderProps> = ({
  onJumpToSection,
  onOpenQuote,
}) => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileDrawerOpen]);

  const handleNavClick = (sectionId: string) => {
    setMobileDrawerOpen(false);
    onJumpToSection(sectionId);
  };

  return (
    <>
      {/* Dải cam kết pháp lý & vận hành trên cùng (#141414) */}
      <div className="hidden border-b border-[#27272A] bg-[#141414] text-white sm:block">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-4 py-2 text-xs font-semibold sm:px-6 lg:px-8">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap">
              <ShieldCheck className="h-4 w-4 text-white" strokeWidth={1.8} aria-hidden="true" />
              <span>100% Chính hãng tem QR · Hóa đơn VAT</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap">
              <Truck className="h-4 w-4 text-white" strokeWidth={1.8} aria-hidden="true" />
              <span>Giao nhanh 2h · Bảo hành 63 tỉnh thành</span>
            </span>
          </div>

          <a
            href={`tel:${CORPORATE_ENTITY.hotlineDisplay.replace(/[^\d+]/g, '')}`}
            onClick={() =>
              trackCorporateConversion('hotline_click', 'corporate_topbar', {
                label: CORPORATE_ENTITY.hotlineDisplay,
              })
            }
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-bold text-white whitespace-nowrap transition-colors hover:text-[#FCA5A5] tabular-nums"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#EF4444]" aria-hidden="true" />
            <span>Hotline {CORPORATE_ENTITY.hotlineDisplay}</span>
          </a>
        </div>
      </div>

      {/* Header chính 3 vùng trên nền đỏ thương hiệu #CC0000 */}
      <header className="sticky top-0 z-40 border-b border-[#991B1B] bg-[#CC0000] text-white shadow-md">
        <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:gap-8 sm:px-6 lg:px-8">
          {/* Vùng 1: Logo & Wordmark GPA TOOLS® */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('top');
            }}
            aria-label={`${CORPORATE_ENTITY.legalName} — Trang doanh nghiệp`}
            className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap"
          >
            <CorporateLogoMark
              variant="onRed"
              className="h-10 w-10 shrink-0 transition-transform duration-200 group-hover:scale-[1.03] sm:h-14 sm:w-14"
            />
            <CorporateWordmark />
          </a>

          {/* Vùng 2: 5 liên kết điều hướng single-line nội bộ landing page */}
          <nav
            aria-label="Điều hướng nội dung doanh nghiệp"
            className="hidden lg:flex items-center gap-6 text-sm font-semibold text-white/95"
          >
            {CORPORATE_NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-white hover:underline underline-offset-4 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Vùng 3: 1 CTA chính + nút mở menu trên di động */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileDrawerOpen(false);
                onOpenQuote('corporate_header_cta');
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#27272A] whitespace-nowrap shrink-0 sm:px-5 sm:text-[13px] cursor-pointer"
            >
              <span>Nhận báo giá</span>
              <ArrowUpRight className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileDrawerOpen((prev) => !prev)}
              aria-expanded={mobileDrawerOpen}
              aria-controls="corporate-mobile-nav"
              aria-label={mobileDrawerOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/30 bg-black/15 text-white transition-colors hover:bg-black/30 lg:hidden cursor-pointer"
            >
              {mobileDrawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Ngăn kéo điều hướng dành cho Tablet / Mobile */}
        {mobileDrawerOpen && (
          <div
            id="corporate-mobile-nav"
            className="border-t border-[#27272A] bg-[#0A0A0A] px-4 py-3 text-white lg:hidden"
          >
            <nav
              aria-label="Điều hướng di động doanh nghiệp"
              className="grid grid-cols-1 gap-1 sm:grid-cols-2"
            >
              {CORPORATE_NAV_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="min-h-[44px] rounded-lg px-3 text-left text-sm font-semibold text-white hover:bg-white/10"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNavClick('kiem-chung-thuc-te')}
                className="min-h-[44px] rounded-lg px-3 text-left text-sm font-medium text-white hover:bg-white/10"
              >
                Kiểm chứng thực tế
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('bao-gia')}
                className="min-h-[44px] rounded-lg px-3 text-left text-sm font-semibold text-[#FCA5A5] hover:bg-white/10"
              >
                Gửi yêu cầu báo giá B2B
              </button>
              <a
                href={`tel:${CORPORATE_ENTITY.hotlineDisplay.replace(/[^\d+]/g, '')}`}
                onClick={() =>
                  trackCorporateConversion('hotline_click', 'corporate_mobile_drawer')
                }
                className="flex min-h-[44px] items-center gap-2 rounded-lg px-3 text-sm font-bold text-white hover:bg-white/10"
              >
                <PhoneCall className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                <span>Gọi {CORPORATE_ENTITY.hotlineDisplay}</span>
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
