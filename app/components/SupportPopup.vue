<script setup>
import { reactive, ref, watch, nextTick } from 'vue';
import { useScrollLock } from '@vueuse/core';
import BoxField from '~/components/BoxField.vue';
import { support as supportTexts, supportEmail } from '~/constants/support';
import { useLanguage } from '~/composables/useLanguage';

const support = useLanguage().localize(supportTexts);
const isOpen = defineModel({ type: Boolean, default: false });
const form = reactive({ name: '', email: '', message: '' });
const isSent = ref(false);
const dialog = ref(null);
const message = ref(null);
const isLocked = useScrollLock(import.meta.client ? document.body : null);
let opener = null;

const focusable = () => [...dialog.value.querySelectorAll('a[href], button, input, textarea')].filter((element) => element.offsetParent);

const close = () => {
	isOpen.value = false;
};

const submit = async () => {
	form.name = '';
	form.email = '';
	form.message = '';
	isSent.value = true;
	await nextTick();
	message.value.focus();
};

const trapFocus = (event) => {
	const elements = focusable();
	const first = elements[0];
	const last = elements[elements.length - 1];

	if (event.shiftKey && (document.activeElement === first || !dialog.value.contains(document.activeElement))) {
		event.preventDefault();
		last.focus();
	} else if (!event.shiftKey && document.activeElement === last) {
		event.preventDefault();
		first.focus();
	}
};

watch(isOpen, async (value) => {
	isLocked.value = value;

	if (value) {
		opener = document.activeElement;
		isSent.value = false;
		await nextTick();
		dialog.value.querySelector('input').focus();
	} else {
		opener?.focus();
	}
});
</script>

<template>
	<Transition name="support-popup">
		<div v-if="isOpen" class="support-popup" @click.self="close" @keydown.esc="close" @keydown.tab="trapFocus">
			<div ref="dialog" class="support-popup__window" role="dialog" aria-modal="true" aria-labelledby="support-popup-title">
				<button type="button" class="support-popup__close icon-close" :aria-label="support.closeLabel" @click="close"></button>
				<h2 id="support-popup-title" class="support-popup__title">{{ support.title }}</h2>
				<template v-if="isSent">
					<p ref="message" class="support-popup__text" tabindex="-1">{{ support.sent }}</p>
					<button type="button" class="button button--yellow support-popup__submit" @click="close">{{ support.closeLabel }}</button>
				</template>
				<template v-else>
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
				</template>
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
	z-index: $z-popup;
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

		@include font(36px, 44px, $color-text);

		@include media($breakpoint-mobile) {
			font-size: 24px;
			line-height: 29px;
		}
	}

	&__text {
		margin-bottom: 35px;
		outline: none;
		font-weight: 400;

		@include font(18px, 28px, $color-text);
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
			color: $color-text;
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
