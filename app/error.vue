<script setup>
import { computed } from 'vue';
import { errorPage } from '~/constants/error-page';
import { useAppHead } from '~/composables/useAppHead';
import { useLanguage } from '~/composables/useLanguage';

const props = defineProps({
	error: { type: Object, required: true },
});

const texts = useLanguage().localize(errorPage);
const code = computed(() => Number(props.error.statusCode) || 500);
const content = computed(() => (code.value === 404 ? texts.value.notFound : texts.value.failed));

useAppHead((language) => (code.value === 404 ? errorPage[language].notFound.title : errorPage[language].failed.title));

const goHome = () => clearError({ redirect: '/' });
</script>

<template>
	<div class="page">
		<AppHeader />
		<main class="page__content">
			<section class="error-page">
				<div class="wrapper">
					<div class="error-page__code" aria-hidden="true">{{ code }}</div>
					<h1 class="step-title step-title--large">{{ content.title }}</h1>
					<p class="error-page__text">{{ content.text }}</p>
					<NuxtLink to="/" class="button button--yellow error-page__button" @click.prevent="goHome">{{ texts.home }}</NuxtLink>
				</div>
			</section>
		</main>
		<AppFooter />
	</div>
</template>

<style scoped lang="scss">
.error-page {
	padding-top: 39px;
	padding-bottom: 120px;

	@include media($breakpoint-mobile) {
		padding-top: 7px;
		padding-bottom: 60px;
	}

	&__code {
		margin-bottom: 20px;
		padding: 15px 0;
		font-weight: 700;

		@include font(200px, 200px, $color-title);

		@include media($breakpoint-mobile) {
			font-size: 120px;
			line-height: 120px;
		}
	}

	&__text {
		max-width: 600px;
		padding: 15px 0 47px;
		font-weight: 500;

		@include font(14px, 20px, $color-white);
	}

	&__button {
		width: 265px;

		@include media($breakpoint-mobile) {
			width: 100%;
		}
	}
}
</style>
