import btcIcon from '~/assets/img/currencies/btc.svg';
import ethIcon from '~/assets/img/currencies/eth.svg';
import xmrIcon from '~/assets/img/currencies/xmr.svg';
import xlmIcon from '~/assets/img/currencies/xlm.svg';
import ltcIcon from '~/assets/img/currencies/ltc.svg';
import usdtIcon from '~/assets/img/currencies/usdt.svg';
import xrpIcon from '~/assets/img/currencies/xrp.svg';
import dogeIcon from '~/assets/img/currencies/doge.svg';
import refreshIcon from '~/assets/img/refresh.svg';

export const currencies = [
	{ code: 'BTC', icon: btcIcon, rate: 1 },
	{ code: 'ETH', icon: ethIcon, rate: 12.3232565 },
	{ code: 'XMR', icon: xmrIcon, rate: 140.08041895 },
	{ code: 'XLM', icon: xlmIcon, rate: 82244.41558333 },
	{ code: 'LTC', icon: ltcIcon, rate: 925.4 },
	{ code: 'USDT', icon: usdtIcon, rate: 96420 },
	{ code: 'XRP', icon: xrpIcon, rate: 41064 },
	{ code: 'DOGE', icon: dogeIcon, rate: 308150 },
];

export const exchange = {
	giveLabel: 'Віддаю',
	giveSelectLabel: 'Валюта, яку віддаю',
	receiveLabel: 'Отримую',
	receiveSelectLabel: 'Валюта, яку отримую',
	defaultGive: '10.0',
	swapLabel: 'Поміняти валюти місцями',
	swapIcon: refreshIcon,
	submit: 'Обмін',
	rateLabel: 'RATE',
};
