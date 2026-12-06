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
			title: 'PLUS',
			meta: [
				{ name: 'format-detection', content: 'telephone=no' },
				{ name: 'robots', content: 'noindex, nofollow' },
				{ property: 'og:type', content: 'website' },
				{ property: 'og:title', content: 'PLUS — обмін криптовалют' },
				{ property: 'og:description', content: 'PLUS — обмін криптовалют без реєстрації за фіксованим курсом. Демонстраційна версія інтерфейсу.' },
				{ property: 'og:url', content: 'https://mokusm.github.io/plus-exchange/' },
				{ property: 'og:image', content: 'https://mokusm.github.io/plus-exchange/og.jpg' },
				{ property: 'og:image:width', content: '1200' },
				{ property: 'og:image:height', content: '630' },
				{ name: 'twitter:card', content: 'summary_large_image' },
			],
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
