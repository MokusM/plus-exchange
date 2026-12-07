<script setup>
import { ref, computed } from 'vue';
import OrderInfo from '~/components/OrderInfo.vue';
import SupportPopup from '~/components/SupportPopup.vue';
import { done as doneTexts } from '~/constants/steps';
import { order } from '~/constants/order';
import { useExchange } from '~/composables/useExchange';
import { useLanguage } from '~/composables/useLanguage';

const { state, from, to, giveAmount, receiveAmount, rate, finish } = useExchange();
const done = useLanguage().localize(doneTexts);
const isPopupOpen = ref(false);

const items = computed(() => [
	{
		title: done.value.receiveTitle,
		icon: to.value.icon,
		value: receiveAmount.value,
		text: state.value.address || order.receiveAddress,
		hash: order.hash,
	},
	{
		title: done.value.depositTitle,
		icon: from.value.icon,
		value: giveAmount.value,
		text: order.depositAddress,
		hash: order.hash,
	},
]);
</script>

<template>
	<div class="step-done">
		<h2 class="step-title step-title--large"><span class="step-done__status" aria-hidden="true"><i class="icon-check"></i></span> {{ done.title }}</h2>
		<div class="step-done__text">{{ done.text }}</div>
		<OrderInfo :id="order.id" :title="done.infoTitle" :items="items" :rate="rate" :time="done.time" />
		<div class="step-done__buttons">
			<NuxtLink to="/" class="button button--yellow step-done__button" @click="finish">{{ done.newExchange }}</NuxtLink>
			<button type="button" class="button button--dark step-done__button step-done__button--support" @click="isPopupOpen = true">
				{{ done.support }}
			</button>
		</div>
		<SupportPopup v-model="isPopupOpen" />
	</div>
</template>

<style scoped lang="scss">
.step-done {
	&__status {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 31px;
		height: 31px;
		margin-right: 10px;
		border-radius: 50%;
		background: $color-green;
		font-size: 13px;
		vertical-align: middle;
		color: $color-ink;

		@include media($breakpoint-mobile) {
			width: 20px;
			height: 20px;
			margin-right: 5px;
			font-size: 9px;
		}
	}

	&__text {
		display: none;

		@include media($breakpoint-mobile) {
			display: block;
			padding: 10px 0 19px;
			font-weight: 500;
			opacity: 0.6;

			@include font(14px, 17px, $color-text);
		}
	}

	&__buttons {
		display: flex;
		margin-top: 30px;
		margin-bottom: 26px;

		@include media($breakpoint-mobile) {
			display: block;
			margin-bottom: -23px;
		}
	}

	&__button {
		width: auto;
		margin-right: 32px;
		padding: 15px 64px;

		@include media($breakpoint-mobile) {
			width: 100%;
			margin: 0 0 30px 0;
		}

		@include media($breakpoint-small) {
			padding: 15px 10px;
		}

		&--support {
			margin-right: 0;

			@include media($breakpoint-mobile) {
				margin: 0;
			}
		}
	}
}
</style>
