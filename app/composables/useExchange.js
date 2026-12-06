import { computed } from 'vue';
import { useStorage, createSharedComposable } from '@vueuse/core';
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
	checks: [false, false, false],
});

export const useExchange = createSharedComposable(() => {
	const state = useStorage('plus-exchange', defaults(), undefined, { mergeDefaults: true, initOnMounted: true });
	const texts = useLanguage().localize(exchangeText);

	const from = computed(() => findCurrency(state.value.from));
	const to = computed(() => findCurrency(state.value.to));
	const hasAmount = computed(() => toNumber(state.value.give) > 0);
	const give = computed(() => (hasAmount.value ? state.value.give : exchange.defaultGive));
	const receive = computed(() => (hasAmount.value ? state.value.receive : convert(exchange.defaultGive, from.value, to.value)));
	const giveAmount = computed(() => `${formatNumber(toNumber(give.value))} ${from.value.code}`);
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
		if (state.value.checks[0]) {
			state.value = defaults();
		}
	};

	const reset = () => {
		state.value = defaults();
	};

	return { state, from, to, giveAmount, receiveAmount, rate, setGive, setReceive, setFrom, setTo, swap, finish, reset };
});
