<script setup>
import { computed } from 'vue';
import BoxField from '~/components/BoxField.vue';
import CurrencySelect from '~/components/CurrencySelect.vue';
import { exchange, exchangeText } from '~/constants/currencies';
import { useLanguage } from '~/composables/useLanguage';
import { useExchange } from '~/composables/useExchange';

defineProps({
	wide: { type: Boolean, default: false },
});

const { state, from, to, setGive, setReceive, setFrom, setTo, swap } = useExchange();
const text = useLanguage().localize(exchangeText);
const amountError = (value) => (Number(String(value).replace(',', '.')) > 0 ? '' : text.value.amountError);
const giveError = computed(() => amountError(state.value.give));
const receiveError = computed(() => amountError(state.value.receive));
</script>

<template>
	<div class="exchange-filter" :class="{ 'exchange-filter--wide': wide }">
		<div class="exchange-filter__col exchange-filter__col--give">
			<BoxField
				class="exchange-filter__field"
				:label="text.giveLabel"
				name="give"
				required
				decimal
				:error="giveError"
				:model-value="state.give"
				@update:model-value="setGive"
			>
				<CurrencySelect :label="text.giveSelectLabel" :model-value="from" @update:model-value="setFrom" />
			</BoxField>
		</div>
		<button type="button" class="exchange-filter__swap" :aria-label="text.swapLabel" @click="swap">
			<img class="exchange-filter__swap-image" :src="exchange.swapIcon" alt="" />
		</button>
		<div class="exchange-filter__col exchange-filter__col--receive">
			<BoxField
				class="exchange-filter__field"
				:label="text.receiveLabel"
				name="receive"
				required
				decimal
				:error="receiveError"
				:model-value="state.receive"
				@update:model-value="setReceive"
			>
				<CurrencySelect :label="text.receiveSelectLabel" :model-value="to" @update:model-value="setTo" />
			</BoxField>
		</div>
		<div v-if="$slots.default" class="exchange-filter__col exchange-filter__col--button">
			<slot />
		</div>
	</div>
</template>

<style scoped lang="scss">
.exchange-filter {
	position: relative;
	display: flex;
	margin: 0 -8px;

	@include media-between($breakpoint-mobile + 1, $breakpoint-tablet) {
		flex-wrap: wrap;
	}

	@include media($breakpoint-mobile) {
		display: block;
		margin: 0;
	}

	&__col {
		padding: 0 8px;

		@include media($breakpoint-mobile) {
			width: 100%;
			margin-bottom: 16px;
			padding: 0;
		}

		&--give {
			width: 40.3%;
		}

		&--receive {
			width: 38.9%;
		}

		&--button {
			width: 20.8%;
		}

		@include media-between($breakpoint-mobile + 1, $breakpoint-tablet) {
			&--give,
			&--receive {
				width: 50%;
			}

			&--button {
				width: 100%;
				margin-top: 16px;
			}
		}

		@include media($breakpoint-mobile) {
			&--give,
			&--receive,
			&--button {
				width: 100%;
			}
		}
	}

	&__swap {
		position: absolute;
		top: 18px;
		left: 37.7%;
		z-index: $z-raised;
		width: 60px;
		height: 60px;
		border-radius: 4px;
		background: $color-surface-hover;

		@include media-between($breakpoint-mobile + 1, $breakpoint-tablet) {
			left: 50%;
			margin-left: -30px;
		}

		@include media($breakpoint-mobile) {
			top: 71px;
			right: 123px;
			left: auto;
			width: 44px;
			height: 44px;
		}

		&:hover {
			.exchange-filter__swap-image {
				transform: translate(-50%, -50%) rotate(180deg);
			}
		}
	}

	&__swap-image {
		position: absolute;
		left: 50%;
		top: 50%;
		transform: translate(-50%, -50%);
		transition: transform 0.3s;

		@include media($breakpoint-mobile) {
			width: 21px;
		}
	}

	&--wide {
		.exchange-filter__col {
			width: 50%;

			@include media($breakpoint-mobile) {
				width: 100%;
			}
		}

		.exchange-filter__field {
			margin-bottom: 26px;

			@include media($breakpoint-mobile) {
				margin-bottom: 17px;
			}
		}

		.exchange-filter__swap {
			left: 50%;
			margin-left: -30px;

			@include media($breakpoint-mobile) {
				left: auto;
				margin-left: 0;
			}
		}
	}
}
</style>
