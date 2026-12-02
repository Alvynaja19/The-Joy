"use client";

import type { ReactNode } from "react";
import { getBrandLogoClasses, UI_ATTRS } from "../state/shop-bus";

export interface BrandLogoProps {
  onDark?: boolean;
  size?: 0 | 1 | 2;
  className?: string;
  children?: ReactNode;
}

export function BrandLogo({
  onDark = false,
  size = 1,
  className = "",
  children,
}: BrandLogoProps) {
  const logoClass = getBrandLogoClasses(onDark, size, className);

  return (
    <span className={logoClass}>
      <span className="relative inline-block">
        <svg
          aria-hidden="true"
          viewBox="0 0 12 10"
          fill="none"
          className="pointer-events-none absolute -top-[0.24em] left-[0.01em] w-[0.36em] h-[0.30em] overflow-visible"
        >
          <line
            x1="1"
            y1="8.8"
            x2="9.6"
            y2="1"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap={UI_ATTRS.svgRound}
          />
        </svg>
        {children}
      </span>
    </span>
  );
}

export default BrandLogo;
