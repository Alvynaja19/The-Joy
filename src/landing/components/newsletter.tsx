"use client";

import { normalizeExternalUrl, UI_ATTRS } from "../state/shop-bus";

function bind(target: any, field: string): any {
  let cur = target;
  for (const part of field.split(".")) {
    if (cur == null) return undefined;
    cur = cur[part];
  }
  return cur;
}

export function Newsletter({ block }: { section?: any; block?: any }) {
  const targetUrl = normalizeExternalUrl(
    block?.extra?.instagram_url,
    UI_ATTRS.defaultIg,
  );
  const hasDescription = Boolean(block?.description);
  const hasNote = Boolean(block?.extra?.note);

  return (
    <section id="community" className="py-16 sm:py-24 bg-[#EFE5FF]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center" data-scroll-reveal>
        <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6B5B7B]">
          {bind(block, "subtitle")}
        </p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#241734]">
          {bind(block, "title")}
        </h2>
        {hasDescription && (
          <p className="mt-3 text-base text-[#6B5B7B] leading-relaxed max-w-xl mx-auto">
            {bind(block, "description")}
          </p>
        )}

        <div className="mt-8 flex flex-col items-center justify-center">
          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-7 py-3 text-sm font-semibold text-white bg-[#241734] rounded-full hover:bg-[#D6458B] transition-colors shadow-sm"
          >
            <svg
              className="w-4 h-4 shrink-0 fill-none stroke-current"
              viewBox="0 0 24 24"
              strokeWidth="1.8"
              strokeLinecap={UI_ATTRS.svgRound}
              strokeLinejoin={UI_ATTRS.svgRound}
              aria-hidden="true"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            <span>{bind(block, "extra.button_label")}</span>
          </a>

          {hasNote && (
            <p className="mt-4 text-xs text-[#6B5B7B] leading-relaxed">
              {bind(block, "extra.note")}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
