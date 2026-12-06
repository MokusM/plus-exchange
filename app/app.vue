<script setup>
import { useAppHead } from '~/composables/useAppHead';

useAppHead();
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
