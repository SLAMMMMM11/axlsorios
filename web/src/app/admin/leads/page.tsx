import { createClient } from "@/lib/supabase/server";
import { LeadsTable } from "@/components/admin/leads-table";
import type { Lead } from "@/lib/types";

export default async function LeadsPage() {
	const supabase = await createClient();
	const { data } = await supabase.from("leads").select("*").order("created_at", { ascending: false });

	return (
		<div className="p-4 sm:p-8">
			<h1 className="mb-6 font-display text-3xl font-bold text-ink">Leads</h1>
			<LeadsTable leads={(data ?? []) as Lead[]} />
		</div>
	);
}
