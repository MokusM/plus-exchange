export const steps = {
	title: 'Конвертер',
	titleDesktop: 'криптовалюти',
	list: [
		{ title: 'Деталі', to: '/exchange' },
		{ title: 'Очікування депозиту', to: '/exchange/deposit' },
		{ title: 'Підтвердження' },
		{ title: 'Обмін' },
		{ title: 'Завершення', to: '/exchange/done' },
	],
};

export const breadcrumbs = {
	exchange: [{ title: 'PLUS', to: '/' }, { title: 'Обмін' }],
	done: [{ title: 'PLUS', to: '/' }, { title: 'Обмін', to: '/exchange' }, { title: 'Виконано' }],
};

export const details = {
	title: '1. Оберіть монети для обміну та вкажіть суму.',
	description: 'Будь ласка, уважно перевірте адресу отримувача й деталі замовлення, потім натисніть кнопку «Обмін»',
	address: { label: 'Адреса', placeholder: 'Введіть адресу гаманця ...' },
	identifier: { label: 'Ідентифікатор', placeholder: 'Введіть ідентифікатор ...' },
	email: { label: 'Пошта', placeholder: 'Ваш email ...' },
	checks: [
		{ title: 'Не запам’ятовувати введені дані' },
		{ title: 'З правилами сервісу ознайомлений і згоден', required: true },
		{ title: 'Отримати деталі на пошту' },
	],
	info: 'Остаточний обмінний курс буде фіксованим',
	submit: 'Обмін',
};

export const deposit = {
	title: '2. Надсилаємо',
	copyLabel: 'Скопіювати суму',
	description: 'Обмін почнеться автоматично, щойно депозит надійде на вказану нижче адресу.',
	addressTitle: 'Адреса депозиту',
	copy: 'Copy',
	copied: 'Copied',
	rateLock: 'The rate is fixed for 30 minutes',
	infoTitle: 'Деталі заявки',
	receiveTitle: 'Ви отримуєте',
	depositTitle: 'Депозит',
	note: 'Більше нічого робити не потрібно: після підтвердження платежу сторінка оновиться автоматично',
};

export const done = {
	title: 'Обмін виконано',
	text: 'Обмін почнеться автоматично, щойно депозит надійде на вказану нижче адресу.',
	infoTitle: 'Деталі обміну',
	time: 'Час, витрачений на цей обмін: 00:06:54',
	receiveTitle: 'Обмін на',
	depositTitle: 'Депозит',
	newExchange: 'Новий обмін',
	support: 'Підтримка',
};
