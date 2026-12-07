<script setup>
import { steps } from '~/constants/steps';
import { useAppHead } from '~/composables/useAppHead';

const route = useRoute();

useAppHead((code) => steps[code].pageTitles[route.meta.titleKey]);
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
