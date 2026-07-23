// Tipos de dominio — reflejan el esquema en supabase/migrations/.

export type CategorySlug = "tazas" | "cuadros" | "lapiceros" | "corporativo";

export type Category = {
	id: string;
	slug: CategorySlug;
	name: string;
	emoji: string;
	tint_color: string;
	position: number;
};

export type Product = {
	id: string;
	category_id: string;
	slug: string;
	name: string;
	description: string;
	price: number; // en soles (S/)
	tag: string | null; // "Personalizable" | "Set x2" | "Nuevo" | "Eco" | "Mayoreo"
	stock: number;
	active: boolean;
	featured: boolean;
	customizable: boolean; // permite subir foto + dedicatoria
	image_url: string | null; // null => placeholder con emoji de la categoría
	created_at: string;
};

export type DeliveryType = "lima" | "provincia" | "recojo";
export type PaymentMethod = "yape" | "tarjeta" | "contraentrega";
export type OrderStatus = "pendiente" | "enviado" | "entregado" | "cancelado";

export type Order = {
	id: string;
	order_number: string; // AXL-####
	user_id: string | null; // null = pedido de invitado; si no, dueño de la cuenta
	customer_name: string;
	phone: string;
	delivery_type: DeliveryType;
	address: string | null; // null cuando delivery_type = "recojo"
	payment_method: PaymentMethod;
	status: OrderStatus;
	subtotal: number;
	discount: number;
	discount_code: string | null;
	shipping: number;
	total: number;
	created_at: string;
};

export type OrderItem = {
	id: string;
	order_id: string;
	product_id: string;
	product_name: string; // snapshot al momento de la compra
	unit_price: number;
	qty: number;
	line_total: number;
	custom_text: string | null;
	custom_image_url: string | null;
};

export type Lead = {
	id: string;
	name: string;
	whatsapp: string;
	campaign_slug: string | null;
	created_at: string;
};

export type Profile = {
	user_id: string;
	full_name: string;
	phone: string;
	created_at: string;
};

export type Address = {
	id: string;
	user_id: string;
	label: string;
	recipient_name: string;
	phone: string;
	delivery_type: DeliveryType;
	address: string;
	is_default: boolean;
	created_at: string;
};

export type Favorite = {
	user_id: string;
	product_id: string;
	created_at: string;
};

export type Campaign = {
	id: string;
	slug: string;
	name: string;
	discount_code: string | null;
	discount_percent: number;
	ends_at: string; // fecha real de fin — el countdown de la landing se calcula de aquí
	active: boolean;
};

export const SHIPPING_COST: Record<DeliveryType, number> = {
	lima: 10,
	provincia: 15,
	recojo: 0,
};

export function formatPEN(n: number): string {
	return `S/ ${n.toFixed(2)}`;
}
