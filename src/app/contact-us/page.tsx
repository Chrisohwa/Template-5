import AppLayout from "@src/components/AppLayout";
import ContactCards from "./_components/ContactCards";
import AppMenu from "@src/components/Navbars/AppMenu";
import { FiClock, FiZap } from "react-icons/fi";

const businessHours = [
  { day: "Monday – Friday", hours: "8:00 AM – 6:00 PM" },
  { day: "Saturday", hours: "10:00 AM – 4:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

const page = () => {
	return (
		<AppLayout>
			<main className="bg-[#0D0E15] min-h-screen">
				{/* Hero */}
				<section className="bg-[#12131A] border-b border-[#2B2F40] pt-36 slg:pt-44 pb-16 px-4 sm:px-6 lg:px-10">
					<div className="max-w-screen-xl mx-auto">
						<p className="text-[10px] font-black tracking-[0.35em] uppercase font-mono text-[#00B8FF] mb-3">REACH OUT</p>
						<h1 className="text-3xl sm:text-4xl font-black tracking-[0.1em] text-white uppercase font-mono leading-tight mb-4">
							CONTACT_US
						</h1>
						<p className="text-sm text-[#8F95B2] font-mono max-w-lg leading-relaxed">
							Have a question, need support, or want to place a bulk order? We're here to help.
						</p>
					</div>
				</section>

				{/* Contact cards */}
				<section className="px-4 sm:px-6 lg:px-10 py-14">
					<div className="max-w-screen-xl mx-auto">
						<ContactCards />
					</div>
				</section>

				{/* Business hours */}
				<section className="px-4 sm:px-6 lg:px-10 pb-14">
					<div className="max-w-screen-xl mx-auto">
						<div className="bg-[#161925] border border-[#2B2F40] rounded-2xl p-8">
							<div className="flex items-center gap-3 mb-6">
								<FiClock className="text-[#00B8FF]" size={18} />
								<h2 className="text-[11px] font-black tracking-[0.3em] uppercase font-mono text-white">BUSINESS_HOURS</h2>
							</div>
							<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
								{businessHours.map((item) => (
									<div key={item.day} className="text-center border border-[#2B2F40] rounded-xl p-4">
										<p className="text-[10px] font-black tracking-widest uppercase font-mono text-[#8F95B2] mb-2">{item.day}</p>
										<p className="text-sm font-bold font-mono text-white">{item.hours}</p>
									</div>
								))}
							</div>
						</div>
					</div>
				</section>

				{/* Response time strip */}
				<section className="bg-[#12131A] border-t border-[#2B2F40] px-4 sm:px-6 lg:px-10 py-8">
					<div className="max-w-screen-xl mx-auto flex items-center justify-center gap-3">
						<FiZap className="text-[#00B8FF]" size={16} />
						<p className="text-[11px] font-black tracking-[0.25em] uppercase font-mono text-[#8F95B2]">
							Average response time: <span className="text-white">under 2 hours</span>
						</p>
					</div>
				</section>
			</main>
			<AppMenu />
		</AppLayout>
	);
};

export default page;
