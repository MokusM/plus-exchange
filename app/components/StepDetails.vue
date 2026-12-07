<script setup>
import BoxField from '~/components/BoxField.vue';
import ExchangeFilter from '~/components/ExchangeFilter.vue';
import { details as detailsTexts } from '~/constants/steps';
import { useLanguage } from '~/composables/useLanguage';
import { useExchange } from '~/composables/useExchange';

const { state } = useExchange();
const details = useLanguage().localize(detailsTexts);
</script>

<template>
	<div class="step-details">
		<h2 class="step-title">{{ details.title }}</h2>
		<p class="step-details__description">{{ details.description }}</p>
		<form class="exchange-form" @submit.prevent="navigateTo('/exchange/deposit')">
			<ExchangeFilter wide />
			<BoxField
				v-model="state.address"
				class="exchange-form__field"
				name="address"
				required
				:label="details.address.label"
				:placeholder="details.address.placeholder"
			/>
			<BoxField
				v-model="state.identifier"
				class="exchange-form__field"
				name="identifier"
				:label="details.identifier.label"
				:placeholder="details.identifier.placeholder"
			/>
			<ul class="check-list">
				<li v-for="check in details.checks" :key="check.name" class="check-list__item">
					<label class="check-list__label">
						<input v-model="state[check.name]" class="check-list__input" type="checkbox" :required="check.required" />
						<span class="check-list__icon" aria-hidden="true"><i class="icon-check"></i></span>
						<span class="check-list__text">{{ check.title }}</span>
					</label>
				</li>
			</ul>
			<BoxField
				v-model="state.email"
				class="exchange-form__field"
				name="email"
				type="email"
				:required="state.sendEmail"
				:label="details.email.label"
				:placeholder="details.email.placeholder"
			/>
			<div class="exchange-form__buttons">
				<div class="exchange-form__info">
					<i class="exchange-form__info-icon icon-inf" aria-hidden="true"></i>
					{{ details.info }}
				</div>
				<button type="submit" class="button button--yellow exchange-form__submit">
					{{ details.submit }}
					<i class="exchange-form__submit-icon icon-arr-right" aria-hidden="true"></i>
				</button>
			</div>
		</form>
	</div>
</template>

<style scoped lang="scss">
.step-details {
	&__description {
		padding: 23px 0 47px;
		font-weight: 500;

		@include font(14px, 17px, $color-text);

		@include media($breakpoint-mobile) {
			padding: 10px 0 19px;
			opacity: 0.6;
		}
	}
}

.exchange-form {
	&__field {
		margin-bottom: 26px;

		@include media($breakpoint-mobile) {
			margin-bottom: 17px;
		}
	}

	&__buttons {
		display: flex;
		align-items: center;
		justify-content: flex-end;

		@include media($breakpoint-mobile) {
			flex-direction: column-reverse;
		}
	}

	&__info {
		display: flex;
		align-items: flex-start;
		padding-right: 35px;
		font-weight: 500;

		@include font(13px, 16px, var(--color-text-half));

		@include media($breakpoint-tablet) {
			padding-right: 10px;
		}
	}

	&__info-icon {
		position: relative;
		top: -4px;
		display: inline-block;
		margin-right: 7px;
		font-size: 22px;
		vertical-align: middle;
		color: var(--color-icon-dim);
	}

	&__submit {
		width: 265px;

		@include media($breakpoint-mobile) {
			width: 100%;
			margin-bottom: 34px;
		}
	}

	&__submit-icon {
		margin-left: 15px;
		font-size: 14px;
	}
}

.check-list {
	display: flex;
	flex-wrap: wrap;
	padding: 20px 10px 49px;

	@include media($breakpoint-mobile) {
		margin-bottom: 16px;
		padding: 0;
	}

	&__item {
		width: 50%;
		margin-bottom: 45px;

		@include media($breakpoint-mobile) {
			width: 100%;
			margin-bottom: 22px;
		}

		&:last-child {
			margin-bottom: 0px;
		}
	}

	&__label {
		position: relative;
		display: flex;
		align-items: flex-start;
		cursor: pointer;
	}

	&__input {
		position: absolute;
		left: 0;
		top: 0;
		width: 22px;
		height: 22px;
		margin: 0;
		opacity: 0;
		cursor: pointer;
	}

	&__icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 22px;
		height: 22px;
		margin-right: 10px;
		border-radius: 4px;
		background: $color-surface;

		.icon-check {
			opacity: 0;
		}
	}

	&__input:checked ~ .check-list__icon {
		background: $color-yellow;

		.icon-check {
			opacity: 1;
		}
	}

	&__input:focus-visible ~ .check-list__icon {
		outline: 2px solid $color-yellow;
		outline-offset: 2px;
	}

	&__text {
		flex: 1;
		padding-top: 3px;
		font-weight: 500;
		opacity: var(--opacity-half);

		@include font(13px, 16px, $color-text);
	}
}
</style>
