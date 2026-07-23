import { getActiveCampaign, getCategories, getProducts } from "@/lib/queries";
import { getCheckoutDefaults, getCurrentUser, getFavoriteIds } from "@/lib/account";
import { StoreProvider } from "@/components/store-provider";
import { CampaignBanner } from "@/components/campaign-banner";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";
import { CheckoutModal } from "@/components/checkout-modal";
import { WhatsAppButton } from "@/components/whatsapp-button";

// Layout de la tienda pública: provee el estado global del carrito y el chrome
// (header, footer, drawer, checkout). La landing de campaña NO usa este layout.
export default async function TiendaLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	const [categories, products, campaign, user, favoriteIds, checkoutDefaults] = await Promise.all([
		getCategories(),
		getProducts(),
		getActiveCampaign(),
		getCurrentUser(),
		getFavoriteIds(),
		getCheckoutDefaults(),
	]);

	return (
		<StoreProvider
			categories={categories}
			products={products}
			favoriteIds={favoriteIds}
			isLoggedIn={!!user}
			checkoutDefaults={checkoutDefaults}
		>
			<CampaignBanner campaign={campaign} />
			<Header />
			{children}
			<Footer />
			<CartDrawer />
			<CheckoutModal />
			<WhatsAppButton />
		</StoreProvider>
	);
}
