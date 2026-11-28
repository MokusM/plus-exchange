<script setup>
import { reactive } from 'vue';
import BoxField from '~/components/BoxField.vue';
import { support as supportTexts, supportEmail } from '~/constants/support';
import { useLanguage } from '~/composables/useLanguage';

const support = useLanguage().localize(supportTexts);
const isOpen = defineModel({ type: Boolean, default: false });
const form = reactive({ name: '', email: '', message: '' });

const close = () => {
	isOpen.value = false;
};

const submit = () => {
	form.name = '';
	form.email = '';
	form.message = '';
	close();
};
</script>

<template>
	<Transition name="support-popup">
		<div v-if="isOpen" class="support-popup" @click.self="close" @keydown.esc="close">
			<div class="support-popup__window">
				<button type="button" class="support-popup__close icon-close" :aria-label="support.closeLabel" @click="close"></button>
				<div class="support-popup__title">{{ support.title }}</div>
				<form class="support-popup__form" @submit.prevent="submit">
					<BoxField
						v-for="(field, index) in support.fields"
						:key="`support-popup-field-${index}`"
						v-model="form[field.name]"
						class="support-popup__field"
						:name="`support-${field.name}`"
						:label="field.label"
						:type="field.type"
						:placeholder="field.placeholder"
						:required="field.required"
						:textarea="field.textarea"
					/>
					<button type="submit" class="button button--yellow support-popup__submit">{{ support.submit }}</button>
				</form>
				<div class="support-popup__note">
					{{ support.note }} <a :href="`mailto:${supportEmail}`">{{ supportEmail }}</a>
				</div>
			</div>
		</div>
	</Transition>
</template>

<style scoped lang="scss">
.support-popup {
	position: fixed;
	top: 0;
	right: 0;
	bottom: 0;
	left: 0;
	z-index: 8010;
	display: flex;
	padding: 20px 0;
	background: var(--color-overlay);
	overflow: auto;

	&__window {
		position: relative;
		width: 770px;
		max-width: 100%;
		margin: auto;
		padding: 106px 60px 90px;
		background: $color-background;

		@include media($breakpoint-mobile) {
			padding: 66px 20px 80px;
		}
	}

	&__close {
		position: absolute;
		top: 60px;
		right: 60px;
		width: 20px;
		height: 20px;
		font-size: 20px;
		color: $color-accent-text;

		@include media($breakpoint-mobile) {
			top: 20px;
			right: 20px;
		}
	}

	&__title {
		margin-bottom: 26px;
		font-weight: 600;

		@include font(36px, 44px, $color-white);

		@include media($breakpoint-mobile) {
			font-size: 24px;
			line-height: 29px;
		}
	}

	&__field {
		height: auto;
		margin-bottom: 26px;
		padding-bottom: 7px;

		@include media($breakpoint-mobile) {
			margin-bottom: 19px;
		}
	}

	&__submit {
		max-width: 291px;

		@include media($breakpoint-mobile) {
			max-width: 100%;
		}
	}

	&__note {
		display: inline-block;
		margin-top: 35px;
		font-weight: 500;

		@include font(13px, 16px, $color-gray);

		@include media($breakpoint-mobile) {
			margin-top: 16px;
		}

		a {
			color: $color-white;
		}
	}

	&-enter-active,
	&-leave-active {
		transition: opacity 0.25s;
	}

	&-enter-from,
	&-leave-to {
		opacity: 0;
	}
}
</style>
