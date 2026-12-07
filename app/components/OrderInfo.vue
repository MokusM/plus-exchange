<script setup>
import { order, orderLabels } from '~/constants/order';
import { useLanguage } from '~/composables/useLanguage';

defineProps({
	title: { type: String, required: true },
	items: { type: Array, required: true },
	rate: { type: String, required: true },
	id: { type: String, default: '' },
	time: { type: String, default: '' },
});

const labels = useLanguage().localize(orderLabels);
</script>

<template>
	<div class="order-info">
		<div v-if="id" class="order-info__header">
			<h3 class="order-info__title">{{ title }}</h3>
			<div class="order-info__id">{{ labels.id }} <span>{{ id }}</span></div>
		</div>
		<h3 v-else class="order-info__title">{{ title }}</h3>
		<div v-if="time" class="order-info__time">
			<i class="order-info__time-icon icon-inf" aria-hidden="true"></i>
			<span class="order-info__time-text">{{ time }}</span>
		</div>
		<div class="order-info__box">
			<template v-for="(item, index) in items" :key="`order-info-item-${index}`">
				<div v-if="index" class="order-info__rate">
					<div class="order-info__rate-line"></div>
					<span class="order-info__rate-text">{{ rate }}</span>
					<div class="order-info__rate-line"></div>
				</div>
				<div class="order-info__subtitle">{{ item.title }}</div>
				<div class="order-info__currency">
					<div class="order-info__icon">
						<img class="order-info__icon-image" :src="item.icon" alt="" />
					</div>
					<div class="order-info__col">
						<div class="order-info__value">{{ item.value }}</div>
						<div v-if="item.text" class="order-info__text">{{ item.text }}</div>
						<div v-if="item.hash" class="order-info__hash">{{ order.hashLabel }} <span>{{ item.hash }}</span></div>
					</div>
				</div>
			</template>
		</div>
	</div>
</template>

<style scoped lang="scss">
.order-info {
	margin-bottom: 30px;

	&__header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 23px;
		margin-bottom: 31px;

		@include media($breakpoint-mobile) {
			display: none;
		}

		.order-info__title {
			margin-bottom: 0;
		}
	}

	&__title {
		margin-bottom: 16px;
		font-weight: 600;

		@include font(18px, 22px, $color-text);
	}

	&__id {
		font-weight: 300;

		@include font(16px, 20px, $color-text);

		span {
			color: var(--color-gray);
		}
	}

	&__time {
		display: flex;
		align-items: center;
		padding: 30px 30px;
		border-radius: 4px 4px 0px 0px;
		background: var(--color-success-background);
		font-weight: normal;

		@include font(14px, 17px, var(--color-success-text));

		@include media($breakpoint-mobile) {
			padding: 30px 30px 30px 20px;
		}
	}

	&__time-icon {
		width: 21px;
		height: 21px;
		font-size: 21px;
		color: var(--color-success-text);
	}

	&__time-text {
		flex: 1;
		padding-left: 12px;
	}

	&__box {
		padding: 30px 30px 28px;
		border: 1px solid $color-border;
		border-radius: 4px;
		background: $color-background;

		@include media($breakpoint-mobile) {
			padding: 20px 20px;
		}
	}

	&__subtitle {
		margin-bottom: 16px;
		font-weight: 600;
		letter-spacing: 0.02em;
		opacity: var(--opacity-half);

		@include font(16px, 20px, $color-text);
	}

	&__currency {
		display: flex;
	}

	&__icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 30px;
		height: 30px;
		border-radius: 24px;
		background: $color-coin;
	}

	&__icon-image {
		height: 13px;
	}

	&__col {
		width: calc(100% - 30px);
		padding-left: 12px;
	}

	&__value {
		max-width: 100%;
		font-weight: 600;
		letter-spacing: 0.02em;
		overflow-wrap: break-word;

		@include font(16px, 20px, $color-text);
	}

	&__text {
		max-width: 100%;
		margin-top: 10px;
		font-weight: 300;
		letter-spacing: 0.02em;
		overflow-wrap: break-word;

		@include font(16px, 20px, $color-text);
	}

	&__hash {
		max-width: 100%;
		margin-top: 10px;
		font-weight: 600;
		letter-spacing: 0.02em;
		overflow-wrap: break-word;

		@include font(14px, 17px, $color-text);

		span {
			color: $color-accent-text;
		}
	}

	&__rate {
		display: flex;
		align-items: center;
		margin: 16px 0;
		padding: 16px 0;
		font-weight: 300;
		letter-spacing: 0.02em;
		text-align: center;

		@include font(16px, 20px, $color-text);

		@include media($breakpoint-mobile) {
			font-size: 13px;
			line-height: 16px;
		}
	}

	&__rate-line {
		flex: 1;
		height: 1px;
		background: $color-border;

		&:last-child {
			@include media($breakpoint-mobile) {
				display: none;
			}
		}
	}

	&__rate-text {
		padding: 0 24px;

		@include media($breakpoint-mobile) {
			padding: 0 10px;
		}
	}
}
</style>
