<script setup>
import { ref, computed } from 'vue';
import { onClickOutside, useColorMode, useMounted } from '@vueuse/core';
import { header, languages, themes } from '~/constants/header';
import { useLanguage } from '~/composables/useLanguage';

const { language, setLanguage, localize } = useLanguage();
const text = localize(header);
const mode = useColorMode({ storageKey: 'plus-theme', initialValue: 'dark' });
const isMounted = useMounted();
const activeMode = computed(() => (isMounted.value ? mode.value : 'dark'));
const languageBox = ref(null);
const isLanguageOpen = ref(false);

const selectLanguage = (code) => {
	setLanguage(code);
	isLanguageOpen.value = false;
};

onClickOutside(languageBox, () => {
	isLanguageOpen.value = false;
});
</script>

<template>
	<header class="header">
		<div class="wrapper header__wrapper">
			<NuxtLink to="/" class="logo" aria-label="PLUS">
				<svg aria-hidden="true" width="116" height="30" viewBox="0 0 116 30" fill="none">
					<path d="M50.943 24H44.8856V0H38.8281V30H44.8856H50.943H57.0004V24H50.943Z" fill="currentColor" />
					<g class="logo__plus">
						<path d="M12.1149 18V12H6.05744V18H0V24H6.05744V30H12.1149V24H18.1723V18H12.1149Z" fill="#FFCE00" />
					</g>
					<path
						d="M21.2002 0H18.1715H12.1141H6.05664V6V9H12.1141V6H18.1715H21.2002C24.5318 6 27.2577 8.7 27.2577 12C27.2577 15.3 24.5318 18 21.2002 18V24C27.8937 24 33.3151 18.63 33.3151 12C33.3151 5.37 27.8937 0 21.2002 0Z"
						fill="currentColor"
					/>
					<path
						d="M79.4731 18C79.4731 21.3 76.7473 24 73.4157 24C70.0841 24 67.3582 21.3 67.3582 18V0H61.3008V18C61.3008 24.63 66.7222 30 73.4157 30C80.1091 30 85.5305 24.63 85.5305 18V0H79.4731V18Z"
						fill="currentColor"
					/>
					<path
						d="M106.792 12H103.763H100.735C99.0688 12 97.7059 10.65 97.7059 9C97.7059 7.35 99.0688 6 100.735 6H103.763H106.792C108.458 6 109.821 7.35 109.821 9H115.878C115.878 4.05 111.789 0 106.792 0H103.763H100.735C95.7372 0 91.6484 4.05 91.6484 9C91.6484 13.95 95.7372 18 100.735 18H103.763H106.792C108.458 18 109.821 19.35 109.821 21C109.821 22.65 108.458 24 106.792 24H103.763H100.735C99.0688 24 97.7059 22.65 97.7059 21H91.6484C91.6484 25.95 95.7372 30 100.735 30H103.763H106.792C111.789 30 115.878 25.95 115.878 21C115.878 16.05 111.82 12 106.792 12Z"
						fill="currentColor"
					/>
				</svg>
			</NuxtLink>
			<div ref="languageBox" class="language" :class="{ 'language--active': isLanguageOpen }">
				<button
					type="button"
					class="language__select"
					:aria-label="`${text.languageLabel}: ${language.title}`"
					:title="`${text.languageLabel}: ${language.title}`"
					:aria-expanded="isLanguageOpen"
					@click="isLanguageOpen = !isLanguageOpen"
					@keydown.esc="isLanguageOpen = false"
				>
					<img class="language__flag" :src="language.flag" alt="" />
					<i class="language__arrow icon-arr" aria-hidden="true"></i>
				</button>
				<ul class="language__list" @keydown.esc="isLanguageOpen = false">
					<li
						v-for="(item, index) in languages"
						:key="`language-item-${index}`"
						class="language__item"
						:class="{ 'language__item--active': item.code === language.code }"
					>
						<button
							type="button"
							class="language__link"
							:lang="item.code"
							:aria-label="item.title"
							:title="item.title"
							:aria-current="item.code === language.code"
							@click="selectLanguage(item.code)"
						>
							<img class="language__flag language__flag--small" :src="item.flag" alt="" />
						</button>
					</li>
				</ul>
			</div>
			<div class="theme">
				<button
					v-for="(theme, index) in themes"
					:key="`theme-item-${index}`"
					type="button"
					class="theme__item"
					:class="{ 'theme__item--active': theme.mode === activeMode }"
					:aria-label="text.themes[index]"
					:aria-pressed="theme.mode === activeMode"
					@click="mode = theme.mode"
				>
					<i :class="theme.icon" aria-hidden="true"></i>
				</button>
			</div>
		</div>
	</header>
</template>

<style scoped lang="scss">
.header {
	position: relative;
	z-index: $z-header;
	width: 100%;
	min-width: $min-width;
	padding: 67px 0 20px;
	text-align: left;

	@include media($breakpoint-mobile) {
		padding-top: 30px;
	}

	&__wrapper {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
}

.logo {
	color: $color-text;

	&__plus {
		position: relative;
		transform-origin: 9px 21px;
		animation: rotate-plus-logo 15s ease-in-out infinite;
	}

	&:hover {
		.logo__plus {
			animation: rotate-plus 2s ease-in-out 0s;
		}
	}
}

.language {
	position: relative;
	width: 70px;
	height: 37px;
	margin-right: 8px;
	margin-left: auto;
	border-radius: 2px;
	background: $color-control;

	&__select {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 70px;
		height: 37px;
		padding-right: 18px;
		border-radius: 2px;
		background: $color-control;
		transition: all 0s;
	}

	&__arrow {
		position: absolute;
		right: 18px;
		top: 15px;
		font-size: 8px;
		color: $color-gray;
		transition: all 0.3s;
	}

	&__flag {
		width: 17px;

		&--small {
			width: 16px;
		}
	}

	&__list {
		position: absolute;
		left: 0;
		top: 100%;
		display: none;
		border-radius: 0 0 2px 2px;
		background: $color-surface;
	}

	&__item {
		&--active {
			background: $color-surface-hover;
		}
	}

	&__link {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 70px;
		height: 37px;
		padding-right: 18px;
	}

	&--active {
		background: $color-surface;

		.language__select {
			background: $color-surface;
		}

		.language__arrow {
			transform: scale(1, -1);
		}

		.language__list {
			display: block;
		}
	}
}

.theme {
	display: flex;

	&__item {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 40px;
		height: 37px;
		border-bottom: 1px solid var(--color-control-line);
		background: $color-control;
		font-size: 15px;
		color: var(--color-icon-dim);

		&--active {
			border-bottom: 1px solid $color-text;
			color: $color-text;
		}

		&:hover {
			color: $color-text;
		}
	}
}

@keyframes rotate-plus-logo {
	0% {
		transform: rotate(0deg);
	}

	90% {
		transform: rotate(0deg);
	}

	100% {
		transform: rotate(360deg);
	}
}
</style>
