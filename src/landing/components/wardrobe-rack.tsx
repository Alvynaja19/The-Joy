"use client";

import React, { useState, useRef } from "react";
import contentData from "../data/content.json";
import type { ProductItem } from "../content/site";

export type ClothItem = ProductItem;

interface WardrobeItemProps {
  item: ClothItem;
  isActive: boolean;
  isLifted: boolean;
  onHover: () => void;
  onHoverLeave: () => void;
  onClick: () => void;
}

function WardrobeItem({ item, isActive, isLifted, onHover, onHoverLeave, onClick }: WardrobeItemProps) {
  return (
    <div
      onMouseEnter={onHover}
      onMouseLeave={onHoverLeave}
      onClick={onClick}
      style={{ width: isActive ? 265 : 72 }}
      className="relative flex flex-col items-center cursor-pointer origin-top select-none shrink-0 transition-[width] duration-500 ease-[cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none"
    >
      <div
        className={`relative w-full h-[350px] flex justify-center items-start transition-transform duration-500 ease-[cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none ${
          isLifted ? "-translate-y-6" : "translate-y-0"
        }`}
      >
        <div
          className={`absolute top-0 flex justify-center pointer-events-none transition-[opacity,transform] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isActive ? "opacity-100 scale-100" : "opacity-0 scale-90"
          }`}
        >
          <img
            src={item.front_img}
            alt={item.name}
            className="h-[340px] w-auto max-w-none object-contain drop-shadow-xl"
          />
        </div>

        <div
          className={`absolute top-0 flex justify-center pointer-events-none transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
            isActive ? "opacity-0 scale-90" : "opacity-100 scale-100"
          }`}
        >
          <img
            src={item.side_img || item.front_img}
            alt={item.name}
            className="h-[340px] w-auto max-w-none object-contain drop-shadow-md"
          />
        </div>

        <div
          className={`absolute top-12 z-20 flex items-center pointer-events-none transition-all duration-300 ${
            isActive ? "right-2 opacity-100" : "-right-2 opacity-90"
          }`}
        >
          <span className="w-2 h-[1px] bg-brand-muted/60" />
          <span className="px-1.5 py-0.5 text-[10px] font-semibold text-brand-ink bg-white/95 border border-brand-lilac rounded shadow-xs whitespace-nowrap">
            {item.tag_price || item.price}
          </span>
        </div>
      </div>

      <span
        className={`mt-6 text-[11px] font-mono transition-colors duration-300 ${
          isActive ? "text-brand-ink font-bold" : "text-brand-muted"
        }`}
      >
        {item.number}
      </span>
    </div>
  );
}

interface WardrobeRackProps {
  items?: ClothItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  onInspect?: (item: ClothItem) => void;
}

const DEFAULT_RACK_ITEMS: ClothItem[] = contentData.products.filter(
  (product) => product.on_rack !== false,
);

export default function WardrobeRack({
  items = DEFAULT_RACK_ITEMS,
  activeId: controlledActiveId,
  onSelect,
  onInspect,
}: WardrobeRackProps) {
  const [internalActiveId, setInternalActiveId] = useState<string>("9");
  const [isLifted, setIsLifted] = useState<boolean>(false);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);

  const activeId = controlledActiveId ?? internalActiveId;

  const clearHoverTimer = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handleHover = (id: string) => {
    clearHoverTimer();
    hoverTimerRef.current = setTimeout(() => {
      if (id !== activeId) {
        setInternalActiveId(id);
        setIsLifted(false);
        onSelect?.(id);
      }
    }, 50);
  };

  const handleHoverLeave = () => {
    clearHoverTimer();
  };

  const handleClick = (item: ClothItem) => {
    clearHoverTimer();
    setInternalActiveId(item.id);
    setIsLifted(true);
    onSelect?.(item.id);
    onInspect?.(item);
  };

  return (
    <div
      onMouseLeave={handleHoverLeave}
      className="relative w-full overflow-x-auto bg-brand-bg py-16 px-8 select-none"
    >
      <div className="w-full h-[6px] bg-gradient-to-b from-[#C7B299] to-[#A68E74] rounded-full shadow-sm" />

      <div className="flex items-start gap-4 -mt-[6px] min-w-max px-4">
        {items.map((item) => {
          const isActive = activeId === item.id;

          return (
            <WardrobeItem
              key={item.id}
              item={item}
              isActive={isActive}
              isLifted={isActive && isLifted}
              onHover={() => handleHover(item.id)}
              onHoverLeave={handleHoverLeave}
              onClick={() => handleClick(item)}
            />
          );
        })}
      </div>
    </div>
  );
}
