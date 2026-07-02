"use client";
import React, { useState, useMemo } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "react-use-cart";
import { AiOutlineMinus, AiOutlinePlus, AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { RiShoppingBagFill } from "react-icons/ri";
import { HiChevronDown, HiChevronUp, HiAdjustments } from "react-icons/hi";
import { useProductsByCategory, useCategories } from "../lib/woocommerce";
import { FormatMoney2 } from "../Reusables/FormatMoney";
import PaginationComponent from "../Reusables/PaginationComponent";
import { Back } from "../Reusables";
import { convertToSlug } from "@constants";

const ITEMS_PER_PAGE = 12;

type SortKey = "default" | "price_asc" | "price_desc" | "rating" | "popularity";

// ── Accordion ────────────────────────────────────────────────
function Accordion({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-neutral-800/60 py-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between text-left text-xs font-black tracking-[0.2em] text-neutral-300 uppercase font-mono"
      >
        {title}
        {open ? <HiChevronUp className="text-neutral-500" /> : <HiChevronDown className="text-neutral-500" />}
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}

// ── Sidebar ───────────────────────────────────────────────────
interface SidebarProps {
  categories: CategoryType[];
  activeCategoryId: string;
  priceMin: string;
  priceMax: string;
  onPriceChange: (min: string, max: string) => void;
  selectedBrands: string[];
  onBrandChange: (brand: string) => void;
  minRating: number;
  onRatingChange: (r: number) => void;
  brands: string[];
}

function Sidebar({
  categories, activeCategoryId,
  priceMin, priceMax, onPriceChange,
  selectedBrands, onBrandChange,
  minRating, onRatingChange,
  brands,
}: SidebarProps) {
  return (
    <aside className="w-full lg:w-[25%] lg:sticky lg:top-24 lg:self-start    p-5 font-sans select-none">
      <h2 className="text-[10px] font-black tracking-[0.3em] text-neutral-500 uppercase font-mono mb-1">FILTERS</h2>

      {/* Categories */}
      <Accordion title="Categories">
        <ul className="space-y-1.5">
          <li>
            <Link
              href="/category"
              className={`text-[11px] tracking-wider font-semibold uppercase transition-colors ${
                activeCategoryId === "" ? "text-white" : "text-neutral-500 hover:text-neutral-300"
              }`}
            >
              All
            </Link>
          </li>
          {categories.map((c) => (
            <li key={c.id}>
              <Link
                href={`/category/${convertToSlug(c.name)}-${c.id}`}
                className={`text-[11px] tracking-wider font-semibold uppercase transition-colors ${
                  activeCategoryId === c.id.toString() ? "text-white" : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </Accordion>

      {/* Price Range */}
      <Accordion title="Price Range">
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={priceMin}
            onChange={(e) => onPriceChange(e.target.value, priceMax)}
            className="w-full bg-[#050608] border border-neutral-800 text-neutral-300 text-[11px] px-2 py-1.5 outline-none focus:border-neutral-600 font-mono"
          />
          <span className="text-neutral-600 text-xs">—</span>
          <input
            type="number"
            placeholder="Max"
            value={priceMax}
            onChange={(e) => onPriceChange(priceMin, e.target.value)}
            className="w-full bg-[#050608] border border-neutral-800 text-neutral-300 text-[11px] px-2 py-1.5 outline-none focus:border-neutral-600 font-mono"
          />
        </div>
      </Accordion>

      {/* Brands */}
      {brands.length > 0 && (
        <Accordion title="Brand" defaultOpen={false}>
          <ul className="space-y-2">
            {brands.map((brand) => (
              <li key={brand} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id={`brand-${brand}`}
                  checked={selectedBrands.includes(brand)}
                  onChange={() => onBrandChange(brand)}
                  className="accent-white w-3 h-3"
                />
                <label htmlFor={`brand-${brand}`} className="text-[11px] text-neutral-400 tracking-wider uppercase cursor-pointer hover:text-neutral-200 transition-colors">
                  {brand}
                </label>
              </li>
            ))}
          </ul>
        </Accordion>
      )}

      {/* Rating */}
      <Accordion title="Customer Rating" defaultOpen={false}>
        <ul className="space-y-2">
          {[4, 3, 2, 1].map((r) => (
            <li key={r}>
              <button
                onClick={() => onRatingChange(minRating === r ? 0 : r)}
                className={`flex items-center gap-1.5 text-[11px] tracking-wider uppercase transition-colors ${minRating === r ? "text-white" : "text-neutral-500 hover:text-neutral-300"}`}
              >
                <span className="text-yellow-400">{"★".repeat(r)}{"☆".repeat(5 - r)}</span>
                <span>& up</span>
              </button>
            </li>
          ))}
        </ul>
      </Accordion>
    </aside>
  );
}

// ── Product Card ──────────────────────────────────────────────
function ProductCard({ product }: { product: ProductType }) {
  const { addItem, removeItem, updateItem, getItem } = useCart();
  const [wishlisted, setWishlisted] = useState(false);

  const id = product.id.toString();
  const cartItem = getItem(id);
  const quantity = cartItem?.quantity || 0;
  const price = parseFloat(product.price);
  const regularPrice = parseFloat(product.regular_price || product.price);
  const discount = regularPrice > price ? Math.round(((regularPrice - price) / regularPrice) * 100) : 0;
  const image = product.images?.[0]?.src || "/placeholder.png";
  const slug = convertToSlug(product.name);
  const href = `/home-item/product/${slug}-${product.id}`;

  const addToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({ id, name: product.name, price, quantity: 1, image });
  };
  const increase = (e: React.MouseEvent) => { e.preventDefault(); updateItem(id, { quantity: quantity + 1 }); };
  const decrease = (e: React.MouseEvent) => {
    e.preventDefault();
    if (quantity <= 1) removeItem(id);
    else updateItem(id, { quantity: quantity - 1 });
  };

  return (
    <div className="group relative flex flex-col bg-[#0d0e12] border border-neutral-900/60 overflow-hidden">
      {/* Image */}
      <Link href={href} className="relative aspect-square w-full bg-[#050608] flex items-center justify-center p-4 overflow-hidden">
        <div className="relative w-full h-full transform group-hover:scale-[1.04] transition-transform duration-500 ease-out">
          <Image src={image} alt={product.name} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-contain" />
        </div>

        {/* Discount badge */}
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-white text-black text-[9px] font-black px-2 py-0.5 tracking-widest uppercase z-10">
            -{discount}%
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={(e) => { e.preventDefault(); setWishlisted(!wishlisted); }}
          className="absolute top-2 right-2 z-10 p-1.5 bg-[#0d0e12]/80 border border-neutral-800/60 transition-colors hover:border-neutral-600"
          aria-label="Wishlist"
        >
          {wishlisted
            ? <AiFillHeart className="text-red-500 text-sm" />
            : <AiOutlineHeart className="text-neutral-400 text-sm" />}
        </button>

        {/* Hover CTA — desktop */}
        {quantity === 0 ? (
          <button
            onClick={addToCart}
            className="absolute bottom-0 left-0 right-0 bg-white text-black text-[9px] font-black uppercase tracking-widest py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden sm:block"
          >
            Add to Cart
          </button>
        ) : (
          <div className="absolute bottom-0 left-0 right-0 bg-[#0d0e12] border-t border-neutral-800 flex items-center justify-between px-3 py-1.5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden sm:flex">
            <button onClick={decrease} className="text-neutral-400 hover:text-white transition-colors"><AiOutlineMinus size={12} /></button>
            <span className="text-white text-[11px] font-black font-mono">{quantity}</span>
            <button onClick={increase} className="text-neutral-400 hover:text-white transition-colors"><AiOutlinePlus size={12} /></button>
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="p-3 flex flex-col gap-2">
        <Link href={href} className="text-[11px] font-semibold text-neutral-300 line-clamp-2 leading-snug hover:text-white transition-colors font-mono tracking-wide uppercase">
          {product.name}
        </Link>

        <div className="flex items-end justify-between gap-2">
          <div>
            <span className="text-white font-black text-sm font-mono">
              <FormatMoney2 value={price} />
            </span>
            {discount > 0 && (
              <span className="block text-[10px] line-through text-neutral-600 font-mono">
                <FormatMoney2 value={regularPrice} />
              </span>
            )}
          </div>

          {/* Mobile CTA — always visible */}
          <div className="sm:hidden">
            {quantity === 0 ? (
              <button
                onClick={addToCart}
                className="bg-white text-black text-[9px] font-black uppercase tracking-widest px-3 py-1.5"
              >
                Add
              </button>
            ) : (
              <div className="flex items-center gap-2 border border-neutral-800 px-2 py-1">
                <button onClick={decrease} className="text-neutral-400 hover:text-white"><AiOutlineMinus size={10} /></button>
                <span className="text-white text-[10px] font-black font-mono">{quantity}</span>
                <button onClick={increase} className="text-neutral-400 hover:text-white"><AiOutlinePlus size={10} /></button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface Props {
  categoryId?: string;
  onBack?: () => void;
  onCategorySelect?: (id: string) => void;
}

// ── Main Component ────────────────────────────────────────────
const MainCategorySection = ({ categoryId: propCategoryId, onBack, onCategorySelect }: Props = {}) => {
  const pathname = usePathname();
  const parts = pathname.split("-");
  const pathCategoryId = parts[parts.length - 1];
  const categoryId = propCategoryId ?? pathCategoryId;
  const isEmbedded = propCategoryId !== undefined;

  const [currentPage, setCurrentPage] = useState(1);
  const [sortKey, setSortKey] = useState<SortKey>("default");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [showPriceFilter, setShowPriceFilter] = useState(false);

  const { data: categoryProducts, isLoading } = useProductsByCategory(categoryId);
  const { data: allCategories } = useCategories("");

  const products: ProductType[] = categoryProducts ?? [];
  const categories: CategoryType[] = allCategories ?? [];

  // Extract unique brands from product names (first word as brand proxy)
  const brands = useMemo(() => {
    const set = new Set(products.map((p) => p.name.split(" ")[0]));
    return Array.from(set).slice(0, 10);
  }, [products]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
    setCurrentPage(1);
  };

  // Filter + sort
  const filtered = useMemo(() => {
    let list = [...products];

    if (priceMin) list = list.filter((p) => parseFloat(p.price) >= parseFloat(priceMin));
    if (priceMax) list = list.filter((p) => parseFloat(p.price) <= parseFloat(priceMax));
    if (selectedBrands.length) list = list.filter((p) => selectedBrands.some((b) => p.name.startsWith(b)));
    if (minRating) list = list.filter((p) => parseFloat(p.average_rating || "0") >= minRating);

    switch (sortKey) {
      case "price_asc": list.sort((a, b) => parseFloat(a.price) - parseFloat(b.price)); break;
      case "price_desc": list.sort((a, b) => parseFloat(b.price) - parseFloat(a.price)); break;
      case "rating": list.sort((a, b) => parseFloat(b.average_rating || "0") - parseFloat(a.average_rating || "0")); break;
      case "popularity": list.sort((a, b) => (b.rating_count || 0) - (a.rating_count || 0)); break;
    }

    return list;
  }, [products, priceMin, priceMax, selectedBrands, minRating, sortKey]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const categoryName = products[0]?.categories?.[0]?.name ?? "Products";

  return (
    <section className="w-full text-white font-sans select-none">
      <div className="mb-5 flex items-center justify-between">
        {isEmbedded ? (
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-[10px] font-black tracking-widest uppercase text-neutral-400 hover:text-white border border-neutral-800 px-3 py-1.5 transition-colors"
          >
            ← All Categories
          </button>
        ) : (
          <>
            <Back />
            <button
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="flex items-center gap-1.5 lg:hidden text-[10px] font-black tracking-widest uppercase text-neutral-400 hover:text-white border border-neutral-800 px-3 py-1.5 transition-colors"
            >
              <HiAdjustments size={14} /> Filters
            </button>
          </>
        )}
      </div>

      <div className={`flex ${isEmbedded ? "" : "flex-col lg:flex-row"} gap-6`}>
        {/* Sidebar — only in standalone mode */}
        {!isEmbedded && (
          <>
            <div className={`lg:hidden fixed inset-0 z-50 bg-black/70 transition-opacity ${mobileSidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
              <div className={`absolute left-0 top-0 bottom-0 w-72 overflow-y-auto bg-[#0d0e12] transition-transform duration-300 ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
                <div className="flex justify-between items-center px-5 pt-5 pb-2">
                  <span className="text-[10px] font-black tracking-[0.3em] text-neutral-400 uppercase font-mono">FILTERS</span>
                  <button onClick={() => setMobileSidebarOpen(false)} className="text-neutral-500 hover:text-white text-lg">✕</button>
                </div>
                <Sidebar
                  categories={categories} activeCategoryId={categoryId}
                  priceMin={priceMin} priceMax={priceMax} onPriceChange={(min, max) => { setPriceMin(min); setPriceMax(max); setCurrentPage(1); }}
                  selectedBrands={selectedBrands} onBrandChange={toggleBrand}
                  minRating={minRating} onRatingChange={(r) => { setMinRating(r); setCurrentPage(1); }}
                  brands={brands}
                />
              </div>
            </div>
            <div className="hidden lg:block w-64">
              <Sidebar
                categories={categories} activeCategoryId={categoryId}
                priceMin={priceMin} priceMax={priceMax} onPriceChange={(min, max) => { setPriceMin(min); setPriceMax(max); setCurrentPage(1); }}
                selectedBrands={selectedBrands} onBrandChange={toggleBrand}
                minRating={minRating} onRatingChange={(r) => { setMinRating(r); setCurrentPage(1); }}
                brands={brands}
              />
            </div>
          </>
        )}

        {/* Right column */}
        <div className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="flex flex-col mb-5 border-b border-neutral-800/60 pb-4 gap-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
              <div>
                <h1 className="text-sm font-black tracking-[0.2em] text-white uppercase font-mono">{categoryName}</h1>
                <p className="text-[10px] text-neutral-500 tracking-widest font-mono mt-0.5">
                  {isLoading ? "Loading..." : `${filtered.length} items found`}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {([ ["default", "Default"], ["popularity", "Popular"], ["rating", "Top Rated"], ["price_asc", "Price ↑"], ["price_desc", "Price ↓"] ] as [SortKey, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => { setSortKey(key); setCurrentPage(1); }}
                    className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 border transition-colors ${
                      sortKey === key
                        ? "bg-white text-black border-white"
                        : "bg-transparent text-neutral-500 border-neutral-800 hover:text-neutral-300 hover:border-neutral-600"
                    }`}
                  >
                    {label}
                  </button>
                ))}
                {isEmbedded && (
                  <button
                    onClick={() => setShowPriceFilter(!showPriceFilter)}
                    className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 border transition-colors ${
                      showPriceFilter
                        ? "bg-white text-black border-white"
                        : "bg-transparent text-neutral-500 border-neutral-800 hover:text-neutral-300 hover:border-neutral-600"
                    }`}
                  >
                    Price Filter
                  </button>
                )}
              </div>
            </div>
            {isEmbedded && showPriceFilter && (
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="number"
                  placeholder="Min price"
                  value={priceMin}
                  onChange={(e) => { setPriceMin(e.target.value); setCurrentPage(1); }}
                  className="w-32 bg-[#050608] border border-neutral-800 text-neutral-300 text-[11px] px-2 py-1.5 outline-none focus:border-neutral-600 font-mono"
                />
                <span className="text-neutral-600 text-xs">—</span>
                <input
                  type="number"
                  placeholder="Max price"
                  value={priceMax}
                  onChange={(e) => { setPriceMax(e.target.value); setCurrentPage(1); }}
                  className="w-32 bg-[#050608] border border-neutral-800 text-neutral-300 text-[11px] px-2 py-1.5 outline-none focus:border-neutral-600 font-mono"
                />
              </div>
            )}
          </div>

          {/* Loading skeletons */}
          {isLoading && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-square bg-neutral-900 mb-2" />
                  <div className="h-3 bg-neutral-900 rounded w-3/4 mb-1" />
                  <div className="h-3 bg-neutral-900 rounded w-1/2" />
                </div>
              ))}
            </div>
          )}

          {/* Empty state */}
          {!isLoading && filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center min-h-[40vh] border border-neutral-800/60 gap-3">
              <span className="text-3xl">📦</span>
              <p className="text-[11px] font-black tracking-widest uppercase text-neutral-500 font-mono">No products found</p>
              <button
                onClick={() => { setPriceMin(""); setPriceMax(""); setSelectedBrands([]); setMinRating(0); }}
                className="text-[9px] font-black tracking-widest uppercase text-neutral-400 hover:text-white border border-neutral-800 px-4 py-1.5 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Grid */}
          {!isLoading && paginated.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {paginated.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-8">
              <PaginationComponent
                pageCount={totalPages}
                onPageChange={(page) => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                forcePage={currentPage - 1}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MainCategorySection;
