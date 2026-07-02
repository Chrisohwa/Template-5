"use client";
import React from "react";
import { useCart } from "react-use-cart";
import { FormatMoney2 } from "../Reusables/FormatMoney";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { RiShieldCheckFill } from "react-icons/ri";

const CheckoutSummarySection = () => {
	const { items } = useCart();
	const calculateSubtotal = () =>
		items.reduce((total, item: any) => total + item.price * item.quantity, 0);

	const subtotal = calculateSubtotal();

	return (
		<section className='bg-[#0d0e12] border border-neutral-800 p-6 sticky top-28'>
			<h5 className='text-white font-black text-sm uppercase tracking-widest font-mono mb-6'>
				Order Summary
			</h5>

			{/* Line items */}
			{items.length > 0 && (
				<div className='space-y-2.5 mb-5'>
					{items.map((item: any) => (
						<div
							key={item.id}
							className='flex justify-between text-[11px] font-mono text-neutral-400 gap-2'
						>
							<span className='truncate'>
								{item.name}{" "}
								<span className='text-neutral-600'>×{item.quantity}</span>
							</span>
							<span className='text-neutral-300 shrink-0'>
								<FormatMoney2 value={item.price * item.quantity} />
							</span>
						</div>
					))}
				</div>
			)}

			{/* Totals */}
			<div className='border-t border-neutral-800 pt-4 space-y-3'>
				<div className='flex justify-between text-xs font-mono text-neutral-400'>
					<span>Subtotal</span>
					<span>
						<FormatMoney2 value={subtotal} />
					</span>
				</div>
				<div className='flex justify-between text-xs font-mono text-neutral-500'>
					<span>Shipping</span>
					<span className='text-blue-400'>Calculated at checkout</span>
				</div>
				<div className='border-t border-neutral-800 pt-3 flex justify-between items-center'>
					<span className='text-[10px] font-black uppercase tracking-widest text-neutral-400 font-mono'>
						Total
					</span>
					<span className='text-white font-black text-lg font-mono'>
						<FormatMoney2 value={subtotal} />
					</span>
				</div>
			</div>

			{/* CTA */}
			<Link
				href={subtotal === 0 ? "/" : "/checkout"}
				className={`flex w-full items-center justify-center gap-2 py-3.5 mt-6 text-[11px] font-black uppercase tracking-widest transition-colors font-mono ${
					subtotal === 0
						? "bg-neutral-800 text-neutral-600 cursor-not-allowed pointer-events-none"
						: "bg-white text-black hover:bg-neutral-200"
				}`}
			>
				{subtotal === 0 ? "Cart is empty" : "Proceed to Checkout"}
				{subtotal > 0 && <FiArrowRight size={13} />}
			</Link>

			<div className='mt-4 flex items-center justify-center gap-2 text-[9px] font-mono text-neutral-600 uppercase tracking-widest'>
				<RiShieldCheckFill className='text-green-600' size={11} />
				<span>Secure &amp; encrypted</span>
			</div>
		</section>
	);
};

export default CheckoutSummarySection;
