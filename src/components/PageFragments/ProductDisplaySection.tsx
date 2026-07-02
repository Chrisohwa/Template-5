"use client";

import React, { useState, useMemo } from "react";
import {
	AiOutlineMinus,
	AiOutlinePlus,
	AiOutlineHeart,
	AiFillHeart,
	AiFillStar,
	AiOutlineStar,
} from "react-icons/ai";
import { FiShield, FiTruck, FiRefreshCw } from "react-icons/fi";
import { useCart } from "react-use-cart";
import Picture from "../picture/Picture";
import { useProduct } from "../lib/woocommerce";
import RelatedProductsSection from "./RelatedProductsSection";
import { Skeleton } from "@heroui/react";
import Drawer from "rc-drawer";
import { FormatMoney2 } from "../Reusables/FormatMoney";
import Image from "next/image";
import ProductTable from "../Tables/ProductTable";

interface ProductDisplaySectionProps {
	FormatedId?: string;
}

const Stars = ({ rating, count }: { rating: number; count: number }) => (
	<div className='flex items-center gap-2'>
		<div className='flex gap-0.5'>
			{[1, 2, 3, 4, 5].map((i) =>
				i <= Math.round(rating) ? (
					<AiFillStar key={i} className='text-amber-400 text-sm' />
				) : (
					<AiOutlineStar key={i} className='text-slate-300 text-sm' />
				)
			)}
		</div>
		<span className='text-xs text-slate-400 font-semibold'>({count})</span>
	</div>
);

const ProductDisplaySection = ({ FormatedId }: ProductDisplaySectionProps) => {
	const [selectedImage, setSelectedImage] = useState(0);
	const { data: product, isLoading } = useProduct(FormatedId);
	const Product: ProductType = product;

	const { addItem, removeItem, updateItem, getItem } = useCart();
	const [isCartOpen, setIsCartOpen] = useState(false);
	const [isWishlisted, setIsWishlisted] = useState(false);
	const [activeTab, setActiveTab] = useState<"description" | "reviews">("description");

	const discount = useMemo(() => {
		if (!Product?.regular_price || !Product?.price) return 0;
		const reg = parseInt(Product.regular_price);
		const sale = parseInt(Product.price);
		if (reg <= sale) return 0;
		return Math.round(((reg - sale) / reg) * 100);
	}, [Product]);

	if (isLoading) {
		return (
			<div className='max-w-2xl mx-auto px-6 py-10 text-center space-y-5'>
				<Skeleton className='h-4 w-24 mx-auto rounded-full bg-slate-100' />
				<Skeleton className='h-12 w-3/4 mx-auto rounded-xl bg-slate-100' />
				<Skeleton className='aspect-square w-full rounded-3xl bg-slate-100' />
				<Skeleton className='h-14 w-full rounded-2xl bg-slate-100' />
			</div>
		);
	}

	if (!Product) return null;

	const ID = Product.id.toString();
	const price = parseInt(Product.price);
	const cartItem = getItem(ID);
	const qty = cartItem?.quantity || 0;
	const inStock = Product.stock_status === "instock";
	const avgRating = parseFloat(Product.average_rating || "0");

	const increase = () =>
		addItem({ id: ID, name: Product.name, price, quantity: qty + 1, image: Product.images[0]?.src });
	const decrease = () =>
		qty <= 1 ? removeItem(ID) : updateItem(ID, { quantity: qty - 1 });

	return (
		<>
			<div className='bg-[#080a0d] pb-0'>

				{/* ── TOP CENTERED HEADER ── */}
				<div className='max-w-2xl mx-auto px-6 pt-6 text-center'>

					{/* Category */}
					<span
						dangerouslySetInnerHTML={{ __html: Product.categories[0]?.name }}
						className='inline-block text-[10px] font-black uppercase tracking-[3px] text-primary-100 mb-3'
					/>

					{/* Product name */}
					<h1 className='text-4xl sm:text-5xl font-black text-white leading-[1.05] tracking-tight mb-4'>
						{Product.name}
					</h1>

					{/* Rating */}
					{Product.rating_count > 0 && (
						<div className='flex justify-center mb-4'>
							<Stars rating={avgRating} count={Product.rating_count} />
						</div>
					)}

					{/* Price */}
					<div className='flex items-center justify-center gap-3 flex-wrap mb-8'>
						<span className='text-4xl font-black text-white tracking-tighter'>
							<FormatMoney2 value={price} />
						</span>
						{Product.regular_price && parseInt(Product.regular_price) > price && (
							<span className='text-lg text-neutral-500 line-through font-medium'>
								<FormatMoney2 value={parseInt(Product.regular_price)} />
							</span>
						)}
						{discount > 0 && (
							<span className='text-[10px] font-black bg-red-500 text-white px-2.5 py-1 rounded-full'>
								Save {discount}%
							</span>
						)}
					</div>
				</div>

				{/* ── MAIN IMAGE ── */}
				<div className='max-w-2xl mx-auto px-6 mb-5'>
					<div className='relative aspect-square w-full bg-[#0d0e12] rounded-3xl overflow-hidden border border-neutral-800'>

						{/* Wishlist */}
						<button
							onClick={() => setIsWishlisted((w) => !w)}
							className='absolute top-5 right-5 z-10 size-11 flex items-center justify-center bg-neutral-900 border border-neutral-700 rounded-full hover:scale-110 transition-transform'
						>
							{isWishlisted
								? <AiFillHeart className='text-red-500 text-xl' />
								: <AiOutlineHeart className='text-neutral-400 text-xl' />
							}
						</button>

						<Image
							src={Product.images[selectedImage]?.src}
							alt={Product.name}
							width={800}
							height={800}
							priority
							className='w-full h-full object-contain p-8 sm:p-14'
						/>
					</div>
				</div>

				{/* ── THUMBNAILS ── */}
				{Product.images.length > 1 && (
					<div className='flex justify-center gap-3 px-6 mb-8'>
						{Product.images.map((img, index) => (
							<button
								key={img.id}
								onClick={() => setSelectedImage(index)}
								className={`size-14 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${
									selectedImage === index
										? "border-white scale-110"
										: "border-neutral-700 hover:border-neutral-500 opacity-60 hover:opacity-100"
								}`}
							>
								<Picture src={img.src} alt='' className='w-full h-full object-cover' />
							</button>
						))}
					</div>
				)}

				{/* ── STOCK + ATTRIBUTES ── */}
				<div className='max-w-2xl mx-auto px-6'>

					{/* Stock */}
					<div className='flex justify-center mb-6'>
						<span
							className={`inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full border ${
								inStock
									? "bg-emerald-900/30 text-emerald-400 border-emerald-800"
									: "bg-red-900/30 text-red-400 border-red-800"
							}`}
						>
							<span className={`size-1.5 rounded-full ${inStock ? "bg-emerald-400" : "bg-red-400"}`} />
							{inStock ? "In Stock — Ready to Ship" : "Out of Stock"}
						</span>
					</div>

					{/* Attributes */}
					{Product.attributes.length > 0 && (
						<div className='mb-8'>
							<p className='text-center text-[10px] font-black uppercase tracking-[2.5px] text-neutral-500 mb-4'>
								Specifications
							</p>
							<div className='flex flex-wrap justify-center gap-2'>
								{Product.attributes.map((attr) => (
									<span
										key={attr.id}
										className='inline-flex items-center gap-1.5 bg-neutral-900 border border-neutral-700 text-neutral-300 text-xs font-bold px-4 py-2 rounded-full'
									>
										<span className='text-neutral-500 font-medium'>{attr.name}:</span>
										{attr.options.join(", ")}
									</span>
								))}
							</div>
						</div>
					)}

					{/* ── QUANTITY + CTA ── */}
					<div className='flex items-center gap-3 max-w-sm mx-auto mb-6'>
						{/* Stepper */}
						<div className='flex items-center gap-1 bg-neutral-900 rounded-2xl p-1 border border-neutral-700'>
							<button
								onClick={decrease}
								className='size-11 flex items-center justify-center bg-neutral-800 rounded-xl text-neutral-300 hover:text-red-400 transition active:scale-90'
							>
								<AiOutlineMinus size={15} />
							</button>
							<span className='w-10 text-center text-base font-black text-white'>{qty}</span>
							<button
								onClick={increase}
								disabled={!inStock}
								className='size-11 flex items-center justify-center bg-white text-black rounded-xl hover:bg-neutral-200 transition active:scale-90 disabled:opacity-40'
							>
								<AiOutlinePlus size={15} />
							</button>
						</div>

						{/* CTA */}
						<button
							onClick={() => setIsCartOpen(true)}
							disabled={!inStock}
							className='flex-1 py-3.5 rounded-2xl bg-white text-black text-xs font-black uppercase tracking-widest hover:bg-neutral-200 transition-colors active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed'
						>
							{qty > 0 ? "View Cart" : "Add to Cart"}
						</button>
					</div>

					{/* ── TRUST STRIP ── */}
					<div className='flex justify-center gap-10 py-6 mb-4 border-t border-neutral-800'>
						{[
							{ icon: <FiShield />, label: "Secure Payment" },
							{ icon: <FiTruck />, label: "Fast Shipping" },
							{ icon: <FiRefreshCw />, label: "Easy Returns" },
						].map(({ icon, label }) => (
							<div key={label} className='flex flex-col items-center gap-1.5'>
								<span className='text-primary-100 text-lg'>{icon}</span>
								<span className='text-[9px] font-bold uppercase text-neutral-500 tracking-wider'>{label}</span>
							</div>
						))}
					</div>
				</div>

				{/* ── DESCRIPTION / REVIEWS ── */}
				<div className='border-t border-neutral-800 bg-[#0d0e12]'>
					<div className='max-w-3xl mx-auto px-6 py-14'>
						{/* Tabs */}
						<div className='flex gap-8 border-b border-neutral-800 mb-10'>
							{(["description", "reviews"] as const).map((tab) => (
								<button
									key={tab}
									onClick={() => setActiveTab(tab)}
									className={`pb-4 -mb-px text-[11px] font-black uppercase tracking-widest border-b-2 transition-colors ${
										activeTab === tab
											? "border-white text-white"
											: "border-transparent text-neutral-500 hover:text-neutral-300"
									}`}
								>
									{tab === "reviews" ? `Reviews (${Product.rating_count})` : tab}
								</button>
							))}
						</div>

						{activeTab === "description" ? (
							<div
								className='text-neutral-400 leading-relaxed prose prose-invert max-w-none'
								dangerouslySetInnerHTML={{ __html: Product.description }}
							/>
						) : (
							<div className='py-8 text-center'>
								{Product.rating_count > 0 ? (
									<>
										<div className='flex justify-center mb-3'>
											<Stars rating={avgRating} count={Product.rating_count} />
										</div>
										<p className='text-sm text-neutral-500'>
											Based on {Product.rating_count} review{Product.rating_count !== 1 ? "s" : ""}
										</p>
									</>
								) : (
									<p className='text-neutral-500 text-sm'>No reviews yet. Be the first!</p>
								)}
							</div>
						)}
					</div>
				</div>

				{/* ── RELATED PRODUCTS ── */}
				<RelatedProductsSection productCategoryId={Product.categories[0]?.id.toString()} />
			</div>

			{/* Cart Drawer */}
			<Drawer
				open={isCartOpen}
				onClose={() => setIsCartOpen(false)}
				placement='right'
				width={typeof window !== "undefined" && window.innerWidth > 768 ? 600 : "100%"}
				maskClosable
			>
				<ProductTable onClose={() => setIsCartOpen(false)} />
			</Drawer>
		</>
	);
};

export default ProductDisplaySection;
