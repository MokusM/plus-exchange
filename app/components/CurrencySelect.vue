<script setup>
import { ref, nextTick } from 'vue';
import { onClickOutside } from '@vueuse/core';
import { currencies } from '~/constants/currencies';

defineProps({
	label: { type: String, required: true },
});

const model = defineModel({ type: Object, required: true });
const root = ref(null);
const isOpen = ref(false);
const isDropup = ref(false);
const maxHeight = ref(0);

const open = () => {
	const rect = root.value.getBoundingClientRect();
	const spaceBelow = window.innerHeight - rect.bottom;

	isDropup.value = rect.top > spaceBelow;
	maxHeight.value = Math.max((isDropup.value ? rect.top : spaceBelow) - 4, 236);
	isOpen.value = true;
};

const toggle = () => {
	if (isOpen.value) {
		isOpen.value = false;
	} else {
		open();
	}
};

const close = () => {
	isOpen.value = false;
	root.value.querySelector('.currency-select__toggle').focus();
};

const select = (currency) => {
	model.value = currency;
	close();
};

const moveFocus = async (step) => {
	if (!isOpen.value) {
		open();
		await nextTick();
	}

	const options = [...root.value.querySelectorAll('.currency-select__option')];
	const index = options.indexOf(document.activeElement);
	const current = index === -1 ? currencies.findIndex((currency) => currency.code === model.value.code) : index;
	const next = options[current + step] || options[step > 0 ? 0 : options.length - 1];

	next.focus();
};

onClickOutside(root, () => {
	isOpen.value = false;
});
</script>

<template>
	<div
		ref="root"
		class="currency-select"
		:class="{ 'currency-select--open': isOpen, 'currency-select--dropup': isDropup }"
		@keydown.esc="close"
		@keydown.down.prevent="moveFocus(1)"
		@keydown.up.prevent="moveFocus(-1)"
	>
		<button type="button" class="currency-select__toggle" :aria-label="label" :aria-expanded="isOpen" @click="toggle">
			<span class="currency-select__value">
				<span class="currency-select__icon">
					<img class="currency-select__icon-image" :src="model.icon" alt="" />
				</span>
				{{ model.code }}
			</span>
			<span class="currency-select__caret"></span>
		</button>
		<div v-show="isOpen" class="currency-select__menu">
			<ul class="currency-select__list" :style="{ maxHeight: `${maxHeight}px` }">
				<li
					v-for="(currency, index) in currencies"
					:key="`currency-select-item-${index}`"
					class="currency-select__item"
					:class="{ 'currency-select__item--active': currency.code === model.code }"
				>
					<button type="button" class="currency-select__option" @click="select(currency)">
						<span class="currency-select__icon">
							<img class="currency-select__icon-image" :src="currency.icon" alt="" />
						</span>
						{{ currency.code }}
					</button>
				</li>
			</ul>
		</div>
	</div>
</template>

<style scoped lang="scss">
.currency-select {
	position: relative;
	width: 100%;

	&__toggle {
		position: relative;
		display: flex;
		align-items: center;
		width: 100%;
		height: 98px;
		padding: 10px 32px 10px 10px;
		background: $color-select;
		font-weight: normal;
		transition: none;

		@include font(18px, 22px, var(--color-text-dim));

		@include media($breakpoint-mobile) {
			height: 85px;
		}
	}

	&__value {
		display: flex;
		flex: 1;
		align-items: center;
		justify-content: center;
		padding-right: 32px;

		@include media($breakpoint-mobile) {
			padding: 0;
		}
	}

	&__icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 30px;
		height: 30px;
		margin-right: 19px;
		border-radius: 50%;
		background: $color-coin;
	}

	&__icon-image {
		height: 15px;
	}

	&__caret {
		position: absolute;
		top: 47%;
		right: 47px;
		width: 0;
		height: 0;
		margin-top: -2px;
		border-top: 11px dashed $color-yellow;
		border-right: 6px solid transparent;
		border-left: 6px solid transparent;
		transition: all 0.3s;

		@include media($breakpoint-mobile) {
			right: 22px;
		}
	}

	&__menu {
		position: absolute;
		top: 100%;
		left: 0;
		z-index: 1000;
		min-width: 100%;
		margin: 2px 0 0;
		border: 1px solid rgba(0, 0, 0, 0.15);
		border-radius: 4px;
		background: $color-dark;
		box-shadow: 0 6px 12px rgba(0, 0, 0, 0.175);
		overflow: hidden;

		&::before {
			content: "";
			position: absolute;
			bottom: 0;
			left: 0;
			width: 100%;
			height: 3px;
			border-radius: 4px;
			background: $color-yellow;
		}
	}

	&__list {
		overflow-y: auto;

		&::-webkit-scrollbar {
			width: 14px;
		}

		&::-webkit-scrollbar-thumb {
			border-radius: 4px;
			background-color: $color-dark-light;
		}
	}

	&__option {
		display: flex;
		align-items: center;
		width: 100%;
		height: 78px;
		padding: 3px 20px;
		font-weight: normal;
		white-space: nowrap;

		@include font(18px, 22px, $color-white);

		&:hover {
			background: $color-dark-light;
		}
	}

	&__item {
		&--active {
			.currency-select__option {
				background: $color-dark-light;
			}
		}
	}

	&--open {
		.currency-select__caret {
			transform: scale(1, -1);
		}
	}

	&--dropup {
		.currency-select__menu {
			top: auto;
			bottom: 100%;
			margin: 0 0 2px;
		}
	}
}
</style>
