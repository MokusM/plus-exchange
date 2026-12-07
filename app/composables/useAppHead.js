import { computed } from 'vue';
import boldFont from '~/assets/fonts/Montserrat-Bold.woff2';
import { steps } from '~/constants/steps';
import { languages } from '~/constants/header';
import { useLanguage } from '~/composables/useLanguage';

const codes = languages.map((item) => item.code);
const themeScript = "try { if (localStorage.getItem('plus-theme') === 'light') document.documentElement.classList.add('light'); } catch {}";

const fullTitle = (title) => (title && title !== 'PLUS' ? `PLUS — ${title}` : 'PLUS');

const languageScript = (texts) =>
	`(() => { if (document.body) return; const codes = ${JSON.stringify(codes)}; const texts = ${JSON.stringify(texts)}; let code = new URLSearchParams(location.search).get('lang'); try { if (!codes.includes(code)) code = localStorage.getItem('plus-language'); } catch {} if (!codes.includes(code) || code === codes[0]) return; const root = document.documentElement; root.lang = code; document.title = texts[code].title; document.querySelector('meta[name="description"]')?.setAttribute('content', texts[code].description); root.classList.add('language-pending'); setTimeout(() => root.classList.remove('language-pending'), 3000); })()`;

export function useAppHead(getTitle) {
	const { app } = useRuntimeConfig();
	const { language } = useLanguage();
	const texts = computed(() => Object.fromEntries(codes.map((code) => [code, { title: fullTitle(getTitle(code)), description: steps[code].description }])));
	const text = computed(() => texts.value[language.value.code]);

	useHead({
		title: () => text.value.title,
		htmlAttrs: { lang: () => language.value.code },
		meta: [{ name: 'description', content: () => text.value.description, tagPriority: 40 }],
		link: [
			{ rel: 'preload', as: 'font', type: 'font/woff2', href: boldFont, crossorigin: '' },
			{ rel: 'icon', type: 'image/svg+xml', href: `${app.baseURL}favicon.svg` },
		],
		script: [
			{ innerHTML: themeScript, tagPosition: 'head' },
			{ innerHTML: () => languageScript(texts.value), tagPosition: 'head' },
		],
	});
}
