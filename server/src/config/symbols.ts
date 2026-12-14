/**
 * The universe of tickers polled from Alpaca.
 *
 * Measured on a 7-day window, this list vs. the alternatives:
 *
 *   no filter      1,000 items — HIT the 20-page cap, so >=143/day. Dominated by
 *                  micro-caps and foreign listings (Maruti Suzuki, HDFC, gold
 *                  explorers). Not what a feed about recognizable stocks wants.
 *   60 large caps    585 items — ~84/day, clean but thin.
 *   this list      1,067 items — ~152/day, NOT capped, every headline a
 *                  recognizable company.
 *
 * The content is deliberately broad: analyst price targets, partnerships,
 * dividends, executive moves, product launches, insider sales, lawsuits. Deals
 * are a small slice (~2.6% of headlines mention M&A, under one real deal a day),
 * which is why this is a general stock feed and not a deals feed.
 *
 * Alpaca's own screeners are not usable as a substitute: /screener/most-actives
 * returns leveraged ETFs (SOXL, SPDN, SOXS) and /screener/movers returns
 * warrants (ALVOW, VWAVW). /v2/assets returns 8,425 NASDAQ+NYSE names with no
 * quality signal to rank them by. Hence a curated list.
 *
 * None of these items carry images: 0 of 1,067 had one.
 */
export const DEFAULT_SYMBOLS = [
	// Mega caps and the rest of the large-cap core
	'AAPL', 'MSFT', 'NVDA', 'AMZN', 'GOOGL', 'META', 'TSLA', 'AVGO', 'LLY', 'JPM',
	'V', 'XOM', 'UNH', 'MA', 'COST', 'HD', 'PG', 'JNJ', 'ABBV', 'WMT',
	'NFLX', 'CRM', 'BAC', 'AMD', 'ORCL', 'KO', 'PEP', 'MRK', 'TMO', 'ADBE',
	'CSCO', 'ACN', 'MCD', 'ABT', 'INTC', 'QCOM', 'DIS', 'VZ', 'TXN', 'CAT',
	'GE', 'BA', 'PFE', 'NKE', 'UBER', 'PYPL', 'SBUX', 'GS', 'MS', 'BLK',
	'T', 'RTX', 'HON', 'LOW', 'SPGI', 'ISRG', 'NOW', 'INTU', 'AMGN', 'DE',
	// Software and internet
	'PLTR', 'SHOP', 'ABNB', 'DASH', 'LYFT', 'ZM', 'DOCU', 'ROKU', 'SPOT', 'TTD',
	'NET', 'DDOG', 'SNOW', 'CRWD', 'ZS', 'PANW', 'MDB', 'TEAM', 'OKTA', 'TWLO',
	'U', 'RBLX', 'SNAP', 'PINS',
	// Fintech and crypto-adjacent
	'COIN', 'HOOD', 'SOFI', 'AFRM', 'UPST', 'SQ', 'MARA', 'RIOT', 'MSTR',
	// Autos and EV
	'F', 'GM', 'RIVN', 'LCID', 'NIO', 'XPEV', 'LI',
	// Travel and leisure
	'DAL', 'UAL', 'AAL', 'LUV', 'CCL', 'RCL', 'NCLH', 'MAR', 'HLT',
	// Consumer and retail
	'CMG', 'YUM', 'DPZ', 'TGT', 'DG', 'DLTR', 'KR', 'WBA',
	// Health care
	'CVS', 'CI', 'ELV', 'HUM', 'MRNA', 'BNTX', 'REGN', 'VRTX', 'GILD', 'BIIB',
	'ZTS', 'SYK', 'BSX', 'MDT', 'EW', 'DHR',
	// Materials and energy
	'LIN', 'APD', 'SHW', 'NEM', 'FCX', 'GOLD', 'CVX', 'COP', 'SLB', 'OXY',
	'PSX', 'VLO', 'MPC',
	// Utilities and real estate
	'NEE', 'DUK', 'SO', 'D', 'AEP', 'SPG', 'O', 'PLD', 'AMT', 'CCI', 'EQIX',
	// Financials
	'WFC', 'C', 'USB', 'PNC', 'SCHW', 'AXP', 'COF', 'DFS', 'SYF', 'PRU',
	'MET', 'AIG', 'TRV', 'ALL', 'PGR', 'CB',
];

/** Parses ALPACA_SYMBOLS; '*' means no filter (poll everything). */
export const parseSymbols = (raw: string | undefined): string[] => {
	if (raw === undefined || raw.trim() === '') return DEFAULT_SYMBOLS;
	if (raw.trim() === '*') return [];
	return raw
		.split(',')
		.map((s) => s.trim().toUpperCase())
		.filter(Boolean);
};

export default DEFAULT_SYMBOLS;
