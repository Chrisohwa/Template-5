"use client";
import React, { useTransition } from "react";
import {
	FiMinus,
	FiPlus,
	FiTrash2,
	FiShoppingBag,
	FiArrowRight,
	FiX,
} from "react-icons/fi";
import { useCart } from "react-use-cart";
import { FormatMoney2 } from "../Reusables/FormatMoney";
import Picture from "../picture/Picture";
import useToken from "../hooks/useToken";
import { toast } from "react-toastify";
import { useCustomer } from "../lib/woocommerce";
import { useRouter } from "next/navigation";
import { RiShieldCheckFill } from "react-icons/ri";

interface ProductTableProps {
	onClose: () => void;
}

const ProductTable = ({ onClose }: ProductTableProps) => {
	const router = useRouter();
	const { email } = useToken();
	const { data: customer } = useCustomer("");
	const { items, updateItem, removeItem, emptyCart } = useCart();
	const [isPending, startTransition] = useTransition();
	const wc_customer_info = customer as Woo_Customer_Type | undefined;

	const handleCheckoutOpen = () => {
		onClose();
		if (wc_customer_info?.first_name) {
			startTransition(() => {
				router.push("/checkout");
			});
		} else {
			toast.warn("Please log in to proceed to checkout.");
			startTransition(() => {
				router.push("/user/login");
			});
		}
	};

	const totalAmount = items.reduce(
		(sum, item) => sum + item?.price * item?.quantity!,
		0,
	);

	return (
		<div className='w-full flex flex-col bg-[#0d0e12] max-h-[85vh]'>
			{/* Header */}
			<div className='flex items-center justify-between px-6 py-5 border-b border-neutral-800 shrink-0'>
				<div>
					<h2 className='text-sm font-black text-white uppercase tracking-widest font-mono'>
						Your Bag
					</h2>
					<p className='text-[10px] font-mono text-neutral-500 uppercase tracking-widest mt-0.5'>
						{items.length} {items.length === 1 ? "Product" : "Products"}
					</p>
				</div>
				<button
					onClick={onClose}
					className='p-2 text-neutral-500 hover:text-white hover:bg-neutral-800 transition-colors'
					aria-label='Close'
				>
					<FiX size={20} />
				</button>
			</div>

			{/* Items */}
			<div className='flex-1 overflow-y-auto px-6 py-4 space-y-4 min-h-0'>
				{items.length === 0 ? (
					<div className='flex flex-col items-center justify-center py-16 text-center'>
						<FiShoppingBag className='text-neutral-700 mb-4' size={36} />
						<h3 className='text-white font-black text-xs uppercase tracking-widest font-mono mb-1'>
							Your bag is empty
						</h3>
						<p className='text-neutral-500 text-[11px] font-mono mb-6'>
							Add some products to get started
						</p>
						<button
							onClick={onClose}
							className='text-[10px] font-black uppercase tracking-widest text-neutral-400 hover:text-white border border-neutral-700 px-4 py-2 transition-colors font-mono'
						>
							Continue Shopping
						</button>
					</div>
				) : (
					items.map((product: any) => (
						<div
							key={product.id}
							className='flex gap-4 pb-4 border-b border-neutral-800/60 last:border-0'
						>
							{/* Image */}
							<div className='w-20 h-20 bg-[#050608] border border-neutral-900 shrink-0 flex items-center justify-center p-2'>
								<Picture
									src={product.image}
									alt={product.name}
									className='w-full h-full object-contain'
								/>
							</div>

							{/* Info */}
							<div className='flex-1 flex flex-col justify-between min-w-0'>
								<div className='flex justify-between items-start gap-3'>
									<h3 className='text-[11px] font-black text-neutral-200 uppercase tracking-wider font-mono leading-snug line-clamp-2'>
										{product.name}
									</h3>
									<button
										onClick={() => removeItem(product.id)}
										className='text-neutral-600 hover:text-red-400 transition-colors shrink-0'
									>
										<FiTrash2 size={14} />
									</button>
								</div>

								<div className='flex items-center justify-between mt-3'>
									{/* Qty */}
									<div className='flex items-center border border-neutral-800 bg-[#050608]'>
										<button
											onClick={() =>
												updateItem(product.id, { quantity: product.quantity - 1 })
											}
											disabled={product.quantity <= 1}
											className='w-7 h-7 flex items-center justify-center text-neutral-500 hover:text-white hover:bg-neutral-800 transition-colors disabled:opacity-30'
										>
											<FiMinus size={10} />
										</button>
										<span className='w-7 text-center text-[11px] font-black text-white font-mono'>
											{product.quantity}
										</span>
										<button
											onClick={() =>
												updateItem(product.id, { quantity: product.quantity + 1 })
											}
											className='w-7 h-7 flex items-center justify-center text-neutral-500 hover:text-white hover:bg-neutral-800 transition-colors'
										>
											<FiPlus size={10} />
										</button>
									</div>

									<span className='text-white font-black text-sm font-mono'>
										<FormatMoney2 value={product.price * product.quantity} />
									</span>
								</div>
							</div>
						</div>
					))
				)}
			</div>

			{/* Footer */}
			{items.length > 0 && (
				<div className='border-t border-neutral-800 px-6 py-5 space-y-4 shrink-0 bg-[#080a0d]'>
					<div className='flex justify-between items-center text-xs font-mono text-neutral-400'>
						<span>Subtotal</span>
						<span>
							<FormatMoney2 value={totalAmount} />
						</span>
					</div>
					<div className='flex justify-between items-center border-t border-neutral-800 pt-3'>
						<span className='text-[10px] font-black uppercase tracking-widest text-neutral-400 font-mono'>
							Total Amount
						</span>
						<span className='text-xl font-black text-white font-mono'>
							<FormatMoney2 value={totalAmount} />
						</span>
					</div>

					<button
						onClick={handleCheckoutOpen}
						className='w-full flex items-center justify-center gap-2 py-3.5 bg-white text-black text-[11px] font-black uppercase tracking-widest hover:bg-neutral-200 transition-colors font-mono'
					>
						Proceed to Checkout <FiArrowRight size={13} />
					</button>

					<button
						onClick={emptyCart}
						className='w-full text-[10px] font-bold text-neutral-600 hover:text-red-400 transition-colors uppercase tracking-widest font-mono'
					>
						Clear Bag
					</button>

					<div className='flex items-center justify-center gap-2 text-[9px] font-mono text-neutral-700 uppercase tracking-widest'>
						<RiShieldCheckFill className='text-green-700' size={11} />
						<span>Secure &amp; encrypted</span>
					</div>
				</div>
			)}
		</div>
	);
};

export default ProductTable;
