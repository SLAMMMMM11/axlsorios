import { getAddresses } from "@/lib/account";
import { AddressesManager } from "@/components/account/addresses-manager";

export const metadata = { title: "Mis direcciones" };

export default async function DireccionesPage() {
	const addresses = await getAddresses();
	return (
		<div>
			<h2 className="mb-4 font-display text-xl font-bold text-ink">Direcciones guardadas</h2>
			<p className="mb-5 text-sm text-muted">
				Guarda tus direcciones para completar el checkout más rápido.
			</p>
			<AddressesManager addresses={addresses} />
		</div>
	);
}
