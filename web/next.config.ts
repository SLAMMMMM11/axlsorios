import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	experimental: {
		// Las fotos de personalización llegan por Server Action; el límite por
		// defecto es 1MB. Lo subimos para aceptar imágenes de hasta ~5MB.
		serverActions: {
			bodySizeLimit: "8mb",
		},
	},
};

export default nextConfig;

// Enable calling `getCloudflareContext()` in `next dev`.
// See https://opennext.js.org/cloudflare/bindings#local-access-to-bindings.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
