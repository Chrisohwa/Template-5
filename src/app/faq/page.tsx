import AppLayout from "@src/components/AppLayout";
import AppMenu from "@src/components/Navbars/AppMenu";
import FaqAccordion from "@src/components/Reusables/Accordion/FaqAccordion";

const page = () => {
	return (
		<AppLayout>
			<main className='bg-[#0d0e12] mx-auto w-full mt-32 md:mt-36 min-h-screen px-4 sm:px-6 lg:px-10 max-w-screen-xl pb-16 pt-[50px]'>
				<div className='flex justify-between items-end mb-10 pb-4 border-b border-neutral-800/60'>
					<h1 className='text-sm font-black tracking-[0.25em] text-white uppercase font-mono'>FAQ</h1>
					<span className='text-[10px] font-bold tracking-widest text-neutral-500 uppercase font-mono'>9 questions</span>
				</div>
				<FaqAccordion />
			</main>
			<AppMenu />
		</AppLayout>
	);
};

export default page;
