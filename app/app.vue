<script setup>
import { steps } from '~/constants/steps';
import { useLanguage } from '~/composables/useLanguage';

const { app } = useRuntimeConfig();
const { language, localize } = useLanguage();
const text = localize(steps);

useHead({
	titleTemplate: (title) => (title && title !== 'PLUS' ? `PLUS — ${title}` : 'PLUS'),
	htmlAttrs: { lang: () => language.value.code },
	meta: [{ name: 'description', content: () => text.value.description }],
	link: [{ rel: 'icon', type: 'image/svg+xml', href: `${app.baseURL}favicon.svg` }],
	script: [{ innerHTML: "if (localStorage.getItem('plus-theme') === 'light') document.documentElement.classList.add('light')", tagPosition: 'head' }],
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
