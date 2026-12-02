"use client";

import { Fragment, useState } from "react";
import { Check } from "lucide-react";
import {
  addToShopBag,
  defaultSizeOf,
  formatLookSummary,
  formatRupiahAmount,
  lookTabBtnClass,
  openShopProductModal,
  parseRupiahAmount,
  readStr,
  resolveLookPiecesForIndex,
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

export function Lookbook({ block }: { section?: any; block?: any }) {
  const [activeLookIdx, setActiveLookIdx] = useState(0);
  const [addedLookIdx, setAddedLookIdx] = useState<number | null>(null);
  const bus = useShopBus();

  const items = Array.isArray(block?.items) ? block.items : [];
  if (items.length === 0) return null;

  const safeLookIdx = Math.min(Math.max(0, activeLookIdx), items.length - 1);
  const lookLabels = items.map((it: any) => readStr(it?.title));
  const lookPieces = resolveLookPiecesForIndex(block, safeLookIdx, bus.catalogProducts);
  const totalLookPrice = lookPieces.reduce(
    (acc, p) => acc + parseRupiahAmount(p.price),
    0,
  );
  const summaryText = formatLookSummary(lookPieces.length, totalLookPrice);
  const isCurrentLookAdded = addedLookIdx === safeLookIdx;

  const handleAddFullLook = () => {
    lookPieces.forEach((piece) => {
      addToShopBag(piece, defaultSizeOf(piece));
    });
    const addedAt = safeLookIdx;
    setAddedLookIdx(addedAt);
    window.setTimeout(() => {
      setAddedLookIdx((curr) => (curr === addedAt ? null : curr));
    }, 1600);
  };

  return (
    <section
      id="lookbook"
      className="py-16 sm:py-24 bg-[#EFE5FF]/55 border-b border-[#DFCCFF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
          data-scroll-reveal
        >
          {/* Left: Full Editorial Look Visual */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {items.map((item: any, idx: number) => {
                  const selected = idx === safeLookIdx;
                  return (
                    <button
                      key={item?.order ?? idx}
                      type="button"
                      onClick={() => setActiveLookIdx(idx)}
                      aria-pressed={selected}
                      className={lookTabBtnClass(selected)}
                    >
                      <span>{bind(item, "title")}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {items.map((item: any, idx: number) =>
              idx === safeLookIdx ? (
                <Fragment key={item?.order ?? idx}>
                  <div className="rounded-2xl overflow-hidden bg-white border border-[#DFCCFF] aspect-[4/5]">
                    <img
                      src={bind(item, "icon")}
                      alt={lookLabels[idx]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-sm text-[#6B5B7B]">{bind(item, "description")}</p>
                </Fragment>
              ) : null,
            )}
          </div>

          {/* Right: Breakdown List of Pieces */}
          <div className="lg:col-span-6 lg:pt-8 space-y-6">
            <div>
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6B5B7B]">
                <span>{bind(block, "extra.index_label")}</span>
                <span aria-hidden="true">/</span>
                <span>{bind(block, "subtitle")}</span>
              </div>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#241734]">
                {bind(block, "title")}
              </h2>
              <p className="mt-3 text-base text-[#6B5B7B] leading-relaxed">
                {bind(block, "description")}
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {lookPieces.map((piece) => {
                const pieceThumb = piece.catalogImg || piece.frontImg;
                const piecePriceText = formatRupiahAmount(parseRupiahAmount(piece.price));
                const pieceSize = defaultSizeOf(piece);
                return (
                  <div
                    key={piece.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-white border border-[#DFCCFF]"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-20 shrink-0 rounded-lg overflow-hidden bg-white p-1 border border-[#DFCCFF]/60">
                        <img
                          src={pieceThumb}
                          alt={piece.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6B5B7B]">
                          {piece.category}
                        </p>
                        <h3 className="text-base font-bold text-[#241734] line-clamp-2">
                          {piece.name}
                        </h3>
                        <p className="text-sm font-semibold text-[#241734]">{piecePriceText}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                      <button
                        type="button"
                        onClick={() => openShopProductModal(piece)}
                        className="flex-1 sm:flex-none inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-xs font-semibold text-[#241734] bg-[#FAF7FF] border border-[#241734]/20 rounded-lg hover:bg-[#EFE5FF] transition-colors"
                      >
                        <span>{bind(block, "extra.detail_button_label")}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => addToShopBag(piece, pieceSize)}
                        className="flex-1 sm:flex-none inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-xs font-semibold text-white bg-[#241734] rounded-lg hover:bg-[#D6458B] transition-colors"
                      >
                        <span>{bind(block, "extra.add_button_label")}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleAddFullLook}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3.5 text-sm font-semibold text-white bg-[#241734] rounded-full hover:bg-[#D6458B] transition-colors"
              >
                {isCurrentLookAdded ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                    <span>{bind(block, "extra.added_full_look_label")}</span>
                  </>
                ) : (
                  <>
                    <span>{bind(block, "extra.add_full_look_label")}</span>
                    <span>{summaryText}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Lookbook;
