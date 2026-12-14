/**
 * @file src/corporate/components/CorporateBrandMark.tsx
 * @description Logo tròn bánh răng và chữ thương hiệu GPA TOOLS® GIA PHÚC ÂN đóng gói riêng trong module Corporate để tách biệt hoàn toàn khỏi components của website thương mại điện tử.
 */

import React from 'react';
import { CORPORATE_ENTITY } from '../data/corporateData';

export const CorporateLogoMark: React.FC<{
  className?: string;
  variant?: 'default' | 'onRed';
}> = ({ className = 'h-12 w-12', variant = 'default' }) => (
  <img
    src={CORPORATE_ENTITY.logoSrc}
    alt="Logo GPA Tools"
    width={1964}
    height={1964}
    loading="eager"
    decoding="sync"
    referrerPolicy="no-referrer"
    className={`${className} object-contain select-none ${
      variant === 'onRed'
        ? 'drop-shadow-[0_2px_6px_rgba(0,0,0,0.28)]'
        : 'drop-shadow-[0_1px_3px_rgba(0,0,0,0.16)]'
    }`}
  />
);

export const CorporateWordmark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`inline-flex flex-col items-center leading-none select-none ${className}`}>
    <svg
      viewBox="0 0 286 35"
      className="h-[13px] w-auto min-[420px]:h-[15px] sm:h-[20px] lg:h-[22px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="GPA TOOLS®"
    >
      <g transform="translate(6, 0) skewX(-13.5)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 10 3 H 25 C 27.6 3 29 4.5 29 7.2 V 11.2 H 20.6 V 9.4 C 20.6 8.9 20.2 8.6 19.5 8.6 H 11.8 C 10.7 8.6 10.1 9.2 10.1 10.3 V 23.7 C 10.1 24.8 10.7 25.4 11.8 25.4 H 19.6 C 20.5 25.4 21.0 24.9 21.0 23.9 V 20.4 H 15.2 V 15.2 H 29 V 24.6 C 29 28.9 26.2 31 21.6 31 H 9.8 C 4.2 31 1.4 28.2 1.4 23.2 V 10.8 C 1.4 5.8 4.2 3 10 3 Z"
          fill="#FFFFFF"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 33.5 3 H 51.2 C 55.6 3 58.2 5.4 58.2 9.8 V 14.8 C 58.2 19.2 55.6 21.6 51.2 21.6 H 41.8 V 31 H 33.5 V 3 Z M 41.8 8.8 V 15.8 H 48.6 C 49.6 15.8 50.2 15.2 50.2 14.1 V 10.5 C 50.2 9.4 49.6 8.8 48.6 8.8 H 41.8 Z"
          fill="#FFFFFF"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 67.2 3 H 80.8 L 88.2 31 H 79.6 L 78.2 25.2 H 68.4 L 67.0 31 H 58.5 L 67.2 3 Z M 71.9 9.4 L 69.7 19.6 H 76.9 L 74.7 9.4 H 71.9 Z"
          fill="#FFFFFF"
        />
        <path d="M 100.5 3 H 131.5 V 9.1 H 120.7 V 31 H 111.5 V 9.1 H 100.5 V 3 Z" fill="#FFFFFF" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 142.8 3 H 153.2 C 159.4 3 163.0 6.5 163.0 12.6 V 21.4 C 163.0 27.5 159.4 31 153.2 31 H 142.8 C 136.6 31 133.0 27.5 133.0 21.4 V 12.6 C 133.0 6.5 136.6 3 142.8 3 Z M 145.6 9.3 C 143.3 9.3 142.2 10.6 142.2 13.0 V 21.0 C 142.2 23.4 143.3 24.7 145.6 24.7 H 150.4 C 152.7 24.7 153.8 23.4 153.8 21.0 V 13.0 C 153.8 10.6 152.7 9.3 150.4 9.3 H 145.6 Z"
          fill="#FFFFFF"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 174.8 3 H 185.2 C 191.4 3 195.0 6.5 195.0 12.6 V 21.4 C 195.0 27.5 191.4 31 185.2 31 H 174.8 C 168.6 31 165.0 27.5 165.0 21.4 V 12.6 C 165.0 6.5 168.6 3 174.8 3 Z M 177.6 9.3 C 175.3 9.3 174.2 10.6 174.2 13.0 V 21.0 C 174.2 23.4 175.3 24.7 177.6 24.7 H 182.4 C 184.7 24.7 185.8 23.4 185.8 21.0 V 13.0 C 185.8 10.6 184.7 9.3 182.4 9.3 H 177.6 Z"
          fill="#FFFFFF"
        />
        <path d="M 198.5 3 H 207.7 V 24.9 H 225.2 V 31 H 198.5 V 3 Z" fill="#FFFFFF" />
        <path
          d="M 259.5 3 H 236.5 C 230.8 3 227.6 6.4 227.6 11.2 C 227.6 15.6 230.3 18.2 235.8 19.3 L 245.5 21.1 C 248.4 21.7 249.4 22.5 249.4 23.5 C 249.4 24.5 248.4 25.0 246.2 25.0 H 227.5 V 31 H 248.4 C 254.6 31 258.2 27.6 258.2 22.3 C 258.2 17.8 255.3 15.2 249.8 14.1 L 240.0 12.2 C 237.2 11.6 236.2 10.9 236.2 10.0 C 236.2 9.2 237.2 8.8 239.2 8.8 H 259.5 V 3 Z"
          fill="#FFFFFF"
        />
      </g>
      <g transform="translate(269, 4)">
        <circle cx="6" cy="6" r="5" stroke="#FFFFFF" strokeWidth="1.25" />
        <text
          x="6"
          y="8.4"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Inter, system-ui, sans-serif"
          fontSize="6.6"
          fontWeight="800"
        >
          R
        </text>
      </g>
    </svg>
    <span className="mt-0.5 text-center text-[6px] font-bold tracking-[0.15em] text-white/95 uppercase min-[420px]:text-[7px] min-[420px]:tracking-[0.18em] sm:text-[8.5px] sm:tracking-[0.22em] lg:text-[9px]">
      GIA PHÚC ÂN
    </span>
  </span>
);
