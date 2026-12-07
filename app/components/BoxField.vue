<script setup>
import { ref, watchEffect } from 'vue';

const props = defineProps({
	label: { type: String, required: true },
	name: { type: String, required: true },
	type: { type: String, default: 'text' },
	placeholder: { type: String, default: '' },
	required: { type: Boolean, default: false },
	textarea: { type: Boolean, default: false },
	decimal: { type: Boolean, default: false },
	error: { type: String, default: '' },
});

const model = defineModel({ type: String, default: '' });
const isFocused = ref(false);
const input = ref(null);

const toDecimal = (value) => {
	const separators = value.includes('.') && value.includes(',') ? value.replace(/,/g, '') : value.replace(/,/g, '.');
	const [whole, ...fraction] = separators.replace(/[^\d.]/g, '').split('.');

	return fraction.length ? `${whole}.${fraction.join('')}` : whole;
};

const update = (event) => {
	const value = props.decimal ? toDecimal(event.target.value) : event.target.value;

	if (value !== event.target.value) {
		event.target.value = value;
	}

	model.value = value;
};

watchEffect(() => {
	input.value?.setCustomValidity(props.error);
});
</script>

<template>
	<div class="box-field" :class="{ 'box-field--focused': isFocused }">
		<div class="box-field__input">
			<label :for="name" class="box-field__label">{{ label }}</label>
			<textarea
				v-if="textarea"
				:id="name"
				v-model="model"
				class="box-field__control box-field__control--textarea"
				:name="name"
				:placeholder="isFocused ? '' : placeholder"
				:required="required"
				@focus="isFocused = true"
				@blur="isFocused = false"
			></textarea>
			<input
				v-else
				:id="name"
				ref="input"
				class="box-field__control"
				:type="type"
				:name="name"
				:value="model"
				:inputmode="decimal ? 'decimal' : undefined"
				:autocomplete="decimal ? 'off' : undefined"
				:maxlength="decimal ? 18 : undefined"
				:placeholder="isFocused ? '' : placeholder"
				:required="required"
				@input="update"
				@focus="isFocused = true"
				@blur="isFocused = false"
			/>
		</div>
		<div v-if="$slots.default" class="box-field__select">
			<slot />
		</div>
	</div>
</template>

<style scoped lang="scss">
.box-field {
	position: relative;
	display: flex;
	height: 98px;
	border-radius: 4px;
	background: $color-surface;

	@include media($breakpoint-mobile) {
		height: 85px;
	}

	&::before {
		content: "";
		position: absolute;
		bottom: 0;
		left: 0;
		z-index: $z-raised;
		width: 0;
		height: 3px;
		border-radius: 4px 0px 4px 4px;
		background: $color-yellow;
		transition: all 0.3s;
	}

	&--focused {
		&::before {
			width: 100%;
		}
	}

	&__input {
		flex: 1;
	}

	&__label {
		display: block;
		padding: 16px 29px 0px;
		font-weight: 500;
		opacity: var(--opacity-half);

		@include font(18px, 22px, $color-text);

		@include media($breakpoint-mobile) {
			padding: 17px 21px 0px;
			font-size: 14px;
			line-height: 17px;
		}
	}

	&__control {
		display: block;
		width: 100%;
		padding: 12px 30px;
		border: none;
		background: transparent;
		font-weight: 300;
		letter-spacing: 0.02em;

		@include font(24px, 29px, $color-text);

		@include media($breakpoint-mobile) {
			padding: 10px 20px;
			font-size: 18px;
			line-height: 22px;
		}

		&--textarea {
			min-height: 174px;
			resize: none;

			@include media($breakpoint-mobile) {
				min-height: 122px;
			}
		}
	}

	&__select {
		width: 197px;

		@include media($breakpoint-mobile) {
			width: 146px;
		}
	}
}
</style>
