"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Minus, Plus, ShoppingBag, X } from "lucide-react";
import {
  addToShopBag,
  buildDirectProductWhatsAppUrl,
  closeShopProductModal,
  defaultColorOf,
  defaultSizeOf,
  formatRupiahAmount,
  modalColorBtnClass,
  modalSizeBtnClass,
  normalizeExternalUrl,
  parseRupiahAmount,
  readStr,
  resolveProductModalImage,
  UI_ATTRS,
  useEscapeListener,
  useShopBus,
} from "../state/shop-bus";

function bind(target: any, field: string): any {
  let cur = target;
  for (const part of field.split(".")) {
    if (cur == null) return undefined;
    cur = cur[part];
  }
  return cur;
}

export function ProductDetailModal({ block }: { section?: any; block?: any }) {
  const bus = useShopBus();
  const product = bus.inspectedProduct;

  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>(UI_ATTRS.defaultSize);
  const [quantity, setQuantity] = useState<number>(1);
  const [addedNotice, setAddedNotice] = useState<boolean>(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (product) {
      setSelectedColor(defaultColorOf(product));
      setSelectedSize(defaultSizeOf(product));
      setQuantity(1);
      setAddedNotice(false);

      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);
    }
  }, [product]);

  useEscapeListener(() => {
    if (product) {
      closeShopProductModal();
    }
  });

  if (!product) return null;

  const brandName = readStr(block?.extra?.brand_name, bus.brandName || UI_ATTRS.defaultBrand);
  const whatsappNumber = readStr(block?.extra?.whatsapp_number, bus.whatsappNumber || UI_ATTRS.defaultWa);
  const shopeeStoreUrl = readStr(block?.extra?.shopee_store_url, bus.shopeeStoreUrl || UI_ATTRS.defaultShopee);
  const closeAria = readStr(block?.extra?.close_aria, UI_ATTRS.defaultCloseAria);
  const qtyMinusAria = readStr(block?.extra?.qty_minus_aria, UI_ATTRS.defaultQtyMinusAria);
  const qtyPlusAria = readStr(block?.extra?.qty_plus_aria, UI_ATTRS.defaultQtyPlusAria);

  const unitPrice = parseRupiahAmount(product.price);
  const unitPriceFormatted = formatRupiahAmount(unitPrice);
  const totalPrice = unitPrice * quantity;
  const formattedTotalPrice = formatRupiahAmount(totalPrice);
  const activeImage = resolveProductModalImage(product, selectedColor);

  const waUrl = buildDirectProductWhatsAppUrl(
    product,
    selectedColor,
    selectedSize,
    quantity,
    formattedTotalPrice,
    brandName,
    whatsappNumber,
  );
  const productShopeeHref = normalizeExternalUrl(product.shopeeUrl, shopeeStoreUrl);
  const hasColors = Boolean(product.colors && product.colors.length > 0);
  const hasSizes = Boolean(product.sizes && product.sizes.length > 0);

  const handleBagAdd = () => {
    const productToAdd = selectedColor ? { ...product, colorway: selectedColor } : product;
    for (let i = 0; i < quantity; i++) {
      addToShopBag(productToAdd, selectedSize);
    }
    setAddedNotice(true);
    setTimeout(() => {
      setAddedNotice(false);
    }, 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal={UI_ATTRS.ariaModalTrue}
      aria-labelledby={UI_ATTRS.productModalTitleId}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#241734]/65"
      onClick={() => closeShopProductModal()}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto md:overflow-hidden rounded-2xl sm:rounded-3xl bg-[#FAF7FF] border border-[#DFCCFF] shadow-2xl flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Tombol Tutup */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => closeShopProductModal()}
          aria-label={closeAria}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-white/95 hover:bg-[#EFE5FF] text-[#241734] border border-[#241734]/20 shadow-xs transition-colors"
        >
          <X className="w-5 h-5" strokeWidth={2} />
        </button>

        {/* Kolom Kiri: Preview Gambar */}
        <div className="md:w-1/2 bg-white p-4 sm:p-8 flex flex-col items-center justify-center relative border-b md:border-b-0 md:border-r border-[#DFCCFF] shrink-0">
          <div className="absolute top-4 left-4 sm:top-5 sm:left-5 flex items-center gap-2">
            <span className="px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-wider bg-[#FAF7FF] text-[#241734] border border-[#DFCCFF] rounded-md flex items-center gap-1">
              <span>{bind(block, "extra.item_prefix")}</span>
              <span>{product.number}</span>
            </span>
            <span className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider bg-[#EFE5FF] text-[#241734] rounded-md">
              {product.category}
            </span>
          </div>

          <div className="w-full h-[220px] sm:h-[300px] md:h-[380px] flex items-center justify-center pt-5 sm:pt-6">
            <img
              src={activeImage}
              alt={product.name}
              className="max-h-full max-w-full object-contain drop-shadow-xl select-none"
            />
          </div>

          <p className="mt-3 sm:mt-4 text-[11px] font-medium text-[#6B5B7B] tracking-wide text-center">
            {bind(block, "description")}
          </p>
        </div>

        {/* Kolom Kanan: Detail & Varian */}
        <div className="md:w-1/2 p-5 sm:p-8 md:overflow-y-auto flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="pr-10">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6B5B7B] flex items-center gap-1.5">
                <span>{bind(block, "title")}</span>
                <span aria-hidden="true">·</span>
                <span>{product.colorway}</span>
              </p>
              <h2
                id={UI_ATTRS.productModalTitleId}
                className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#241734]"
              >
                {product.name}
              </h2>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="text-xl sm:text-2xl font-bold text-[#241734]">
                  {unitPriceFormatted}
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-sm bg-[#EFE5FF] text-[#241734] border border-[#DFCCFF] uppercase tracking-wider">
                  {bind(block, "subtitle")}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#6B5B7B] leading-relaxed">{product.intro}</p>

            {/* Spesifikasi Kain & Potongan */}
            <div className="grid grid-cols-2 gap-3 py-3 px-3.5 bg-white rounded-xl border border-[#DFCCFF] text-xs">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6B5B7B] block">
                  {bind(block, "extra.fabric_label")}
                </span>
                <span className="font-medium text-[#241734] mt-0.5 block">{product.fabric}</span>
              </div>
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6B5B7B] block">
                  {bind(block, "extra.fit_label")}
                </span>
                <span className="font-medium text-[#241734] mt-0.5 block">{product.fit}</span>
              </div>
            </div>

            {/* Pilihan Warna */}
            {hasColors && (
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#241734] flex items-center justify-between mb-2">
                  <span>{bind(block, "extra.color_label")}</span>
                  <span className="text-[11px] font-normal text-[#6B5B7B]">{selectedColor}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => {
                    const isColorActive = selectedColor === color;
                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        aria-pressed={isColorActive}
                        className={modalColorBtnClass(isColorActive)}
                      >
                        <span>{color}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Pilihan Ukuran */}
            {hasSizes && (
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#241734] flex items-center justify-between mb-2">
                  <span>{bind(block, "extra.size_label")}</span>
                  <span className="text-[11px] font-normal text-[#6B5B7B]">{selectedSize}</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {product.sizes.map((size) => {
                    const isSizeActive = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={isSizeActive}
                        className={modalSizeBtnClass(isSizeActive)}
                      >
                        <span>{size}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Kontrol Jumlah / Qty */}
            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#241734]">
                {bind(block, "extra.qty_label")}
              </span>
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#241734]/20 rounded-lg bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label={qtyMinusAria}
                    disabled={quantity <= 1}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#241734] hover:bg-[#EFE5FF] disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-[#241734]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label={qtyPlusAria}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#241734] hover:bg-[#EFE5FF] transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {quantity > 1 && (
                  <span className="text-xs font-semibold text-[#241734]">{formattedTotalPrice}</span>
                )}
              </div>
            </div>
          </div>

          {/* Tombol Checkout */}
          <div className="pt-4 border-t border-[#DFCCFF] space-y-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-full bg-[#241734] hover:bg-[#D6458B] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors text-center"
            >
              <svg
                className="w-4 h-4 shrink-0 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20.52 3.48A11.91 11.91 0 0012.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.23-1.63a11.93 11.93 0 005.83 1.5h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.21-3.52-8.42zm-8.46 18.37h-.01a9.93 9.93 0 01-5.06-1.39l-.36-.22-3.76.99 1-3.66-.24-.38a9.92 9.92 0 01-1.52-5.22c0-5.48 4.46-9.94 9.95-9.94 2.65 0 5.15 1.04 7.02 2.92a9.88 9.88 0 012.92 7.02c0 5.49-4.47 9.95-9.94 9.95zm5.45-7.44c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5a9.02 9.02 0 01-1.67-2.07c-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.51s1.07 2.91 1.22 3.11c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.5 1.7.64.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
              </svg>
              <span>{bind(block, "extra.whatsapp_direct_cta")}</span>
            </a>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleBagAdd}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-3 py-2.5 rounded-full bg-white hover:bg-[#EFE5FF] text-[#241734] border border-[#241734]/20 text-xs sm:text-sm font-semibold transition-colors"
              >
                <ShoppingBag className="w-4 h-4 text-[#6B5B7B]" />
                {addedNotice ? (
                  <span>{bind(block, "extra.saved_to_bag_label")}</span>
                ) : (
                  <>
                    <span aria-hidden="true">+</span>
                    <span>{bind(block, "extra.save_to_bag_label")}</span>
                  </>
                )}
              </button>

              <a
                href={productShopeeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-3 py-2.5 rounded-full bg-[#EE4D2D] hover:bg-[#d73d1f] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors group"
              >
                <svg
                  className="w-4 h-4 shrink-0 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19.5 6h-3.25C15.86 3.73 14.1 2 12 2S8.14 3.73 7.75 6H4.5C3.67 6 3 6.67 3 7.5l1.5 13c.09.84.8 1.5 1.65 1.5h11.7c.85 0 1.56-.66 1.65-1.5L21 7.5c0-.83-.67-1.5-1.5-1.5zM12 3.75c1.24 0 2.25 1.01 2.25 2.25h-4.5c0-1.24 1.01-2.25 2.25-2.25zM12 16.5c-2.48 0-4.5-2.02-4.5-4.5h1.5c0 1.66 1.34 3 3 3s3-1.34 3-3h1.5c0 2.48-2.02 4.5-4.5 4.5z" />
                </svg>
                <span>{bind(block, "extra.shopee_cta")}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-85" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailModal;
