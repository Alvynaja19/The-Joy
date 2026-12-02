"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import {
  buildCartWhatsAppUrl,
  clearShopBag,
  formatCountAria,
  formatCountParen,
  formatRemoveAria,
  formatRupiahAmount,
  normalizeHref,
  parseRupiahAmount,
  readStr,
  removeShopBagItem,
  setShopBagOpen,
  syncNavbarToShopBus,
  UI_ATTRS,
  updateShopBagQty,
  useEscapeListener,
  useShopBus,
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

export function Navbar({ block }: { section?: any; block?: any }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const bagCloseRef = useRef<HTMLButtonElement>(null);
  const bus = useShopBus();

  const items = Array.isArray(block?.items) ? block.items : [];
  const navLinksData = items.map((it: any) => ({
    label: readStr(it?.title),
    href: normalizeHref(readStr(it?.description)),
  }));
  const brandLabel = readStr(block?.extra?.brand_name, UI_ATTRS.defaultBrand);
  const waNumber = readStr(block?.extra?.whatsapp_number, UI_ATTRS.defaultWa);

  useEffect(() => {
    syncNavbarToShopBus({
      brandName: brandLabel,
      whatsappNumber: waNumber,
      navLinks: navLinksData,
    });
  }, [brandLabel, waNumber, block]);

  const { cart, isBagOpen } = bus;
  const totalCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = cart.reduce(
    (sum, entry) => sum + parseRupiahAmount(entry.product.price) * entry.quantity,
    0,
  );
  const countParen = formatCountParen(totalCount);
  const drawer = block?.extra?.bag_drawer ?? {};
  const drawerTitle = readStr(drawer?.title);
  const bagAria = formatCountAria(drawerTitle, totalCount);
  const navAria = readStr(block?.extra?.nav_aria, UI_ATTRS.defaultNavAria);
  const closeAria = readStr(block?.extra?.close_aria, UI_ATTRS.defaultCloseAria);
  const removePrefix = readStr(block?.extra?.remove_aria_prefix, UI_ATTRS.defaultRemoveAriaPrefix);
  const qtyMinusAria = readStr(block?.extra?.qty_minus_aria, UI_ATTRS.defaultQtyMinusAria);
  const qtyPlusAria = readStr(block?.extra?.qty_plus_aria, UI_ATTRS.defaultQtyPlusAria);
  const hasCheckoutNote = Boolean(drawer?.checkout_note);
  const waCheckoutUrl = buildCartWhatsAppUrl(cart, brandLabel, waNumber, subtotal);

  useEffect(() => {
    if (isBagOpen) {
      bagCloseRef.current?.focus();
    }
  }, [isBagOpen]);

  useEscapeListener(() => {
    if (isBagOpen) setShopBagOpen(false);
    if (mobileMenuOpen) setMobileMenuOpen(false);
  });

  return (
    <>
      <a
        href="#rack"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#241734] focus:text-[#EFE5FF] focus:rounded-md focus:text-sm focus:font-semibold"
      >
        <span>{bind(block, "description")}</span>
      </a>

      {/* Top Announcement Bar */}
      <div className="bg-[#241734] text-[#EFE5FF] text-[11px] font-medium tracking-[0.14em] uppercase py-2 px-4 text-center">
        <span>{bind(block, "title")}</span>
      </div>

      {/* Sticky Header with Single-Layer Glass Accent */}
      <header className="sticky top-0 z-40 w-full bg-[#FAF7FF]/90 backdrop-blur-md border-b border-[#DFCCFF]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls={UI_ATTRS.mobileNavId}
              className="md:hidden inline-flex items-center gap-1.5 sm:gap-2 min-h-[44px] px-2.5 sm:px-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#241734] border border-[#241734]/25 rounded-md hover:bg-[#EFE5FF] transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>{bind(block, "extra.menu_button_label")}</span>
            </button>

            <a
              href="#top"
              aria-label={brandLabel}
              className="inline-flex items-center min-h-[44px] px-1 rounded-md transition-opacity hover:opacity-85"
            >
              <BrandLogo size={1} className="text-[17px] sm:text-[26px]">
                <span>{bind(block, "extra.brand_name")}</span>
              </BrandLogo>
            </a>
          </div>

          <nav aria-label={navAria} className="hidden md:flex items-center gap-1.5">
            {items.map((item: any, idx: number) => (
              <a
                key={item?.order ?? idx}
                href={navLinksData[idx]?.href || "#top"}
                className="inline-flex items-center min-h-[44px] px-4 text-sm font-medium text-[#241734] rounded-md hover:bg-[#EFE5FF]/75 transition-colors"
              >
                <span>{bind(item, "title")}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <span className="hidden lg:inline-block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6B5B7B]">
              {bind(block, "subtitle")}
            </span>
            <button
              type="button"
              onClick={() => setShopBagOpen(true)}
              aria-label={bagAria}
              className="inline-flex items-center gap-1.5 sm:gap-2 min-h-[44px] px-3 sm:px-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.08em] text-[#241734] border border-[#241734] rounded-full hover:bg-[#241734] hover:text-[#EFE5FF] transition-colors"
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{bind(block, "extra.bag_button_label")}</span>
              <span>{countParen}</span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            id={UI_ATTRS.mobileNavId}
            className="md:hidden border-t border-[#DFCCFF] bg-[#FAF7FF] px-4 py-4 space-y-1"
          >
            {items.map((item: any, idx: number) => (
              <a
                key={item?.order ?? idx}
                href={navLinksData[idx]?.href || "#top"}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between min-h-[44px] px-3 py-2 text-base font-medium text-[#241734] rounded-md hover:bg-[#EFE5FF] transition-colors"
              >
                <span>{bind(item, "title")}</span>
              </a>
            ))}
          </div>
        )}
      </header>

      {isBagOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#241734]/55"
          onClick={() => setShopBagOpen(false)}
        >
          <aside
            role="dialog"
            aria-modal={UI_ATTRS.ariaModalTrue}
            aria-labelledby={UI_ATTRS.bagDialogTitleId}
            className="w-full max-w-md bg-[#FAF7FF] h-full flex flex-col border-l border-[#DFCCFF] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#DFCCFF]">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6B5B7B]">
                  {bind(block, "extra.bag_drawer.kicker")}
                </p>
                <div className="flex items-baseline gap-1.5">
                  <h2 id={UI_ATTRS.bagDialogTitleId} className="text-lg font-bold text-[#241734]">
                    {bind(block, "extra.bag_drawer.title")}
                  </h2>
                  <span className="text-sm font-semibold text-[#6B5B7B]">{countParen}</span>
                </div>
              </div>
              <button
                ref={bagCloseRef}
                type="button"
                onClick={() => setShopBagOpen(false)}
                aria-label={closeAria}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full border border-[#241734]/20 text-[#241734] hover:bg-[#EFE5FF] transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 sm:px-6 py-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4 border border-dashed border-[#DFCCFF] rounded-xl bg-white">
                  <ShoppingBag className="w-10 h-10 text-[#6B5B7B] mb-4" strokeWidth={1.4} />
                  <h3 className="text-base font-bold text-[#241734]">
                    {bind(block, "extra.bag_drawer.empty_title")}
                  </h3>
                  <p className="mt-2 text-sm text-[#6B5B7B] max-w-xs">
                    {bind(block, "extra.bag_drawer.empty_description")}
                  </p>
                  <a
                    href="#pieces"
                    onClick={() => setShopBagOpen(false)}
                    className="mt-6 inline-flex items-center justify-center min-h-[44px] px-6 text-sm font-semibold text-white bg-[#241734] rounded-full hover:bg-[#D6458B] transition-colors"
                  >
                    <span>{bind(block, "extra.bag_drawer.empty_cta")}</span>
                  </a>
                </div>
              ) : (
                <ul className="space-y-4">
                  {cart.map((entry) => {
                    const itemTotal = parseRupiahAmount(entry.product.price) * entry.quantity;
                    const entryImg = entry.product.catalogImg || entry.product.frontImg;
                    const removeAria = formatRemoveAria(removePrefix, entry.product.name);
                    return (
                      <li
                        key={`${entry.product.id}-${entry.size}`}
                        className="flex gap-3 sm:gap-4 p-3 rounded-lg bg-white border border-[#DFCCFF] overflow-hidden"
                      >
                        <div className="w-20 h-24 shrink-0 rounded bg-white p-1 overflow-hidden border border-[#DFCCFF]/60">
                          {Boolean(entryImg) && (
                            <img
                              src={entryImg}
                              alt={entry.product.name}
                              className="w-full h-full object-contain"
                            />
                          )}
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <h3
                                className="text-sm font-bold text-[#241734] line-clamp-2 break-words"
                                title={entry.product.name}
                              >
                                {entry.product.name}
                              </h3>
                              <p className="text-xs text-[#6B5B7B] flex flex-wrap items-center gap-1 mt-0.5 truncate break-words">
                                <span>{entry.product.colorway}</span>
                                <span aria-hidden="true">·</span>
                                <span>{bind(block, "extra.bag_drawer.size_prefix")}</span>
                                <span>{entry.size}</span>
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeShopBagItem(entry.product.id, entry.size)}
                              aria-label={removeAria}
                              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mt-2 -mr-2 text-[#6B5B7B] hover:text-[#241734] shrink-0"
                            >
                              <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                            </button>
                          </div>

                          <div className="flex items-center justify-between mt-2">
                            <div className="inline-flex items-center border border-[#241734]/20 rounded-md">
                              <button
                                type="button"
                                onClick={() => updateShopBagQty(entry.product.id, entry.size, -1)}
                                aria-label={qtyMinusAria}
                                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#241734] hover:bg-[#EFE5FF]"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2 text-xs font-semibold text-[#241734]">
                                {entry.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateShopBagQty(entry.product.id, entry.size, 1)}
                                aria-label={qtyPlusAria}
                                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#241734] hover:bg-[#EFE5FF]"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <span className="text-sm font-semibold text-[#241734]">
                              {formatRupiahAmount(itemTotal)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#DFCCFF] bg-white px-6 py-5 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6B5B7B] font-medium">
                    {bind(block, "extra.bag_drawer.subtotal_label")}
                  </span>
                  <span className="text-base font-bold text-[#241734]">
                    {formatRupiahAmount(subtotal)}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <a
                    href={waCheckoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#241734] rounded-full hover:bg-[#D6458B] transition-colors shadow-sm text-center"
                  >
                    <span>{bind(block, "extra.bag_drawer.checkout_button")}</span>
                  </a>
                  {hasCheckoutNote && (
                    <p className="text-[11px] text-center text-[#6B5B7B] leading-relaxed">
                      {bind(block, "extra.bag_drawer.checkout_note")}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => clearShopBag()}
                    className="w-full min-h-[44px] px-4 py-2 text-xs font-medium text-[#6B5B7B] hover:text-[#241734] transition-colors"
                  >
                    <span>{bind(block, "extra.bag_drawer.clear_button")}</span>
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}

export default Navbar;
