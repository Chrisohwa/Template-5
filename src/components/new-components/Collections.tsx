"use client";
import React, { useState } from "react";
import { useCategories, useProducts } from "../lib/woocommerce";
import { convertToSlug } from "@constants";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "react-use-cart";
import { useAppSelector } from "../hooks";

const itemsPerSlide = 8;

interface NewCollectionType {
  title?: string;
  initialProducts?: ProductType[];
  initialCategories?: CategoryType[];
}

export default function NewCollection({ title = 'Selected For You', initialProducts, initialCategories }: NewCollectionType) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showNotification, setShowNotification] = useState(false);
  const { addItem } = useCart();
  const { exchangeRate, baseCurrency } = useAppSelector((state) => state.currency);

  const hasServerProducts = !!initialProducts?.length;

  const { data: fetchedCategories } = useCategories(initialCategories?.length ? undefined : "");
  const { data: fetchedProducts, isLoading } = useProducts(
    hasServerProducts ? undefined : { per_page: 20 }
  );

  const categories: CategoryType[] = initialCategories ?? fetchedCategories ?? [];
  const allProducts: ProductType[] = hasServerProducts ? initialProducts! : (fetchedProducts ?? []);

  const filteredProducts = selectedCategory
    ? allProducts.filter((product: ProductType) =>
        product.categories.some((cat) => cat.id.toString() === selectedCategory)
      )
    : allProducts;

  const products = filteredProducts || [];
  const totalSlides = Math.ceil(products.length / itemsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === totalSlides - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? totalSlides - 1 : prev - 1
    );
  };

  const getSlideProducts = () => {
    const start = currentSlide * itemsPerSlide;
    return products.slice(start, start + itemsPerSlide);
  };

  const handleAddToCart = (product: ProductType) => {
    addItem({
      id: product.id.toString(),
      name: product.name,
      price: parseFloat(product.price),
      image: product.images[0]?.src || "",
      quantity: 1,
    });
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleCategoryClick = (categoryId: string | null) => {
    setSelectedCategory(categoryId);
    setCurrentSlide(0);
  };

  const drops = getSlideProducts().map((product: ProductType) => ({
    image: product.images?.[0]?.src || "/placeholder.png",
    title: product.name,
    category: product.categories?.[0]?.name || "",
    price: `${baseCurrency.symbol}${(parseFloat(product.price) * exchangeRate).toFixed(2)}`,
    href: `/home-item/product/${convertToSlug(product.name)}-${product.id}`,
    product,
  }));

  return (
    <section className="w-full bg-[#0a0a0a] text-white p-6 md:p-12 font-mono tracking-tight select-none">
      {showNotification && (
        <div className="fixed top-4 right-4 z-[9999] bg-green-600 text-white px-6 py-4 rounded-lg shadow-lg">
          ✓ Item added to cart!
        </div>
      )}
      <div className="max-w-7xl mx-auto">

        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-neutral-800 pb-6 mb-8 gap-4">
          <div>
            <span className="text-[10px] text-neutral-500 uppercase tracking-widest block mb-1">
              CATALOG_2026
            </span>
            <h2 className="text-2xl md:text-3xl font-black uppercase text-neutral-100 tracking-normal">
              {title}
            </h2>
          </div>
          <Link
            href="/category"
            className="text-[10px] md:text-xs uppercase tracking-widest text-[#e27a52] hover:text-white transition-colors duration-200 flex items-center gap-2"
          >
            VIEW ALL EQUIPMENT <span>&rarr;</span>
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading && !hasServerProducts &&
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex flex-col animate-pulse">
                <div className="aspect-square w-full bg-[#121212] border border-neutral-900 mb-4" />
                <div className="h-3 bg-neutral-800 rounded w-3/4 mb-2" />
                <div className="h-3 bg-neutral-800 rounded w-1/2" />
              </div>
            ))
          }
          {drops.map((item, index) => (
            <div key={index} className="group flex flex-col w-full">

              <Link href={item.href} className="flex flex-col cursor-pointer">
                {/* Image Container Card */}
                <div className="relative w-full aspect-square bg-[#121212] border border-neutral-900 overflow-hidden flex items-center justify-center p-6 mb-4">
                  <span className="absolute top-4 left-4 z-10 bg-[#3a2222] text-[#f28b8b] text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider rounded-sm">
                    IN STOCK
                  </span>
                  <div className="w-full h-full relative opacity-60 group-hover:opacity-80 transition-opacity duration-300">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1280px) 25vw, 100vw"
                      className="object-contain filter grayscale contrast-125 brightness-75"
                      priority={index < 4}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>
                </div>

                {/* Meta details footer */}
                <div className="flex justify-between items-start text-[11px] md:text-xs mb-3">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-black text-neutral-200 tracking-wider uppercase">
                      {item.title}
                    </h3>
                    <p className="text-neutral-500 text-[10px]">
                      {item.category}
                    </p>
                  </div>
                  <span className="font-bold text-[#e5a93c] tracking-normal">
                    {item.price}
                  </span>
                </div>
              </Link>

              {/* Add to Cart */}
              <div className="flex justify-end w-full">
                <button
                  onClick={() => handleAddToCart(item.product)}
                  className="bg-white hover:bg-neutral-200 text-black text-[9px] font-bold uppercase tracking-widest px-4 py-1.5 transition-colors duration-200"
                >
                  Buy Now
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
