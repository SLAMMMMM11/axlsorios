import Link from "next/link";
import type { Campaign } from "@/lib/types";

// Barra superior que conecta la tienda con la landing de campaña.
// Solo se muestra si hay una campaña activa en la BD (si no, no renderiza nada).
export function CampaignBanner({ campaign }: { campaign: Campaign | null }) {
	if (!campaign) return null;

	const percent = campaign.discount_percent ?? 20;

	return (
		<Link
			href="/campana"
			className="group block bg-dark px-4 py-2.5 text-center text-[13px] font-bold text-[#F4EDE7] transition-colors hover:bg-coral-dark"
		>
			🎁 <span className="text-gold">{campaign.name}</span> — {percent}% de descuento en
			regalos personalizados.{" "}
			<span className="underline decoration-gold underline-offset-2 group-hover:decoration-white">
				Ver oferta →
			</span>
		</Link>
	);
}
