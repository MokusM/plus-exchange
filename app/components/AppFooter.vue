<script setup>
import { footer as footerTexts } from '~/constants/footer';
import { useLanguage } from '~/composables/useLanguage';

const footer = useLanguage().localize(footerTexts);
</script>

<template>
	<footer class="footer">
		<div class="wrapper">
			<div class="footer__row">
				<div class="footer__copyright">{{ footer.copyright }}</div>
				<a
					v-for="(link, index) in footer.links"
					:key="`footer-link-${index}`"
					href="#"
					class="footer__link"
					:class="{ 'footer__link--first': index === 0 }"
					@click.prevent
				>
					{{ link }}
				</a>
			</div>
		</div>
	</footer>
</template>

<style scoped lang="scss">
.footer {
	width: 100%;
	min-width: $min-width;
	text-align: left;

	&__row {
		display: flex;
		justify-content: space-between;
		padding: 65px 0;
		border-top: 1px solid var(--color-footer-line);

		@include media($breakpoint-mobile) {
			flex-direction: column;
		}
	}

	&__copyright {
		font-weight: 500;

		@include font(14px, 17px, $color-white);

		@include media($breakpoint-mobile) {
			margin-bottom: 49px;
		}
	}

	&__link {
		font-weight: 500;

		@include font(14px, 17px, $color-white);

		&:hover {
			color: $color-accent-text;
		}

		&--first {
			margin: 0 7.6% 0 auto;

			@include media($breakpoint-mobile) {
				margin: 0 0 36px;
			}
		}
	}
}
</style>
