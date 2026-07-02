import AppLayout from "@src/components/AppLayout";
import AppMenu from "@src/components/Navbars/AppMenu";
import ShoopingCartReview from "@src/components/PageFragments/ShoopingCartReview";
import DiscountCode from "./_components/DiscountCode";

const Page = () => {
	return (
		<AppLayout>
			<main className='w-full px-4 sm:px-6 lg:px-10 max-w-screen-xl mx-auto mt-36 slg:mt-44 mb-20'>
				<div className='mb-6 pb-4 border-b border-neutral-800'>
					<h1 className='text-sm font-black tracking-[0.25em] text-white uppercase font-mono'>
						CART
					</h1>
				</div>
				<div className='flex flex-col xl:flex-row gap-6'>
					<div className='flex-1 min-w-0'>
						<ShoopingCartReview />
					</div>
					<div className='xl:w-80 shrink-0'>
						<DiscountCode />
					</div>
				</div>
			</main>
			<AppMenu />
		</AppLayout>
	);
};

export default Page;
