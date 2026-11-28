<script setup>
import { copyright, footerLinks } from '~/constants/footer';
</script>

<template>
	<footer class="footer">
		<div class="wrapper">
			<div class="footer__row">
				<div class="footer__copyright">{{ copyright }}</div>
				<a
					v-for="(link, index) in footerLinks"
					:key="`footer-link-${index}`"
					href="#"
					class="footer__link"
					:class="{ 'footer__link--first': index === 0 }"
					@click.prevent
				>
					{{ link.title }}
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
		border-top: 1px solid rgba(229, 229, 229, 0.2);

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
			color: $color-yellow;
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
