<script setup>
import { ref, computed, nextTick } from 'vue';
import { renderSVG } from 'uqr';
import { useTimeoutFn } from '@vueuse/core';
import OrderInfo from '~/components/OrderInfo.vue';
import { deposit as depositTexts } from '~/constants/steps';
import { order, orderLabels } from '~/constants/order';
import { useExchange } from '~/composables/useExchange';
import { useLanguage } from '~/composables/useLanguage';

const { state, from, to, giveValue, giveAmount, rate } = useExchange();
const { localize } = useLanguage();
const deposit = localize(depositTexts);
const labels = localize(orderLabels);
const qr = renderSVG(order.depositAddress, { border: 2 });

const items = computed(() => [
	{
		title: deposit.value.receiveTitle,
		icon: to.value.icon,
		value: state.value.address || order.receiveAddress,
		text: state.value.identifier || order.identifier,
	},
	{
		title: deposit.value.depositTitle,
		icon: from.value.icon,
		value: giveAmount.value,
	},
]);

const amount = ref(null);
const address = ref(null);
const copiedText = ref('');
const status = ref('');
const { start: resetCopied } = useTimeoutFn(() => {
	copiedText.value = '';
}, 1500, { immediate: false });

const copy = async (value, element, message) => {
	status.value = '';
	await nextTick();

	try {
		await navigator.clipboard.writeText(value);
		copiedText.value = value;
		status.value = message;
		resetCopied();
	} catch {
		window.getSelection().selectAllChildren(element);
		status.value = deposit.value.copyFailed;
	}
};
</script>

<template>
	<div class="step-deposit">
		<div class="step-title">
			<h2 class="step-deposit__title">{{ deposit.title }} <span class="step-deposit__amount"><span ref="amount">{{ giveValue }}</span> {{ from.code }}</span></h2>
			<button type="button" class="step-deposit__copy" :aria-label="deposit.copyLabel" @click="copy(giveValue, amount, deposit.amountCopied)">
				<i class="icon-copy" aria-hidden="true"></i>
			</button>
		</div>
		<p class="step-deposit__description">{{ deposit.description }}</p>
		<div class="deposit-address">
			<h3 class="deposit-address__title">{{ deposit.addressTitle }}</h3>
			<div class="deposit-address__code">
				<div class="deposit-address__icon">
					<img class="deposit-address__icon-image" :src="from.icon" alt="" />
				</div>
				<span ref="address" class="deposit-address__value">{{ order.depositAddress }}</span>
			</div>
			<button type="button" class="deposit-address__copy" @click="copy(order.depositAddress, address, deposit.addressCopied)">
				{{ copiedText === order.depositAddress ? deposit.copied : deposit.copy }}
				<i class="deposit-address__copy-icon icon-copy" aria-hidden="true"></i>
			</button>
			<div class="deposit-address__rate"><i class="deposit-address__rate-icon icon-lock-time" aria-hidden="true"></i> <span>{{ deposit.rateLock }}</span></div>
			<div class="deposit-address__id">{{ labels.id }} {{ order.id }}</div>
			<div class="deposit-address__qr" role="img" :aria-label="deposit.qrLabel" v-html="qr"></div>
		</div>
		<OrderInfo :title="deposit.infoTitle" :items="items" :rate="rate" />
		<div class="check-info">
			<div class="check-info__icon" aria-hidden="true"><i class="icon-check"></i></div>
			<div class="check-info__text">{{ deposit.note }}</div>
		</div>
		<div class="step-deposit__buttons">
			<NuxtLink to="/exchange/done" class="button button--yellow step-deposit__next">
				{{ deposit.next }}
				<i class="step-deposit__next-icon icon-arr-right" aria-hidden="true"></i>
			</NuxtLink>
		</div>
		<p class="visually-hidden" role="status">{{ status }}</p>
	</div>
</template>

<style scoped lang="scss">
.step-deposit {
	&__title {
		display: inline;
		font-weight: inherit;
	}

	&__amount {
		color: $color-accent-text;
	}

	&__copy {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 24px;
		height: 22px;
		margin-left: 4px;
		border-radius: 4px;
		background: $color-surface;
		font-size: 14px;
		vertical-align: middle;
		color: $color-accent-text;

		&:hover {
			background: $color-yellow;
			color: $color-ink;
		}
	}

	&__buttons {
		display: flex;
		justify-content: flex-end;
		margin-top: 30px;
	}

	&__next {
		width: auto;
		min-width: 265px;
		padding: 0 40px;

		@include media($breakpoint-mobile) {
			width: 100%;
			padding: 0 20px;
		}
	}

	&__next-icon {
		margin-left: 15px;
		font-size: 14px;
	}

	&__description {
		margin-top: 7px;
		padding: 15px 0;
		font-weight: 500;

		@include font(14px, 17px, $color-text);

		@include media($breakpoint-mobile) {
			margin-top: 0;
			padding-top: 8px;
		}
	}
}

.deposit-address {
	position: relative;
	min-height: 230px;
	margin-top: 31px;
	margin-bottom: 28px;
	padding: 30px 30px;
	border-radius: 4px;
	background: $color-surface;

	@include media($breakpoint-mobile) {
		margin-top: 5px;
		margin-bottom: 30px;
		padding: 20px 20px;
	}

	&__title {
		margin-bottom: 24px;
		padding-right: 140px;
		font-weight: 500;
		opacity: var(--opacity-half);

		@include font(18px, 22px, $color-text);

		@include media($breakpoint-mobile) {
			padding-right: 0;
		}
	}

	&__code {
		display: flex;
		margin-bottom: 25px;
		padding-right: 140px;
		font-weight: 300;
		letter-spacing: 0.02em;

		@include font(24px, 29px, $color-text);

		@include media($breakpoint-mobile) {
			padding-right: 0;
			font-size: 16px;
			line-height: 20px;
		}
	}

	&__icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 30px;
		height: 30px;
		border-radius: 50%;
		background: $color-coin;
	}

	&__icon-image {
		height: 16px;
	}

	&__value {
		flex: 1;
		max-width: calc(100% - 30px);
		padding-top: 1px;
		padding-left: 12px;
		word-wrap: break-word;
	}

	&__copy {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 114px;
		height: 54px;
		margin-bottom: 24px;
		border-radius: 4px;
		background: $color-background;
		font-weight: 600;
		letter-spacing: 0.02em;

		@include font(18px, 22px, $color-text);

		&:hover {
			.deposit-address__copy-icon {
				background: $color-yellow;
				color: $color-ink;
			}
		}
	}

	&__copy-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 24px;
		height: 22px;
		margin-left: 10px;
		border-radius: 4px;
		background: $color-surface;
		font-size: 15px;
		color: $color-accent-text;
	}

	&__rate {
		width: fit-content;
		margin-bottom: 24px;
		padding: 15px 23px;
		border: 1px solid $color-border;
		border-radius: 4px;
		background: $color-surface;
		font-weight: 600;
		letter-spacing: 0.02em;

		@include font(16px, 20px, $color-text);

		@include media($breakpoint-mobile) {
			padding: 15px 19px;

			span {
				font-size: 13px;
				line-height: 16px;
			}
		}
	}

	&__rate-icon {
		margin-right: 5px;
		font-size: 22px;
		vertical-align: middle;
	}

	&__id {
		display: inline-block;
		padding: 16px 24px;
		border: 1px solid $color-border;
		border-radius: 4px;
		background: $color-surface;
		font-weight: 600;
		letter-spacing: 0.02em;

		@include font(16px, 20px, $color-text);

		@include media($breakpoint-mobile) {
			padding: 14px 19px;
			font-size: 13px;
			line-height: 16px;
		}
	}

	&__qr {
		position: absolute;
		right: 30px;
		top: 30px;
		border-radius: 4px;

		@include media($breakpoint-mobile) {
			position: relative;
			right: auto;
			top: auto;
			margin-top: 24px;
		}

		:deep(svg) {
			width: 127px;
			height: 127px;
			border-radius: 4px;
		}
	}
}

.check-info {
	display: flex;
	align-items: center;
	padding: 16px 16px 16px 16px;
	border-radius: 4px;
	background: var(--color-note-background);

	&__icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 21px;
		height: 21px;
		border-radius: 50%;
		background: $color-yellow;
		color: $color-ink;
	}

	&__text {
		flex: 1;
		padding-left: 10px;
		font-weight: 500;

		@include font(14px, 17px, $color-accent-text);

		@include media($breakpoint-mobile) {
			font-size: 13px;
			line-height: 16px;
		}
	}
}
</style>
