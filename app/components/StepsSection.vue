<script setup>
import { ref } from 'vue';
import { steps as stepsTexts } from '~/constants/steps';
import { useLanguage } from '~/composables/useLanguage';
import { useParallax } from '~/composables/useParallax';

defineProps({
	active: { type: Number, required: true },
	crumbs: { type: Array, required: true },
});

const steps = useLanguage().localize(stepsTexts);
const title = ref(null);

useParallax(() => [[title.value, 105]]);
</script>

<template>
	<section class="steps-section">
		<div class="wrapper">
			<ul class="breadcrumbs">
				<li v-for="(crumb, index) in crumbs" :key="`breadcrumbs-item-${index}`" class="breadcrumbs__item">
					<NuxtLink v-if="crumb.to" :to="crumb.to" class="breadcrumbs__link">{{ crumb.title }}</NuxtLink>
					<template v-else>{{ crumb.title }}</template>
				</li>
			</ul>
			<h1 ref="title" class="steps-section__title"><span class="hide-mobile">{{ steps.title }}</span><span class="show-mobile">{{ steps.titleMobile }}</span></h1>
			<div class="steps-section__body">
				<div class="steps-section__main">
					<slot />
				</div>
				<div class="steps-section__aside">
					<ul class="steps-list">
						<li
							v-for="(step, index) in steps.list"
							:key="`steps-list-item-${index}`"
							class="steps-list__item"
							:class="{ 'steps-list__item--active': index === active }"
						>
							<NuxtLink v-if="step.to" :to="step.to" class="steps-list__link">
								<span class="steps-list__number">{{ index + 1 }}.</span> {{ step.title }}
							</NuxtLink>
							<span v-else class="steps-list__link">
								<span class="steps-list__number">{{ index + 1 }}.</span> {{ step.title }}
							</span>
						</li>
					</ul>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped lang="scss">
.steps-section {
	position: relative;
	padding-top: 39px;
	padding-bottom: 81px;

	@include media($breakpoint-mobile) {
		padding-top: 7px;
		padding-bottom: 32px;
	}

	&__title {
		margin-bottom: 6px;
		padding: 15px 0;
		font-weight: 700;

		@include font(48px, 59px, $color-title);

		@include media($breakpoint-tablet) {
			font-size: 40px;
			line-height: 46px;
		}

		@include media($breakpoint-mobile) {
			margin-bottom: 0;
			padding-bottom: 9px;
			font-size: 32px;
			line-height: 39px;
			text-transform: uppercase;
		}
	}

	&__body {
		display: flex;

		@include media($breakpoint-tablet) {
			flex-direction: column-reverse;
		}
	}

	&__main {
		width: calc(100% - 197px);
		padding-right: 103px;

		@include media($breakpoint-desktop) {
			padding-right: 40px;
		}

		@include media($breakpoint-tablet) {
			width: 100%;
			padding: 0;
		}
	}

	&__aside {
		width: 197px;
		padding-top: 113px;

		@include media($breakpoint-tablet) {
			width: 100%;
			margin-bottom: 30px;
			padding: 0;
		}

		@include media($breakpoint-mobile) {
			margin-bottom: 12px;
		}
	}
}

.breadcrumbs {
	margin-bottom: 10px;

	@include media($breakpoint-mobile) {
		display: none;
	}

	&__item {
		position: relative;
		display: inline-block;
		margin-right: 3px;
		padding: 0 11px;
		font-weight: 500;

		@include font(14px, 17px, $color-accent-text);

		&:first-child {
			padding-left: 0;
		}

		&:not(:first-child) {
			padding-left: 20px;

			&::before {
				content: "/";
				position: absolute;
				left: 0;
			}
		}
	}

	&__link {
		color: $color-white;
	}
}

.steps-list {
	&__item {
		margin-bottom: 13px;

		@include media($breakpoint-tablet) {
			display: inline-block;
			margin-right: 15px;
			margin-bottom: 8px;
		}

		@include media($breakpoint-mobile) {
			margin-right: 11px;
		}

		&:last-child {
			margin-bottom: 0;
		}

		&--active {
			.steps-list__link {
				opacity: 1;
			}

			.steps-list__number {
				color: $color-accent-text;
			}
		}
	}

	&__link {
		font-weight: 600;
		opacity: var(--opacity-muted);
		transition: $transition;

		@include font(14px, 17px, $color-white);

		@include media($breakpoint-mobile) {
			font-size: 13px;
			line-height: 16px;
		}

		&:hover {
			opacity: 1;
		}
	}

	&__number {
		display: inline-block;
		min-width: 15px;

		@include media($breakpoint-mobile) {
			min-width: 0;
		}
	}
}
</style>
