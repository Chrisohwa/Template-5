"use client";
import React, { useEffect, useState } from "react";
import { useCategories, WooCommerce } from "../lib/woocommerce";
import Image from "next/image";
import { convertToSlug } from "@constants";
import { HiMenuAlt2 } from "react-icons/hi";
import MainCategorySection from "./MainCategorySection";

function CategorySidebar({
  categories,
  activeId,
  onSelect,
  onClose,
}: {
  categories: CategoryType[];
  activeId: string | null;
  onSelect: (id: string | null) => void;
  onClose?: () => void;
}) {
  return (
    <aside className="w-64 bg-[#0d0e12] border border-neutral-800/60 p-5 font-sans select-none lg:sticky lg:top-24 lg:self-start max-h-[calc(100vh-7rem)] overflow-y-auto [&::-webkit-scrollbar]:w-[3px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-neutral-800 [&::-webkit-scrollbar-thumb]:rounded-full">
      <h2 className="text-[10px] font-black tracking-[0.3em] text-neutral-500 uppercase font-mono mb-3">CATEGORIES</h2>
      <ul className="space-y-1">
        <li>
          <button
            onClick={() => { onSelect(null); onClose?.(); }}
            className={`w-full text-left text-[11px] tracking-wider font-semibold uppercase font-mono transition-colors px-2 py-1.5 ${
              activeId === null ? "bg-white text-black" : "text-neutral-500 hover:text-white hover:bg-neutral-900"
            }`}
          >
            All
          </button>
        </li>
        {categories.map((c) => (
          <li key={c.id}>
            <button
              onClick={() => { onSelect(c.id.toString()); onClose?.(); }}
              className={`w-full text-left text-[11px] tracking-wider font-semibold uppercase font-mono transition-colors px-2 py-1.5 ${
                activeId === c.id.toString() ? "bg-white text-black" : "text-neutral-500 hover:text-white hover:bg-neutral-900"
              }`}
            >
              {c.name}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

const MainCategoryContent = () => {
  const { data: categories, isLoading } = useCategories("");
  const Categories: CategoryType[] = categories ?? [];
  const [categoryImageMap, setCategoryImageMap] = useState<Record<string, string>>({});
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    if (!categories?.length) return;
    const fetchImages = async () => {
      try {
        const results = await Promise.all(
          categories.map(async (cat: CategoryType) => {
            const res = await WooCommerce.get(`products?category=${cat.id}`);
            return { id: cat.id, image: res?.data?.[0]?.images?.[0]?.src ?? null };
          })
        );
        setCategoryImageMap(results.reduce((acc, r) => ({ ...acc, [r.id]: r.image }), {}));
      } catch (e) {
        console.error("Error fetching category images:", e);
      }
    };
    fetchImages();
  }, [categories]);

  const activeCategory = selectedCategoryId
    ? Categories.find((c) => c.id.toString() === selectedCategoryId)
    : null;

  return (
    <section className="w-full text-white font-sans select-none">
      {/* Top bar */}
      <div className="flex justify-between items-center mb-5 pb-4 border-b border-neutral-800/60">
        <h1 className="text-sm font-black tracking-[0.25em] text-white uppercase font-mono">
          {selectedCategoryId ? (activeCategory?.name?.toUpperCase() ?? "PRODUCTS") : "ALL_CATEGORIES"}
        </h1>
        <div className="flex items-center gap-3">
          {!isLoading && !selectedCategoryId && (
            <span className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase font-mono">
              {Categories.length} categories
            </span>
          )}
          <button
            onClick={() => setMobileSidebarOpen(true)}
            className="flex items-center gap-1.5 lg:hidden text-[10px] font-black tracking-widest uppercase text-neutral-400 hover:text-white border border-neutral-800 px-3 py-1.5 transition-colors"
          >
            <HiMenuAlt2 size={14} /> Browse
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Mobile sidebar overlay */}
        <div
          className={`lg:hidden fixed inset-0 z-50 bg-black/80 transition-opacity ${
            mobileSidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        >
          <div
            className={`absolute left-0 top-0 bottom-0 overflow-y-auto transition-transform duration-300 ${
              mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="flex justify-between items-center px-5 pt-5 pb-2 bg-[#0d0e12]">
              <span className="text-[10px] font-black tracking-[0.3em] text-neutral-400 uppercase font-mono">BROWSE</span>
              <button onClick={() => setMobileSidebarOpen(false)} className="text-neutral-500 hover:text-white text-lg">✕</button>
            </div>
            <CategorySidebar
              categories={Categories}
              activeId={selectedCategoryId}
              onSelect={setSelectedCategoryId}
              onClose={() => setMobileSidebarOpen(false)}
            />
          </div>
        </div>

        {/* Desktop permanent sidebar */}
        <div className="hidden lg:block shrink-0">
          <CategorySidebar
            categories={Categories}
            activeId={selectedCategoryId}
            onSelect={setSelectedCategoryId}
          />
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {selectedCategoryId === null ? (
            <>
              {/* Skeletons */}
              {isLoading && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="animate-pulse">
                      <div className="aspect-square bg-neutral-900 mb-2" />
                      <div className="h-3 bg-neutral-900 rounded w-3/4 mx-auto" />
                    </div>
                  ))}
                </div>
              )}

              {/* Empty */}
              {!isLoading && Categories.length === 0 && (
                <div className="flex flex-col items-center justify-center min-h-[40vh] border border-neutral-800/60 gap-3">
                  <span className="text-3xl">🗂️</span>
                  <p className="text-[11px] font-black tracking-widest uppercase text-neutral-500 font-mono">No categories found</p>
                </div>
              )}

              {/* Category grid */}
              {Categories.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {Categories.map((cat) => {
                    const image = categoryImageMap[cat.id];
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategoryId(cat.id.toString())}
                        className="group flex flex-col bg-[#0d0e12] border border-neutral-900/60 overflow-hidden hover:border-neutral-700/60 transition-colors duration-300 text-left"
                      >
                        <div className="relative aspect-square w-full bg-[#050608] flex items-center justify-center p-4 overflow-hidden">
                          {image ? (
                            <div className="relative w-full h-full transform group-hover:scale-[1.05] transition-transform duration-500 ease-out">
                              <Image src={image} alt={cat.name} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-contain" />
                            </div>
                          ) : (
                            <span
                              className="text-[10px] font-black tracking-widest uppercase text-neutral-600 font-mono text-center px-2 leading-relaxed"
                              dangerouslySetInnerHTML={{ __html: cat.name }}
                            />
                          )}
                          {cat.count > 0 && (
                            <span className="absolute top-2 left-2 bg-white text-black text-[8px] font-black px-1.5 py-0.5 tracking-widest uppercase z-10">
                              {cat.count}
                            </span>
                          )}
                        </div>
                        <div className="px-3 py-2.5 border-t border-neutral-900/60">
                          <h4
                            dangerouslySetInnerHTML={{ __html: cat.name }}
                            className="text-[10px] font-black tracking-widest uppercase text-neutral-400 group-hover:text-white transition-colors font-mono line-clamp-1"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <MainCategorySection
              categoryId={selectedCategoryId}
              onBack={() => setSelectedCategoryId(null)}
              onCategorySelect={(id) => setSelectedCategoryId(id)}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default MainCategoryContent;
