"use client";
import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useCustomer, useOrders } from "../lib/woocommerce";
import {
	FiHome,
	FiShoppingBag,
	FiBox,
	FiUser,
	FiLogIn,
} from "react-icons/fi";

const AppMenu = () => {
	const pathname = usePathname();
	const router = useRouter();
	const { data: customer } = useCustomer("");
	const wc_customer_info = customer as Woo_Customer_Type | undefined;
	const firstName = wc_customer_info?.first_name;
	const [mounted, setMounted] = useState(false);
	useEffect(() => setMounted(true), []);
	const [currentPage] = useState(1);
	const itemsPerPage = 10;
	const isLoggedIn = !!firstName;

	const handleTabClick = (url: string, onClick?: () => void) => {
		if (onClick) {
			onClick();
		} else if (url) {
			router.push(url);
		}
	};

	const {
		data: ordersData,
	} = useOrders(undefined, currentPage, itemsPerPage);

	const totalOrderedItems = ordersData?.totalItems || 0;

	const mobileHeaderLinkUrl = [
		{
			id: "home",
			url: "/",
			link: "Home",
			icon: FiHome,
			onClick: () => handleTabClick("/"),
		},
		{
			id: "shop",
			url: totalOrderedItems > 0 ? "/user/my-orders" : "/category",
			link: totalOrderedItems > 0 ? "Orders" : "Shop",
			icon: totalOrderedItems > 0 ? FiBox : FiShoppingBag,
			onClick:
				totalOrderedItems > 0
					? () => handleTabClick("/user/my-orders")
					: () => handleTabClick("/category"),
		},
		{
			id: "account",
			url: isLoggedIn ? "#account" : "/user/login",
			link: isLoggedIn ? "Account" : "Login",
			icon: isLoggedIn ? FiUser : FiLogIn,
			onClick: isLoggedIn
				? () => handleTabClick("/user/dashboard")
				: () => handleTabClick("/user/login"),
		},
	];

	if (!mounted) return null;

	return (
		<nav className='slg:hidden fixed bottom-0 left-0 right-0 z-[100] bg-[#0d0e12] border-t border-neutral-800'>
			<div className='grid grid-cols-3 w-full'>
				{mobileHeaderLinkUrl.map((item) => {
					const Icon = item.icon;
					const isActive = pathname === item.url;
					return (
						<button
							key={item.id}
							onClick={item.onClick}
							className={`flex flex-col items-center justify-center gap-1 py-3 transition-colors ${
								isActive ? "text-white" : "text-neutral-500 hover:text-neutral-300"
							}`}
						>
							<Icon size={20} />
							<span className='text-[9px] font-black uppercase tracking-widest font-mono'>
								{item.link}
							</span>
						</button>
					);
				})}
			</div>
		</nav>
	);
};

export default AppMenu;
