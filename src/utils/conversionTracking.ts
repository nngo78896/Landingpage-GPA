/**
 * @file src/corporate/utils/conversionTracking.ts
 * @description Theo dõi các sự kiện chuyển đổi nội bộ trên Corporate Landing Page (báo giá B2B, Hotline, Zalo, chọn giải pháp).
 */

export type CorporateConversionEventName =
  | 'cta_quote_click'
  | 'hotline_click'
  | 'zalo_click'
  | 'solution_preselect'
  | 'lead_form_submit';

export interface CorporateConversionPayload {
  event: CorporateConversionEventName;
  source: string;
  label?: string;
  solutionId?: string;
  timestamp: string;
}

const STORAGE_KEY = 'gpa_corporate_conversions_v1';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackCorporateConversion(
  event: CorporateConversionEventName,
  source: string,
  extra?: { label?: string; solutionId?: string }
): CorporateConversionPayload {
  const payload: CorporateConversionPayload = {
    event,
    source,
    label: extra?.label,
    solutionId: extra?.solutionId,
    timestamp: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      const existingRaw = window.sessionStorage.getItem(STORAGE_KEY);
      const existing: CorporateConversionPayload[] = existingRaw
        ? (JSON.parse(existingRaw) as CorporateConversionPayload[])
        : [];
      const next = [payload, ...existing].slice(0, 40);
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Bỏ qua nếu trình duyệt chặn sessionStorage
    }

    try {
      window.dispatchEvent(new CustomEvent('gpa:conversion', { detail: payload }));
    } catch {
      // Bỏ qua nếu không hỗ trợ CustomEvent
    }

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: `gpa_${event}`,
        conversion_source: source,
        conversion_label: extra?.label ?? '',
        solution_id: extra?.solutionId ?? '',
      });
    }
  }

  return payload;
}

export function getRecordedCorporateConversions(): CorporateConversionPayload[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CorporateConversionPayload[]) : [];
  } catch {
    return [];
  }
}
