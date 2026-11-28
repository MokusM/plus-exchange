export const support = {
	title: 'Підтримка',
	closeLabel: 'Закрити',
	fields: [
		{ name: 'name', label: 'Ім’я', type: 'text', placeholder: 'Введіть ваше ім’я ...', required: true },
		{ name: 'email', label: 'Пошта', type: 'email', placeholder: 'Введіть вашу пошту ...', required: true },
		{ name: 'message', label: 'Повідомлення', placeholder: 'Ваше повідомлення ...', textarea: true },
	],
	submit: 'Надіслати',
	note: 'Повідомлення буде надіслано на пошту:',
	email: 'support@example.com',
};
