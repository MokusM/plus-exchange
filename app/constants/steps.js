const routes = ['/exchange', '/exchange/deposit', null, null, '/exchange/done'];

const list = (titles) => titles.map((title, index) => ({ title, to: routes[index] }));

export const steps = {
	uk: {
		title: 'Конвертер',
		titleDesktop: 'криптовалюти',
		list: list(['Деталі', 'Очікування депозиту', 'Підтвердження', 'Обмін', 'Завершення']),
		breadcrumbs: {
			exchange: [{ title: 'PLUS', to: '/' }, { title: 'Обмін' }],
			done: [{ title: 'PLUS', to: '/' }, { title: 'Обмін', to: '/exchange' }, { title: 'Виконано' }],
		},
		pageTitles: { home: 'Обмін криптовалют', details: 'Обмін', deposit: 'Очікування депозиту', done: 'Обмін виконано' },
		description: 'PLUS — обмін криптовалют без реєстрації за фіксованим курсом. Демонстраційна версія інтерфейсу.',
	},
	en: {
		title: 'Crypto',
		titleDesktop: 'converter',
		list: list(['Details', 'Awaiting deposit', 'Confirmation', 'Exchange', 'Completion']),
		breadcrumbs: {
			exchange: [{ title: 'PLUS', to: '/' }, { title: 'Exchange' }],
			done: [{ title: 'PLUS', to: '/' }, { title: 'Exchange', to: '/exchange' }, { title: 'Completed' }],
		},
		pageTitles: { home: 'Crypto exchange', details: 'Exchange', deposit: 'Awaiting deposit', done: 'Exchange completed' },
		description: 'PLUS is a no-registration crypto exchange with a fixed rate. Interface demo.',
	},
	pl: {
		title: 'Konwerter',
		titleDesktop: 'kryptowalut',
		list: list(['Szczegóły', 'Oczekiwanie na depozyt', 'Potwierdzenie', 'Wymiana', 'Zakończenie']),
		breadcrumbs: {
			exchange: [{ title: 'PLUS', to: '/' }, { title: 'Wymiana' }],
			done: [{ title: 'PLUS', to: '/' }, { title: 'Wymiana', to: '/exchange' }, { title: 'Wykonano' }],
		},
		pageTitles: { home: 'Wymiana kryptowalut', details: 'Wymiana', deposit: 'Oczekiwanie na depozyt', done: 'Wymiana wykonana' },
		description: 'PLUS to wymiana kryptowalut bez rejestracji po stałym kursie. Wersja demonstracyjna interfejsu.',
	},
};

export const details = {
	uk: {
		title: '1. Оберіть монети для обміну та вкажіть суму.',
		description: 'Будь ласка, уважно перевірте адресу отримувача й деталі замовлення, потім натисніть кнопку «Обмін»',
		address: { label: 'Адреса', placeholder: 'Введіть адресу гаманця ...' },
		identifier: { label: 'Ідентифікатор', placeholder: 'Введіть ідентифікатор ...' },
		email: { label: 'Пошта', placeholder: 'Ваш email ...' },
		checks: [
			{ name: 'forget', title: 'Не запам’ятовувати введені дані' },
			{ name: 'rules', title: 'З правилами сервісу ознайомлений і згоден', required: true },
			{ name: 'sendEmail', title: 'Отримати деталі на пошту' },
		],
		info: 'Остаточний обмінний курс буде фіксованим',
		submit: 'Обмін',
	},
	en: {
		title: '1. Choose the coins to exchange and enter the amount.',
		description: 'Please check the recipient address and the order details carefully, then press the “Exchange” button',
		address: { label: 'Address', placeholder: 'Enter your wallet address ...' },
		identifier: { label: 'Identifier', placeholder: 'Enter the identifier ...' },
		email: { label: 'Email', placeholder: 'Your email ...' },
		checks: [
			{ name: 'forget', title: 'Don’t remember the entered data' },
			{ name: 'rules', title: 'I have read and agree to the service rules', required: true },
			{ name: 'sendEmail', title: 'Send the details to my email' },
		],
		info: 'The final exchange rate will be fixed',
		submit: 'Exchange',
	},
	pl: {
		title: '1. Wybierz monety do wymiany i podaj kwotę.',
		description: 'Prosimy dokładnie sprawdzić adres odbiorcy i szczegóły zamówienia, a następnie kliknąć przycisk „Wymiana”',
		address: { label: 'Adres', placeholder: 'Wpisz adres portfela ...' },
		identifier: { label: 'Identyfikator', placeholder: 'Wpisz identyfikator ...' },
		email: { label: 'E-mail', placeholder: 'Twój e-mail ...' },
		checks: [
			{ name: 'forget', title: 'Nie zapamiętuj wprowadzonych danych' },
			{ name: 'rules', title: 'Zapoznałem się z regulaminem i akceptuję go', required: true },
			{ name: 'sendEmail', title: 'Wyślij szczegóły na e-mail' },
		],
		info: 'Ostateczny kurs wymiany będzie stały',
		submit: 'Wymiana',
	},
};

export const deposit = {
	uk: {
		title: '2. Надсилаємо',
		copyLabel: 'Скопіювати суму',
		description: 'Обмін почнеться автоматично, щойно депозит надійде на вказану нижче адресу.',
		addressTitle: 'Адреса депозиту',
		infoTitle: 'Деталі заявки',
		receiveTitle: 'Ви отримуєте',
		depositTitle: 'Депозит',
		note: 'Після підтвердження платежу сторінка оновиться автоматично. Уже надіслали — натисніть «Платіж надіслано»',
		next: 'Платіж надіслано',
		copy: 'Копіювати',
		copied: 'Скопійовано',
		rateLock: 'Курс зафіксовано на 30 хвилин',
	},
	en: {
		title: '2. Sending',
		copyLabel: 'Copy the amount',
		description: 'The exchange will start automatically as soon as the deposit arrives at the address below.',
		addressTitle: 'Deposit address',
		infoTitle: 'Order details',
		receiveTitle: 'You receive',
		depositTitle: 'Deposit',
		note: 'The page will update automatically once the payment is confirmed. Already sent it? Press “Payment sent”',
		next: 'Payment sent',
		copy: 'Copy',
		copied: 'Copied',
		rateLock: 'The rate is fixed for 30 minutes',
	},
	pl: {
		title: '2. Wysyłamy',
		copyLabel: 'Skopiuj kwotę',
		description: 'Wymiana rozpocznie się automatycznie, gdy tylko depozyt dotrze na podany niżej adres.',
		addressTitle: 'Adres depozytu',
		infoTitle: 'Szczegóły zlecenia',
		receiveTitle: 'Otrzymujesz',
		depositTitle: 'Depozyt',
		note: 'Po potwierdzeniu płatności strona odświeży się automatycznie. Już wysłano? Kliknij „Płatność wysłana”',
		next: 'Płatność wysłana',
		copy: 'Kopiuj',
		copied: 'Skopiowano',
		rateLock: 'Kurs jest stały przez 30 minut',
	},
};

export const done = {
	uk: {
		title: 'Обмін виконано',
		text: 'Монети надіслано на вашу адресу. Деталі обміну й хеш транзакції — нижче.',
		infoTitle: 'Деталі обміну',
		time: 'Час, витрачений на цей обмін: 00:06:54',
		receiveTitle: 'Обмін на',
		depositTitle: 'Депозит',
		newExchange: 'Новий обмін',
		support: 'Підтримка',
	},
	en: {
		title: 'Exchange completed',
		text: 'The coins have been sent to your address. The exchange details and the transaction hash are below.',
		infoTitle: 'Exchange details',
		time: 'Time spent on this exchange: 00:06:54',
		receiveTitle: 'Exchanged for',
		depositTitle: 'Deposit',
		newExchange: 'New exchange',
		support: 'Support',
	},
	pl: {
		title: 'Wymiana wykonana',
		text: 'Monety zostały wysłane na Twój adres. Szczegóły wymiany i hash transakcji znajdziesz poniżej.',
		infoTitle: 'Szczegóły wymiany',
		time: 'Czas poświęcony na tę wymianę: 00:06:54',
		receiveTitle: 'Wymiana na',
		depositTitle: 'Depozyt',
		newExchange: 'Nowa wymiana',
		support: 'Pomoc',
	},
};
