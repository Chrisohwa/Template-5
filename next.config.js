/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "**",
			},
		],
		unoptimized: true,
	},
	turbopack: {},
	serverExternalPackages: ["pg", "pg-native", "bcryptjs", "jsonwebtoken"],
};

export default nextConfig;
