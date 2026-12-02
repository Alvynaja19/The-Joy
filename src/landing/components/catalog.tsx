"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, ChevronDown, ExternalLink, Search } from "lucide-react";
import {
  addToShopBag,
  catalogTabBadgeClass,
  catalogTabBtnClass,
  defaultSizeOf,
  formatCountParen,
  formatRupiahAmount,
  matchCatalogQuery,
  normalizeExternalUrl,
  openShopProductModal,
  parseRupiahAmount,
  readStr,
  resolveCatalogProductsFromBlock,
  setShopActiveCategory,
  syncCatalogToShopBus,
  UI_ATTRS,
  useShopBus,
  type ShopProduct,
} from "../state/shop-bus";

function bind(target: any, field: string): any {
  let cur = target;
  for (const part of field.split(".")) {
    if (cur == null) return undefined;
    cur = cur[part];
  }
  return cur;
}

export function Catalog({ block }: { section?: any; block?: any }) {
  const initialCount = Number(block?.extra?.initial_visible_count) || 8;
  const stepCount = Number(block?.extra?.load_more_step) || 8;
  const allCategoryLabel = readStr(block?.extra?.all_category_label, UI_ATTRS.defaultAllCategory);
  const categories = Array.isArray(block?.extra?.categories) ? (block.extra.categories as string[]) : [];
  const searchPlaceholder = readStr(block?.extra?.search_placeholder);
  const catalogTitleStr = readStr(block?.title);
  const safeShopeeStoreUrl = normalizeExternalUrl(block?.extra?.shopee_store_url, UI_ATTRS.defaultShopee);
  const dashText = readStr(block?.extra?.fallback_dash, UI_ATTRS.defaultDash);

  const bus = useShopBus();
  const activeCategory = bus.activeCategory;
  const rawItems = Array.isArray(block?.items) ? block.items : [];
  const products = useMemo(() => resolveCatalogProductsFromBlock(block), [block]);

  useEffect(() => {
    syncCatalogToShopBus({
      products,
      shopeeStoreUrl: safeShopeeStoreUrl,
      allCategoryLabel,
    });
  }, [products, safeShopeeStoreUrl, allCategoryLabel]);

  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(initialCount);
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    setVisibleCount(initialCount);
  }, [activeCategory, searchQuery, initialCount]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      [allCategoryLabel]: products.length,
    };
    for (const p of products) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, [products, allCategoryLabel]);

  const pairedEntries = useMemo(() => {
    return rawItems.map((rawItem: any, idx: number) => ({
      rawItem,
      product: products[idx],
    }));
  }, [rawItems, products]);

  const filteredEntries = useMemo(() => {
    return pairedEntries.filter(({ product }) => {
      if (!product) return false;
      const matchesCategory = activeCategory === allCategoryLabel || product.category === activeCategory;
      return matchesCategory && matchCatalogQuery(product, searchQuery);
    });
  }, [pairedEntries, activeCategory, searchQuery, allCategoryLabel]);

  const visibleEntries = filteredEntries.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredEntries.length - visibleEntries.length);
  const remainingParen = formatCountParen(remainingCount);

  const handleQuickAdd = (product: ShopProduct, size: string) => {
    addToShopBag(product, size);
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1300);
  };

  return (
    <section id="pieces" className="py-16 sm:py-24 bg-[#FAF7FF] border-b border-[#DFCCFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
          data-scroll-reveal
        >
          <div>
            <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6B5B7B]">
              <span>{bind(block, "extra.index_label")}</span>
              <span aria-hidden="true">/</span>
              <span>{bind(block, "subtitle")}</span>
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#241734]">
              {bind(block, "title")}
            </h2>
          </div>

          {/* Search Control */}
          <div className="relative w-full md:w-80">
            <label htmlFor={UI_ATTRS.catalogSearchId} className="sr-only">
              {searchPlaceholder}
            </label>
            <Search
              className="w-4 h-4 text-[#6B5B7B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              id={UI_ATTRS.catalogSearchId}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full min-h-[44px] pl-10 pr-4 py-2 text-sm bg-white border border-[#241734]/20 rounded-lg text-[#241734] placeholder:text-[#6B5B7B] focus:border-[#241734] transition-colors"
            />
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label={catalogTitleStr}
          className="flex md:flex-wrap items-center gap-2 overflow-x-auto md:overflow-visible no-scrollbar pb-2 mb-8"
        >
          {categories.map((category) => {
            const isSelected = activeCategory === category;
            const count = categoryCounts[category] || 0;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setShopActiveCategory(category)}
                className={catalogTabBtnClass(isSelected)}
              >
                <span>{category}</span>
                {count > 0 && <span className={catalogTabBadgeClass(isSelected)}>{count}</span>}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredEntries.length === 0 ? (
          <div className="py-14 px-6 text-center rounded-2xl border border-dashed border-[#DFCCFF] bg-white">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B5B7B] mb-2">
              {activeCategory}
            </p>
            <p className="text-lg sm:text-xl font-bold text-[#241734] max-w-lg mx-auto">
              {bind(block, "extra.empty_title")}
            </p>
            <p className="mt-2 text-sm text-[#6B5B7B] max-w-lg mx-auto leading-relaxed">
              {bind(block, "extra.empty_description")}
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={safeShopeeStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-bold text-white bg-[#EE4D2D] hover:bg-[#d73d1f] rounded-full transition-colors"
              >
                <span>{bind(block, "extra.empty_shopee_cta")}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setShopActiveCategory(allCategoryLabel);
                  setSearchQuery("");
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-sm font-semibold text-[#241734] bg-[#FAF7FF] border border-[#241734]/25 rounded-full hover:bg-[#EFE5FF] transition-colors"
              >
                <span>{bind(block, "extra.reset_filter_label")}</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
              {visibleEntries.map((entry, idx) => {
                const item = entry.rawItem;
                const product = entry.product;
                const isAdded = addedId === product.id;
                const hasThumb = Boolean(product.catalogImg || product.frontImg);
                const priceText = formatRupiahAmount(parseRupiahAmount(product.price));
                const fabricText = product.fabric || dashText;
                const addSize = defaultSizeOf(product);

                return (
                  <article
                    key={product.id || idx}
                    className="group flex flex-col h-full bg-white border border-[#DFCCFF] rounded-xl overflow-hidden hover:border-[#241734]/35 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => openShopProductModal(product)}
                      className="relative block w-full aspect-[4/5] bg-white border-b border-[#DFCCFF]/60 p-3 overflow-hidden text-left shrink-0"
                      aria-label={product.name}
                    >
                      {hasThumb && (
                        <img
                          src={bind(item, "icon")}
                          alt={product.name}
                          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      )}
                      {product.isNew && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase bg-[#EFE5FF] text-[#241734] border border-[#DFCCFF] rounded-sm">
                          {bind(block, "extra.new_badge_label")}
                        </span>
                      )}
                    </button>

                    <div className="p-4 sm:p-5 flex flex-col flex-1">
                      <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#6B5B7B]">
                        {product.category}
                      </p>

                      <h3
                        className="mt-1 text-base font-bold text-[#241734] line-clamp-2 min-h-[2.75rem] leading-snug w-full"
                        title={product.name}
                      >
                        <button
                          type="button"
                          onClick={() => openShopProductModal(product)}
                          className="text-left hover:underline underline-offset-4"
                        >
                          <span>{bind(item, "title")}</span>
                        </button>
                      </h3>

                      <p className="mt-1 text-xs text-[#6B5B7B] truncate" title={product.fabric}>
                        {fabricText}
                      </p>

                      <div className="mt-2">
                        <span className="text-base font-semibold text-[#241734]">{priceText}</span>
                      </div>

                      <div className="mt-auto pt-4 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openShopProductModal(product)}
                          className="flex-1 min-h-[44px] px-3 py-2 text-xs font-semibold text-[#241734] bg-[#FAF7FF] border border-[#241734]/20 rounded-lg hover:bg-[#EFE5FF] transition-colors"
                        >
                          <span>{bind(block, "extra.detail_button_label")}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(product, addSize)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 text-xs font-semibold text-white bg-[#241734] rounded-lg hover:bg-[#D6458B] transition-colors"
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                              <span>{bind(block, "extra.added_button_label")}</span>
                            </>
                          ) : (
                            <span>{bind(block, "extra.add_button_label")}</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {remainingCount > 0 && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + stepCount)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 text-sm font-semibold text-[#241734] bg-white border border-[#241734] rounded-full hover:bg-[#241734] hover:text-[#EFE5FF] transition-colors"
                >
                  <span>{bind(block, "extra.load_more_label")}</span>
                  <span>{remainingParen}</span>
                  <ChevronDown className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        )}

        {/* Banner Akses Cepat Shopee */}
        <div
          className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#EFE5FF] border border-[#DFCCFF] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          data-scroll-reveal
        >
          <div className="max-w-2xl space-y-1.5">
            <h3 className="text-lg sm:text-xl font-bold text-[#241734]">
              {bind(block, "extra.shopee_banner_title")}
            </h3>
            <p className="text-sm text-[#6B5B7B] leading-relaxed">
              {bind(block, "description")}
            </p>
          </div>

          <a
            href={safeShopeeStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-full bg-[#EE4D2D] hover:bg-[#d73d1f] text-white text-sm font-bold shadow-sm transition-colors shrink-0"
          >
            <svg
              className="w-4 h-4 shrink-0 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M19.5 6h-3.25C15.86 3.73 14.1 2 12 2S8.14 3.73 7.75 6H4.5C3.67 6 3 6.67 3 7.5l1.5 13c.09.84.8 1.5 1.65 1.5h11.7c.85 0 1.56-.66 1.65-1.5L21 7.5c0-.83-.67-1.5-1.5-1.5zM12 3.75c1.24 0 2.25 1.01 2.25 2.25h-4.5c0-1.24 1.01-2.25 2.25-2.25zM12 16.5c-2.48 0-4.5-2.02-4.5-4.5h1.5c0 1.66 1.34 3 3 3s3-1.34 3-3h1.5c0 2.48-2.02 4.5-4.5 4.5z" />
            </svg>
            <span>{bind(block, "extra.shopee_banner_cta")}</span>
            <ExternalLink className="w-4 h-4 opacity-85" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Catalog;
