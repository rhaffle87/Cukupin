/**
 * Centralized site configuration, metadata, and routing constants.
 * Enhances codebase scalability and single-source-of-truth consistency.
 */

export const SITE_CONFIG = {
	name: 'Cukupin™',
	tagline: 'Buku kas digital tenang untuk UMKM & pribadi.',
	description: 'Aplikasi pencatatan keuangan UMKM (80%) dan kas pribadi (20%) dengan pendekatan Quiet Ledger — pisah modal usaha & prive, offline-ready (PWA), dan tanpa iklan.',
	url: 'https://cukupin-five.vercel.app',
	locale: 'id_ID',
	author: 'Cukupin™ Team',
	twitterHandle: '@cukupin',
	themeColor: '#F7F6F0',
	links: {
		dashboard: '/dashboard',
		transactions: '/transactions',
		reports: '/reports',
		goals: '/goals',
		wishlist: '/wishlist',
		login: '/auth/login',
		privacy: '/legal/privacy',
		terms: '/legal/terms'
	}
} as const;
export const STORAGE_KEYS = {
	COOKIE_CONSENT: 'cukupin-cookie-consent',
	OFFLINE_QUEUE: 'cukupin_offline_queue',
	ACTIVE_SCOPE: 'cukupin_active_scope',
	LOCAL_TRANSACTIONS: 'cukupin_local_transactions',
	LOCAL_GOALS: 'cukupin_local_goals',
	LOCAL_WISHLIST: 'cukupin_local_wishlist',
	LOCAL_BILLS: 'cukupin_local_bills',
	LOCAL_BUDGETS: 'cukupin_local_budgets'
} as const;
