import type { MetadataRoute } from 'next';
export default function manifest(): MetadataRoute.Manifest {
	return {
		name: 'Cukupin™: Buku Kas UMKM & Keuangan Pribadi',
		short_name: 'Cukupin™',
		description: 'Catat omzet, HPP bahan baku, operasional UMKM, serta kas pribadi terpisah dalam satu buku kas tenang siap offline.',
		start_url: '/',
		display: 'standalone',
		background_color: '#FAF9F5',
		theme_color: '#FAF9F5',
		orientation: 'portrait-primary',
		icons: [{
			src: '/icon-192.png',
			sizes: '192x192',
			type: 'image/png',
			purpose: 'maskable'
		}, {
			src: '/icon.png',
			sizes: '512x512',
			type: 'image/png',
			purpose: 'maskable'
		}]
	};
}
