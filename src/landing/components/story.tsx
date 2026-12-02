"use client";

function bind(target: any, field: string): any {
  let cur = target;
  for (const part of field.split(".")) {
    if (cur == null) return undefined;
    cur = cur[part];
  }
  return cur;
}

export function Story({ block }: { section?: any; block?: any }) {
  const items = Array.isArray(block?.items) ? block.items : [];

  return (
    <section id="story" className="py-20 sm:py-28 bg-[#FAF7FF] border-b border-[#DFCCFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start"
          data-scroll-reveal
        >
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6B5B7B]">
              {bind(block, "subtitle")}
            </p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-[#241734] leading-[1.08]">
              {bind(block, "title")}
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {items.map((item: any, index: number) => (
              <p
                key={item?.order ?? index}
                className="text-base sm:text-lg text-[#6B5B7B] leading-relaxed"
              >
                {bind(item, "description")}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Story;
