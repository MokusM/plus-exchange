<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue';
import { useMounted, usePreferredReducedMotion } from '@vueuse/core';
import { advantages as advantagesTexts } from '~/constants/advantages';
import { useLanguage } from '~/composables/useLanguage';
import { useParallax } from '~/composables/useParallax';

const advantages = useLanguage().localize(advantagesTexts);
const motion = usePreferredReducedMotion();
const isMounted = useMounted();
const title = ref(null);
const pluses = ref([]);
const active = ref(1);
const isStopped = ref(false);
const isHovered = ref(false);
const isStill = computed(() => isMounted.value && (isStopped.value || motion.value === 'reduce'));
const isPlaying = computed(() => isMounted.value && !isStill.value && !isHovered.value);
let timer = null;

useParallax(() => [
	[title.value, 112],
	[pluses.value, 85],
]);

const choose = (index) => {
	isStopped.value = true;
	active.value = index;
};

const onTabKeydown = (event) => {
	const count = advantages.value.items.length;
	const targets = { ArrowDown: active.value + 1, ArrowRight: active.value + 1, ArrowUp: active.value - 1, ArrowLeft: active.value - 1, Home: 0, End: count - 1 };

	if (!(event.key in targets)) {
		return;
	}

	event.preventDefault();
	const index = (targets[event.key] + count) % count;

	choose(index);
	event.currentTarget.closest('[role=tablist]').querySelectorAll('[role=tab]')[index].focus();
};

watch(isPlaying, (value) => {
	clearInterval(timer);

	if (value) {
		timer = setInterval(() => {
			active.value = (active.value + 1) % advantages.value.items.length;
		}, 5000);
	}
});

onBeforeUnmount(() => clearInterval(timer));
</script>

<template>
	<section class="advanced">
		<div class="wrapper">
			<h2
				ref="title"
				class="advanced__title"
				:data-before="advantages.items[0].title"
				:data-after="advantages.items[2].title"
			>
				{{ advantages.title }}
			</h2>
			<div class="advanced__tabs" @mouseenter="isHovered = true" @mouseleave="isHovered = false" @focusin="isStopped = true">
				<ul class="advanced-nav" role="tablist" :aria-label="advantages.title" :class="{ 'advanced-nav--still': isStill, 'advanced-nav--paused': isHovered }">
					<li
						v-for="(item, index) in advantages.items"
						:key="`advanced-nav-item-${index}`"
						class="advanced-nav__item"
						:class="{ 'advanced-nav__item--active': index === active }"
						role="presentation"
					>
						<button
							:id="`advanced-tab-${index}`"
							type="button"
							class="advanced-nav__link"
							role="tab"
							:aria-selected="index === active"
							:aria-controls="`advanced-panel-${index}`"
							:tabindex="index === active ? 0 : -1"
							@click="choose(index)"
							@keydown="onTabKeydown"
						>
							<svg class="advanced-nav__icon" aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
								<circle cx="10" cy="10" r="8" class="advanced-nav__ring" />
								<circle class="advanced-nav__circle" cx="10" cy="10" r="8" />
							</svg>
							<span>{{ item.title }}</span>
						</button>
					</li>
				</ul>
				<div class="advanced__content">
					<div
						v-for="(item, index) in advantages.items"
						:id="`advanced-panel-${index}`"
						:key="`advanced-item-${index}`"
						class="advanced-item"
						:class="{ 'advanced-item--hidden': index !== active }"
						role="tabpanel"
						:aria-labelledby="`advanced-tab-${index}`"
					>
						<div class="advanced-item__plus-wrapper" aria-hidden="true">
							<div ref="pluses" class="advanced-item__plus icon-plus"></div>
						</div>
						<p class="advanced-item__text" v-html="item.text"></p>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped lang="scss">
.advanced {
	padding-bottom: 58px;

	@include media($breakpoint-mobile) {
		padding-bottom: 15px;
	}

	&__title {
		position: relative;
		margin-bottom: 54px;
		padding: 15px 0;
		font-weight: 700;
		text-transform: uppercase;

		@include font(70px, 85px, $color-ghost);

		@include media-between($breakpoint-mobile + 1, $breakpoint-tablet) {
			font-size: 42px;
			line-height: 60px;
		}

		@include media($breakpoint-mobile) {
			display: none;
		}

		&::before {
			content: attr(data-before) / "";
			position: absolute;
			top: 18px;
			right: calc(100% + 18px);
			white-space: nowrap;
			opacity: 0.3;
		}

		&::after {
			content: attr(data-after) / "";
			position: absolute;
			top: 18px;
			left: calc(100% + 18px);
			white-space: nowrap;
			opacity: 0.3;
		}
	}

	&__tabs {
		display: flex;

		@include media($breakpoint-tablet) {
			display: block;
		}
	}

	&__content {
		width: 51%;

		@include media($breakpoint-tablet) {
			width: 100%;
		}

		@include media($breakpoint-mobile) {
			width: calc(100% + 10px);
			margin: 0 -5px 0 -5px;
		}
	}
}

.advanced-nav {
	width: 49%;
	padding-top: 15px;

	@include media($breakpoint-tablet) {
		display: flex;
		justify-content: space-between;
		width: 100%;
		margin-bottom: 35px;
	}

	@include media($breakpoint-mobile) {
		margin-bottom: 32px;
		padding: 0;
	}

	&__item {
		display: block;
		margin-bottom: 40px;

		@include media($breakpoint-tablet) {
			margin-bottom: 0;
		}

		&:last-child {
			margin-bottom: 0;
		}
	}

	&__link {
		position: relative;
		display: block;
		width: 100%;
		padding: 5px 11px;
		font-weight: 500;
		text-transform: uppercase;
		opacity: var(--opacity-half);

		@include font(24px, 29px, $color-text);

		@include media($breakpoint-desktop) {
			font-size: 20px;
		}

		@include media($breakpoint-tablet) {
			padding: 0 0 8px 0;
			font-size: 18px;
		}

		@include media($breakpoint-mobile) {
			padding: 0 0 10px;
			font-size: 12px;
			line-height: 15px;
		}

		@include media($breakpoint-small) {
			font-size: 11px;
		}

		&:hover {
			opacity: 1;
		}

		&::before {
			@include media($breakpoint-tablet) {
				content: "";
				position: absolute;
				bottom: 0;
				left: 0;
				display: none;
				width: 100%;
				height: 2px;
				background: $color-text;
				opacity: 0.1;
			}
		}

		&::after {
			@include media($breakpoint-tablet) {
				content: "";
				position: absolute;
				bottom: 0;
				left: 0;
				width: 0;
				height: 2px;
				background: $color-yellow;
			}
		}
	}

	&__icon {
		position: absolute;
		left: 8px;
		top: 8px;
		width: 24px;
		height: 24px;
		opacity: 0;

		@include media($breakpoint-tablet) {
			display: none;
		}

		circle {
			stroke-width: 2;
		}
	}

	&__ring {
		fill: none;
		stroke: var(--color-ring);
	}

	&__circle {
		fill: none;
		stroke: $color-yellow;
		stroke-dasharray: 300;
		stroke-dashoffset: 300;
		transition: all 4s ease-in-out;
	}

	&__item--active {
		.advanced-nav__link {
			padding-left: 54px;
			opacity: 1;

			@include media($breakpoint-tablet) {
				padding-left: 0;

				&::before {
					display: block;
				}

				&::after {
					width: 100%;
					transition: all 4.8s linear;
				}
			}
		}

		.advanced-nav__icon {
			opacity: 1;
			transition: all 0s 0.2s;
		}

		.advanced-nav__circle {
			animation: advanced-nav-dash 24.8s linear infinite;
		}
	}

	&--paused {
		.advanced-nav__circle {
			animation-play-state: paused;
		}
	}

	&--still {
		.advanced-nav__circle {
			animation: none;
			stroke-dashoffset: 0;
		}

		.advanced-nav__link::after {
			transition: none;
		}
	}
}

.advanced-item {
	position: relative;

	@include media($breakpoint-mobile) {
		padding-bottom: 60px;
	}

	&--hidden {
		position: absolute;
		left: 0;
		top: 0;
		z-index: -1;
		width: 0;
		height: 0;
		overflow: hidden;
		opacity: 0;
		visibility: hidden;
	}

	&__plus-wrapper {
		position: absolute;
		bottom: 23px;
		left: -207px;
		animation: rotate-plus 30s linear infinite;

		@include media($breakpoint-tablet) {
			right: -61px;
			bottom: -5px;
			left: auto;
		}
	}

	&__plus {
		position: relative;
		font-size: 439px;
		color: $color-ghost;
		opacity: 0.5;

		@include media($breakpoint-tablet) {
			font-size: 247px;
		}
	}

	&__text {
		position: relative;
		z-index: 2;
		font-weight: 600;

		@include font(42px, 64px, var(--color-text-soft));

		@include media($breakpoint-desktop) {
			font-size: 36px;
			line-height: 50px;
		}

		@include media($breakpoint-mobile) {
			font-size: 20px;
			line-height: 32px;
		}

		:deep(span) {
			color: $color-accent-text;
		}
	}
}

@keyframes advanced-nav-dash {
	0% {
		stroke-dashoffset: 300;
	}

	100% {
		stroke-dashoffset: 0;
	}
}
</style>
