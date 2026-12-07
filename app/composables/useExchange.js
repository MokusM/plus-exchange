import { ref, computed, watch, onMounted } from 'vue';
import { createSharedComposable } from '@vueuse/core';
import { currencies, exchange, exchangeText } from '~/constants/currencies';
import { useLanguage } from '~/composables/useLanguage';

const findCurrency = (code) => currencies.find((currency) => currency.code === code) || currencies[0];

const toNumber = (value) => Number(String(value).replace(',', '.'));

const numberFormat = new Intl.NumberFormat('en-US', {
	useGrouping: false,
	maximumFractionDigits: 8,
	maximumSignificantDigits: 4,
	roundingPriority: 'morePrecision',
});

const formatNumber = (value) => (Number.isFinite(value) ? numberFormat.format(value) : '');

const convert = (value, from, to) => {
	const amount = toNumber(value);

	if (!value || Number.isNaN(amount)) {
		return '';
	}

	return formatNumber((amount * to.rate) / from.rate);
};

const defaults = () => ({
	from: currencies[0].code,
	to: currencies[1].code,
	give: exchange.defaultGive,
	receive: convert(exchange.defaultGive, currencies[0], currencies[1]),
	address: '',
	identifier: '',
	email: '',
	forget: false,
	rules: false,
	sendEmail: false,
});

const storageKey = 'plus-exchange-v1';
const keys = Object.keys(defaults());

const readSaved = () => {
	try {
		const saved = JSON.parse(sessionStorage.getItem(storageKey) || localStorage.getItem(storageKey) || '{}');

		return Object.fromEntries(Object.entries(saved).filter(([key]) => keys.includes(key)));
	} catch {
		return {};
	}
};

const save = (value) => {
	try {
		const [keep, drop] = value.forget ? [sessionStorage, localStorage] : [localStorage, sessionStorage];

		keep.setItem(storageKey, JSON.stringify(value));
		drop.removeItem(storageKey);
	} catch {
		return;
	}
};

export const useExchange = createSharedComposable(() => {
	const state = ref(defaults());
	let isLoaded = false;
	const texts = useLanguage().localize(exchangeText);

	const from = computed(() => findCurrency(state.value.from));
	const to = computed(() => findCurrency(state.value.to));
	const hasAmount = computed(() => toNumber(state.value.give) > 0);
	const give = computed(() => (hasAmount.value ? state.value.give : exchange.defaultGive));
	const receive = computed(() => (hasAmount.value ? state.value.receive : convert(exchange.defaultGive, from.value, to.value)));
	const giveValue = computed(() => formatNumber(toNumber(give.value)));
	const giveAmount = computed(() => `${giveValue.value} ${from.value.code}`);
	const receiveAmount = computed(() => `${formatNumber(toNumber(receive.value))} ${to.value.code}`);
	const rate = computed(() => {
		const value = formatNumber(to.value.rate / from.value.rate);

		return `${texts.value.rateLabel} 1 ${from.value.code} = ${value} ${to.value.code}`;
	});

	const setGive = (value) => {
		state.value.give = value;
		state.value.receive = convert(value, from.value, to.value);
	};

	const setReceive = (value) => {
		state.value.receive = value;
		state.value.give = convert(value, to.value, from.value);
	};

	const setFrom = (currency) => {
		if (currency.code === state.value.to) {
			state.value.to = state.value.from;
		}

		state.value.from = currency.code;
		setGive(state.value.give);
	};

	const setTo = (currency) => {
		if (currency.code === state.value.from) {
			state.value.from = state.value.to;
		}

		state.value.to = currency.code;
		setGive(state.value.give);
	};

	const swap = () => {
		const code = state.value.from;

		state.value.from = state.value.to;
		state.value.to = code;
		setGive(state.value.give);
	};

	const finish = () => {
		if (state.value.forget) {
			state.value = defaults();
		}
	};

	watch(
		state,
		(value) => {
			if (isLoaded) save(value);
		},
		{ deep: true },
	);

	onMounted(() => {
		state.value = { ...defaults(), ...readSaved() };
		isLoaded = true;
	});

	return { state, from, to, giveValue, giveAmount, receiveAmount, rate, setGive, setReceive, setFrom, setTo, swap, finish };
});
