"use client";

import { useEffect, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from "react";

export interface ShopNavLink {
  label: string;
  href: string;
}

export interface ShopProduct {
  id: string;
  slug: string;
  number: string;
  name: string;
  category: string;
  colorway: string;
  price: number;
  tagPrice: string;
  frontImg: string;
  catalogImg: string;
  rackImg: string;
  sideImg: string;
  shopeeUrl: string;
  isNew: boolean;
  colors: string[];
  colorImages: Record<string, string>;
  sizes: string[];
  fabric: string;
  fit: string;
  careNote: string;
  intro: string;
  frontScale?: number;
  sideScale?: number;
}

export interface ShopCartItem {
  product: ShopProduct;
  size: string;
  quantity: number;
}

export const UI_ATTRS = {
  mobileNavId: "mobile-nav-panel",
  bagDialogTitleId: "bag-drawer-title",
  productModalTitleId: "product-modal-title",
  footerInfoTitleId: "footer-info-title",
  catalogSearchId: "catalog-search",
  svgRound: "round" as const,
  blankTarget: "_blank" as const,
  externalRel: "noopener noreferrer",
  defaultBrand: "HEY JOEY!",
  defaultWa: "6282316185858",
  defaultShopee: "https://shopee.co.id/the.joeyspace",
  defaultIg: "https://www.instagram.com/the.joeyspace",
  defaultSize: "M",
  defaultAllCategory: "Semua Produk",
  defaultWhatsappDirectCta: "Pesan Langsung via WhatsApp",
  defaultCloseAria: "Tutup",
  defaultNavAria: "Navigasi Utama",
  defaultRemoveAriaPrefix: "Hapus",
  defaultQtyMinusAria: "Kurangi jumlah",
  defaultQtyPlusAria: "Tambah jumlah",
  defaultPrevAria: "Sebelumnya",
  defaultNextAria: "Berikutnya",
  defaultRackNavAria: "Navigasi pakaian",
  defaultDash: "-",
  modalSectionType: "product-detail-modal",
  floatingSectionType: "floating-shopee-button",
  ariaModalTrue: true as const,
};

export function readStr(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : value == null ? fallback : String(value);
}

export function readNum(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

export function scrollRackToElement(container: HTMLElement | null, el: HTMLElement | null): void {
  if (!container || !el) return;
  if (container.scrollWidth > container.clientWidth) {
    container.scrollTo({
      left: el.offsetLeft - container.offsetWidth / 2 + el.offsetWidth / 2,
      behavior: "smooth",
    });
  }
}

export function useEscapeListener(onEscape: () => void): void {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onEscape();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onEscape]);
}

export function heroGarmentTabClass(isActive: boolean): string {
  return `relative flex flex-col items-center cursor-pointer select-none min-w-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
    isActive ? "z-20 opacity-100" : "z-10 opacity-70 hover:opacity-90"
  }`;
}

export function heroGarmentLiftClass(itemLifted: boolean): string {
  return `relative w-full h-[270px] sm:h-[310px] md:h-[350px] flex justify-center items-start overflow-visible transition-transform duration-500 ease-[cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none ${
    itemLifted ? "-translate-y-6" : "translate-y-0"
  }`;
}

export function heroGarmentFrontClass(isActive: boolean): string {
  return `absolute top-0 flex justify-center pointer-events-none origin-top transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
    isActive ? "opacity-100 scale-100" : "opacity-0 scale-90"
  }`;
}

export function heroGarmentSideClass(isActive: boolean): string {
  return `absolute top-0 flex justify-center pointer-events-none origin-top transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
    isActive ? "opacity-0 scale-100" : "opacity-100 scale-90"
  }`;
}

export function heroGarmentTagClass(isActive: boolean): string {
  return `absolute top-11 right-1 sm:right-2 z-30 flex items-center pointer-events-none transition-[opacity,transform] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
    isActive ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-1 scale-95"
  }`;
}

export function heroGarmentNumClass(isActive: boolean): string {
  return `mt-4 sm:mt-6 text-[11px] font-mono tracking-wider transition-all duration-300 ${
    isActive ? "text-[#241734] font-bold scale-110" : "text-[#6B5B7B]/70 font-normal"
  }`;
}

export function heroDotSpanClass(isDotActive: boolean): string {
  return `block transition-all duration-300 rounded-full ${
    isDotActive ? "w-2.5 h-2.5 bg-[#241734] scale-110" : "w-1.5 h-1.5 bg-[#241734]/25 group-hover:bg-[#D6458B]"
  }`;
}

export function catalogTabBtnClass(isSelected: boolean): string {
  return `shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-xs font-semibold tracking-[0.06em] rounded-full transition-colors border ${
    isSelected
      ? "bg-[#241734] text-white border-[#241734] hover:bg-[#D6458B] hover:border-[#D6458B]"
      : "bg-white text-[#6B5B7B] border-[#241734]/20 hover:border-[#241734] hover:text-[#241734]"
  }`;
}

export function catalogTabBadgeClass(isSelected: boolean): string {
  return `text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
    isSelected ? "bg-white/20 text-white" : "bg-[#EFE5FF] text-[#241734]"
  }`;
}

export function lookTabBtnClass(selected: boolean): string {
  return `min-h-[44px] px-4 py-2 text-xs font-semibold tracking-[0.06em] rounded-full border transition-colors ${
    selected
      ? "bg-[#241734] text-white border-[#241734] hover:bg-[#D6458B] hover:border-[#D6458B]"
      : "bg-white text-[#6B5B7B] border-[#241734]/20 hover:text-[#241734] hover:border-[#241734]"
  }`;
}

export function modalColorBtnClass(active: boolean): string {
  return `min-h-[44px] px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
    active
      ? "bg-[#241734] text-white border-[#241734] hover:bg-[#D6458B] hover:border-[#D6458B]"
      : "bg-white text-[#241734] border-[#241734]/20 hover:border-[#241734]"
  }`;
}

export function modalSizeBtnClass(active: boolean): string {
  return `min-h-[44px] rounded-lg text-sm font-bold border transition-colors ${
    active
      ? "bg-[#241734] text-white border-[#241734] hover:bg-[#D6458B] hover:border-[#D6458B]"
      : "bg-white text-[#241734] border-[#241734]/20 hover:border-[#241734]"
  }`;
}

const BRAND_LOGO_SIZES: Record<0 | 1 | 2, string> = {
  0: "text-lg sm:text-xl",
  1: "text-[22px] sm:text-[26px]",
  2: "text-3xl sm:text-4xl",
};

export function getBrandLogoClasses(onDark?: boolean, size: 0 | 1 | 2 = 1, extraClass = ""): string {
  const toneClass = onDark ? "text-[#F068A8]" : "text-[#D6458B]";
  return `hey-joey-logo-font ${toneClass} ${BRAND_LOGO_SIZES[size]} inline-flex items-baseline font-light uppercase tracking-[0.28em] leading-none pt-[0.2em] select-none whitespace-nowrap ${extraClass}`.trim();
}

export function getRackScaleStyle(scale?: number): CSSProperties {
  return {
    transform: `scale(${scale ?? 1})`,
    transformOrigin: "top center",
  };
}

export function parseRupiahAmount(value: number | string | null | undefined): number {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  const digits = String(value ?? "").replace(/\D/g, "");
  return digits ? Number.parseInt(digits, 10) : 0;
}

export function formatRupiahAmount(amount: number): string {
  const numeric = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `Rp ${numeric.toLocaleString("id-ID")}`;
}

export function normalizeExternalUrl(raw?: string | null, fallback = UI_ATTRS.defaultShopee): string {
  const value = (raw || "").trim();
  if (!value) return fallback;
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith("/")) return fallback;
  return `https://${value}`;
}

export function normalizeHref(raw?: string | null, fallback = "#top"): string {
  const value = (raw || "").trim();
  if (!value) return fallback;
  if (value.startsWith("#") || value.startsWith("/")) return value;
  return normalizeExternalUrl(value, fallback);
}

export function buildCartWhatsAppUrl(
  cart: ShopCartItem[],
  brandName: string,
  whatsappNumber: string,
  subtotal: number,
): string {
  const cleanNumber = (whatsappNumber || UI_ATTRS.defaultWa).replace(/\D/g, "") || UI_ATTRS.defaultWa;
  const itemsListText = cart
    .map((item, idx) => {
      const itemTotal = parseRupiahAmount(item.product.price) * item.quantity;
      return `${idx + 1}. ${item.product.name}\n   - Warna: ${item.product.colorway || "-"}\n   - Ukuran: ${item.size}\n   - Jumlah: ${item.quantity} pcs\n   - Subtotal: ${formatRupiahAmount(itemTotal)}`;
    })
    .join("\n\n");

  const messageText = `Halo ${brandName || UI_ATTRS.defaultBrand}, saya mau pesan:\n\n${itemsListText}\n\nTotal Pesanan: ${formatRupiahAmount(subtotal)}\n\nMohon info ketersediaan stok dan total ongkos kirim ya. Terima kasih!`;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(messageText)}`;
}

export function buildDirectProductWhatsAppUrl(
  product: ShopProduct,
  selectedColor: string,
  selectedSize: string,
  quantity: number,
  formattedTotalPrice: string,
  brandName: string,
  whatsappNumber: string,
): string {
  const waText =
    `Halo ${brandName || UI_ATTRS.defaultBrand}, saya mau pesan langsung:\n\n` +
    `• Nama Produk: ${product.name}\n` +
    `• Warna: ${selectedColor || "-"}\n` +
    `• Ukuran: ${selectedSize}\n` +
    `• Jumlah: ${quantity} pcs\n` +
    `• Total Harga: ${formattedTotalPrice}\n\n` +
    `Mohon info ketersediaan stok dan kelanjutan pembayarannya ya. Terima kasih!`;
  const cleanWaNumber = (whatsappNumber || UI_ATTRS.defaultWa).replace(/\D/g, "") || UI_ATTRS.defaultWa;
  return `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(waText)}`;
}

export function formatCountAria(title: string, count: number): string {
  return `${title} (${count})`;
}

export function formatRemoveAria(prefix: string, name: string): string {
  return `${prefix || UI_ATTRS.defaultRemoveAriaPrefix} ${name}`;
}

export function formatItemCodeAria(name: string, num: string): string {
  return `${name} ${num}`;
}

export function formatRackCounter(index: number, total: number): string {
  return `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
}

export function formatPlusLabel(label: string): string {
  return `+ ${label}`;
}

export function formatCountParen(count: number): string {
  return `(${count})`;
}

export function formatLookSummary(count: number, totalPrice: number): string {
  return `(${count}) · ${formatRupiahAmount(totalPrice)}`;
}

export function computeRackColumns(total: number, activeIndex: number): string {
  return Array.from({ length: total }, (_, idx) => (idx === activeIndex ? "2.75fr" : "1fr")).join(" ");
}

export function isEscapeKey(event: KeyboardEvent): boolean {
  return event.key === "Escape";
}

export function isArrowRightKey(event: ReactKeyboardEvent<HTMLElement>): boolean {
  return event.key === "ArrowRight";
}

export function isArrowLeftKey(event: ReactKeyboardEvent<HTMLElement>): boolean {
  return event.key === "ArrowLeft";
}

export function isActivateKey(event: ReactKeyboardEvent<HTMLElement>): boolean {
  return event.key === " " || event.key === "Enter";
}

export function scrollToCatalogSection(): void {
  if (typeof document === "undefined") return;
  const el = document.getElementById("pieces") || document.getElementById("catalog");
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export function matchCatalogQuery(product: ShopProduct, rawQuery: string): boolean {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return true;
  return (
    product.name.toLowerCase().includes(query) ||
    product.category.toLowerCase().includes(query) ||
    product.colorway.toLowerCase().includes(query) ||
    product.fabric.toLowerCase().includes(query)
  );
}

export function defaultSizeOf(product: ShopProduct): string {
  return product.sizes?.[1] || product.sizes?.[0] || UI_ATTRS.defaultSize;
}

export function defaultColorOf(product: ShopProduct): string {
  return product.colors && product.colors.length > 0 ? product.colors[0] : product.colorway;
}

export function resolveProductModalImage(product: ShopProduct, selectedColor: string): string {
  return (selectedColor && product.colorImages?.[selectedColor]) || product.catalogImg || product.frontImg;
}

function asArray<T = any>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : value == null ? fallback : String(value);
}

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : parseRupiahAmount(value as string) || fallback;
}

function normalizeSpecItem(rawItem: any, spec: any, index: number): ShopProduct {
  const itemTitle = asString(rawItem?.title, asString(spec?.name));
  const itemDesc = asString(rawItem?.description, asString(spec?.intro));
  const itemIcon = asString(rawItem?.icon);
  const price = asNumber(spec?.price, 0);
  const catalogImg = itemIcon || asString(spec?.catalog_img || spec?.front_img);
  const rackImg = asString(spec?.rack_img) || itemIcon || catalogImg;
  const sideImg = asString(spec?.side_img) || rackImg || catalogImg;
  const rawColorImages = spec?.color_images && typeof spec.color_images === "object" ? spec.color_images : {};

  return {
    id: asString(spec?.product_code || spec?.product_id, String(index + 1)),
    slug: asString(spec?.slug, `item-${index + 1}`),
    number: asString(spec?.number, String(index + 1).padStart(2, "0")),
    name: itemTitle,
    category: asString(spec?.category),
    colorway: asString(spec?.colorway),
    price,
    tagPrice: asString(spec?.tag_price) || formatRupiahAmount(price),
    frontImg: asString(spec?.front_img) || catalogImg,
    catalogImg,
    rackImg,
    sideImg,
    shopeeUrl: asString(spec?.shopee_url),
    isNew: Boolean(spec?.is_new),
    colors: asArray<string>(spec?.colors),
    colorImages: { ...rawColorImages },
    sizes: asArray<string>(spec?.sizes),
    fabric: asString(spec?.fabric),
    fit: asString(spec?.fit),
    careNote: asString(spec?.care_note),
    intro: itemDesc,
    frontScale: typeof spec?.frontScale === "number" ? spec.frontScale : undefined,
    sideScale: typeof spec?.sideScale === "number" ? spec.sideScale : undefined,
  };
}

export function resolveCatalogProductsFromBlock(block: any): ShopProduct[] {
  const items = asArray<any>(block?.items);
  const specs = asArray<any>(block?.extra?.specs);
  const specByOrder = new Map<number, any>();
  specs.forEach((s, idx) => {
    const ord = typeof s?.order === "number" ? s.order : idx;
    specByOrder.set(ord, s);
  });
  return items.map((it, idx) => {
    const order = typeof it?.order === "number" ? it.order : idx;
    const spec = specByOrder.get(order) ?? specs[idx] ?? {};
    return normalizeSpecItem(it, spec, idx);
  });
}

export function resolveHeroRackFromBlock(block: any, catalogProducts: ShopProduct[]): ShopProduct[] {
  const items = asArray<any>(block?.items);
  const specs = asArray<any>(block?.extra?.specs);
  const specByOrder = new Map<number, any>();
  specs.forEach((s, idx) => {
    const ord = typeof s?.order === "number" ? s.order : idx;
    specByOrder.set(ord, s);
  });
  const catalogById = new Map(catalogProducts.map((p) => [p.id, p]));

  return items.map((it, idx) => {
    const order = typeof it?.order === "number" ? it.order : idx;
    const spec = specByOrder.get(order) ?? specs[idx] ?? {};
    const productId = asString(spec?.product_code || spec?.product_id, String(idx + 1));
    const live = catalogById.get(productId);
    const price = live ? live.price : asNumber(spec?.price, 0);
    const itemIcon = asString(it?.icon);
    const itemDesc = asString(it?.description);
    const rackImg = itemIcon || asString(spec?.rack_img) || live?.rackImg || "";
    const sideImg = asString(spec?.side_img) || live?.sideImg || rackImg;
    const catalogImg = live?.catalogImg || asString(spec?.catalog_img) || rackImg;
    const rawColorImages = live?.colorImages ?? (spec?.color_images && typeof spec.color_images === "object" ? spec.color_images : {});

    return {
      id: productId,
      slug: live?.slug || asString(spec?.slug, `rack-${idx + 1}`),
      number: live?.number || asString(spec?.number, String(idx + 1).padStart(2, "0")),
      name: asString(it?.title) || live?.name || "",
      category: live?.category || asString(spec?.category),
      colorway: live?.colorway || asString(spec?.colorway),
      price,
      tagPrice: itemDesc || asString(spec?.tag_price) || formatRupiahAmount(price),
      frontImg: live?.frontImg || asString(spec?.front_img) || catalogImg,
      catalogImg,
      rackImg,
      sideImg,
      shopeeUrl: live?.shopeeUrl || asString(spec?.shopee_url),
      isNew: live?.isNew ?? Boolean(spec?.is_new),
      colors: live?.colors ?? asArray<string>(spec?.colors),
      colorImages: { ...rawColorImages },
      sizes: live?.sizes ?? asArray<string>(spec?.sizes),
      fabric: live?.fabric || asString(spec?.fabric),
      fit: live?.fit || asString(spec?.fit),
      careNote: live?.careNote || asString(spec?.care_note),
      intro: live?.intro || asString(spec?.description),
      frontScale: typeof spec?.frontScale === "number" ? spec.frontScale : live?.frontScale,
      sideScale: typeof spec?.sideScale === "number" ? spec.sideScale : live?.sideScale,
    };
  });
}

export function resolveLookPiecesForIndex(
  block: any,
  lookIndex: number,
  catalogProducts: ShopProduct[],
): ShopProduct[] {
  const groups = asArray<string[]>(block?.extra?.look_product_ids);
  const targetIds = asArray<string>(groups[lookIndex]);
  const fallbackRaw = asArray<any>(block?.extra?.fallback_products);
  const catalogMap = new Map(catalogProducts.map((p) => [p.id, p]));
  const fallbackMap = new Map(
    fallbackRaw.map((raw, i) => [
      asString(raw?.product_code),
      normalizeSpecItem({ title: raw?.name, description: raw?.intro, icon: raw?.catalog_img || raw?.front_img }, raw, i),
    ]),
  );

  return targetIds
    .map((id) => catalogMap.get(id) || fallbackMap.get(id))
    .filter((item): item is ShopProduct => Boolean(item));
}

interface ShopStoreState {
  cart: ShopCartItem[];
  isBagOpen: boolean;
  activeCategory: string;
  userChangedCategory: boolean;
  inspectedProduct: ShopProduct | null;
  catalogProducts: ShopProduct[];
  brandName: string;
  whatsappNumber: string;
  shopeeStoreUrl: string;
  navLinks: ShopNavLink[];
}

const initialState: ShopStoreState = {
  cart: [],
  isBagOpen: false,
  activeCategory: UI_ATTRS.defaultAllCategory,
  userChangedCategory: false,
  inspectedProduct: null,
  catalogProducts: [],
  brandName: UI_ATTRS.defaultBrand,
  whatsappNumber: UI_ATTRS.defaultWa,
  shopeeStoreUrl: UI_ATTRS.defaultShopee,
  navLinks: [],
};

let storeState: ShopStoreState = initialState;
const listeners = new Set<() => void>();

function emit(): void {
  listeners.forEach((listener) => listener());
}

export function getShopState(): ShopStoreState {
  return storeState;
}

export function addToShopBag(product: ShopProduct, size: string): void {
  const existingIndex = storeState.cart.findIndex(
    (entry) => entry.product.id === product.id && entry.size === size,
  );
  const nextCart =
    existingIndex >= 0
      ? storeState.cart.map((entry, idx) =>
          idx === existingIndex ? { ...entry, quantity: entry.quantity + 1 } : entry,
        )
      : [...storeState.cart, { product, size, quantity: 1 }];
  storeState = { ...storeState, cart: nextCart };
  emit();
}

export function updateShopBagQty(id: string, size: string, delta: number): void {
  const nextCart = storeState.cart
    .map((entry) =>
      entry.product.id === id && entry.size === size
        ? { ...entry, quantity: entry.quantity + delta }
        : entry,
    )
    .filter((entry) => entry.quantity > 0);
  storeState = { ...storeState, cart: nextCart };
  emit();
}

export function removeShopBagItem(id: string, size: string): void {
  const nextCart = storeState.cart.filter(
    (entry) => !(entry.product.id === id && entry.size === size),
  );
  storeState = { ...storeState, cart: nextCart };
  emit();
}

export function clearShopBag(): void {
  storeState = { ...storeState, cart: [] };
  emit();
}

export function setShopBagOpen(isOpen: boolean): void {
  if (storeState.isBagOpen === isOpen) return;
  storeState = { ...storeState, isBagOpen: isOpen };
  emit();
}

export function setShopActiveCategory(category: string, scrollToCatalog = false): void {
  storeState = { ...storeState, activeCategory: category, userChangedCategory: true };
  emit();
  if (scrollToCatalog) {
    scrollToCatalogSection();
  }
}

export function openShopProductModal(product: ShopProduct): void {
  storeState = { ...storeState, inspectedProduct: product };
  emit();
}

export function closeShopProductModal(): void {
  if (!storeState.inspectedProduct) return;
  storeState = { ...storeState, inspectedProduct: null };
  emit();
}

export function syncNavbarToShopBus(meta: {
  brandName: string;
  whatsappNumber: string;
  navLinks: ShopNavLink[];
}): void {
  const sameLinks =
    storeState.navLinks.length === meta.navLinks.length &&
    storeState.navLinks.every((l, i) => l.label === meta.navLinks[i]?.label && l.href === meta.navLinks[i]?.href);
  if (
    storeState.brandName === meta.brandName &&
    storeState.whatsappNumber === meta.whatsappNumber &&
    sameLinks
  ) {
    return;
  }
  storeState = {
    ...storeState,
    brandName: meta.brandName,
    whatsappNumber: meta.whatsappNumber,
    navLinks: meta.navLinks,
  };
  emit();
}

export function syncCatalogToShopBus(meta: {
  products: ShopProduct[];
  shopeeStoreUrl: string;
  allCategoryLabel: string;
}): void {
  storeState = {
    ...storeState,
    catalogProducts: meta.products,
    shopeeStoreUrl: meta.shopeeStoreUrl || storeState.shopeeStoreUrl,
    activeCategory: storeState.userChangedCategory
      ? storeState.activeCategory
      : meta.allCategoryLabel || storeState.activeCategory,
  };
  emit();
}

export function useShopBus(): ShopStoreState {
  const [state, setState] = useState<ShopStoreState>(storeState);

  useEffect(() => {
    setState(storeState);
    const onChange = () => setState(storeState);
    listeners.add(onChange);
    return () => {
      listeners.delete(onChange);
    };
  }, []);

  return state;
}
