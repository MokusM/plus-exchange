export default defineNuxtConfig({
	compatibilityDate: '2026-11-28',
	modules: ['@vueuse/nuxt'],
	css: ['~/assets/scss/main.scss'],
	experimental: {
		defaults: {
			nuxtLink: {
				prefetchOn: { visibility: false, interaction: true },
			},
		},
	},
	devtools: { enabled: false },
	telemetry: false,
	app: {
		baseURL: '/',
		head: {
			htmlAttrs: { lang: 'uk' },
			title: 'Головна',
			meta: [{ name: 'format-detection', content: 'telephone=no' }],
		},
	},
	vite: {
		css: {
			preprocessorOptions: {
				scss: {
					additionalData: '@use "~/assets/scss/helpers.scss" as *;\n',
				},
			},
		},
	},
	$production: {
		app: {
			baseURL: process.env.NUXT_APP_BASE_URL || '/plus-exchange/',
		},
	},
});
