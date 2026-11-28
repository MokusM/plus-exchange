<script setup>
const { app } = useRuntimeConfig();

useHead({
	meta: [{ name: 'description', content: 'PLUS — обмін криптовалют без реєстрації за фіксованим курсом. Демонстраційна версія інтерфейсу.' }],
	link: [{ rel: 'icon', type: 'image/svg+xml', href: `${app.baseURL}favicon.svg` }],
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
