/**
 * @file src/CorporateLandingPage.tsx
 * @description Ứng dụng Corporate Landing Page độc lập cho Công Ty TNHH Gia Phúc Ân (GPA Tools).
 */

import React, { useEffect, useState } from 'react';
import { CorporateFooter } from './components/CorporateFooter';
import { CorporateHeader } from './components/CorporateHeader';
import { CorporateHero } from './components/CorporateHero';
import { CorporateProofAndContact } from './components/CorporateProofAndContact';
import { CorporateScrollTop } from './components/CorporateScrollTop';
import { CorporateSolutionsAndCases } from './components/CorporateSolutionsAndCases';
import { CorporateStickyBar } from './components/CorporateStickyBar';
import { CorporateTrustAndAbout } from './components/CorporateTrustAndAbout';
import { CORPORATE_ENTITY } from './data/corporateData';
import { trackCorporateConversion } from './utils/conversionTracking';

export const CorporateLandingPage: React.FC = () => {
  const [selectedSolutionId, setSelectedSolutionId] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [preselectedQuoteSubject, setPreselectedQuoteSubject] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const title = 'Giải Pháp Thiết Bị Doanh Nghiệp & Nhà Thầu | Công Ty TNHH Gia Phúc Ân — GPA Tools';
    const description =
      'GPA Tools (Công Ty TNHH Gia Phúc Ân) cung ứng chính hãng máy hàn, dụng cụ dùng pin, thiết bị đo lường cho xưởng cơ khí, nhà thầu và gara. Xuất VAT trong ngày, bảo hành 63 tỉnh thành.';

    document.title = title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && typeof window !== 'undefined') {
      canonical.setAttribute('href', `${window.location.origin}/`);
    }
  }, []);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenQuoteSection = (source: string) => {
    trackCorporateConversion('cta_quote_click', source);
    scrollToSection('bao-gia');
  };

  const handleSelectSolutionForQuote = (
    solutionId: string,
    solutionLabel: string,
    source: string
  ) => {
    setSelectedSolutionId(solutionId);
    setSelectedBrand('');
    setPreselectedQuoteSubject(solutionLabel);
    trackCorporateConversion('solution_preselect', source, {
      label: solutionLabel,
      solutionId,
    });
    scrollToSection('bao-gia');
  };

  const handleSelectCategoryQuote = (categoryTitle: string, source: string) => {
    setSelectedSolutionId('');
    setSelectedBrand('');
    setPreselectedQuoteSubject(categoryTitle);
    trackCorporateConversion('cta_quote_click', source, { label: categoryTitle });
    scrollToSection('bao-gia');
  };

  const handleSelectBrandQuote = (brandName: string) => {
    setSelectedSolutionId('');
    setSelectedBrand(brandName);
    setPreselectedQuoteSubject(`Báo giá thiết bị hãng ${brandName} chính hãng`);
    trackCorporateConversion('cta_quote_click', 'corporate_brand_select', {
      label: brandName,
    });
    scrollToSection('bao-gia');
  };

  const handlePreselectTestedEquipment = (productName: string) => {
    setSelectedSolutionId('');
    setPreselectedQuoteSubject(`Báo giá thiết bị kiểm định: ${productName}`);
    trackCorporateConversion('cta_quote_click', 'corporate_field_review_quote', {
      label: productName,
    });
    scrollToSection('bao-gia');
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAFAFA] pb-14 text-[#0A0A0A] md:pb-0">
      {/* 1. Header */}
      <CorporateHeader
        onJumpToSection={scrollToSection}
        onOpenQuote={handleOpenQuoteSection}
      />

      <main>
        {/* 2. Hero Section */}
        <CorporateHero
          onOpenQuote={handleOpenQuoteSection}
          onJumpToSection={scrollToSection}
        />

        {/* 3. Trust Bar · 4. About Company · 5. Core Products / Services */}
        <CorporateTrustAndAbout
          onSelectCategoryQuote={handleSelectCategoryQuote}
          onJumpToSection={scrollToSection}
        />

        {/* 6. Business Solutions · 7. Why Choose Us · 8. Capabilities · 10. Customers / Sectors */}
        <CorporateSolutionsAndCases
          selectedSolutionId={selectedSolutionId}
          onSelectSolutionForQuote={handleSelectSolutionForQuote}
        />

        {/* 9. Partners & Brands · 11. Field Proof · 12. Contact / Lead Generation */}
        <CorporateProofAndContact
          preselectedSubject={preselectedQuoteSubject}
          selectedSolutionId={selectedSolutionId}
          selectedBrand={selectedBrand}
          onSelectBrandQuote={handleSelectBrandQuote}
          onPreselectTestedEquipment={handlePreselectTestedEquipment}
        />
      </main>

      {/* 13. Footer độc lập */}
      <CorporateFooter
        onJumpToSection={scrollToSection}
        onSelectBrandQuote={handleSelectBrandQuote}
      />

      {/* Thanh hành động nhanh di động & nút cuộn đầu trang */}
      <CorporateStickyBar
        hotline={CORPORATE_ENTITY.hotlineDisplay}
        zaloUrl={CORPORATE_ENTITY.zaloUrl}
        onOpenQuote={handleOpenQuoteSection}
      />

      <CorporateScrollTop />
    </div>
  );
};

export default CorporateLandingPage;
