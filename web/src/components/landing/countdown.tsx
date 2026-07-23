"use client";

import { useEffect, useState } from "react";

// Countdown en vivo hacia la fecha de fin de campaña (campaigns.ends_at desde la BD).
export function Countdown({ endsAt }: { endsAt: string }) {
	const target = new Date(endsAt).getTime();
	const [now, setNow] = useState<number | null>(null);

	useEffect(() => {
		setNow(Date.now());
		const t = setInterval(() => setNow(Date.now()), 1000);
		return () => clearInterval(t);
	}, []);

	// Evita mismatch de hidratación: hasta montar, muestra ceros.
	const diff = now === null ? 0 : Math.max(0, target - now);
	const s = Math.floor(diff / 1000);
	const units = [
		{ label: "Días", value: Math.floor(s / 86400) },
		{ label: "Horas", value: Math.floor((s % 86400) / 3600) },
		{ label: "Min", value: Math.floor((s % 3600) / 60) },
		{ label: "Seg", value: s % 60 },
	];

	return (
		<div className="mb-9 flex flex-wrap justify-center gap-3.5">
			{units.map((u) => (
				<div
					key={u.label}
					className="min-w-20 rounded-2xl bg-dark-deep px-5 py-4 text-white"
				>
					<div className="font-display text-3xl font-bold tabular-nums">
						{String(u.value).padStart(2, "0")}
					</div>
					<div className="text-[11px] font-bold uppercase tracking-wide text-[#C9C1BB]">
						{u.label}
					</div>
				</div>
			))}
		</div>
	);
}
