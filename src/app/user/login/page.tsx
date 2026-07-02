import { SEODATA } from "@constants/seoContants";
import AppLayout from "@src/components/AppLayout";
import LoginForm from "@src/components/Form/LoginForm";
import AppMenu from "@src/components/Navbars/AppMenu";
import { Metadata } from "next";
import React from "react";

const { description, title, ogImage, keywords } = SEODATA.login;
export const metadata: Metadata = {
	title: title,
	description: description,
	keywords: keywords,
	icons: ogImage,
	openGraph: {
		images: [
			{
				url: ogImage ?? "",
			},
		],
	},
};

const page = () => {
	return (
		<AppLayout>
			<main className='min-h-screen flex items-center justify-center px-4 bg-[#0d0e12] pt-[60px]'>
				<LoginForm />
			</main>
			<AppMenu />
		</AppLayout>
	);
};

export default page;
