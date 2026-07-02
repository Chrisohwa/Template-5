"use client";
import React from "react";
import { useCart } from "react-use-cart";
import Image from "next/image";
import Link from "next/link";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FiShoppingBag } from "react-icons/fi";
import { FormatMoney2 } from "../Reusables/FormatMoney";

const ShoopingCartReview = () => {
	const { items, updateItemQuantity, removeItem, emptyCart } = useCart();

	if (items.length === 0) {
		return (
			<div className='flex flex-col items-center justify-center min-h-[40vh] bg-[#0d0e12] border border-neutral-800 p-12 text-center'>
				<FiShoppingBag className='text-neutral-700 mb-4' size={40} />
				<h3 className='text-white font-black text-sm uppercase tracking-widest font-mono mb-2'>
					Your cart is empty
				</h3>
				<p className='text-neutral-500 text-[11px] font-mono mb-6 uppercase tracking-widest'>
					Add some products to get started
				</p>
				<Link
					href='/category'
					className='bg-white text-black text-[10px] font-black uppercase tracking-widest px-6 py-3 hover:bg-neutral-200 transition-colors font-mono'
				>
					Browse Products
				</Link>
			</div>
		);
	}

	return (
		<div className='flex flex-col gap-4'>
			{/* Header */}
			<div className='flex items-center justify-between pb-4 border-b border-neutral-800'>
				<div>
					<h2 className='text-white font-black text-sm uppercase tracking-widest font-mono'>
						Shopping Cart
					</h2>
					<p className='text-neutral-500 text-[10px] font-mono mt-0.5 uppercase tracking-widest'>
						{items.length} item{items.length !== 1 ? "s" : ""}
					</p>
				</div>
				<button
					onClick={emptyCart}
					className='text-[10px] font-black uppercase tracking-widest text-neutral-500 hover:text-red-400 border border-neutral-800 hover:border-red-900/50 px-3 py-1.5 transition-colors font-mono'
				>
					Clear All
				</button>
			</div>

			{/* Items */}
			<div className='flex flex-col gap-3'>
				{items.map((item: any) => (
					<div
						key={item.id}
						className='flex gap-4 bg-[#0d0e12] border border-neutral-800 p-4 hover:border-neutral-700 transition-colors'
					>
						{/* Image */}
						<div className='relative w-20 h-20 sm:w-24 sm:h-24 bg-[#050608] border border-neutral-900 shrink-0 overflow-hidden'>
							{item.image ? (
								<Image
									src={item.image}
									alt={item.name}
									fill
									className='object-contain p-2'
									sizes='96px'
								/>
							) : (
								<div className='w-full h-full flex items-center justify-center text-neutral-700'>
									<FiShoppingBag size={24} />
								</div>
							)}
						</div>

						{/* Details */}
						<div className='flex flex-1 flex-col justify-between min-w-0'>
							<div className='flex items-start justify-between gap-2'>
								<h4 className='text-neutral-200 text-[11px] font-black uppercase tracking-wider font-mono line-clamp-2 leading-snug'>
									{item.name}
								</h4>
								<button
									onClick={() => removeItem(item.id)}
									className='text-neutral-600 hover:text-red-400 transition-colors shrink-0 ml-2'
									aria-label='Remove item'
								>
									<RiDeleteBin6Line size={15} />
								</button>
							</div>

							<div className='flex items-center justify-between mt-3'>
								{/* Qty stepper */}
								<div className='flex items-center border border-neutral-800 bg-[#050608]'>
									<button
										onClick={() =>
											item.quantity <= 1
												? removeItem(item.id)
												: updateItemQuantity(item.id, item.quantity - 1)
										}
										className='w-7 h-7 flex items-center justify-center text-neutral-500 hover:text-white hover:bg-neutral-800 transition-colors'
									>
										<AiOutlineMinus size={10} />
									</button>
									<span className='text-white text-[11px] font-black font-mono w-6 text-center'>
										{item.quantity}
									</span>
									<button
										onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
										className='w-7 h-7 flex items-center justify-center text-neutral-500 hover:text-white hover:bg-neutral-800 transition-colors'
									>
										<AiOutlinePlus size={10} />
									</button>
								</div>

								{/* Line price */}
								<span className='text-white font-black text-sm font-mono'>
									<FormatMoney2 value={item.price * item.quantity} />
								</span>
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default ShoopingCartReview;
