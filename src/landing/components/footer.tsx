"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import {
  normalizeHref,
  readStr,
  UI_ATTRS,
  useEscapeListener,
  useShopBus,
  type ShopNavLink,
} from "../state/shop-bus";
import { BrandLogo } from "./brand-logo";

function bind(target: any, field: string): any {
  let cur = target;
  for (const part of field.split(".")) {
    if (cur == null) return undefined;
    cur = cur[part];
  }
  return cur;
}

export function Footer({ block }: { section?: any; block?: any }) {
  const [activeInfoIdx, setActiveInfoIdx] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const bus = useShopBus();

  const items = Array.isArray(block?.items) ? block.items : [];
  const extraNav = Array.isArray(block?.extra?.nav_links) ? block.extra.nav_links : [];
  const navLinks: ShopNavLink[] = bus.navLinks.length > 0 ? bus.navLinks : extraNav;
  const closeAria = readStr(block?.extra?.close_aria, UI_ATTRS.defaultCloseAria);
  const modalOpen = activeInfoIdx !== null && Boolean(items[activeInfoIdx]);
  const fallbackModalTitle =
    activeInfoIdx !== null
      ? readStr(items[activeInfoIdx]?.icon, readStr(items[activeInfoIdx]?.title))
      : "";

  useEffect(() => {
    if (modalOpen) {
      closeRef.current?.focus();
    }
  }, [modalOpen]);

  useEscapeListener(() => {
    if (activeInfoIdx !== null) {
      setActiveInfoIdx(null);
    }
  });

  return (
    <footer className="bg-[#241734] text-[#EFE5FF] pt-16 pb-10 border-t border-[#DFCCFF]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#DFCCFF]/20">
          <div className="md:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#DFCCFF] max-w-xs leading-relaxed">
              {bind(block, "title")}
            </p>
            <div>
              <BrandLogo onDark size={2}>
                <span>{bind(block, "extra.brand_name")}</span>
              </BrandLogo>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#DFCCFF]">
              {bind(block, "extra.nav_heading")}
            </h2>
            <ul className="space-y-1">
              {navLinks.map((link, idx) => (
                <li key={link.href || idx}>
                  <a
                    href={normalizeHref(link.href)}
                    className="inline-flex items-center min-h-[44px] text-sm text-[#EFE5FF] hover:text-[#F068A8] transition-colors"
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#DFCCFF]">
              {bind(block, "extra.info_heading")}
            </h2>
            <ul className="space-y-1">
              {items.map((item: any, idx: number) => (
                <li key={item?.order ?? idx}>
                  <button
                    type="button"
                    onClick={() => setActiveInfoIdx(idx)}
                    className="inline-flex items-center min-h-[44px] text-left text-sm text-[#EFE5FF] hover:text-[#F068A8] transition-colors"
                  >
                    <span>{bind(item, "title")}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#DFCCFF]">
          <p>{bind(block, "subtitle")}</p>
          <p className="uppercase tracking-[0.14em]">{bind(block, "description")}</p>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241734]/70"
          onClick={() => setActiveInfoIdx(null)}
        >
          <div
            role="dialog"
            aria-modal={UI_ATTRS.ariaModalTrue}
            aria-labelledby={UI_ATTRS.footerInfoTitleId}
            className="w-full max-w-lg bg-[#FAF7FF] text-[#241734] rounded-2xl border border-[#DFCCFF] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <h3 id={UI_ATTRS.footerInfoTitleId} className="text-xl font-bold text-[#241734]">
                {activeInfoIdx === 0 && <span>{bind(block, "extra.info_titles.t0")}</span>}
                {activeInfoIdx === 1 && <span>{bind(block, "extra.info_titles.t1")}</span>}
                {activeInfoIdx === 2 && <span>{bind(block, "extra.info_titles.t2")}</span>}
                {activeInfoIdx === 3 && <span>{bind(block, "extra.info_titles.t3")}</span>}
                {activeInfoIdx !== null && activeInfoIdx > 3 && <span>{fallbackModalTitle}</span>}
              </h3>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setActiveInfoIdx(null)}
                aria-label={closeAria}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full border border-[#241734]/20 text-[#241734] hover:bg-[#EFE5FF] transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>
            {items.map((item: any, idx: number) =>
              idx === activeInfoIdx ? (
                <p key={item?.order ?? idx} className="text-sm text-[#6B5B7B] leading-relaxed">
                  {bind(item, "description")}
                </p>
              ) : null,
            )}
          </div>
        </div>
      )}
    </footer>
  );
}

export default Footer;
