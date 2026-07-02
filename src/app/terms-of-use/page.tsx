"use client";
import React, { useEffect, useState } from "react";
import AppLayout from "@src/components/AppLayout";
import { useSearchParams } from "next/navigation";
import { CompanyName } from "@constants";
import RefundPolicy from "./_components/RefundPolicy";
import DeliveryReturn from "./_components/DeliveryReturn";
import AppMenu from "@src/components/Navbars/AppMenu";
import {
	FiFileText,
	FiShield,
	FiTruck,
	FiRefreshCw,
} from "react-icons/fi";

const tabs = [
	{ key: "termsOfUse", label: "Terms of Use", icon: FiFileText },
	{ key: "privacyPolicy", label: "Privacy Policy", icon: FiShield },
	{ key: "deliveryReturn", label: "Delivery & Return", icon: FiTruck },
	{ key: "refundPolicy", label: "Refund Policy", icon: FiRefreshCw },
];

const Page = () => {
	const searchParams = useSearchParams().toString();
	const search = searchParams.replace(/=$/, "");
	const [activeTab, setActiveTab] = useState<string>("termsOfUse");

	useEffect(() => {
		if (search === "terms-of-use") setActiveTab("termsOfUse");
		else if (search === "privacy-policy") setActiveTab("privacyPolicy");
		else if (search === "delivery-return") setActiveTab("deliveryReturn");
		else if (search === "refund-policy") setActiveTab("refundPolicy");
	}, [search]);

	return (
		<AppLayout>
			<main className='bg-[#080a0d] min-h-screen text-white mt-24 slg:mt-32 pb-24'>

				{/* Dark Hero Banner */}
				<div className='bg-gradient-to-b from-[#0d1117] to-[#080a0d] border-b border-white/5 px-4 py-14 text-center'>
					<span className='text-[10px] font-black tracking-[0.4em] text-neutral-500 uppercase font-mono block mb-3'>
						Legal
					</span>
					<h1 className='text-3xl md:text-4xl font-black uppercase tracking-tight text-white'>
						Our Policies
					</h1>
					<p className='mt-3 text-xs text-neutral-500 max-w-md mx-auto leading-relaxed font-mono'>
						Your privacy matters. We respect and protect any information we
						collect across our platform.
					</p>
				</div>

				{/* Mobile: horizontal scrollable pills */}
				<div className='md:hidden overflow-x-auto px-4 py-4 border-b border-white/5'>
					<div className='flex gap-2 w-max'>
						{tabs.map((tab) => {
							const Icon = tab.icon;
							return (
								<button
									key={tab.key}
									onClick={() => setActiveTab(tab.key)}
									className={`flex items-center gap-1.5 whitespace-nowrap text-[10px] font-black uppercase tracking-widest px-4 py-2 border transition-colors ${
										activeTab === tab.key
											? "bg-white text-black border-white"
											: "bg-transparent text-neutral-500 border-neutral-800 hover:text-neutral-300"
									}`}
								>
									<Icon size={12} />
									{tab.label}
								</button>
							);
						})}
					</div>
				</div>

				{/* Desktop: sidebar + content */}
				<div className='max-w-6xl mx-auto px-4 py-10 flex gap-10'>

					{/* Sticky sidebar — desktop only */}
					<aside className='hidden md:flex flex-col gap-1 w-56 shrink-0 sticky top-28 self-start'>
						{tabs.map((tab) => {
							const Icon = tab.icon;
							return (
								<button
									key={tab.key}
									onClick={() => setActiveTab(tab.key)}
									className={`flex items-center gap-3 text-left px-4 py-3 border transition-colors ${
										activeTab === tab.key
											? "bg-white text-black border-white"
											: "bg-transparent text-neutral-500 border-neutral-800 hover:text-neutral-300 hover:border-neutral-600"
									}`}
								>
									<Icon size={14} className='shrink-0' />
									<span className='text-[11px] font-black uppercase tracking-widest'>
										{tab.label}
									</span>
								</button>
							);
						})}
					</aside>

					{/* Content */}
					<div className='flex-1 min-w-0'>
						{activeTab === "termsOfUse" && (
							<div className='space-y-8 text-neutral-400 text-sm leading-relaxed'>
								<div>
									<h2 className='text-lg font-black uppercase tracking-tight text-white mb-3'>
										Terms of Service & Procurement Agreement
									</h2>
									<p className='text-xs leading-[1.8]'>
										By accessing the {CompanyName} platform and initiating a procurement
										request, you agree to be bound by the following operational
										terms and conditions:
									</p>
								</div>

								<ol className='space-y-6 list-none'>
									{[
										{
											n: "01",
											title: "Phased Payment Structure",
											body: `${CompanyName} operates on a two-phase payment model. Phase 1 (Procurement): Covers the cost of goods and must be verified before items are purchased from international vendors. Phase 2 (Logistics): Covers international freight and customs clearing, payable upon the cargo's arrival at our Lagos warehouse.`,
										},
										{
											n: "02",
											title: "Verification of Manual Transfers",
											body: "For all bank transfers, customers are required to upload a valid transaction receipt and provide a Session ID/Reference via the platform. Procurement will only commence once our accounts department has successfully reconciled the funds.",
										},
										{
											n: "03",
											title: "Logistics & Timelines",
											body: "While we strive for precision, all delivery timelines (Air: 7–14 days; Sea: 45–60 days) are estimates. We are not liable for delays caused by international carrier schedules, weather conditions, or Nigerian Customs Service inspections.",
										},
										{
											n: "04",
											title: "Exchange Rate Fluctuations",
											body: "Prices for international procurement are subject to global market volatility. We reserve the right to adjust invoices if there is a significant shift in the exchange rate between the time of order placement and the time of actual procurement.",
										},
										{
											n: "05",
											title: "Customs & Prohibited Items",
											body: "Customers are responsible for ensuring that their requested items are not on the Nigerian Customs Service prohibition list. We reserve the right to cancel procurement for items deemed illegal or restricted.",
										},
										{
											n: "06",
											title: "Storage & Demurrage",
											body: "Once cargo arrives in Lagos and the shipping invoice is issued, customers have 7 business days to complete payment and pick up items. Beyond this period, a daily storage fee (demurrage) may be applied.",
										},
										{
											n: "07",
											title: "Cancellation & Refunds",
											body: "Once procurement has been finalized with an international vendor, the Phase 1 payment becomes non-refundable. Refunds are only applicable if the vendor fails to fulfill the order or if the item is out of stock.",
										},
									].map((item) => (
										<li key={item.n} className='border-b border-neutral-800/60 pb-6 last:border-0'>
											<span className='text-[10px] font-black tracking-[0.3em] text-neutral-600 uppercase font-mono block mb-1'>
												{item.n}. {item.title}
											</span>
											<p className='text-xs leading-[1.8]'>{item.body}</p>
										</li>
									))}
								</ol>

								<div className='bg-[#0d0e12] border border-neutral-800 p-6'>
									<span className='text-[10px] font-black tracking-[0.3em] text-neutral-500 uppercase font-mono block mb-2'>
										Limitation of Liability
									</span>
									<p className='text-xs leading-[1.8] italic'>
										{CompanyName} acts as a procurement and logistics facilitator. We are
										not the manufacturers of the goods purchased. Any product
										warranty claims must be directed to the original manufacturer,
										though we will provide reasonable assistance in facilitating
										such claims.
									</p>
								</div>
							</div>
						)}

						{activeTab === "privacyPolicy" && (
							<div className='space-y-10 text-neutral-400 text-sm leading-relaxed'>
								<div>
									<h2 className='text-lg font-black uppercase tracking-tight text-white mb-3'>
										Data Intelligence & Collection
									</h2>
									<p className='text-xs leading-[1.8]'>
										{CompanyName} collects personal information to provide a secure,
										seamless international procurement and logistics experience. We
										act as a data controller under the Nigeria Data Protection
										Regulation (NDPR). By using our services, you entrust us with:
									</p>
									<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6'>
										{[
											{
												title: "Logistics Data",
												body: "Delivery addresses, geolocation data, and recipient contact details to facilitate international shipping and last-mile delivery.",
											},
											{
												title: "Financial Records",
												body: "Transaction references, payment receipts, and bank account details for automated reconciliation and withdrawal processing.",
											},
										].map((card) => (
											<div key={card.title} className='bg-[#0d0e12] border border-neutral-800 p-5'>
												<span className='text-[10px] font-black tracking-[0.3em] text-neutral-400 uppercase font-mono block mb-2'>
													{card.title}
												</span>
												<p className='text-xs leading-relaxed'>{card.body}</p>
											</div>
										))}
									</div>
								</div>

								<div className='border-t border-neutral-800/60 pt-8'>
									<h3 className='text-sm font-black uppercase tracking-widest text-white mb-3'>
										Strategic Use of Information
									</h3>
									<ul className='space-y-3 text-xs'>
										{[
											{ label: "Procurement Fulfillment", body: "Sharing necessary data with international vendors and clearing agents to secure your goods." },
											{ label: "Fraud Mitigation", body: "Running AML checks and identity cross-referencing to protect our ecosystem." },
											{ label: "Operational Updates", body: "Sending real-time tracking milestones via SMS, Email, or WhatsApp." },
										].map((item) => (
											<li key={item.label} className='flex items-start gap-3'>
												<div className='mt-1.5 size-1.5 bg-neutral-500 shrink-0' />
												<span>
													<strong className='text-neutral-300'>{item.label}:</strong>{" "}
													{item.body}
												</span>
											</li>
										))}
									</ul>
								</div>

								<div className='bg-[#0d1117] border border-neutral-700 p-8 relative overflow-hidden'>
									<div className='absolute top-4 right-6 text-4xl font-black text-white/5 select-none'>SECURE</div>
									<h3 className='text-sm font-black uppercase tracking-widest text-white mb-3 relative z-10'>
										Data Security & Encryption
									</h3>
									<p className='text-xs leading-[1.8] text-neutral-400 relative z-10'>
										{CompanyName} employs bank-grade AES-256 encryption to protect your
										sensitive identifiers. Your data is stored in secure, siloed
										environments and is never sold to third-party advertisers.
									</p>
									<div className='mt-5 flex flex-wrap gap-2 relative z-10'>
										{["SSL Secured", "NDPR Compliant", "Encrypted Storage"].map((badge) => (
											<span key={badge} className='px-3 py-1 border border-white/20 text-[10px] font-black uppercase tracking-widest text-neutral-400'>
												{badge}
											</span>
										))}
									</div>
								</div>

								<div className='border-t border-neutral-800/60 pt-8'>
									<h3 className='text-sm font-black uppercase tracking-widest text-white mb-3'>
										Your Privacy Rights
									</h3>
									<p className='text-xs leading-[1.8]'>
										You have the right to access, rectify, or request the deletion
										of your personal data. To exercise these rights or to opt-out
										of non-essential communications, please contact our Data
										Protection Officer at{" "}
										<a href='mailto:privacy@nestora.com' className='text-blue-400 hover:underline'>
											privacy@nestora.com
										</a>
										.
									</p>
								</div>
							</div>
						)}

						{activeTab === "deliveryReturn" && <DeliveryReturn />}
						{activeTab === "refundPolicy" && <RefundPolicy />}
					</div>
				</div>
			</main>
			<AppMenu />
		</AppLayout>
	);
};

export default Page;
