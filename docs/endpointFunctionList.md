
# Endpoint maps

<p align="center">
  <a href="https://www.npmjs.com/package/coinbase-api">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://github.com/sieblyio/coinbase-api/blob/master/docs/images/logoDarkMode2.svg?raw=true#gh-dark-mode-only">
      <img alt="SDK Logo" src="https://github.com/sieblyio/coinbase-api/blob/master/docs/images/logoBrightMode2.svg?raw=true#gh-light-mode-only">
    </picture>
  </a>
</p>

Each REST client is a JavaScript class, which provides functions individually mapped to each endpoint available in the exchange's API offering. 

The following table shows all methods available in each REST client, whether the method requires authentication (automatically handled if API keys are provided), as well as the exact endpoint each method is connected to.

This can be used to easily find which method to call, once you have [found which endpoint you're looking to use](https://github.com/sieblyio/awesome-crypto-examples/wiki/How-to-find-SDK-functions-that-match-API-docs-endpoint).

All REST clients are in the [src](/src) folder. For usage examples, make sure to check the [examples](/examples) folder.

List of clients:
- [CBAdvancedTradeClient](#CBAdvancedTradeClientts)
- [CBAdvancedTradeGlobalClient](#CBAdvancedTradeGlobalClientts)
- [CBAppClient](#CBAppClientts)
- [CBExchangeClient](#CBExchangeClientts)
- [CBInternationalClient](#CBInternationalClientts)
- [CBPrimeClient](#CBPrimeClientts)
- [CBCommerceClient](#CBCommerceClientts)


If anything is missing or wrong, please open an issue or let us know in our [Node.js Traders](https://t.me/nodetraders) telegram group!

## How to use table

Table consists of 4 parts:

- Function name
- AUTH
- HTTP Method
- Endpoint

**Function name** is the name of the function that can be called through the SDK. Check examples folder in the repo for more help on how to use them!

**AUTH** is a boolean value that indicates if the function requires authentication - which means you need to pass your API key and secret to the SDK.

**HTTP Method** shows HTTP method that the function uses to call the endpoint. Sometimes endpoints can have same URL, but different HTTP method so you can use this column to differentiate between them.

**Endpoint** is the URL that the function uses to call the endpoint. Best way to find exact function you need for the endpoint is to search for URL in this table and find corresponding function name.

CBAdvancedTradeGlobalClient is JSON-RPC. Every method is HTTP POST to `/api/v2`. The endpoint column shows that path plus the JSON-RPC method (`public/...` or `private/...`). AUTH follows that prefix: `private/` needs keys, `public/` does not.


# CBAdvancedTradeClient.ts

This table includes all endpoints from the official Exchange API docs and corresponding SDK functions for each endpoint that are found in [CBAdvancedTradeClient.ts](/src/CBAdvancedTradeClient.ts). 

| Function | AUTH | HTTP Method | Endpoint |
| -------- | :------: | :------: | -------- |
| [getAccounts()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L149) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/accounts` |
| [getAccount()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L163) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/accounts/{account_id}` |
| [getBestBidAsk()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L180) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/best_bid_ask` |
| [getProductBook()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L191) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/product_book` |
| [getProducts()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L205) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/products` |
| [getProduct()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L217) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/products/{product_id}` |
| [getProductCandles()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L233) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/products/{product_id}/candles` |
| [getMarketTrades()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L248) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/products/{product_id}/ticker` |
| [submitOrder()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L270) | :closed_lock_with_key:  | POST | `/api/v3/brokerage/orders` |
| [cancelOrders()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L287) | :closed_lock_with_key:  | POST | `/api/v3/brokerage/orders/batch_cancel` |
| [updateOrder()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L304) | :closed_lock_with_key:  | POST | `/api/v3/brokerage/orders/edit` |
| [updateOrderPreview()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L318) | :closed_lock_with_key:  | POST | `/api/v3/brokerage/orders/edit_preview` |
| [getOrders()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L336) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/orders/historical/batch` |
| [getFills()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L351) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/orders/historical/fills` |
| [getOrder()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L363) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/orders/historical/{order_id}` |
| [previewOrder()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L381) | :closed_lock_with_key:  | POST | `/api/v3/brokerage/orders/preview` |
| [closePosition()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L395) | :closed_lock_with_key:  | POST | `/api/v3/brokerage/orders/close_position` |
| [getPortfolios()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L415) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/portfolios` |
| [createPortfolio()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L428) | :closed_lock_with_key:  | POST | `/api/v3/brokerage/portfolios` |
| [movePortfolioFunds()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L441) | :closed_lock_with_key:  | POST | `/api/v3/brokerage/portfolios/move_funds` |
| [getPortfolioBreakdown()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L455) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/portfolios/{portfolio_uuid}` |
| [deletePortfolio()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L471) | :closed_lock_with_key:  | DELETE | `/api/v3/brokerage/portfolios/{portfolio_uuid}` |
| [updatePortfolio()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L482) | :closed_lock_with_key:  | PUT | `/api/v3/brokerage/portfolios/{portfolio_uuid}` |
| [getFuturesBalanceSummary()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L513) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/cfm/balance_summary` |
| [getIntradayMarginSetting()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L524) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/cfm/intraday/margin_setting` |
| [setIntradayMarginSetting()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L538) | :closed_lock_with_key:  | POST | `/api/v3/brokerage/cfm/intraday/margin_setting` |
| [getCurrentMarginWindow()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L554) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/cfm/intraday/current_margin_window` |
| [getFuturesPositions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L571) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/cfm/positions` |
| [getFuturesPosition()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L580) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/cfm/positions/{product_id}` |
| [scheduleFuturesSweep()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L600) | :closed_lock_with_key:  | POST | `/api/v3/brokerage/cfm/sweeps/schedule` |
| [getFuturesSweeps()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L618) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/cfm/sweeps` |
| [cancelPendingFuturesSweep()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L627) | :closed_lock_with_key:  | DELETE | `/api/v3/brokerage/cfm/sweeps` |
| [allocatePortfolio()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L643) | :closed_lock_with_key:  | POST | `/api/v3/brokerage/intx/allocate` |
| [getPerpetualsPortfolioSummary()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L654) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/intx/portfolio/{portfolio_uuid}` |
| [getPerpetualsPositions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L668) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/intx/positions/{portfolio_uuid}` |
| [getPerpetualsPosition()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L683) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/intx/positions/{portfolio_uuid}/{symbol}` |
| [getPortfoliosBalances()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L698) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/intx/balances/{portfolio_uuid}` |
| [updateMultiAssetCollateral()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L710) | :closed_lock_with_key:  | POST | `/api/v3/brokerage/intx/multi_asset_collateral` |
| [getTransactionSummary()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L730) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/transaction_summary` |
| [submitConvertQuote()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L748) | :closed_lock_with_key:  | POST | `/api/v3/brokerage/convert/quote` |
| [getConvertTrade()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L759) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/convert/trade/{trade_id}` |
| [commitConvertTrade()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L776) | :closed_lock_with_key:  | POST | `/api/v3/brokerage/convert/trade/{trade_id}` |
| [getPublicProductBook()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L806) |  | GET | `/api/v3/brokerage/market/product_book` |
| [getPublicProducts()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L819) |  | GET | `/api/v3/brokerage/market/products` |
| [getPublicProduct()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L831) |  | GET | `/api/v3/brokerage/market/products/{product_id}` |
| [getPublicProductCandles()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L843) |  | GET | `/api/v3/brokerage/market/products/{product_id}/candles` |
| [getPublicMarketTrades()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L858) |  | GET | `/api/v3/brokerage/market/products/{product_id}/ticker` |
| [getPaymentMethods()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L879) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/payment_methods` |
| [getPaymentMethod()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L890) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/payment_methods/{payment_method_id}` |
| [getApiKeyPermissions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeClient.ts#L910) | :closed_lock_with_key:  | GET | `/api/v3/brokerage/key_permissions` |

# CBAdvancedTradeGlobalClient.ts

This table includes all endpoints from the official Exchange API docs and corresponding SDK functions for each endpoint that are found in [CBAdvancedTradeGlobalClient.ts](/src/CBAdvancedTradeGlobalClient.ts). 

| Function | AUTH | HTTP Method | Endpoint |
| -------- | :------: | :------: | -------- |
| [auth()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L171) |  | POST | `/api/v2/public/auth` |
| [getAnnouncements()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L186) |  | POST | `/api/v2/public/get_announcements` |
| [getBlockRfqTrades()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L201) |  | POST | `/api/v2/public/get_block_rfq_trades` |
| [getBookSummaryByCurrency()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L218) |  | POST | `/api/v2/public/get_book_summary_by_currency` |
| [getBookSummaryByInstrument()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L236) |  | POST | `/api/v2/public/get_book_summary_by_instrument` |
| [getComboDetails()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L253) |  | POST | `/api/v2/public/get_combo_details` |
| [getComboIds()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L268) |  | POST | `/api/v2/public/get_combo_ids` |
| [getCombos()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L282) |  | POST | `/api/v2/public/get_combos` |
| [getContractSize()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L300) |  | POST | `/api/v2/public/get_contract_size` |
| [getCurrencies()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L316) |  | POST | `/api/v2/public/get_currencies` |
| [getDeliveryPrices()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L331) |  | POST | `/api/v2/public/get_delivery_prices` |
| [getExpirations()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L348) |  | POST | `/api/v2/public/get_expirations` |
| [getFundingChartData()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L365) |  | POST | `/api/v2/public/get_funding_chart_data` |
| [getFundingRateHistory()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L383) |  | POST | `/api/v2/public/get_funding_rate_history` |
| [getFundingRateValue()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L403) |  | POST | `/api/v2/public/get_funding_rate_value` |
| [getHistoricalVolatility()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L420) |  | POST | `/api/v2/public/get_historical_volatility` |
| [getIndexChartData()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L439) |  | POST | `/api/v2/public/get_index_chart_data` |
| [getIndexPrice()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L455) |  | POST | `/api/v2/public/get_index_price` |
| [getIndexPriceNames()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L472) |  | POST | `/api/v2/public/get_index_price_names` |
| [getInstrument()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L489) |  | POST | `/api/v2/public/get_instrument` |
| [getInstruments()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L513) |  | POST | `/api/v2/public/get_instruments` |
| [getLastSettlementsByCurrency()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L541) |  | POST | `/api/v2/public/get_last_settlements_by_currency` |
| [getLastSettlementsByInstrument()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L570) |  | POST | `/api/v2/public/get_last_settlements_by_instrument` |
| [getLastTradesByCurrency()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L594) |  | POST | `/api/v2/public/get_last_trades_by_currency` |
| [getLastTradesByCurrencyAndTime()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L617) |  | POST | `/api/v2/public/get_last_trades_by_currency_and_time` |
| [getLastTradesByInstrument()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L638) |  | POST | `/api/v2/public/get_last_trades_by_instrument` |
| [getLastTradesByInstrumentAndTime()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L659) |  | POST | `/api/v2/public/get_last_trades_by_instrument_and_time` |
| [getMarkPriceHistory()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L678) |  | POST | `/api/v2/public/get_mark_price_history` |
| [getOrderBook()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L697) |  | POST | `/api/v2/public/get_order_book` |
| [getOrderBookByInstrumentId()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L714) |  | POST | `/api/v2/public/get_order_book_by_instrument_id` |
| [getSupportedIndexNames()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L733) |  | POST | `/api/v2/public/get_supported_index_names` |
| [getTime()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L749) |  | POST | `/api/v2/public/get_time` |
| [getTradeVolumes()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L767) |  | POST | `/api/v2/public/get_trade_volumes` |
| [getTradingviewChartData()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L788) |  | POST | `/api/v2/public/get_tradingview_chart_data` |
| [getVolatilityIndexData()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L807) |  | POST | `/api/v2/public/get_volatility_index_data` |
| [getStatus()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L822) |  | POST | `/api/v2/public/status` |
| [testConnection()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L834) |  | POST | `/api/v2/public/test` |
| [getTicker()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L853) |  | POST | `/api/v2/public/ticker` |
| [submitBuy()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L880) | :closed_lock_with_key:  | POST | `/api/v2/private/buy` |
| [submitSell()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L903) | :closed_lock_with_key:  | POST | `/api/v2/private/sell` |
| [updateOrder()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L925) | :closed_lock_with_key:  | POST | `/api/v2/private/edit` |
| [updateOrderByLabel()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L945) | :closed_lock_with_key:  | POST | `/api/v2/private/edit_by_label` |
| [cancelOrder()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L963) | :closed_lock_with_key:  | POST | `/api/v2/private/cancel` |
| [cancelByLabel()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L984) | :closed_lock_with_key:  | POST | `/api/v2/private/cancel_by_label` |
| [cancelAll()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1004) | :closed_lock_with_key:  | POST | `/api/v2/private/cancel_all` |
| [cancelAllByCurrency()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1021) | :closed_lock_with_key:  | POST | `/api/v2/private/cancel_all_by_currency` |
| [cancelAllByCurrencyPair()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1042) | :closed_lock_with_key:  | POST | `/api/v2/private/cancel_all_by_currency_pair` |
| [cancelAllByInstrument()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1063) | :closed_lock_with_key:  | POST | `/api/v2/private/cancel_all_by_instrument` |
| [cancelAllByKindOrType()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1084) | :closed_lock_with_key:  | POST | `/api/v2/private/cancel_all_by_kind_or_type` |
| [closePosition()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1105) | :closed_lock_with_key:  | POST | `/api/v2/private/close_position` |
| [getOpenOrders()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1121) | :closed_lock_with_key:  | POST | `/api/v2/private/get_open_orders` |
| [getOpenOrdersByCurrency()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1139) | :closed_lock_with_key:  | POST | `/api/v2/private/get_open_orders_by_currency` |
| [getOpenOrdersByInstrument()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1157) | :closed_lock_with_key:  | POST | `/api/v2/private/get_open_orders_by_instrument` |
| [getOpenOrdersByLabel()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1175) | :closed_lock_with_key:  | POST | `/api/v2/private/get_open_orders_by_label` |
| [getOrderState()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1201) | :closed_lock_with_key:  | POST | `/api/v2/private/get_order_state` |
| [getOrderStateByLabel()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1226) | :closed_lock_with_key:  | POST | `/api/v2/private/get_order_state_by_label` |
| [getOrderHistoryByCurrency()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1248) | :closed_lock_with_key:  | POST | `/api/v2/private/get_order_history_by_currency` |
| [getOrderHistoryByInstrument()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1270) | :closed_lock_with_key:  | POST | `/api/v2/private/get_order_history_by_instrument` |
| [getOrderMarginByIds()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1288) | :closed_lock_with_key:  | POST | `/api/v2/private/get_order_margin_by_ids` |
| [getTriggerOrderHistory()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1308) | :closed_lock_with_key:  | POST | `/api/v2/private/get_trigger_order_history` |
| [getUserTradesByCurrency()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1331) | :closed_lock_with_key:  | POST | `/api/v2/private/get_user_trades_by_currency` |
| [getUserTradesByCurrencyAndTime()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1356) | :closed_lock_with_key:  | POST | `/api/v2/private/get_user_trades_by_currency_and_time` |
| [getUserTradesByInstrument()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1380) | :closed_lock_with_key:  | POST | `/api/v2/private/get_user_trades_by_instrument` |
| [getUserTradesByInstrumentAndTime()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1404) | :closed_lock_with_key:  | POST | `/api/v2/private/get_user_trades_by_instrument_and_time` |
| [getUserTradesByOrder()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1428) | :closed_lock_with_key:  | POST | `/api/v2/private/get_user_trades_by_order` |
| [getMargins()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1447) | :closed_lock_with_key:  | POST | `/api/v2/private/get_margins` |
| [getAccountSummaries()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1464) | :closed_lock_with_key:  | POST | `/api/v2/private/get_account_summaries` |
| [getAccountSummary()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1490) | :closed_lock_with_key:  | POST | `/api/v2/private/get_account_summary` |
| [getPosition()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1511) | :closed_lock_with_key:  | POST | `/api/v2/private/get_position` |
| [getPositions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1530) | :closed_lock_with_key:  | POST | `/api/v2/private/get_positions` |
| [changeMarginModel()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1549) | :closed_lock_with_key:  | POST | `/api/v2/private/change_margin_model` |
| [getAccessLog()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1568) | :closed_lock_with_key:  | POST | `/api/v2/private/get_access_log` |
| [getTransactionLog()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1595) | :closed_lock_with_key:  | POST | `/api/v2/private/get_transaction_log` |
| [getSettlementHistoryByCurrency()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1620) | :closed_lock_with_key:  | POST | `/api/v2/private/get_settlement_history_by_currency` |
| [getSettlementHistoryByInstrument()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1646) | :closed_lock_with_key:  | POST | `/api/v2/private/get_settlement_history_by_instrument` |
| [simulatePortfolio()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1669) | :closed_lock_with_key:  | POST | `/api/v2/private/simulate_portfolio` |
| [simulatePme()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1691) | :closed_lock_with_key:  | POST | `/api/v2/private/pme/simulate` |
| [enableCancelOnDisconnect()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1715) | :closed_lock_with_key:  | POST | `/api/v2/private/enable_cancel_on_disconnect` |
| [disableCancelOnDisconnect()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1733) | :closed_lock_with_key:  | POST | `/api/v2/private/disable_cancel_on_disconnect` |
| [getCancelOnDisconnect()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1748) | :closed_lock_with_key:  | POST | `/api/v2/private/get_cancel_on_disconnect` |
| [createCombo()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1767) | :closed_lock_with_key:  | POST | `/api/v2/private/create_combo` |
| [getLegPrices()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1784) | :closed_lock_with_key:  | POST | `/api/v2/private/get_leg_prices` |
| [createBlockRfq()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1799) | :closed_lock_with_key:  | POST | `/api/v2/private/create_block_rfq` |
| [cancelBlockRfq()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1817) | :closed_lock_with_key:  | POST | `/api/v2/private/cancel_block_rfq` |
| [acceptBlockRfq()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1832) | :closed_lock_with_key:  | POST | `/api/v2/private/accept_block_rfq` |
| [cancelBlockRfqTrigger()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1847) | :closed_lock_with_key:  | POST | `/api/v2/private/cancel_block_rfq_trigger` |
| [getBlockRfqs()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1862) | :closed_lock_with_key:  | POST | `/api/v2/private/get_block_rfqs` |
| [addBlockRfqQuote()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1875) | :closed_lock_with_key:  | POST | `/api/v2/private/add_block_rfq_quote` |
| [editBlockRfqQuote()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1893) | :closed_lock_with_key:  | POST | `/api/v2/private/edit_block_rfq_quote` |
| [cancelBlockRfqQuote()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1908) | :closed_lock_with_key:  | POST | `/api/v2/private/cancel_block_rfq_quote` |
| [cancelAllBlockRfqQuotes()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1923) | :closed_lock_with_key:  | POST | `/api/v2/private/cancel_all_block_rfq_quotes` |
| [getBlockRfqQuotes()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1938) | :closed_lock_with_key:  | POST | `/api/v2/private/get_block_rfq_quotes` |
| [getBlockRfqMakers()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1953) | :closed_lock_with_key:  | POST | `/api/v2/private/get_block_rfq_makers` |
| [getBlockRfqUserInfo()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1968) | :closed_lock_with_key:  | POST | `/api/v2/private/get_block_rfq_user_info` |
| [executeBlockTrade()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1983) | :closed_lock_with_key:  | POST | `/api/v2/private/execute_block_trade` |
| [verifyBlockTrade()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L1998) | :closed_lock_with_key:  | POST | `/api/v2/private/verify_block_trade` |
| [approveBlockTrade()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L2013) | :closed_lock_with_key:  | POST | `/api/v2/private/approve_block_trade` |
| [rejectBlockTrade()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L2028) | :closed_lock_with_key:  | POST | `/api/v2/private/reject_block_trade` |
| [simulateBlockTrade()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L2043) | :closed_lock_with_key:  | POST | `/api/v2/private/simulate_block_trade` |
| [invalidateBlockTradeSignature()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L2058) | :closed_lock_with_key:  | POST | `/api/v2/private/invalidate_block_trade_signature` |
| [getBlockTrade()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L2074) | :closed_lock_with_key:  | POST | `/api/v2/private/get_block_trade` |
| [getBlockTrades()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L2089) | :closed_lock_with_key:  | POST | `/api/v2/private/get_block_trades` |
| [getBlockTradeRequests()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L2104) | :closed_lock_with_key:  | POST | `/api/v2/private/get_block_trade_requests` |
| [getBrokerTrades()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L2119) | :closed_lock_with_key:  | POST | `/api/v2/private/get_broker_trades` |
| [getBrokerTradeRequests()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAdvancedTradeGlobalClient.ts#L2134) | :closed_lock_with_key:  | POST | `/api/v2/private/get_broker_trade_requests` |

# CBAppClient.ts

This table includes all endpoints from the official Exchange API docs and corresponding SDK functions for each endpoint that are found in [CBAppClient.ts](/src/CBAppClient.ts). 

| Function | AUTH | HTTP Method | Endpoint |
| -------- | :------: | :------: | -------- |
| [getAccounts()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L68) | :closed_lock_with_key:  | GET | `/v2/accounts` |
| [getAccount()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L87) | :closed_lock_with_key:  | GET | `/v2/accounts/{account_id}` |
| [createAddress()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L104) | :closed_lock_with_key:  | POST | `/v2/accounts/{account_id}/addresses` |
| [getAddresses()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L120) | :closed_lock_with_key:  | GET | `/v2/accounts/{account_id}/addresses` |
| [getAddress()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L146) | :closed_lock_with_key:  | GET | `/v2/accounts/{account_id}/addresses/{addressId}` |
| [getAddressTransactions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L163) | :closed_lock_with_key:  | GET | `/v2/accounts/{account_id}/addresses/{addressId}/transactions` |
| [sendMoney()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L199) | :closed_lock_with_key:  | POST | `/v2/accounts/{account_id}/transactions` |
| [transferMoney()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L214) | :closed_lock_with_key:  | POST | `/v2/accounts/{account_id}/transactions` |
| [getTransactions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L231) | :closed_lock_with_key:  | GET | `/v2/accounts/{account_id}/transactions` |
| [getTransaction()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L257) | :closed_lock_with_key:  | GET | `/v2/accounts/{account_id}/transactions/{transactionId}` |
| [depositFunds()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L279) | :closed_lock_with_key:  | POST | `/v2/accounts/{account_id}/deposits` |
| [commitDeposit()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L291) | :closed_lock_with_key:  | POST | `/v2/accounts/{account_id}/deposits/{deposit_id}/commit` |
| [getDeposits()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L308) | :closed_lock_with_key:  | GET | `/v2/accounts/{account_id}/deposits` |
| [getDeposit()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L328) | :closed_lock_with_key:  | GET | `/v2/accounts/{account_id}/deposits/{deposit_id}` |
| [withdrawFunds()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L347) | :closed_lock_with_key:  | POST | `/v2/accounts/{account_id}/withdrawals` |
| [commitWithdrawal()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L359) | :closed_lock_with_key:  | POST | `/v2/accounts/{account_id}/withdrawals/{withdrawal_id}/commit` |
| [getWithdrawals()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L376) | :closed_lock_with_key:  | GET | `/v2/accounts/{account_id}/withdrawals` |
| [getWithdrawal()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L402) | :closed_lock_with_key:  | GET | `/v2/accounts/{account_id}/withdrawals/{withdrawal_id}` |
| [getCoinbaseOneSubscription()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L425) | :closed_lock_with_key:  | GET | `/v2/subscriptions/coinbase-one` |
| [getFiatCurrencies()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L443) |  | GET | `/v2/currencies` |
| [getCryptocurrencies()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L454) |  | GET | `/v2/currencies/crypto` |
| [getExchangeRates()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L470) |  | GET | `/v2/exchange-rates` |
| [getBuyPrice()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L491) |  | GET | `/v2/prices/{currencyPair}/buy` |
| [getSellPrice()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L501) |  | GET | `/v2/prices/{currencyPair}/sell` |
| [getSpotPrice()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L511) |  | GET | `/v2/prices/{currencyPair}/spot` |
| [getCurrentTime()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBAppClient.ts#L531) |  | GET | `/v2/time` |

# CBExchangeClient.ts

This table includes all endpoints from the official Exchange API docs and corresponding SDK functions for each endpoint that are found in [CBExchangeClient.ts](/src/CBExchangeClient.ts). 

| Function | AUTH | HTTP Method | Endpoint |
| -------- | :------: | :------: | -------- |
| [getAccounts()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L75) | :closed_lock_with_key:  | GET | `/accounts` |
| [getAccount()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L84) | :closed_lock_with_key:  | GET | `/accounts/{account_id}` |
| [getAccountHolds()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L95) | :closed_lock_with_key:  | GET | `/accounts/{account_id}/holds` |
| [getAccountLedger()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L114) | :closed_lock_with_key:  | GET | `/accounts/{account_id}/ledger` |
| [getAccountTransfers()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L124) | :closed_lock_with_key:  | GET | `/accounts/{account_id}/transfers` |
| [getAddressBook()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L140) | :closed_lock_with_key:  | GET | `/address-book` |
| [addAddresses()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L149) | :closed_lock_with_key:  | POST | `/address-book` |
| [deleteAddress()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L158) | :closed_lock_with_key:  | DELETE | `/address-book/{id}` |
| [getCounterpartyAddressBook()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L167) | :closed_lock_with_key:  | GET | `/address-book/counterparty` |
| [updateAddressBookEntry()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L176) | :closed_lock_with_key:  | PUT | `/address-book/{id}` |
| [getCoinbaseWallets()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L194) | :closed_lock_with_key:  | GET | `/coinbase-accounts` |
| [createNewCryptoAddress()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L203) | :closed_lock_with_key:  | POST | `/coinbase-accounts/{account_id}/addresses` |
| [convertCurrency()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L221) | :closed_lock_with_key:  | POST | `/conversions` |
| [getConversionFeeRates()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L230) | :closed_lock_with_key:  | GET | `/conversions/fees` |
| [getConversion()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L239) | :closed_lock_with_key:  | GET | `/conversions/{conversion_id}` |
| [getAllConversions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L252) | :closed_lock_with_key:  | GET | `/conversions` |
| [getCurrencies()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L272) |  | GET | `/currencies` |
| [getCurrency()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L281) |  | GET | `/currencies/{currency_id}` |
| [depositFromCoinbaseAccount()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L296) | :closed_lock_with_key:  | POST | `/deposits/coinbase-account` |
| [depositFromPaymentMethod()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L310) | :closed_lock_with_key:  | POST | `/deposits/payment-method` |
| [getPaymentMethods()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L321) | :closed_lock_with_key:  | GET | `/payment-methods` |
| [getTransfers()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L330) | :closed_lock_with_key:  | GET | `/transfers` |
| [getTransfer()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L339) | :closed_lock_with_key:  | GET | `/transfers/{transfer_id}` |
| [submitTravelInformation()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L348) | :closed_lock_with_key:  | POST | `/transfers/{transfer_id}/travel-rules` |
| [withdrawToCoinbaseAccount()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L362) | :closed_lock_with_key:  | POST | `/withdrawals/coinbase-account` |
| [withdrawToCryptoAddress()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L371) | :closed_lock_with_key:  | POST | `/withdrawals/crypto` |
| [getCryptoWithdrawalFeeEstimate()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L380) | :closed_lock_with_key:  | GET | `/withdrawals/fee-estimate` |
| [withdrawToPaymentMethod()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L392) | :closed_lock_with_key:  | POST | `/withdrawals/payment-method` |
| [getFees()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L408) | :closed_lock_with_key:  | GET | `/fees` |
| [getFills()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L423) | :closed_lock_with_key:  | GET | `/fills` |
| [getOrders()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L433) | :closed_lock_with_key:  | GET | `/orders` |
| [cancelAllOrders()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L442) | :closed_lock_with_key:  | DELETE | `/orders` |
| [submitOrder()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L455) | :closed_lock_with_key:  | POST | `/orders` |
| [getOrder()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L465) | :closed_lock_with_key:  | GET | `/orders/{order_id}` |
| [cancelOrder()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L475) | :closed_lock_with_key:  | DELETE | `/orders/{order_id}` |
| [getLoans()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L493) | :closed_lock_with_key:  | GET | `/loans` |
| [getLoanAssets()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L502) | :closed_lock_with_key:  | GET | `/loans/assets` |
| [getInterestSummaries()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L511) | :closed_lock_with_key:  | GET | `/loans/interest` |
| [getInterestRateHistory()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L520) | :closed_lock_with_key:  | GET | `/loans/interest/history/{loan_id}` |
| [getInterestCharges()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L529) | :closed_lock_with_key:  | GET | `/loans/interest/{loan_id}` |
| [getLendingOverview()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L541) | :closed_lock_with_key:  | GET | `/loans/lending-overview` |
| [getNewLoanPreview()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L552) | :closed_lock_with_key:  | GET | `/loans/loan-preview` |
| [submitNewLoan()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L565) | :closed_lock_with_key:  | POST | `/loans/open` |
| [getNewLoanOptions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L574) | :closed_lock_with_key:  | GET | `/loans/options` |
| [repayLoanInterest()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L583) | :closed_lock_with_key:  | POST | `/loans/repay-interest` |
| [repayLoanPrincipal()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L592) | :closed_lock_with_key:  | POST | `/loans/repay-principal` |
| [getPrincipalRepaymentPreview()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L602) | :closed_lock_with_key:  | GET | `/loans/repayment-preview` |
| [getSignedPrices()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L619) | :closed_lock_with_key:  | GET | `/oracle` |
| [getAllTradingPairs()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L634) |  | GET | `/products` |
| [getGeoRestrictions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L641) | :closed_lock_with_key:  | GET | `/georestrictions` |
| [getAllProductVolume()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L650) |  | GET | `/products/volume-summary` |
| [getProduct()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L659) |  | GET | `/products/{product_id}` |
| [getProductBook()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L670) |  | GET | `/products/{product_id}/book` |
| [getProductCandles()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L681) |  | GET | `/products/{product_id}/candles` |
| [getProductStats()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L691) |  | GET | `/products/{product_id}/stats` |
| [getProductTicker()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L700) |  | GET | `/products/{product_id}/ticker` |
| [getProductTrades()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L709) |  | GET | `/products/{product_id}/trades` |
| [getProfiles()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L725) | :closed_lock_with_key:  | GET | `/profiles` |
| [createProfile()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L734) | :closed_lock_with_key:  | POST | `/profiles` |
| [transferFundsBetweenProfiles()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L743) | :closed_lock_with_key:  | POST | `/profiles/transfer` |
| [getProfileById()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L754) | :closed_lock_with_key:  | GET | `/profiles/{profile_id}` |
| [renameProfile()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L767) | :closed_lock_with_key:  | PUT | `/profiles/{profile_id}` |
| [deleteProfile()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L778) | :closed_lock_with_key:  | PUT | `/profiles/{profile_id}/deactivate` |
| [getAllReports()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L796) | :closed_lock_with_key:  | GET | `/reports` |
| [createReport()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L806) | :closed_lock_with_key:  | POST | `/reports` |
| [getReport()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L815) | :closed_lock_with_key:  | GET | `/reports/{report_id}` |
| [getTravelRuleInformation()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L830) | :closed_lock_with_key:  | GET | `/travel-rules` |
| [createTravelRuleEntry()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L841) | :closed_lock_with_key:  | POST | `/travel-rules` |
| [deleteTravelRuleEntry()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L854) | :closed_lock_with_key:  | DELETE | `/travel-rules/{id}` |
| [getUserExchangeLimits()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L869) | :closed_lock_with_key:  | GET | `/users/{user_id}/exchange-limits` |
| [updateSettlementPreference()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L878) | :closed_lock_with_key:  | POST | `/users/{user_id}/settlement-preferences` |
| [getUserTradingVolume()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L893) | :closed_lock_with_key:  | GET | `/users/{user_id}/trading-volumes` |
| [getAllWrappedAssets()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L908) |  | GET | `/wrapped-assets` |
| [getAllStakeWraps()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L917) | :closed_lock_with_key:  | GET | `/wrapped-assets/stake-wrap` |
| [createStakeWrap()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L926) | :closed_lock_with_key:  | POST | `/wrapped-assets/stake-wrap` |
| [getStakeWrap()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L939) | :closed_lock_with_key:  | GET | `/wrapped-assets/stake-wrap/{stake_wrap_id}` |
| [getWrappedAssetDetails()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L950) | :closed_lock_with_key:  | GET | `/wrapped-assets/{wrapped_asset_id}` |
| [getWrappedAssetConversionRate()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBExchangeClient.ts#L959) | :closed_lock_with_key:  | GET | `/wrapped-assets/{wrapped_asset_id}/conversion-rate` |

# CBInternationalClient.ts

This table includes all endpoints from the official Exchange API docs and corresponding SDK functions for each endpoint that are found in [CBInternationalClient.ts](/src/CBInternationalClient.ts). 

| Function | AUTH | HTTP Method | Endpoint |
| -------- | :------: | :------: | -------- |
| [getAssets()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L56) |  | GET | `/api/v1/assets` |
| [getAssetDetails()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L65) |  | GET | `/api/v1/assets/{asset}` |
| [getSupportedNetworksPerAsset()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L74) |  | GET | `/api/v1/assets/{asset}/networks` |
| [getIndexComposition()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L89) |  | GET | `/api/v1/index/{index}/composition` |
| [getIndexCompositionHistory()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L99) |  | GET | `/api/v1/index/{index}/composition-history` |
| [getIndexPrice()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L111) |  | GET | `/api/v1/index/{index}/price` |
| [getIndexCandles()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L121) |  | GET | `/api/v1/index/{index}/candles` |
| [getInstruments()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L137) |  | GET | `/api/v1/instruments` |
| [getInstrumentDetails()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L146) |  | GET | `/api/v1/instruments/{instrument}` |
| [getQuotePerInstrument()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L155) |  | GET | `/api/v1/instruments/{instrument}/quote` |
| [getDailyTradingVolumes()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L164) |  | GET | `/api/v1/instruments/volumes/daily` |
| [getAggregatedCandlesData()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L173) |  | GET | `/api/v1/instruments/{instrument}/candles` |
| [getHistoricalFundingRates()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L183) |  | GET | `/api/v1/instruments/{instrument}/funding` |
| [getPositionOffsets()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L203) |  | GET | `/api/v1/position-offsets` |
| [submitOrder()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L218) | :closed_lock_with_key:  | POST | `/api/v1/orders` |
| [getOpenOrders()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L229) | :closed_lock_with_key:  | GET | `/api/v1/orders` |
| [cancelOrders()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L238) | :closed_lock_with_key:  | DELETE | `/api/v1/orders` |
| [updateOpenOrder()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L247) | :closed_lock_with_key:  | PUT | `/api/v1/orders/{id}` |
| [getOrderDetails()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L257) | :closed_lock_with_key:  | GET | `/api/v1/orders/{id}` |
| [cancelOrder()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L267) | :closed_lock_with_key:  | DELETE | `/api/v1/orders/{id}` |
| [getUserPortfolios()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L285) | :closed_lock_with_key:  | GET | `/api/v1/portfolios` |
| [createPortfolio()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L294) | :closed_lock_with_key:  | POST | `/api/v1/portfolios` |
| [updatePortfolioParameters()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L303) | :closed_lock_with_key:  | PATCH | `/api/v1/portfolios` |
| [getUserPortfolio()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L314) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/{portfolio}` |
| [updatePortfolio()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L323) | :closed_lock_with_key:  | PUT | `/api/v1/portfolios/{portfolio}` |
| [getPortfolioDetails()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L333) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/{portfolio}/detail` |
| [getPortfolioSummary()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L342) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/{portfolio}/summary` |
| [getPortfolioBalances()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L351) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/{portfolio}/balances` |
| [getBalanceForPortfolioAsset()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L360) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/{portfolio}/balances/{asset}` |
| [getActiveLoansForPortfolio()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L374) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/{portfolio}/loans` |
| [getLoanInfoForPortfolioAsset()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L383) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/{portfolio}/loans/{asset}` |
| [acquireOrRepayLoan()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L397) | :closed_lock_with_key:  | POST | `/api/v1/portfolios/{portfolio}/loans/{asset}` |
| [previewLoanUpdate()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L414) | :closed_lock_with_key:  | POST | `/api/v1/portfolios/{portfolio}/loans/{asset}/preview` |
| [getMaxLoanAvailability()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L432) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/{portfolio}/loans/{asset}/availability` |
| [getPortfolioPositions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L446) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/{portfolio}/positions` |
| [getPositionForPortfolioInstrument()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L455) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/{portfolio}/positions/{instrument}` |
| [getTotalOpenPositionLimit()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L469) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/{portfolio}/position-limits` |
| [getOpenPositionLimitsForAllInstruments()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L480) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/{portfolio}/position-limits/positions` |
| [getOpenPositionLimitsForInstrument()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L493) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/{portfolio}/position-limits/positions/{instrument}` |
| [getFillsByPortfolios()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L508) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/fills` |
| [getPortfolioFills()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L517) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/{portfolio}/fills` |
| [setCrossCollateral()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L527) | :closed_lock_with_key:  | POST | `/api/v1/portfolios/{portfolio}/cross-collateral-enabled` |
| [setAutoMargin()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L544) | :closed_lock_with_key:  | POST | `/api/v1/portfolios/{portfolio}/auto-margin-enabled` |
| [setPortfolioMarginOverride()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L557) | :closed_lock_with_key:  | POST | `/api/v1/portfolios/margin` |
| [getFundTransferLimit()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L570) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/transfer/{portfolio}/{asset}/transfer-limit` |
| [transferFundsBetweenPortfolios()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L585) | :closed_lock_with_key:  | POST | `/api/v1/portfolios/transfer` |
| [transferPositionsBetweenPortfolios()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L597) | :closed_lock_with_key:  | POST | `/api/v1/portfolios/transfer-position` |
| [getPortfolioFeeRates()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L610) | :closed_lock_with_key:  | GET | `/api/v1/portfolios/fee-rates` |
| [getRankings()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L624) | :closed_lock_with_key:  | GET | `/api/v1/rankings/statistics` |
| [getMatchingTransfers()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L643) | :closed_lock_with_key:  | GET | `/api/v1/transfers` |
| [getTransfer()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L652) | :closed_lock_with_key:  | GET | `/api/v1/transfers/{transfer_uuid}` |
| [withdrawToCryptoAddress()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L661) | :closed_lock_with_key:  | POST | `/api/v1/transfers/withdraw` |
| [createCryptoAddress()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L672) | :closed_lock_with_key:  | POST | `/api/v1/transfers/address` |
| [createCounterpartyId()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L685) | :closed_lock_with_key:  | POST | `/api/v1/transfers/create-counterparty-id` |
| [validateCounterpartyId()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L696) | :closed_lock_with_key:  | POST | `/api/v1/transfers/validate-counterparty-id` |
| [getCounterpartyWithdrawalLimit()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L708) | :closed_lock_with_key:  | GET | `/api/v1/transfers/withdraw/{portfolio}/{asset}/counterparty-withdrawal-limit` |
| [withdrawToCounterpartyId()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L723) | :closed_lock_with_key:  | POST | `/api/v1/transfers/withdraw/counterparty` |
| [getFeeRateTiers()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBInternationalClient.ts#L741) | :closed_lock_with_key:  | GET | `/api/v1/fee-rate-tiers` |

# CBPrimeClient.ts

This table includes all endpoints from the official Exchange API docs and corresponding SDK functions for each endpoint that are found in [CBPrimeClient.ts](/src/CBPrimeClient.ts). 

| Function | AUTH | HTTP Method | Endpoint |
| -------- | :------: | :------: | -------- |
| [getActivities()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L80) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/activities` |
| [getActivityById()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L90) | :closed_lock_with_key:  | GET | `/v1/activities/{activity_id}` |
| [getEntityActivities()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L100) | :closed_lock_with_key:  | GET | `/v1/entities/{entity_id}/activities` |
| [getPortfolioActivityById()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L110) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/activities/{activity_id}` |
| [createPortfolioAllocations()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L131) | :closed_lock_with_key:  | POST | `/v1/allocations` |
| [createPortfolioNetAllocations()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L142) | :closed_lock_with_key:  | POST | `/v1/allocations/net` |
| [getPortfolioAllocations()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L153) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/allocations` |
| [getAllocationById()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L165) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/allocations/{allocation_id}` |
| [getNetAllocationsByNettingId()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L180) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/allocations/net/{netting_id}` |
| [getEntityAccruals()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L201) | :closed_lock_with_key:  | GET | `/v1/entities/{entity_id}/accruals` |
| [getEntityLocateAvailabilities()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L211) | :closed_lock_with_key:  | GET | `/v1/entities/{entity_id}/locates_availability` |
| [getEntityMargin()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L226) | :closed_lock_with_key:  | GET | `/v1/entities/{entity_id}/margin` |
| [getEntityMarginSummaries()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L236) | :closed_lock_with_key:  | GET | `/v1/entities/{entity_id}/margin_summaries` |
| [getEntityTFTieredFees()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L248) | :closed_lock_with_key:  | GET | `/v1/entities/{entity_id}/tf_tiered_fees` |
| [getPortfolioAccruals()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L260) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/accruals` |
| [getPortfolioBuyingPower()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L270) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/buying_power` |
| [getPortfolioLocates()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L285) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/locates` |
| [getPortfolioMarginConversions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L296) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/margin_conversions` |
| [getPortfolioWithdrawalPower()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L311) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/withdrawal_power` |
| [getConversionFees()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L327) | :closed_lock_with_key:  | GET | `/v1/conversion/fees` |
| [getInvoices()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L342) | :closed_lock_with_key:  | GET | `/v1/entities/{entity_id}/invoices` |
| [getEntityAggregatePositions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L358) | :closed_lock_with_key:  | GET | `/v1/entities/{entity_id}/aggregate_positions` |
| [getEntityPositions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L375) | :closed_lock_with_key:  | GET | `/v1/entities/{entity_id}/positions` |
| [getPortfolioDerivativePositions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L396) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/derivatives/positions` |
| [getPortfolioDerivativesCurrencySummary()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L412) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/derivatives/currency_summary` |
| [getAssets()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L432) | :closed_lock_with_key:  | GET | `/v1/entities/{entity_id}/assets` |
| [getEntityPaymentMethods()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L447) | :closed_lock_with_key:  | GET | `/v1/entities/{entity_id}/payment-methods` |
| [getEntityPaymentMethod()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L456) | :closed_lock_with_key:  | GET | `/v1/entities/{entity_id}/payment-methods/{payment_method_id}` |
| [getUsers()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L477) | :closed_lock_with_key:  | GET | `/v1/entities/{entity_id}/users` |
| [getPortfolioUsers()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L487) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/users` |
| [getPortfolios()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L503) | :closed_lock_with_key:  | GET | `/v1/portfolios` |
| [getPortfolioById()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L512) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}` |
| [getPortfolioCreditInformation()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L521) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/credit` |
| [getAddressBook()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L538) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/address_book` |
| [createAddressBookEntry()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L551) | :closed_lock_with_key:  | POST | `/v1/portfolios/{portfolio_id}/address_book` |
| [getPortfolioBalances()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L571) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/balances` |
| [getWalletBalance()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L585) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/wallets/{wallet_id}/balance` |
| [getWeb3WalletBalances()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L600) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/wallets/{wallet_id}/web3_balances` |
| [getPortfolioCommission()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L621) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/commission` |
| [getPortfolioFills()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L639) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/fills` |
| [getOpenOrders()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L649) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/open_orders` |
| [submitOrder()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L659) | :closed_lock_with_key:  | POST | `/v1/portfolios/{portfolio_id}/order` |
| [getOrderPreview()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L672) | :closed_lock_with_key:  | POST | `/v1/portfolios/{portfolio_id}/order_preview` |
| [getPortfolioOrders()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L684) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/orders` |
| [getOrderById()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L694) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/orders/{order_id}` |
| [cancelOrder()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L707) | :closed_lock_with_key:  | POST | `/v1/portfolios/{portfolio_id}/orders/{order_id}/cancel` |
| [getOrderFills()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L722) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/orders/{order_id}/fills` |
| [editOrder()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L735) | :closed_lock_with_key:  | PUT | `/v1/portfolios/{portfolio_id}/orders/{order_id}/edit` |
| [rotateApiKey()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L749) | :closed_lock_with_key:  | POST | `/v1/api-keys/rotate` |
| [getPortfolioProducts()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L764) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/products` |
| [getPortfolioTransactions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L780) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/transactions` |
| [getTransactionById()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L795) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/transactions/{transaction_id}` |
| [getTransactionTravelRuleData()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L816) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/transactions/{transaction_id}/travel_rule` |
| [createConversion()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L830) | :closed_lock_with_key:  | POST | `/v1/portfolios/{portfolio_id}/wallets/{wallet_id}/conversion` |
| [getWalletTransactions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L843) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/wallets/{wallet_id}/transactions` |
| [createTransfer()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L858) | :closed_lock_with_key:  | POST | `/v1/portfolios/{portfolio_id}/wallets/{wallet_id}/transfers` |
| [createWithdrawal()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L871) | :closed_lock_with_key:  | POST | `/v1/portfolios/{portfolio_id}/wallets/{wallet_id}/withdrawals` |
| [getPortfolioWallets()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L890) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/wallets` |
| [createWallet()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L900) | :closed_lock_with_key:  | POST | `/v1/portfolios/{portfolio_id}/wallets` |
| [getWalletById()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L912) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/wallets/{wallet_id}` |
| [getWalletDepositInstructions()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBPrimeClient.ts#L927) | :closed_lock_with_key:  | GET | `/v1/portfolios/{portfolio_id}/wallets/{wallet_id}/deposit_instructions` |

# CBCommerceClient.ts

This table includes all endpoints from the official Exchange API docs and corresponding SDK functions for each endpoint that are found in [CBCommerceClient.ts](/src/CBCommerceClient.ts). 

| Function | AUTH | HTTP Method | Endpoint |
| -------- | :------: | :------: | -------- |
| [createCharge()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBCommerceClient.ts#L38) | :closed_lock_with_key:  | POST | `/charges` |
| [getAllCharges()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBCommerceClient.ts#L63) | :closed_lock_with_key:  | GET | `/charges` |
| [getCharge()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBCommerceClient.ts#L72) | :closed_lock_with_key:  | GET | `/charges/{charge_code_or_charge_id}` |
| [createCheckout()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBCommerceClient.ts#L87) | :closed_lock_with_key:  | POST | `/checkouts` |
| [getAllCheckouts()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBCommerceClient.ts#L110) | :closed_lock_with_key:  | GET | `/checkouts` |
| [getCheckout()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBCommerceClient.ts#L119) | :closed_lock_with_key:  | GET | `/checkouts/{checkout_id}` |
| [listEvents()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBCommerceClient.ts#L134) | :closed_lock_with_key:  | GET | `/events` |
| [showEvent()](https://github.com/sieblyio/coinbase-api/blob/master/src/CBCommerceClient.ts#L145) | :closed_lock_with_key:  | GET | `/events/{event_id}` |