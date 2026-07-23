import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

// NOTA: Next 16 muestra un warning sugiriendo renombrar a "proxy.ts".
// NO lo hagas: la convención "proxy" usa el runtime Node.js, que OpenNext/Cloudflare
// aún no soporta (rompe el build con "Node.js middleware is not currently supported").
// "middleware.ts" usa Edge runtime, que sí funciona en Workers. El warning es inofensivo.
export async function middleware(request: NextRequest) {
	return await updateSession(request);
}

export const config = {
	matcher: ["/admin/:path*", "/mi-cuenta/:path*"],
};
