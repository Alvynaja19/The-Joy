"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type TouchEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  computeRackColumns,
  formatItemCodeAria,
  formatRackCounter,
  formatRupiahAmount,
  getRackScaleStyle,
  heroDotSpanClass,
  heroGarmentFrontClass,
  heroGarmentLiftClass,
  heroGarmentNumClass,
  heroGarmentSideClass,
  heroGarmentTabClass,
  heroGarmentTagClass,
  isActivateKey,
  isArrowLeftKey,
  isArrowRightKey,
  openShopProductModal,
  parseRupiahAmount,
  readNum,
  readStr,
  resolveHeroRackFromBlock,
  scrollRackToElement,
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

export function Hero({ block }: { section?: any; block?: any }) {
  const initialIndex = readNum(block?.extra?.initial_active_index, 4);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [isLifted, setIsLifted] = useState(false);

  const railContainerRef = useRef<HTMLDivElement>(null);
  const garmentRefs = useRef<(HTMLDivElement | null)[]>([]);

  const isMouseDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollStartRef = useRef(0);
  const hasDraggedRef = useRef(false);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);

  const bus = useShopBus();
  const rawItems = Array.isArray(block?.items) ? block.items : [];
  const rackProducts = resolveHeroRackFromBlock(block, bus.catalogProducts);
  const safeIndex =
    rackProducts.length > 0 ? Math.min(Math.max(0, activeIndex), rackProducts.length - 1) : 0;

  const clearHoverTimer = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearHoverTimer();
    };
  }, []);

  useEffect(() => {
    scrollRackToElement(railContainerRef.current, garmentRefs.current[safeIndex] ?? null);
  }, [safeIndex]);

  if (rackProducts.length === 0) return null;

  const activeProduct = rackProducts[safeIndex] || rackProducts[0];
  const heroTitleStr = readStr(block?.title);
  const prevAria = readStr(block?.extra?.prev_aria, UI_ATTRS.defaultPrevAria);
  const nextAria = readStr(block?.extra?.next_aria, UI_ATTRS.defaultNextAria);
  const navAria = readStr(block?.extra?.nav_aria, UI_ATTRS.defaultRackNavAria);
  const counterLabel = formatRackCounter(safeIndex, rackProducts.length);
  const rackGridColumns = computeRackColumns(rackProducts.length, safeIndex);
  const activePriceText = formatRupiahAmount(parseRupiahAmount(activeProduct.price));

  const stepRack = (delta: number) => {
    clearHoverTimer();
    setIsLifted(false);
    setActiveIndex((prev) => (prev + delta + rackProducts.length) % rackProducts.length);
  };

  const handleRackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (isArrowRightKey(event)) {
      event.preventDefault();
      stepRack(1);
    } else if (isArrowLeftKey(event)) {
      event.preventDefault();
      stepRack(-1);
    } else if (isActivateKey(event)) {
      event.preventDefault();
      clearHoverTimer();
      setIsLifted(true);
      openShopProductModal(activeProduct);
    }
  };

  const handleGarmentHover = (index: number) => {
    clearHoverTimer();
    hoverTimerRef.current = setTimeout(() => {
      if (index !== safeIndex) {
        setActiveIndex(index);
        setIsLifted(false);
      }
    }, 50);
  };

  const handleGarmentHoverLeave = () => {
    clearHoverTimer();
  };

  const handleGarmentClick = (index: number, product: ShopProduct) => {
    if (hasDraggedRef.current) return;
    clearHoverTimer();
    setActiveIndex(index);
    setIsLifted(true);
    openShopProductModal(product);
  };

  const handleContainerMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!railContainerRef.current) return;
    isMouseDownRef.current = true;
    hasDraggedRef.current = false;
    startXRef.current = e.pageX - railContainerRef.current.offsetLeft;
    scrollStartRef.current = railContainerRef.current.scrollLeft;
  };

  const handleContainerMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isMouseDownRef.current || !railContainerRef.current) return;
    const x = e.pageX - railContainerRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.2;
    if (Math.abs(walk) > 4) {
      hasDraggedRef.current = true;
      railContainerRef.current.scrollLeft = scrollStartRef.current - walk;
    }
  };

  const handleContainerMouseUp = () => {
    isMouseDownRef.current = false;
  };

  const handleContainerTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (!railContainerRef.current) return;
    const touch = e.touches[0];
    if (!touch) return;
    isMouseDownRef.current = true;
    hasDraggedRef.current = false;
    startXRef.current = touch.pageX - railContainerRef.current.offsetLeft;
    scrollStartRef.current = railContainerRef.current.scrollLeft;
  };

  const handleContainerTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (!isMouseDownRef.current || !railContainerRef.current) return;
    const touch = e.touches[0];
    if (!touch) return;
    const x = touch.pageX - railContainerRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.2;
    if (Math.abs(walk) > 4) {
      hasDraggedRef.current = true;
      railContainerRef.current.scrollLeft = scrollStartRef.current - walk;
    }
  };

  const handleContainerTouchEnd = () => {
    isMouseDownRef.current = false;
  };

  return (
    <section
      id="rack"
      className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-[#DFCCFF] bg-gradient-to-b from-[#DFCCFF] from-0% via-[#EFE5FF]/55 via-24% to-[#FAF7FF] to-42% select-none"
      onKeyDown={handleRackKeyDown}
      tabIndex={0}
      aria-label={heroTitleStr}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-10 sm:mb-14" data-hero-reveal>
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#241734]/80">
            {bind(block, "subtitle")}
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.03em] text-[#241734] leading-[1.05]">
            {bind(block, "title")}
          </h1>
          <p className="text-sm sm:text-base text-[#241734]/85 leading-relaxed max-w-lg mx-auto pt-1">
            {bind(block, "description")}
          </p>
        </div>

        {/* Clothes Rail Container */}
        <div className="relative w-full max-w-7xl mx-auto">
          <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6B5B7B] px-2 mb-3">
            <span>{bind(block, "extra.rail_meta_left")}</span>
            <span className="font-bold text-[#241734]">{counterLabel}</span>
          </div>

          {/* Wooden Rail Bar */}
          <div className="relative w-full z-20">
            <div
              aria-hidden="true"
              className="h-[6px] w-full bg-gradient-to-b from-[#C7B299] to-[#A68E74] rounded-full shadow-xs"
            />
            <div
              aria-hidden="true"
              className="absolute -left-2 -top-1 w-4 h-4 rounded-xs bg-[#A68E74] border border-[#8C6F4B] shadow-2xs"
            />
            <div
              aria-hidden="true"
              className="absolute -right-2 -top-1 w-4 h-4 rounded-xs bg-[#A68E74] border border-[#8C6F4B] shadow-2xs"
            />
          </div>

          {/* Dynamic Grid for Hangers */}
          <div
            ref={railContainerRef}
            role="tablist"
            aria-label={heroTitleStr}
            onMouseDown={handleContainerMouseDown}
            onMouseMove={handleContainerMouseMove}
            onMouseUp={handleContainerMouseUp}
            onMouseLeave={() => {
              handleContainerMouseUp();
              handleGarmentHoverLeave();
            }}
            onTouchStart={handleContainerTouchStart}
            onTouchMove={handleContainerTouchMove}
            onTouchEnd={handleContainerTouchEnd}
            className="w-full -mt-[6px] px-8 sm:px-12 pt-1 pb-6 overflow-x-auto md:overflow-x-visible no-scrollbar cursor-grab active:cursor-grabbing"
          >
            <div
              className="grid w-full min-w-[760px] md:min-w-0 items-start gap-2 sm:gap-3 transition-[grid-template-columns] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ gridTemplateColumns: rackGridColumns }}
            >
              {rawItems.map((item: any, index: number) => {
                const product = rackProducts[index];
                if (!product) return null;
                const isActive = index === safeIndex;
                const itemLifted = isActive && isLifted;
                const itemAria = formatItemCodeAria(product.name, product.number);
                const frontScaleStyle = getRackScaleStyle(product.frontScale);
                const sideScaleStyle = getRackScaleStyle(product.sideScale);

                return (
                  <div
                    key={product.id || index}
                    ref={(el) => {
                      garmentRefs.current[index] = el;
                    }}
                    onMouseEnter={() => handleGarmentHover(index)}
                    onMouseLeave={handleGarmentHoverLeave}
                    onClick={() => handleGarmentClick(index, product)}
                    role="tab"
                    aria-selected={isActive}
                    aria-label={itemAria}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (isActivateKey(e)) {
                        e.preventDefault();
                        handleGarmentClick(index, product);
                      }
                    }}
                    className={heroGarmentTabClass(isActive)}
                  >
                    <div className={heroGarmentLiftClass(itemLifted)}>
                      <div className={heroGarmentFrontClass(isActive)}>
                        <div className="flex justify-center origin-top" style={frontScaleStyle}>
                          <img
                            src={bind(item, "icon")}
                            alt={product.name}
                            className="h-[260px] sm:h-[300px] md:h-[340px] w-auto max-w-none object-contain object-top origin-top drop-shadow-xl"
                          />
                        </div>
                      </div>

                      <div className={heroGarmentSideClass(isActive)}>
                        <div className="flex justify-center origin-top" style={sideScaleStyle}>
                          <img
                            src={product.sideImg}
                            alt={product.name}
                            className="h-[260px] sm:h-[300px] md:h-[340px] w-auto max-w-none object-contain object-top origin-top drop-shadow-md"
                          />
                        </div>
                      </div>

                      <div className={heroGarmentTagClass(isActive)}>
                        <span className="w-2.5 h-[1px] bg-[#6B5B7B]/60" />
                        <span className="px-1.5 py-0.5 text-[10px] font-semibold text-[#241734] bg-white/95 border border-[#DFCCFF] rounded shadow-xs whitespace-nowrap">
                          {bind(item, "description")}
                        </span>
                      </div>
                    </div>

                    <span className={heroGarmentNumClass(isActive)}>{product.number}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Action & Control Bar */}
          <div className="mt-6 pt-6 border-t border-[#DFCCFF] flex flex-col items-center gap-4">
            <div className="w-full flex items-center justify-between text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6B5B7B] px-2">
              <span className="hidden md:inline">{bind(block, "extra.helper_desktop")}</span>
              <span className="md:hidden">{bind(block, "extra.helper_mobile")}</span>
              <span className="hidden sm:inline">{bind(block, "extra.helper_keys")}</span>
            </div>

            <div className="flex items-center justify-center gap-5 sm:gap-8 w-full max-w-xl">
              <button
                type="button"
                onClick={() => stepRack(-1)}
                aria-label={prevAria}
                className="w-11 h-11 rounded-full bg-white border border-[#241734]/25 text-[#241734] flex items-center justify-center hover:bg-[#241734] hover:text-[#EFE5FF] transition-colors shrink-0"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>

              <div className="text-center min-w-[180px] sm:min-w-[280px]">
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6B5B7B] flex items-center justify-center gap-1.5">
                  <span>{activeProduct.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProduct.colorway}</span>
                </p>
                <div className="flex flex-wrap items-baseline justify-center gap-1.5 sm:gap-2 mt-0.5">
                  {rawItems.map((item: any, idx: number) =>
                    idx === safeIndex ? (
                      <h2
                        key={item?.order ?? idx}
                        className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#241734]"
                      >
                        {bind(item, "title")}
                      </h2>
                    ) : null,
                  )}
                  <span className="font-semibold text-[#6B5B7B] text-base sm:text-xl">
                    {activePriceText}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => openShopProductModal(activeProduct)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-xs font-bold tracking-[0.14em] uppercase text-[#241734] hover:text-[#D6458B] transition-colors group"
                  >
                    <span className="border-b border-[#241734]/40 group-hover:border-[#D6458B] pb-0.5">
                      {bind(block, "extra.inspect_cta")}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                  </button>

                  {isLifted && (
                    <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-full bg-[#EFE5FF] text-[#241734] border border-[#DFCCFF]">
                      {bind(block, "extra.lifted_badge")}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => stepRack(1)}
                aria-label={nextAria}
                className="w-11 h-11 rounded-full bg-white border border-[#241734]/25 text-[#241734] flex items-center justify-center hover:bg-[#241734] hover:text-[#EFE5FF] transition-colors shrink-0"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            {/* 10 Pagination Dots */}
            <div className="flex items-center gap-0.5" aria-label={navAria}>
              {rackProducts.map((item, dotIdx) => {
                const isDotActive = dotIdx === safeIndex;
                const dotAria = formatItemCodeAria(item.name, item.number);
                return (
                  <button
                    key={item.id || dotIdx}
                    type="button"
                    aria-label={dotAria}
                    onClick={() => {
                      clearHoverTimer();
                      setIsLifted(false);
                      setActiveIndex(dotIdx);
                    }}
                    className="min-h-[44px] min-w-[28px] flex items-center justify-center group"
                  >
                    <span className={heroDotSpanClass(isDotActive)} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
