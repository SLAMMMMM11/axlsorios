import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Intercambia el `code` de Supabase por una sesión (Google OAuth, confirmación
// de correo y enlaces de reseteo de contraseña vuelven aquí).
export async function GET(request: NextRequest) {
	const { searchParams, origin } = new URL(request.url);
	const code = searchParams.get("code");
	const next = searchParams.get("next") ?? "/mi-cuenta";

	if (code) {
		const supabase = await createClient();
		const { error } = await supabase.auth.exchangeCodeForSession(code);
		if (!error) {
			return NextResponse.redirect(`${origin}${next}`);
		}
	}

	// Algo falló: de vuelta al ingreso con aviso.
	return NextResponse.redirect(`${origin}/ingresar?error=auth`);
}
