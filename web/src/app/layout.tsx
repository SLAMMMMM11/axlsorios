import type { Metadata } from "next";
import { Playfair_Display, Nunito_Sans, JetBrains_Mono, Dancing_Script, Cinzel } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
	variable: "--font-playfair",
	subsets: ["latin"],
	weight: ["600", "700", "800"],
});

const nunitoSans = Nunito_Sans({
	variable: "--font-nunito-sans",
	subsets: ["latin"],
	weight: ["400", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
	variable: "--font-jetbrains-mono",
	subsets: ["latin"],
	weight: ["400"],
});

const dancingScript = Dancing_Script({
	variable: "--font-dancing",
	subsets: ["latin"],
	weight: ["600", "700"],
});

const cinzel = Cinzel({
	variable: "--font-cinzel",
	subsets: ["latin"],
	weight: ["600", "700"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://demo.axlsorios.workers.dev";

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: "Axlsorios — Souvenirs personalizados",
		template: "%s | Axlsorios",
	},
	description:
		"Tazas, cuadros y lapiceros personalizados con envío a todo el Perú. Regalos únicos y merchandising corporativo.",
	openGraph: {
		type: "website",
		siteName: "Axlsorios",
		locale: "es_PE",
		title: "Axlsorios — Souvenirs personalizados",
		description:
			"Tazas, cuadros y lapiceros personalizados con envío a todo el Perú.",
		images: [{ url: "/logo.png", width: 512, height: 512, alt: "Axlsorios" }],
	},
	twitter: {
		card: "summary",
	},
};

// Layout raíz mínimo: solo <html>/<body> y fuentes. Cada route group
// (tienda pública, landing de campaña) define su propio chrome.
export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="es-PE">
			<body
				className={`${playfair.variable} ${nunitoSans.variable} ${jetbrainsMono.variable} ${dancingScript.variable} ${cinzel.variable} antialiased`}
			>
				{children}
			</body>
		</html>
	);
}
