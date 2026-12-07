<script setup>
import { ref } from 'vue';
import ExchangeFilter from '~/components/ExchangeFilter.vue';
import { mainScreen as mainScreenTexts, botImageSource } from '~/constants/main-screen';
import { exchangeText } from '~/constants/currencies';
import { useLanguage } from '~/composables/useLanguage';
import { useParallax } from '~/composables/useParallax';

const { localize } = useLanguage();
const mainScreen = localize(mainScreenTexts);
const text = localize(exchangeText);
const plus = ref(null);
const title = ref(null);

useParallax(() => [
	[plus.value, -50],
	[title.value, 105],
]);
</script>

<template>
	<section class="main-screen">
		<div class="wrapper">
			<div class="main-screen__plus-wrapper" aria-hidden="true">
				<i ref="plus" class="main-screen__plus icon-plus"></i>
			</div>
			<h1 ref="title" class="main-screen__title">{{ mainScreen.title }}</h1>
			<div class="main-screen__row">
				<a href="#" class="main-screen__bot" @click.prevent>
					<img class="main-screen__bot-image" :src="botImageSource" :alt="mainScreen.botTitle" />
				</a>
				<ul class="main-info">
					<li v-for="(item, index) in mainScreen.info" :key="`main-info-item-${index}`" class="main-info__item">
						{{ item }}
					</li>
				</ul>
			</div>
			<form @submit.prevent="navigateTo('/exchange')">
				<ExchangeFilter>
					<button type="submit" class="button button--yellow">{{ text.submit }}</button>
				</ExchangeFilter>
			</form>
		</div>
	</section>
</template>

<style scoped lang="scss">
.main-screen {
	position: relative;
	padding-top: 60px;
	padding-bottom: 200px;

	@include media($breakpoint-mobile) {
		padding-top: 25px;
		padding-bottom: 109px;
	}

	&__plus-wrapper {
		position: absolute;
		right: calc(100% + 26px);
		top: 49px;
		animation: rotate-plus 40s linear infinite;
	}

	&__plus {
		position: relative;
		right: 0;
		top: 0;
		display: block;
		font-size: 520px;
		color: $color-ghost;
		opacity: 0.2;
	}

	&__title {
		margin-bottom: 71px;
		padding: 15px 0;
		font-weight: 700;
		text-transform: uppercase;

		@include font(96px, 100px, $color-ghost);

		@include media-between($breakpoint-mobile + 1, $breakpoint-tablet) {
			font-size: 76px;
			line-height: 80px;
		}

		@include media($breakpoint-mobile) {
			margin-bottom: 0;
			padding-bottom: 9px;
			font-size: 32px;
			line-height: 39px;
		}

		@include media($breakpoint-small) {
			font-size: 28px;
		}
	}

	&__row {
		display: flex;
		align-items: center;
		margin-bottom: 43px;

		@include media($breakpoint-mobile) {
			display: block;
			margin-bottom: 24px;
		}
	}

	&__bot {
		display: block;
		width: 84px;
		margin-right: 25px;
	}

	&__bot-image {
		display: block;
		width: 100%;
	}
}

.main-info {
	display: flex;
	flex-wrap: wrap;

	@include media($breakpoint-mobile) {
		margin-top: 16px;
	}

	&__item {
		padding: 0 30px;
		border-right: 1px solid var(--color-line);
		font-weight: 500;
		opacity: var(--opacity-half);

		@include font(14px, 17px, $color-text);

		@include media-between($breakpoint-mobile + 1, $breakpoint-tablet) {
			padding: 0 15px;
			font-size: 12px;
		}

		@include media($breakpoint-mobile) {
			padding: 0 8px;
			font-size: 11px;
			line-height: 11px;
		}

		@include media($breakpoint-small) {
			padding: 0 5px;
			font-size: 10px;
		}

		&:first-child {
			@include media($breakpoint-mobile) {
				padding-left: 0;
			}
		}

		&:last-child {
			border-right: none;
		}
	}
}
</style>
