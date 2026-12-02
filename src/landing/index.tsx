"use client";

import "./styles.css";

import { useRef, type ComponentType } from "react";
import site from "./content/site";
import { usePageMotion } from "./gsap/use-page-motion";
import { UI_ATTRS } from "./state/shop-bus";
import { Navbar } from "./components/navbar";
import { Hero } from "./components/hero";
import { Manifesto } from "./components/manifesto";
import { Catalog } from "./components/catalog";
import { Lookbook } from "./components/lookbook";
import { Chapters } from "./components/chapters";
import { Story } from "./components/story";
import { Newsletter } from "./components/newsletter";
import { Footer } from "./components/footer";
import { ProductDetailModal } from "./components/product-detail-modal";
import { FloatingShopeeButton } from "./components/floating-shopee-button";

const views: Record<string, ComponentType<{ section?: any; block?: any }>> = {
  navbar: Navbar,
  hero: Hero,
  manifesto: Manifesto,
  catalog: Catalog,
  lookbook: Lookbook,
  chapters: Chapters,
  story: Story,
  newsletter: Newsletter,
  footer: Footer,
  [UI_ATTRS.modalSectionType]: ProductDetailModal,
  [UI_ATTRS.floatingSectionType]: FloatingShopeeButton,
};

export function Landing({ data = site }: { data?: typeof site }) {
  const rootRef = useRef<HTMLDivElement>(null);
  usePageMotion(rootRef);

  const pages = [...(data?.pages ?? [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <div
      ref={rootRef}
      id="top"
      className="hey-joey-root min-h-screen flex flex-col overflow-x-hidden"
    >
      {pages.map((page) =>
        [...(page.sections ?? [])]
          .filter((sec) => sec.is_active !== false)
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
          .map((sec) => {
            const View = views[sec.type];
            if (!View) return null;
            return [...(sec.blocks ?? [])]
              .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
              .map((blk) => (
                <View key={`${sec.type}-${sec.order}-${blk.order}`} section={sec} block={blk} />
              ));
          }),
      )}
    </div>
  );
}

export default Landing;
