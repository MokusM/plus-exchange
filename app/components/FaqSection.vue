<script setup>
import { ref } from 'vue';
import gsap from 'gsap';
import { usePreferredReducedMotion } from '@vueuse/core';
import { faq as faqTexts } from '~/constants/faq';
import { useLanguage } from '~/composables/useLanguage';
import { useParallax } from '~/composables/useParallax';

const faq = useLanguage().localize(faqTexts);
const motion = usePreferredReducedMotion();
const title = ref(null);
const plusFirst = ref(null);
const plusSecond = ref(null);
const answers = ref([]);
const active = ref(null);

useParallax(() => [
	[title.value, 112],
	[plusFirst.value, 100],
	[plusSecond.value, 70],
]);

const toggle = (index) => {
	active.value = active.value === index ? null : index;

	answers.value.forEach((answer, answerIndex) => {
		gsap.to(answer, {
			duration: motion.value === 'reduce' ? 0 : 0.4,
			ease: 'sine.inOut',
			height: answerIndex === active.value ? 'auto' : 0,
		});
	});
};
</script>

<template>
	<section class="faq">
		<div class="wrapper">
			<div class="faq__plus-wrapper faq__plus-wrapper--first" aria-hidden="true">
				<i ref="plusFirst" class="faq__plus faq__plus--first icon-plus"></i>
			</div>
			<div class="faq__plus-wrapper faq__plus-wrapper--second" aria-hidden="true">
				<i ref="plusSecond" class="faq__plus faq__plus--second icon-plus"></i>
			</div>
			<h2 ref="title" class="faq__title">{{ faq.title }}</h2>
			<ul class="faq__list">
				<li
					v-for="(item, index) in faq.items"
					:key="`faq-item-${index}`"
					class="faq-item"
					:class="{ 'faq-item--active': index === active }"
				>
					<div class="faq-item__line faq-item__line--top"></div>
					<button type="button" class="faq-item__link" :aria-expanded="index === active" @click="toggle(index)">
						<span>{{ item.question }}</span>
						<i class="faq-item__icon icon-plus" aria-hidden="true"></i>
					</button>
					<div ref="answers" class="faq-item__answer">
						<p class="faq-item__text">{{ item.answer }}</p>
					</div>
					<div class="faq-item__line faq-item__line--bottom"></div>
				</li>
			</ul>
		</div>
	</section>
</template>

<style scoped lang="scss">
.faq {
	position: relative;
	padding: 50px 0 192px;

	@include media($breakpoint-mobile) {
		padding-top: 18px;
		padding-bottom: 54px;
	}

	&__plus-wrapper {
		position: absolute;

		&--first {
			right: calc(100% - 38px);
			top: 185px;
			animation: rotate-plus 60s linear infinite;
		}

		&--second {
			left: calc(100% + 80px);
			top: 644px;
			animation: rotate-plus 40s linear infinite;
		}
	}

	&__plus {
		color: $color-ghost;
		opacity: 0.5;

		&--first {
			position: relative;
			font-size: 441px;
		}

		&--second {
			font-size: 167px;
		}
	}

	&__title {
		margin-bottom: 41px;
		padding: 15px 0;
		font-weight: 700;
		text-transform: uppercase;

		@include font(70px, 85px, $color-ghost);

		@include media($breakpoint-mobile) {
			text-align: center;
		}
	}

	&__list {
		max-width: 872px;
		margin: 0 0 0 auto;
	}
}

.faq-item {
	position: relative;
	margin-bottom: -1px;

	&__line {
		position: absolute;
		left: 0;
		width: 100%;
		height: 1px;
		background: var(--color-faq-line);
		overflow: hidden;

		&::before {
			content: "";
			position: absolute;
			top: 0;
			left: -100%;
			width: 100%;
			height: 100%;
			background: linear-gradient(90deg, $color-yellow 0%, rgba(255, 206, 0, 0) 100%);
			transition: all 0.6s 0.3s;
		}

		&--top {
			top: 0;
		}

		&--bottom {
			bottom: 0;
		}
	}

	&__link {
		position: relative;
		display: block;
		width: 100%;
		padding: 33px 45px 33px 0;
		font-weight: 500;

		@include font(24px, 29px, $color-text);

		@include media($breakpoint-mobile) {
			font-size: 20px;
			line-height: 24px;
		}

		&:hover {
			color: $color-accent-text;
		}
	}

	&__icon {
		position: absolute;
		right: 0;
		top: 41%;
		font-size: 17px;
		opacity: 0.5;
		transition: all 0.3s;
	}

	&__answer {
		height: 0;
		overflow: hidden;
	}

	&__text {
		padding-bottom: 32px;
		font-weight: 400;

		@include font(18px, 28px, $color-text);
	}

	&--active {
		z-index: 2;

		.faq-item__link {
			padding-bottom: 24px;
			color: $color-accent-text;
		}

		.faq-item__icon {
			transform: rotate(225deg);
		}

		.faq-item__line {
			background: $color-background;

			&::before {
				left: 0;
			}
		}
	}
}
</style>
