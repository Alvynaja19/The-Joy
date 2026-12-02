"use client";

function bind(target: any, field: string): any {
  let cur = target;
  for (const part of field.split(".")) {
    if (cur == null) return undefined;
    cur = cur[part];
  }
  return cur;
}

export function Manifesto({ block }: { section?: any; block?: any }) {
  return (
    <section
      id="manifesto"
      className="bg-[#DFCCFF] text-[#241734] border-y border-[#241734]/10 py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end"
          data-scroll-reveal
        >
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#241734]/80 mb-4">
              {bind(block, "subtitle")}
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] text-[#241734]">
              {bind(block, "title")}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg text-[#241734]/90 leading-relaxed">
              {bind(block, "description")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Manifesto;
