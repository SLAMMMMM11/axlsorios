import { PasswordForm } from "@/components/account/password-form";

export const metadata = { title: "Cambiar contraseña" };

export default function ClavePage() {
	return (
		<div className="max-w-md">
			<h2 className="mb-4 font-display text-xl font-bold text-ink">Contraseña</h2>
			<p className="mb-5 text-sm text-muted">
				Elige una nueva contraseña para tu cuenta (mínimo 6 caracteres).
			</p>
			<PasswordForm />
		</div>
	);
}
