"use client";

import { readStr, setShopActiveCategory } from "../state/shop-bus";

function bind(target: any, field: string): any {
  let cur = target;
  for (const part of field.split(".")) {
    if (cur == null) return undefined;
    cur = cur[part];
  }
  return cur;
}

export function Chapters({ block }: { section?: any; block?: any }) {
  const items = Array.isArray(block?.items) ? block.items : [];
  if (items.length === 0) return null;

  const chTitles = items.map((it: any) => readStr(it?.title));
  const targetCat1 = readStr(block?.extra?.chapter_1?.target_category);
  const targetCat2 = readStr(block?.extra?.chapter_2?.target_category);

  return (
    <section id="chapters" className="py-16 sm:py-24 bg-[#FAF7FF] border-b border-[#DFCCFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="mb-10" data-scroll-reveal>
          <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6B5B7B]">
            <span>{bind(block, "extra.index_label")}</span>
            <span aria-hidden="true">/</span>
            <span>{bind(block, "subtitle")}</span>
          </div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#241734]">
            {bind(block, "title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8" data-scroll-reveal>
          {items.map((item: any, idx: number) => {
            if (idx === 0) {
              return (
                <div
                  key={item?.order ?? idx}
                  className="lg:col-span-7 rounded-2xl bg-white border border-[#DFCCFF] overflow-hidden grid grid-cols-1 sm:grid-cols-12"
                >
                  <div className="sm:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6B5B7B]">
                        {bind(block, "extra.chapter_1.badge")}
                      </p>
                      <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-[#241734]">
                        {bind(item, "title")}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#241734]/80">
                        {bind(block, "extra.chapter_1.subtitle")}
                      </p>
                      <p className="mt-4 text-sm text-[#6B5B7B] leading-relaxed">
                        {bind(item, "description")}
                      </p>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => setShopActiveCategory(targetCat1, true)}
                        className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-white bg-[#241734] rounded-full hover:bg-[#D6458B] transition-colors"
                      >
                        <span>{bind(block, "extra.chapter_1.cta_label")}</span>
                      </button>
                    </div>
                  </div>

                  <div className="sm:col-span-6 bg-white min-h-[260px] border-t sm:border-t-0 sm:border-l border-[#DFCCFF] overflow-hidden">
                    <img
                      src={bind(item, "icon")}
                      alt={chTitles[idx]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              );
            }

            if (idx === 1) {
              return (
                <div
                  key={item?.order ?? idx}
                  className="lg:col-span-5 rounded-2xl bg-[#241734] text-[#EFE5FF] overflow-hidden flex flex-col justify-between"
                >
                  <div className="p-6 sm:p-8 space-y-4">
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#DFCCFF]">
                      {bind(block, "extra.chapter_2.badge")}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#EFE5FF]">
                      {bind(item, "title")}
                    </h3>
                    <p className="text-sm font-medium text-[#DFCCFF]">
                      {bind(block, "extra.chapter_2.subtitle")}
                    </p>
                    <p className="text-sm text-[#EFE5FF]/90 leading-relaxed">
                      {bind(item, "description")}
                    </p>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setShopActiveCategory(targetCat2, true)}
                        className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#241734] bg-[#DFCCFF] rounded-full hover:bg-[#EFE5FF] transition-colors"
                      >
                        <span>{bind(block, "extra.chapter_2.cta_label")}</span>
                      </button>
                    </div>
                  </div>

                  <div className="h-60 sm:h-64 bg-white border-t border-[#DFCCFF]/20 overflow-hidden">
                    <img
                      src={bind(item, "icon")}
                      alt={chTitles[idx]}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              );
            }

            return null;
          })}
        </div>
      </div>
    </section>
  );
}

export default Chapters;
