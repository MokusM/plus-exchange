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
		sent: 'Дякуємо, повідомлення прийнято. Це демо, тож лист нікуди не піде; у справжньому сервісі відповідь прийшла б на вказану пошту.',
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
		sent: 'Thank you, your message has been received. This is a demo, so no email is actually sent; a real service would reply to the address you entered.',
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
		sent: 'Dziękujemy, wiadomość została przyjęta. To wersja demo, więc e-mail nigdzie nie trafi; prawdziwy serwis odpowiedziałby na podany adres.',
	},
};
