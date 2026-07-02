import { ReactNode } from "react";
import Header from "./Navbars/Header";
import Footer from "./Footers/Footer";

interface AppLayoutProps {
	children: ReactNode;
	className?: string;
}

const AppLayout = ({ children, className }: AppLayoutProps) => {
	return (
		<main className={`relative bg-black`}>
			<Header />
			<div className={`min-h-screen bg-black ${className}`}>{children}</div>
			<Footer />
		</main>
	);
};

export default AppLayout;
