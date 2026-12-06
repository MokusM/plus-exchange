<script setup>
import { steps } from '~/constants/steps';
import { languages } from '~/constants/header';
import { useLanguage } from '~/composables/useLanguage';

const { app } = useRuntimeConfig();
const { language, localize } = useLanguage();
const text = localize(steps);
const codes = JSON.stringify(languages.map((item) => item.code));
const themeScript = "if (localStorage.getItem('plus-theme') === 'light') document.documentElement.classList.add('light')";
const languageScript = `(() => { const codes = ${codes}; let code = new URLSearchParams(location.search).get('lang'); try { if (!codes.includes(code)) code = localStorage.getItem('plus-language'); } catch {} if (!codes.includes(code) || code === codes[0]) return; const root = document.documentElement; root.lang = code; root.classList.add('language-pending'); setTimeout(() => root.classList.remove('language-pending'), 3000); })()`;

useHead({
	titleTemplate: (title) => (title && title !== 'PLUS' ? `PLUS — ${title}` : 'PLUS'),
	htmlAttrs: { lang: () => language.value.code },
	meta: [{ name: 'description', content: () => text.value.description }],
	link: [{ rel: 'icon', type: 'image/svg+xml', href: `${app.baseURL}favicon.svg` }],
	script: [
		{ innerHTML: themeScript, tagPosition: 'head' },
		{ innerHTML: languageScript, tagPosition: 'head' },
	],
});
</script>

<template>
	<div class="page">
		<AppHeader />
		<main class="page__content">
			<NuxtPage />
		</main>
		<AppFooter />
	</div>
</template>
