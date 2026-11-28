import ukraineFlag from '~/assets/img/ukraine.svg';
import britainFlag from '~/assets/img/britain.svg';
import polandFlag from '~/assets/img/poland.svg';

export const languages = [
	{ code: 'uk', title: 'Українська', flag: ukraineFlag },
	{ code: 'en', title: 'English', flag: britainFlag },
	{ code: 'pl', title: 'Polski', flag: polandFlag },
];

export const themes = [
	{ mode: 'dark', icon: 'icon-night' },
	{ mode: 'light', icon: 'icon-sun' },
];

export const header = {
	uk: { languageLabel: 'Мова', themes: ['Темна тема', 'Світла тема'] },
	en: { languageLabel: 'Language', themes: ['Dark theme', 'Light theme'] },
	pl: { languageLabel: 'Język', themes: ['Motyw ciemny', 'Motyw jasny'] },
};
