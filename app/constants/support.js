export const supportEmail = 'support@example.com';

export const support = {
	uk: {
		title: 'Підтримка',
		closeLabel: 'Закрити',
		fields: [
			{ name: 'name', label: 'Ім’я', type: 'text', placeholder: 'Введіть ваше ім’я ...', required: true },
			{ name: 'email', label: 'Пошта', type: 'email', placeholder: 'Введіть вашу пошту ...', required: true },
			{ name: 'message', label: 'Повідомлення', placeholder: 'Ваше повідомлення ...', textarea: true },
		],
		submit: 'Надіслати',
		note: 'Повідомлення буде надіслано на пошту:',
	},
	en: {
		title: 'Support',
		closeLabel: 'Close',
		fields: [
			{ name: 'name', label: 'Name', type: 'text', placeholder: 'Enter your name ...', required: true },
			{ name: 'email', label: 'Email', type: 'email', placeholder: 'Enter your email ...', required: true },
			{ name: 'message', label: 'Message', placeholder: 'Your message ...', textarea: true },
		],
		submit: 'Send',
		note: 'The message will be sent to:',
	},
	pl: {
		title: 'Pomoc',
		closeLabel: 'Zamknij',
		fields: [
			{ name: 'name', label: 'Imię', type: 'text', placeholder: 'Wpisz swoje imię ...', required: true },
			{ name: 'email', label: 'E-mail', type: 'email', placeholder: 'Wpisz swój e-mail ...', required: true },
			{ name: 'message', label: 'Wiadomość', placeholder: 'Twoja wiadomość ...', textarea: true },
		],
		submit: 'Wyślij',
		note: 'Wiadomość zostanie wysłana na adres:',
	},
};
