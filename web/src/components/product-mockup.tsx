"use client";

import { useEffect, useRef } from "react";

export type MockupVariant = "mug" | "frame" | "pen";
export type CustomFont = "playfair" | "cinzel" | "dancing" | "sans";
export type CustomColor = "gold" | "dark" | "coral";

const FONT_MAP: Record<CustomFont, string> = {
	playfair: "var(--font-playfair), 'Playfair Display', Georgia, serif",
	cinzel: "var(--font-cinzel), 'Cinzel', 'Times New Roman', serif",
	dancing: "var(--font-dancing), 'Dancing Script', 'Brush Script MT', cursive",
	sans: "var(--font-nunito-sans), system-ui, sans-serif",
};

const COLOR_MAP: Record<CustomColor, string> = {
	gold: "#C9A96A",
	dark: "#241F23",
	coral: "#D9636B",
};

export function ProductMockup({
	variant,
	photoUrl,
	text,
	font = "playfair",
	color = "dark",
	className = "",
}: {
	variant: MockupVariant;
	photoUrl?: string | null;
	text?: string | null;
	font?: CustomFont;
	color?: CustomColor;
	className?: string;
}) {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const W = canvas.width;
		const H = canvas.height;

		const fontCss = FONT_MAP[font] || FONT_MAP.playfair;
		const colorHex = COLOR_MAP[color] || COLOR_MAP.dark;

		function roundRect(x: number, y: number, w: number, h: number, r: number) {
			ctx!.beginPath();
			ctx!.moveTo(x + r, y);
			ctx!.arcTo(x + w, y, x + w, y + h, r);
			ctx!.arcTo(x + w, y + h, x, y + h, r);
			ctx!.arcTo(x, y + h, x, y, r);
			ctx!.arcTo(x, y, x + w, y, r);
			ctx!.closePath();
		}

		function drawCover(img: HTMLImageElement, x: number, y: number, w: number, h: number) {
			const tr = w / h,
				ir = img.width / img.height;
			let sx = 0, sy = 0, sw = img.width, sh = img.height;
			if (ir > tr) {
				sw = img.height * tr;
				sx = (img.width - sw) / 2;
			} else {
				sh = img.width / tr;
				sy = (img.height - sh) / 2;
			}
			ctx!.drawImage(img, sx, sy, sw, sh, x, y, w, h);
		}

		function fitText(t: string, cx: number, cy: number, maxW: number, size: number) {
			ctx!.save();
			ctx!.fillStyle = colorHex;
			ctx!.textAlign = "center";
			ctx!.textBaseline = "middle";
			ctx!.font = `700 ${size}px ${fontCss}`;
			if (ctx!.measureText(t).width > maxW && t.includes(" ")) {
				const words = t.split(" ");
				let l1 = "", l2 = "";
				for (const w of words) {
					if (!l2 && ctx!.measureText((l1 + " " + w).trim()).width <= maxW) l1 = (l1 + " " + w).trim();
					else l2 = (l2 + " " + w).trim();
				}
				ctx!.fillText(l1, cx, cy - size * 0.6, maxW);
				ctx!.fillText(l2, cx, cy + size * 0.6, maxW);
			} else {
				ctx!.fillText(t, cx, cy, maxW);
			}
			ctx!.restore();
		}

		// ---------- TAZA ----------
		const mug = {
			bx: W * 0.24, by: H * 0.2, bw: W * 0.44, bh: H * 0.56,
			get px() { return this.bx + this.bw * 0.1; },
			get py() { return this.by + this.bh * 0.16; },
			get pw() { return this.bw * 0.8; },
			get ph() { return this.bh * 0.62; },
		};
		const THETA = 1.5;
		function mugShade() {
			const g = ctx!.createLinearGradient(mug.bx, 0, mug.bx + mug.bw, 0);
			g.addColorStop(0, "rgba(0,0,0,0.22)");
			g.addColorStop(0.18, "rgba(0,0,0,0.05)");
			g.addColorStop(0.5, "rgba(255,255,255,0.35)");
			g.addColorStop(0.82, "rgba(0,0,0,0.05)");
			g.addColorStop(1, "rgba(0,0,0,0.22)");
			return g;
		}
		function drawMugBase() {
			ctx!.clearRect(0, 0, W, H);
			ctx!.save();
			ctx!.fillStyle = "rgba(46,42,46,0.14)";
			ctx!.beginPath();
			ctx!.ellipse(mug.bx + mug.bw / 2, mug.by + mug.bh + 12, mug.bw * 0.5, 14, 0, 0, Math.PI * 2);
			ctx!.fill();
			ctx!.restore();
			ctx!.save();
			ctx!.lineWidth = 20;
			ctx!.strokeStyle = "#ececec";
			ctx!.beginPath();
			ctx!.ellipse(mug.bx + mug.bw + 6, mug.by + mug.bh * 0.42, 34, 40, 0, -Math.PI * 0.55, Math.PI * 0.55);
			ctx!.stroke();
			ctx!.lineWidth = 8;
			ctx!.strokeStyle = "#cfcfcf";
			ctx!.stroke();
			ctx!.restore();
			roundRect(mug.bx, mug.by, mug.bw, mug.bh, 18);
			ctx!.fillStyle = "#f4f4f4";
			ctx!.fill();
			roundRect(mug.bx, mug.by, mug.bw, mug.bh, 18);
			ctx!.fillStyle = mugShade();
			ctx!.fill();
			ctx!.save();
			ctx!.fillStyle = "#e4e4e4";
			ctx!.beginPath();
			ctx!.ellipse(mug.bx + mug.bw / 2, mug.by + 6, mug.bw / 2, 12, 0, 0, Math.PI * 2);
			ctx!.fill();
			ctx!.restore();
		}
		function drawMug(img: HTMLImageElement | null) {
			drawMugBase();
			if (img) {
				const tr = mug.pw / mug.ph, ir = img.width / img.height;
				let sx = 0, sy = 0, sw = img.width, sh = img.height;
				if (ir > tr) { sw = img.height * tr; sx = (img.width - sw) / 2; }
				else { sh = img.width / tr; sy = (img.height - sh) / 2; }
				ctx!.save();
				roundRect(mug.px, mug.py, mug.pw, mug.ph, 10);
				ctx!.clip();
				for (let i = 0; i < Math.ceil(mug.pw); i++) {
					const map = (u: number) => (Math.sin((u - 0.5) * THETA) / Math.sin(THETA / 2)) * 0.5 + 0.5;
					const s0 = map(i / mug.pw) * sw + sx;
					const s1 = map((i + 1) / mug.pw) * sw + sx;
					ctx!.drawImage(img, s0, sy, Math.max(0.5, s1 - s0), sh, mug.px + i, mug.py, 1.2, mug.ph);
				}
				ctx!.globalCompositeOperation = "multiply";
				roundRect(mug.px, mug.py, mug.pw, mug.ph, 10);
				ctx!.fillStyle = mugShade();
				ctx!.fill();
				ctx!.restore();
			}
			if (text?.trim()) fitText(text.trim(), mug.px + mug.pw / 2, mug.py + mug.ph + 26, mug.pw * 1.05, text.length > 22 ? 20 : 26);
		}

		// ---------- CUADRO ----------
		function drawFrame(img: HTMLImageElement | null) {
			ctx!.clearRect(0, 0, W, H);
			const fw = 380, fh = 470, fx = (W - fw) / 2, fy = (H - fh) / 2, bw = 26;
			ctx!.save();
			ctx!.fillStyle = "rgba(46,42,46,0.18)";
			ctx!.beginPath();
			ctx!.ellipse(W / 2, fy + fh + 10, fw * 0.44, 12, 0, 0, Math.PI * 2);
			ctx!.fill();
			ctx!.restore();
			const g = ctx!.createLinearGradient(fx, fy, fx + fw, fy + fh);
			g.addColorStop(0, "#7a5433");
			g.addColorStop(0.5, "#9a6a3e");
			g.addColorStop(1, "#5e3f26");
			roundRect(fx, fy, fw, fh, 8);
			ctx!.fillStyle = g;
			ctx!.fill();
			ctx!.fillStyle = "#faf8f5";
			ctx!.fillRect(fx + bw, fy + bw, fw - 2 * bw, fh - 2 * bw);
			const px = fx + bw + 16, py = fy + bw + 16, pw = fw - 2 * bw - 32, ph = (fh - 2 * bw - 32) * 0.74;
			if (img) {
				drawCover(img, px, py, pw, ph);
				ctx!.strokeStyle = "rgba(0,0,0,0.12)";
				ctx!.lineWidth = 1;
				ctx!.strokeRect(px, py, pw, ph);
			} else {
				ctx!.fillStyle = "#efeae3";
				ctx!.fillRect(px, py, pw, ph);
				ctx!.fillStyle = "#c9bfb4";
				ctx!.textAlign = "center";
				ctx!.font = "40px sans-serif";
				ctx!.fillText("🖼️", px + pw / 2, py + ph / 2 + 14);
			}
			if (text?.trim()) fitText(text.trim(), W / 2, py + ph + (fh - 2 * bw - 32) * 0.13 + 6, pw, 24);
		}

		// ---------- LAPICERO ----------
		function drawPen() {
			ctx!.clearRect(0, 0, W, H);
			const pw = 470, ph = 46, px = (W - pw) / 2, py = (H - ph) / 2;
			ctx!.save();
			ctx!.fillStyle = "rgba(46,42,46,0.16)";
			ctx!.beginPath();
			ctx!.ellipse(W / 2, py + ph + 16, pw * 0.46, 10, 0, 0, Math.PI * 2);
			ctx!.fill();
			ctx!.restore();
			// punta
			ctx!.fillStyle = "#c9a96a";
			ctx!.beginPath();
			ctx!.moveTo(px, py + ph / 2);
			ctx!.lineTo(px + 46, py + 4);
			ctx!.lineTo(px + 46, py + ph - 4);
			ctx!.closePath();
			ctx!.fill();
			// cuerpo metálico
			const g = ctx!.createLinearGradient(0, py, 0, py + ph);
			g.addColorStop(0, "#8a8f98");
			g.addColorStop(0.4, "#e9edf2");
			g.addColorStop(0.6, "#d7dbe0");
			g.addColorStop(1, "#6f747c");
			roundRect(px + 44, py, pw - 44, ph, ph / 2);
			ctx!.fillStyle = g;
			ctx!.fill();
			// anillo + clip
			ctx!.fillStyle = "#b8bcc2";
			ctx!.fillRect(px + 44, py, 10, ph);
			ctx!.fillStyle = "#9aa0a8";
			ctx!.fillRect(px + pw - 70, py + 6, 8, ph - 12);
			ctx!.beginPath();
			ctx!.moveTo(px + pw - 70, py + 8);
			ctx!.lineTo(px + pw - 36, py - 8);
			ctx!.lineTo(px + pw - 30, py - 4);
			ctx!.lineTo(px + pw - 64, py + 14);
			ctx!.fillStyle = "#9aa0a8";
			ctx!.fill();
			// grabado
			const t = (text || "").trim();
			if (t) {
				ctx!.save();
				ctx!.fillStyle = "#4a4f57";
				ctx!.textAlign = "center";
				ctx!.textBaseline = "middle";
				ctx!.font = `700 ${t.length > 20 ? 15 : 18}px Georgia, serif`;
				ctx!.fillText(t, px + 44 + (pw - 44) / 2 - 14, py + ph / 2, pw - 130);
				ctx!.restore();
			} else {
				ctx!.save();
				ctx!.fillStyle = "#9aa0a8";
				ctx!.textAlign = "center";
				ctx!.font = "italic 14px sans-serif";
				ctx!.fillText("tu nombre o frase grabada", px + 44 + (pw - 44) / 2 - 14, py + ph / 2);
				ctx!.restore();
			}
			ctx!.fillStyle = "#241f23";
			ctx!.textAlign = "center";
			ctx!.font = "600 13px sans-serif";
			ctx!.fillText("Grabado láser", W / 2, py + ph + 40);
		}

		function render(img: HTMLImageElement | null) {
			if (variant === "mug") drawMug(img);
			else if (variant === "frame") drawFrame(img);
			else drawPen();
		}

		if (photoUrl && variant !== "pen") {
			const img = new Image();
			img.crossOrigin = "anonymous";
			img.onload = () => render(img);
			img.onerror = () => render(null);
			img.src = photoUrl;
		} else {
			render(null);
		}
	}, [variant, photoUrl, text, font, color]);

	return (
		<canvas
			ref={canvasRef}
			width={640}
			height={560}
			className={`h-full w-full ${className}`}
			aria-label="Vista previa de tu producto personalizado"
		/>
	);
}
