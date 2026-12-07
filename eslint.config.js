import js from '@eslint/js';
import vue from 'eslint-plugin-vue';
import globals from 'globals';

export default [
	{ ignores: ['.nuxt/', '.output/', 'dist/', 'node_modules/'] },
	js.configs.recommended,
	...vue.configs['flat/recommended'],
	{
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
				clearError: 'readonly',
				defineNuxtConfig: 'readonly',
				definePageMeta: 'readonly',
				navigateTo: 'readonly',
				useHead: 'readonly',
				useRoute: 'readonly',
				useRuntimeConfig: 'readonly',
			},
		},
		rules: {
			'vue/html-indent': ['warn', 'tab'],
			'vue/max-attributes-per-line': 'off',
			'vue/no-v-html': 'off',
			'vue/singleline-html-element-content-newline': 'off',
			'vue/html-self-closing': ['warn', { html: { void: 'always', normal: 'never', component: 'always' } }],
		},
	},
	{
		files: ['app/app.vue', 'app/error.vue', 'app/pages/**/*.vue'],
		rules: {
			'vue/multi-word-component-names': 'off',
		},
	},
];
