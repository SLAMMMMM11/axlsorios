import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Cliente con service role: SOLO para código de servidor (Server Actions / Route Handlers).
// Salta RLS — se usa para crear pedidos y descontar stock. Nunca importar desde
// componentes de cliente ni exponer SUPABASE_SERVICE_ROLE_KEY con prefijo NEXT_PUBLIC_.
export function createAdminClient() {
	return createSupabaseClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.SUPABASE_SERVICE_ROLE_KEY!,
		{ auth: { persistSession: false } },
	);
}
