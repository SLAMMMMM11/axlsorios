import { Hero } from "@/components/hero";
import { Storefront } from "@/components/storefront";
import { Nosotros } from "@/components/nosotros";

export default function Home() {
	return (
		<main>
			<Hero />
			<Storefront />
			<Nosotros />
		</main>
	);
}
