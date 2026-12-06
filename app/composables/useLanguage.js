import { computed, nextTick, onMounted } from 'vue';
import { useStorage, createSharedComposable } from '@vueuse/core';
import { languages } from '~/constants/header';

export const useLanguage = createSharedComposable(() => {
	const route = useRoute();
	const code = useStorage('plus-language', languages[0].code, undefined, { initOnMounted: true });
	const language = computed(() => languages.find((item) => item.code === code.value) || languages[0]);

	const setLanguage = (value) => {
		code.value = value;
	};

	onMounted(async () => {
		if (languages.some((item) => item.code === route.query.lang)) setLanguage(route.query.lang);

		await nextTick();
		document.documentElement.classList.remove('language-pending');
	});

	const localize = (texts) => computed(() => texts[language.value.code]);

	return { language, setLanguage, localize };
});
