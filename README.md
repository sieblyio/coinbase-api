# Node.js & JavaScript SDK for Coinbase's Advanced Trade, App, Exchange, International, Prime & Commerce REST APIs and WebSockets

<p align="center">
  <a href="https://www.npmjs.com/package/coinbase-api">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://github.com/sieblyio/coinbase-api/blob/master/docs/images/logoDarkMode2.svg?raw=true#gh-dark-mode-only">
      <img alt="SDK Logo" src="https://github.com/sieblyio/coinbase-api/blob/master/docs/images/logoBrightMode2.svg?raw=true#gh-light-mode-only">
    </picture>
  </a>
</p>

[![npm version](https://img.shields.io/npm/v/coinbase-api)][1]
[![npm size](https://img.shields.io/bundlephobia/min/coinbase-api/latest)][1]
[![npm downloads](https://img.shields.io/npm/dt/coinbase-api)][1]
[![Build & Test](https://github.com/sieblyio/coinbase-api/actions/workflows/e2etest.yml/badge.svg?branch=master)](https://github.com/sieblyio/coinbase-api/actions/workflows/e2etest.yml)
[![last commit](https://img.shields.io/github/last-commit/sieblyio/coinbase-api)][1]
[![Telegram](https://img.shields.io/badge/chat-on%20telegram-blue.svg)](https://t.me/nodetraders)
[![Coinbase Tutorial](https://img.shields.io/badge/Coinbase%20Tutorial-siebly.io-blue)](https://siebly.io/sdk/coinbase/javascript/tutorial)

[1]: https://www.npmjs.com/package/coinbase-api

Coinbase Advanced Trade SDK for Node.js and JavaScript. Updated & performant JavaScript & Node.js SDK for Coinbase's Advanced Trade, App, Exchange, International, Prime & Commerce REST APIs and WebSockets.

Take a look at our dedicated [Coinbase API quickstart guides for major frameworks and JavaScript runtimes](#frameworks--quickstart-guides).

- Professional, robust & performant Coinbase SDK with extensive production use in live trading environments.
- Complete integration with all Coinbase APIs - supports both retail and institutional REST clients and WebSockets:
  - [Coinbase Advanced Trade](https://docs.cdp.coinbase.com/advanced-trade/docs/welcome) - Modern trading platform
  - [Coinbase Advanced Trade Global Derivatives](https://docs.cdp.coinbase.com/coinbase-app/advanced-trade-apis/guides/derivatives/overview) - International perpetuals on the Deribit-powered Starbase gateway (`CBAdvancedTradeGlobalClient`)
  - [Coinbase App](https://docs.cdp.coinbase.com/coinbase-app/docs/welcome) - Consumer mobile/web application
  - [Coinbase Exchange](https://docs.cdp.coinbase.com/exchange/docs/welcome) - Professional trading platform
  - [Coinbase International Exchange](https://docs.cdp.coinbase.com/intx/docs/welcome) - International institutional trading
  - [Coinbase Prime](https://docs.cdp.coinbase.com/prime/docs/welcome) - Institutional custody and trading
  - [Coinbase Commerce](https://docs.cdp.coinbase.com/commerce-onchain/docs/welcome) - Payments and commerce solutions
- Complete TypeScript support (with type declarations for most API requests & responses).
  - Strongly typed requests and responses.
  - Automated end-to-end tests ensuring reliability.
- Actively maintained with a modern, promise-driven interface.
- Supports both ECDSA and ED25519 API keys with automatic key type detection.
- Robust WebSocket integration with configurable connection heartbeats & automatic reconnect then resubscribe workflows.
  - Event driven messaging.
  - Smart WebSocket persistence with automatic reconnection handling.
  - Emit `reconnected` event when dropped connection is restored.
  - Support for both public and private WebSocket streams across all platforms.
- Automatically supports both ESM and CJS projects.
- Proxy support via axios integration.
- Heavy automated end-to-end testing with real API calls.
- Active community support & collaboration in telegram: [Node.js Algo Traders](https://t.me/nodetraders).
- Extensive examples for interacting with the Coinbase API offering in Node.js/JavaScript/TypeScript: [/examples/](./examples).
- QuickStart Guide: [Coinbase JavaScript QuickStart Guide](https://siebly.io/sdk/coinbase/javascript)
- Coinbase JavaScript Tutorial: [Coinbase JavaScript REST API and WebSocket Tutorial](https://siebly.io/sdk/coinbase/javascript/tutorial)

## Table of Contents

- [Installation](#installation)
  - [Frameworks & Quickstart Guides](#frameworks--quickstart-guides)
- [Examples](#examples)
- [Issues & Discussion](#issues--discussion)
- [Related Projects](#related-projects)
- [Documentation](#documentation)
- [Structure](#structure)
- [Usage](#usage)
  - [REST API Clients](#rest-api)
    - [Edge runtimes / native fetch (optional)](#edge-runtimes--native-fetch-optional)
    - [CBAdvancedTradeClient](#cbadvancedtradeclient)
    - [CBAdvancedTradeGlobalClient](#cbadvancedtradeglobalclient)
    - [CBAppClient](#cbappclient)
    - [CBExchangeClient](#cbexchangeclient)
    - [CBInternationalClient](#cbinternationalclient)
    - [CBPrimeClient](#cbprimeclient)
    - [CBCommerceClient](#cbcommerceclient)
  - [WebSocket Client](#websockets)
    - [Public WebSocket Streams](#public-websocket)
    - [Private WebSocket Streams](#private-websocket)
    - [WebSocket Event Handling](#listening-and-subscribing-to-websocket-events)
- [Customise Logging](#customise-logging)
- [Browser/Frontend Usage](#browserfrontend-usage)
  - [Vite and React](#vite-and-react)
  - [Next.js and server-side requests](#nextjs-and-server-side-requests)
  - [React Native and Expo](#react-native-and-expo)
  - [Standalone Webpack bundle](#standalone-webpack-bundle)
- [LLMs & AI](#use-with-llms--ai)
- [Used By](#used-by)
- [Contributions & Thanks](#contributions--thanks)

## Installation

`npm install --save coinbase-api`

### Frameworks & Quickstart Guides

Our complete Coinbase SDK supports all the major JavaScript runtimes. For maximum convenience, we've included guides to quickly get you started with the most popular runtimes. If you're not sure how to use this SDK with a runtime or framework not listed here, feel free to [open an issue on GitHub](https://github.com/sieblyio/coinbase-api/issues).

| Runtime                    | Details                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Backend (trading bots)     | Using [Node.js and JavaScript](https://sieblyio.github.io/docs/coinbase/environments/node.html), [Node.js and TypeScript](https://sieblyio.github.io/docs/coinbase/environments/typescript.html), [Bun](https://sieblyio.github.io/docs/coinbase/environments/bun.html), or [Deno](https://sieblyio.github.io/docs/coinbase/environments/deno.html). This is the recommendation for algorithmic trading systems. |
| Frontend / Web Development | Using [React with Vite](https://sieblyio.github.io/docs/coinbase/environments/react.html) or [Vite with plain JavaScript](https://sieblyio.github.io/docs/coinbase/environments/vite.html). Display REST and WebSocket prices in the browser.                                                                                                                                                                    |
| Next.js App Router         | Using the [Next.js App Router](https://sieblyio.github.io/docs/coinbase/environments/next.html) to serve the price from a Route Handler running on Node.js.                                                                                                                                                                                                                                                      |
| Mobile (iOS & Android)     | Using [React Native with Expo for iOS and Android](https://sieblyio.github.io/docs/coinbase/environments/expo.html). The example guides you to display the current BTC-USD price from Coinbase and stream updates over WebSockets.                                                                                                                                                                               |
| Cloudflare Workers         | [Cloudflare Workers](https://sieblyio.github.io/docs/coinbase/environments/cloudflare-workers.html). Return a public price from a Worker, with a separate example for authenticated orders.                                                                                                                                                                                                                      |

Refer to [runtime setup](https://sieblyio.github.io/docs/coinbase/compatibility.html) for installation commands, project configuration, and public price examples.

## Examples

Refer to the [examples](./examples) folder for implementation examples.

## Issues & Discussion

- Issues? Check the [issues tab](https://github.com/sieblyio/coinbase-api/issues).
- Discuss & collaborate with other node devs? Join our [Node.js Algo Traders](https://t.me/nodetraders) engineering community on telegram.
- Follow our announcement channel for real-time updates on [X/Twitter](https://x.com/sieblyio)

<!-- template_related_projects -->

## Related Projects

Check out our JavaScript/TypeScript/Node.js SDKs & Projects:

- Visit our website: [Siebly JavaScript SDKs for Crypto Exchange APIs](https://siebly.io/)
- Visit our rich technical documentation: [Documentation for Siebly JavaScript SDKs](https://sieblyio.github.io/docs)
- Try our REST API & WebSocket SDKs published on npmjs & open-sourced on GitHub:
  - [Bybit JavaScript SDK: bybit-api](https://www.npmjs.com/package/bybit-api)
  - [Hyperliquid JavaScript SDK: @siebly/hyperliquid-api](https://www.npmjs.com/package/@siebly/hyperliquid-api)
  - [Kraken JavaScript SDK: @siebly/kraken-api](https://www.npmjs.com/package/@siebly/kraken-api)
  - [OKX JavaScript SDK: okx-api](https://www.npmjs.com/package/okx-api)
  - [Binance JavaScript SDK: binance](https://www.npmjs.com/package/binance)
  - [Gate (gate.com) JavaScript SDK: gateio-api](https://www.npmjs.com/package/gateio-api)
  - [Bitget JavaScript SDK: bitget-api](https://www.npmjs.com/package/bitget-api)
  - [Kucoin JavaScript SDK: kucoin-api](https://www.npmjs.com/package/kucoin-api)
  - [Coinbase JavaScript SDK: coinbase-api](https://www.npmjs.com/package/coinbase-api)
  - [HTX JavaScript SDK: @siebly/htx-api](https://www.npmjs.com/package/@siebly/htx-api)
- Try my misc utilities:
  - [OrderBooks Node.js: orderbooks](https://www.npmjs.com/package/orderbooks)
  - [Crypto Exchange Account State Cache: accountstate](https://www.npmjs.com/package/accountstate)
- Check out my examples:
  - [awesome-crypto-examples Node.js](https://github.com/sieblyio/awesome-crypto-examples)
  <!-- template_related_projects_end -->

## Documentation

Start with the [Coinbase SDK documentation](https://sieblyio.github.io/docs/coinbase/) for step-by-step guides and the generated API reference:

- [Quickstart](https://sieblyio.github.io/docs/coinbase/getting-started.html): read public market data with Node.js.
- [Choose a Coinbase API](https://sieblyio.github.io/docs/coinbase/products.html): Advanced Trade, Global derivatives, Exchange, International, Prime, App or Commerce.
- [Frameworks and runtimes](https://sieblyio.github.io/docs/coinbase/compatibility.html): runnable projects for Node.js, TypeScript, Vite, React, Next.js, Bun, Deno and Expo.
- [API reference](https://sieblyio.github.io/docs/coinbase/api/): exported clients, methods and types.

Most methods accept JS objects. These can be populated using parameters specified by Coinbase's API documentation, or check the type definition in each class within this repository.

### API Documentation Links

- [Coinbase Developer Platform - Product APIs](https://docs.cdp.coinbase.com/product-apis/docs/welcome)
  - [Advanced Trade API](https://docs.cdp.coinbase.com/advanced-trade/docs/welcome)
  - [Advanced Trade Global Derivatives](https://docs.cdp.coinbase.com/coinbase-app/advanced-trade-apis/guides/derivatives/technical)
  - [Coinbase App API](https://docs.cdp.coinbase.com/coinbase-app/docs/welcome)
  - [Exchange API](https://docs.cdp.coinbase.com/exchange/docs/welcome)
  - [International Exchange API](https://docs.cdp.coinbase.com/intx/docs/welcome)
  - [Prime API](https://docs.cdp.coinbase.com/prime/docs/welcome)
  - [Commerce API](https://docs.cdp.coinbase.com/commerce-onchain/docs/welcome)
- [REST Endpoint Function List](./docs/endpointFunctionList.md)

## Structure

This project uses typescript. Resources are stored in 2 key structures:

- [src](./src) - the whole connector written in typescript
- [examples](./examples) - some implementation examples & demonstrations. Contributions are welcome!

---

# Usage

Create API credentials on Coinbase's website:

- [Coinbase API Key Management](https://www.coinbase.com/settings/api)

## REST API

The SDK provides dedicated REST clients for each of Coinbase's API groups. Each client is designed for specific use cases and user types:

To use any of Coinbase's REST APIs in JavaScript/TypeScript/Node.js, import (or require) the client you want to use. We currently support the following clients:

- [CBAdvancedTradeClient](./src/CBAdvancedTradeClient.ts)
- [CBAdvancedTradeGlobalClient](./src/CBAdvancedTradeGlobalClient.ts)
- [CBAppClient](./src/CBAppClient.ts)
- [CBExchangeClient](./src/CBExchangeClient.ts)
- [CBInternationalClient](./src/CBInternationalClient.ts)
- [CBPrimeClient](./src/CBPrimeClient.ts)
- [CBCommerceClient](./src/CBCommerceClient.ts)

### Edge runtimes / native fetch (optional)

All REST clients accept an optional `customFetchFn` function. Leave it unset to
continue using axios, or pass your runtime's native fetch:

```ts
import { CBAppClient } from 'coinbase-api';

const client = new CBAppClient({ customFetchFn: fetch });
const price = await client.getSpotPrice({ currencyPair: 'BTC-USD' });

// Cloudflare Workers with a service binding / egress fetcher:
const workerClient = new CBAppClient({
  customFetchFn: (url, init) => env.MY_FETCHER.fetch(url, init),
});
```

Credentials and signing use the same REST options as usual. Wrappers can add
their own `signal` or `cache: 'no-store'`. The package exports structural types
`CustomFetch`, `CustomFetchRequestInit`, and `CustomFetchResponse`; no DOM library
is required.

Axios-only transport settings in the second constructor argument, including
adapters, agents, interceptors, and request/response transforms, are not applied
in this mode. The configured `timeout` becomes an AbortSignal when the runtime
supports `AbortSignal.timeout()`. Responses and HTTP/API errors use the existing
SDK parsing; errors thrown by your fetch function are returned unchanged.
Binary and multipart request bodies are rejected locally; use the default axios
transport for those endpoints.
Runtime transport headers (e.g. User-Agent, Accept-Encoding) can differ between axios and fetch.

#### CBAdvancedTradeClient

> [!NOTE]
> Advanced Trade international derivatives moved from INTX to the Deribit-powered Starbase gateway on October 1, 2026. Use [`CBAdvancedTradeGlobalClient`](#cbadvancedtradeglobalclient) for these markets. `CBAdvancedTradeClient` continues to support spot and US futures. See Coinbase's [migration guide](https://docs.cdp.coinbase.com/coinbase-app/advanced-trade-apis/guides/derivatives/technical).

```javascript
const { CBAdvancedTradeClient } = require('coinbase-api');
/**
 * Or, with import:
 * import { CBAdvancedTradeClient } from 'coinbase-api';
 */

// insert your API key details here from Coinbase API Key Management
const advancedTradeCdpAPIKey = {
  // dummy example keys to understand the structure
  name: 'organizations/13232211d-d7e2-d7e2-d7e2-d7e2d7e2d7e2/apiKeys/d7e2d7e2-d7e2-d7e2-d7e2-d7e2d7e2d7e2',
  privateKey:
    '-----BEGIN EC PRIVATE KEY-----\nADFGHmkgnjdfg16k165kuu1kdtyudtyjdtyjytj/ADFGHmkgnjdfg16k165kuu1kdtyudtyjdtyjytj+oAoGCCqGSM49\nAwEHoUQDQgAEhtAep/ADFGHmkgnjdfg16k165kuu1kdtyudtyjdtyjytj+bzduY3iYXEmj/KtCk\nADFGHmkgnjdfg16k165kuu1kdtyudtyjdtyjytj\n-----END EC PRIVATE KEY-----\n',
};

/*
 * You can add ECDSA keys like the example above, or ED25519 keys like the example below.
 * Client will recognize both types of keys automatically.
 * ED25519:
 * {
 *   name: 'your-api-key-id',
 *   privateKey: 'yourExampleApiSecretEd25519Version==',
 * }
 */

const client = new CBAdvancedTradeClient({
  // Either pass the full JSON object that can be downloaded when creating your API keys
  // cdpApiKey: advancedTradeCdpAPIKey,

  // Or use the key name as "apiKey" and private key (WITH the "begin/end EC PRIVATE KEY" comment) as "apiSecret"
  apiKey: advancedTradeCdpAPIKey.name,
  apiSecret: advancedTradeCdpAPIKey.privateKey,
});

async function doAPICall() {
  // Example usage of the CBAdvancedTradeClient
  try {
    const accounts = await client.getAccounts();
    console.log('Get accounts result: ', accounts);
  } catch (e) {
    console.error('Exception: ', JSON.stringify(e));
  }
}

doAPICall();
```

#### CBAdvancedTradeGlobalClient

International derivatives REST API endpoints, sometimes referred to as "Advanced Trade Global", are available via the dedicated [`CBAdvancedTradeGlobalClient`](./src/CBAdvancedTradeGlobalClient.ts) class.

Under the hood, it talks JSON-RPC 2.0 to `https://drb.coinbase.com/api/v2`. Spot and US futures stay on `CBAdvancedTradeClient`.

The table below only says which method replaces which old endpoint. Parameters and responses are not the same shape. The breaks that matter:

- The client returns the JSON-RPC `result`. Errors use the SDK's standard exception handling, with JSON-RPC details in `body.error` by default (`response.data.error` when `parseExceptions: false`). You do not read `result` or `id` off a successful return value.
- Prices and sizes are JSON numbers, not decimal strings. `amount: 0.001` is `0.001` of the base coin on these USDC perpetuals.
- `instrument_name` replaces the old product id. `BTC-PERP-INTX` becomes `BTC_USDC-PERPETUAL`.
- `label` replaces `client_order_id`. It is not guaranteed unique, so do not use it as an idempotency key.
- Order type, time in force, and status are lowercase (`limit`, `good_til_cancelled`, `open`), not `LIMIT` or `OPEN`.

Coinbase's source table: [Endpoint mapping](https://docs.cdp.coinbase.com/coinbase-app/advanced-trade-apis/guides/derivatives/technical#endpoint-mapping).

| Action                                                           | Current API                         | New API                                  | `CBAdvancedTradeGlobalClient`                                                                                                                                  |
| ---------------------------------------------------------------- | ----------------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Place order**<br>_Side becomes the method_                     | `POST /orders`                      | `private/buy`, `private/sell`            | `submitBuy()`, `submitSell()`                                                                                                                                  |
| **Edit order**<br>_Edit by label supported_                      | `POST /orders/edit`                 | `private/edit`, `private/edit_by_label`  | `updateOrder()`, `updateOrderByLabel()`                                                                                                                        |
| **Cancel orders**<br>_No cancel-by-ID-list; loop, or cancel all_ | `POST /orders/batch_cancel`         | `private/cancel`, `private/cancel_all_*` | `cancelOrder()`, `cancelByLabel()`, `cancelAll()`, `cancelAllByCurrency()`, `cancelAllByCurrencyPair()`, `cancelAllByInstrument()`, `cancelAllByKindOrType()`  |
| **Close position**                                               | `POST /orders/close_position`       | `private/close_position`                 | `closePosition()`                                                                                                                                              |
| **Order preview**<br>_No simulated fills_                        | `POST /orders/preview`              | --                                       | --                                                                                                                                                             |
| **Order history**                                                | `GET /orders/historical/batch`      | `private/get_order_history_*`            | `getOrderHistoryByCurrency()`, `getOrderHistoryByInstrument()`                                                                                                 |
| **Order status**                                                 | `GET /orders/historical/{id}`       | `private/get_order_state`                | `getOrderState()`, `getOrderStateByLabel()`                                                                                                                    |
| **Fills**<br>_Deribit calls fills "user trades"_                 | `GET /orders/historical/fills`      | `private/get_user_trades_*`              | `getUserTradesByCurrency()`, `getUserTradesByCurrencyAndTime()`, `getUserTradesByInstrument()`, `getUserTradesByInstrumentAndTime()`, `getUserTradesByOrder()` |
| **Positions**<br>_Filter by currency and kind_                   | `GET /intx/positions/{uuid}`        | `private/get_positions`                  | `getPositions()`, `getPosition()`                                                                                                                              |
| **Account summary**                                              | `GET /intx/portfolio/{uuid}`        | `private/get_account_summary`            | `getAccountSummary()`, `getAccountSummaries()`                                                                                                                 |
| **Margin model**                                                 | `POST /intx/multi_asset_collateral` | `private/change_margin_model`            | `changeMarginModel()`                                                                                                                                          |
| **Instruments**<br>_Filter by currency and kind_                 | `GET /products`                     | `public/get_instruments`                 | `getInstruments()`, `getInstrument()`                                                                                                                          |
| **Order book**                                                   | `GET /product_book`                 | `public/get_order_book`                  | `getOrderBook()`, `getOrderBookByInstrumentId()`                                                                                                               |
| **Ticker**                                                       | `GET /best_bid_ask`                 | `public/ticker`                          | `getTicker()`                                                                                                                                                  |
| **Candles**                                                      | `GET /products/{id}/candles`        | `public/get_tradingview_chart_data`      | `getTradingviewChartData()`                                                                                                                                    |

Method names shown with `*` are a family. For example, `private/get_order_history_by_currency` and `private/get_order_history_by_instrument`.

#### CBAppClient

```javascript
const { CBAppClient } = require('coinbase-api');
/**
 * Or, with import:
 * import { CBAppClient } from 'coinbase-api';
 */

// insert your API key details here from Coinbase API Key Management
const CBAppKeys = {
  // dummy example keys to understand the structure
  name: 'organizations/13232211d-d7e2-d7e2-d7e2-d7e2d7e2d7e2/apiKeys/d7e2d7e2-d7e2-d7e2-d7e2-d7e2d7e2d7e2',
  privateKey:
    '-----BEGIN EC PRIVATE KEY-----\nADFGHmkgnjdfg16k165kuu1kdtyudtyjdtyjytj/ADFGHmkgnjdfg16k165kuu1kdtyudtyjdtyjytj+oAoGCCqGSM49\nAwEHoUQDQgAEhtAep/ADFGHmkgnjdfg16k165kuu1kdtyudtyjdtyjytj+bzduY3iYXEmj/KtCk\nADFGHmkgnjdfg16k165kuu1kdtyudtyjdtyjytj\n-----END EC PRIVATE KEY-----\n',
};

/*
 * You can add ECDSA keys like the example above, or ED25519 keys like the example below.
 * Client will recognize both types of keys automatically.
 * ED25519:
 * {
 *   name: 'your-api-key-id',
 *   privateKey: 'yourExampleApiSecretEd25519Version==',
 * }
 */

const client = new CBAppClient({
  // Either pass the full JSON object that can be downloaded when creating your API keys
  // cdpApiKey: CBAppCdpAPIKey,

  // Or use the key name as "apiKey" and private key (WITH the "begin/end EC PRIVATE KEY" comment) as "apiSecret"
  apiKey: CBAppKeys.name,
  apiSecret: CBAppKeys.privateKey,
});

async function doAPICall() {
  try {
    // Transfer money between your own accounts
    const transferMoneyResult = await client.transferMoney({
      account_id: 'your_source_account_id',
      type: 'transfer',
      to: 'your_destination_account_id',
      amount: '0.01',
      currency: 'BTC',
    });
    console.log('Transfer Money Result: ', transferMoneyResult);
  } catch (e) {
    console.error('Error: ', e);
  }
}

doAPICall();
```

#### CBInternationalClient

```javascript
const { CBInternationalClient } = require('coinbase-api');
/**
 * Or, with import:
 * import { CBInternationalClient } from 'coinbase-api';
 */

// insert your API key details here from Coinbase API Key Management
const client = new CBInternationalClient({
  apiKey: 'insert_api_key_here',
  apiSecret: 'insert_api_secret_here',
  apiPassphrase: 'insert_api_passphrase_here',
  // Set "useSandbox" to use the CoinBase International API sandbox environment
  // useSandbox: true,
});

async function doAPICall() {
  try {
    // Get asset details
    const assetDetails = await client.getAssetDetails({ asset: 'BTC' });
    console.log('Asset Details: ', assetDetails);
  } catch (e) {
    console.error('Exception: ', JSON.stringify(e, null, 2));
  }
}

doAPICall();
```

#### CBExchangeClient

```javascript
const { CBExchangeClient } = require('coinbase-api');
/**
 * Or, with import:
 * import { CBExchangeClient } from 'coinbase-api';
 */

// insert your API key details here from Coinbase API Key Management
const client = new CBExchangeClient({
  apiKey: 'insert_api_key_here',
  apiSecret: 'insert_api_secret_here',
  apiPassphrase: 'insert_api_passphrase_here',
  // Set "useSandbox" to use the CoinBase International API sandbox environment
  // useSandbox: true,
});

async function doAPICall() {
  try {
    // Get a single currency by id
    const currency = await client.getCurrency('BTC');
    console.log('Currency: ', currency);
  } catch (e) {
    console.error('Exception: ', JSON.stringify(e, null, 2));
  }
}

doAPICall();
```

See all clients [here](./src/) for more information on all the functions or the [examples](./examples/) for lots of usage examples. You can also check the endpoint function list [here](./docs/endpointFunctionList.md) to find all available functions!

## WebSockets

All available WebSockets can be used via a shared `WebsocketClient`. The WebSocket client will automatically open/track/manage connections as needed. Each connection is tracked using a WsKey (each WsKey is a string - see [WS_KEY_MAP](src/lib/websocket/websocket-util.ts) for a list of supported values - `WS_KEY_MAP` can also be used like an enum).

Any subscribe/unsubscribe events will need to include a WsKey, so the WebSocket client understands which connection the event should be routed to. See examples below or in the [examples](./examples/) folder on GitHub.

Data events are emitted from the WebsocketClient via the `update` event, see example below:

#### Public Websocket

```javascript
const { WebsocketClient } = require('coinbase-api');
/**
 * Or, with import:
 * import { WebsocketClient } from 'coinbase-api';
 */

// public ws client, doesnt need any api keys to run
const client = new WebsocketClient();

// The WS Key (last parameter) dictates which WS feed this request goes to (aka if auth is required).
// As long as the WS feed doesn't require auth, you should be able to subscribe to channels without api credentials.
client.subscribe(
  {
    topic: 'status',
    payload: {
      product_ids: ['XRP-USD'],
    },
  },
  'advTradeMarketData',
);
```

#### Global Derivatives Public WebSocket

Use `WS_KEY_MAP.advTradeGlobalMarketData` for the Global Derivatives public feed. Pass complete channel names, including their instrument and interval, through the same subscription interface:

```javascript
import { WebsocketClient, WS_KEY_MAP } from 'coinbase-api';

const client = new WebsocketClient();

client.on('update', (event) => {
  console.log(event.params.channel, event.params.data);
});

client.subscribe(
  ['quote.BTC-PERPETUAL', 'ticker.BTC-PERPETUAL.100ms'],
  WS_KEY_MAP.advTradeGlobalMarketData,
);

// client.unsubscribe('quote.BTC-PERPETUAL', WS_KEY_MAP.advTradeGlobalMarketData);
```

No credentials are required. The client handles liveness checks and restores subscribed topics after reconnecting, if a connection for any reason needs to be automatically replaced. Updates preserve the JSON-RPC envelope, with data under `params.data`; acknowledgements use `response` and API errors use `exception`. Public intervals are `100ms` and `agg2`; `raw` requires authentication. See the [public example](./examples/AdvancedTradeGlobal/WebSockets/publicWs.ts) and [channel/event types](./src/types/websockets/advanced-trade-global.ts).

Global connections open on demand and are excluded from `connectAll()`. To preconnect a Global subscription feed, call `connect(WS_KEY_MAP.advTradeGlobalMarketData)` or `connect(WS_KEY_MAP.advTradeGlobalUserData)`. Use `connectWSAPI()` to preconnect and authenticate the Global WS API.

#### Global Derivatives Private WebSocket

Use `WS_KEY_MAP.advTradeGlobalUserData` for account, order, trade, position and portfolio updates:

```javascript
import { WebsocketClient, WS_KEY_MAP } from 'coinbase-api';

const client = new WebsocketClient({ apiKey, apiSecret });

client.on('authenticated', ({ wsKey }) => console.log('authenticated:', wsKey));
client.on('update', (event) =>
  console.log(event.params.channel, event.params.data),
);
client.on('exception', (event) => console.error(event));

client.subscribe(
  ['user.orders.future.USDC.100ms', 'user.portfolio.USDC'],
  WS_KEY_MAP.advTradeGlobalUserData,
);
```

The client authenticates with a CDP JWT before subscribing, renews the session before expiry, and authenticates again before restoring subscriptions after reconnecting. Both ECDSA and Ed25519 CDP keys are supported. Private updates preserve the JSON-RPC envelope. Order notifications use arrays for `100ms`/`agg2` and individual objects for `raw`. See the [private example](./examples/AdvancedTradeGlobal/WebSockets/privateWs.ts) and [channel/event types](./src/types/websockets/advanced-trade-global.ts).

#### Global Derivatives WebSocket API

Use `WebsocketAPIClient` for promise-based Global API requests over WebSocket. Its named methods follow `CBAdvancedTradeGlobalClient`, reusing the REST parameter and result types. Responses preserve the JSON-RPC envelope, with the method's data under `result`:

```typescript
import { WebsocketAPIClient, WS_KEY_MAP } from 'coinbase-api';

const client = new WebsocketAPIClient({ apiKey, apiSecret });

const time = await client.getTime(); // Public methods need no credentials.
const positions = await client.getPositions({ currency: 'USDC' });
console.log(time.result, positions.result);

// Alternatively, use the underlying WebsocketClient's typed request interface:
const response = await client
  .getWSClient()
  .sendWSAPIRequest(WS_KEY_MAP.advTradeGlobalWSAPI, 'private/get_positions', {
    currency: 'USDC',
  });
console.log(response.result);

// When finished:
await client.logout({ invalidate_token: false });
```

The dedicated `WS_KEY_MAP.advTradeGlobalWSAPI` connection uses `wss://drb.coinbase.com/ws/api/v2`. Private calls authenticate automatically, concurrent calls share authentication, and sessions renew before expiry. `connectWSAPI()` optionally warms up an authenticated connection. Reauthentication after reconnect is enabled by default; subscriptions use their existing separate connections.

API errors, timeouts and disconnects reject the affected promises. Requests are never replayed automatically. `wsAPITimeout` defaults to 10,000 milliseconds waiting for the RPC reply after sending; individual `sendWSAPIRequest()` calls can override it with `{ requestTimeout: 15000 }` as the fourth argument. Connection and authentication use their own lifecycle handling; `public/auth` uses the authentication timeout. Responses and API errors also emit `response` and `exception` events on `getWSClient()`.

Session methods include heartbeat configuration, cancel-on-disconnect and logout. Connection-scoped settings must be reapplied after reconnecting. Logout waits for the server's normal close because it sends no JSON-RPC response, and prevents automatic reconnect. See the [WS API example](./examples/AdvancedTradeGlobal/WebSockets/wsApi.ts), [named methods](./src/WebsocketAPIClient.ts) and [request/response maps](./src/types/websockets/wsAPI.ts). Block/RFQ methods remain outside this interface for now.

#### Private Websocket

```javascript
const { WebsocketClient } = require('coinbase-api');
/**
 * Or, with import:
 * import { WebsocketClient } from 'coinbase-api';
 */

// key name & private key, as returned by coinbase when creating your API keys.
// Note: the below example is a dummy key and won't actually work
const advancedTradeCdpAPIKey = {
  name: 'organizations/13232211d-d7e2-d7e2-d7e2-d7e2d7e2d7e2/apiKeys/d7e2d7e2-d7e2-d7e2-d7e2-d7e2d7e2d7e2',
  privateKey:
    '-----BEGIN EC PRIVATE KEY-----\nADFGHmkgnjdfg16k165kuu1kdtyudtyjdtyjytj/ADFGHmkgnjdfg16k165kuu1kdtyudtyjdtyjytj+oAoGCCqGSM49\nAwEHoUQDQgAEhtAep/ADFGHmkgnjdfg16k165kuu1kdtyudtyjdtyjytj+bzduY3iYXEmj/KtCk\nADFGHmkgnjdfg16k165kuu1kdtyudtyjdtyjytj\n-----END EC PRIVATE KEY-----\n',
};

/*
 * You can add ECDSA keys like the example above, or ED25519 keys like the example below.
 * Client will recognize both types of keys automatically.
 * ED25519:
 * {
 *   name: 'your-api-key-id',
 *   privateKey: 'yourExampleApiSecretEd25519Version==',
 * }
 */

const client = new WebsocketClient({
  // Either pass the full JSON object that can be downloaded when creating your API keys
  // cdpApiKey: advancedTradeCdpAPIKey,

  // Or use the key name as "apiKey" and private key (WITH the "begin/end EC PRIVATE KEY" comment) as "apiSecret"
  apiKey: advancedTradeCdpAPIKey.name,
  apiSecret: advancedTradeCdpAPIKey.privateKey,
});
```

#### Listening and subscribing to Websocket events

```javascript
// add event listeners for websocket clients

client.on('open', (data) => {
  console.log('open: ', data?.wsKey);
});

// Data received
client.on('update', (data) => {
  console.info(new Date(), 'data received: ', JSON.stringify(data));
});

// Something happened, attempting to reconenct
client.on('reconnect', (data) => {
  console.log('reconnect: ', data);
});

// Reconnect successful
client.on('reconnected', (data) => {
  console.log('reconnected: ', data);
});

// Connection closed. If unexpected, expect reconnect -> reconnected.
client.on('close', (data) => {
  console.error('close: ', data);
});

// Reply to a request, e.g. "subscribe"/"unsubscribe"/"authenticate"
client.on('response', (data) => {
  console.info('response: ', JSON.stringify(data, null, 2));
  // throw new Error('res?');
});

client.on('exception', (data) => {
  console.error('exception: ', data);
});

/**
 * Use the client subscribe(topic, market) pattern to subscribe to any websocket topic.
 *
 * You can subscribe to topics one at a time or many in one request.
 *
 * Topics can be sent as simple strings, if no parameters are required:
 */

// market data
client.subscribe('heartbeats', 'advTradeMarketData');
// This is the same as above, but using WS_KEY_MAP like an enum to reduce any uncertainty on what value to use:
// client.subscribe('heartbeats', WS_KEY_MAP.advTradeMarketData);

// user data
client.subscribe('futures_balance_summary', 'advTradeUserData');
client.subscribe('user', 'advTradeUserData');

/**
 * Or send a more structured object with parameters, e.g. if parameters are required
 */
const tickerSubscribeRequest = {
  topic: 'ticker',
  /**
   * Anything in the payload will be merged into the subscribe "request",
   * allowing you to send misc parameters supported by the exchange (such as `product_ids: string[]`)
   */
  payload: {
    product_ids: ['ETH-USD', 'BTC-USD'],
  },
};
client.subscribe(tickerSubscribeRequest, 'advTradeMarketData');

/**
 * Other adv trade public websocket topics:
 */
client.subscribe(
  [
    {
      topic: 'candles',
      payload: {
        product_ids: ['ETH-USD'],
      },
    },
    {
      topic: 'market_trades',
      payload: {
        product_ids: ['ETH-USD', 'BTC-USD'],
      },
    },
    {
      topic: 'ticker',
      payload: {
        product_ids: ['ETH-USD', 'BTC-USD'],
      },
    },
    {
      topic: 'ticker_batch',
      payload: {
        product_ids: ['ETH-USD', 'BTC-USD'],
      },
    },
    {
      topic: 'level2',
      payload: {
        product_ids: ['ETH-USD', 'BTC-USD'],
      },
    },
  ],
  'advTradeMarketData',
);
```

See [WebsocketClient](./src/WebsocketClient.ts) for further information and make sure to check the [examples](./examples/) folder for much more usage examples, especially [publicWs.ts](./examples/AdvancedTrade/WebSockets/publicWs.ts) and [privateWs.ts](./examples/AdvancedTrade/WebSockets/privateWs.ts), which explains a lot of small details.

---

## Customise Logging

Pass a custom logger which supports the log methods `trace`, `info` and `error`, or override methods from the default logger as desired.

```javascript
const { WebsocketClient, DefaultLogger } = require('coinbase-api');
/**
 * Or, with import:
 * import { WebsocketClient, DefaultLogger } from 'coinbase-api';
 */

// E.g. customise logging for only the trace level:
const logger = {
  // Inherit existing logger methods, using an object spread
  ...DefaultLogger,
  // Define a custom trace function to override only that function
  trace: (...params) => {
    if (
      [
        'Sending ping',
        'Sending upstream ws message: ',
        'Received pong, clearing pong timer',
        'Received ping, sending pong frame',
      ].includes(params[0])
    ) {
      return;
    }
    console.log('trace', params);
  },
};

const ws = new WebsocketClient(
  {
    apiKey: 'apiKeyHere',
    apiSecret: 'apiSecretHere',
    apiPassphrase: 'apiPassPhraseHere',
  },
  logger,
);
```

## Browser/Frontend Usage

The npm package includes ES module and CommonJS builds. You do not need to build the SDK's standalone Webpack bundle to use it in a frontend project. Choose the setup for your application below.

### Vite and React

Use the [Vite guide](https://sieblyio.github.io/docs/coinbase/environments/vite.html) or [React guide](https://sieblyio.github.io/docs/coinbase/environments/react.html) for a complete public market-data project that imports `coinbase-api` from npm.

Keep the supplied bundler configuration with the example: it provides EventEmitter and excludes the SDK's Node-only JWT signer. These browser examples use public Advanced Trade data. Keep private keys and API credentials in a secure server-side environment and make authenticated calls there.

Browser REST requests also depend on Coinbase's CORS policy. If a request is blocked, call the SDK through your application's server route instead. A development proxy does not solve CORS for a deployed application.

### Next.js and server-side requests

The [Next.js guide](https://sieblyio.github.io/docs/coinbase/environments/next.html) runs the SDK in a Node.js Route Handler and returns the result to the frontend. Use this pattern when requests need credentials or cannot be made directly from the browser.

### React Native and Expo

Follow the [Expo guide](https://sieblyio.github.io/docs/coinbase/environments/expo.html) for its Metro configuration, public-data auth helper and required polyfills. Browser bundler configuration is not interchangeable with Metro configuration. The example uses public Advanced Trade data; keep authenticated operations on your server.

### Standalone Webpack bundle

If you need a standalone UMD bundle rather than npm imports in your application, the SDK repository includes a [Webpack configuration](./webpack/webpack.config.cjs). From a checkout of this repository:

```sh
npm install
npm run build
npm run pack
```

The configuration writes `dist/coinbaseapi.js` with the `coinbaseapi` global name. This is a separate packaging option, not a required step for the framework guides above. Browser-specific configuration and API access restrictions still apply.

## Use with LLMs & AI

This SDK includes a bundled `llms.txt` file in the root of the repository. If you're developing with LLMs, use the included `llms.txt` with your LLM - it will significantly improve the LLMs understanding of how to correctly use this SDK.

This file contains AI optimised structure of all the functions in this package, and their parameters for easier use with any learning models or artificial intelligence.

---

## Used By

[![Repository Users Preview Image](https://dependents.info/sieblyio/coinbase-api/image)](https://github.com/sieblyio/coinbase-api/network/dependents)

---

<!-- template_contributions -->

### Contributions & Thanks

Have my projects helped you? Share the love, there are many ways you can show your thanks:

- Star & share my projects.
- Are my projects useful? Sponsor me on Github and support my effort to maintain & improve them: https://github.com/sponsors/tiagosiebler
- Have an interesting project? Get in touch & invite me to it.
- Or buy me all the coffee:
  - ETH(ERC20): `0xA3Bda8BecaB4DCdA539Dc16F9C54a592553Be06C` <!-- metamask -->
- Sign up with my referral links:
  - OKX (receive a 20% fee discount!): https://www.okx.com/join/42013004
  - Binance (receive a 20% fee discount!): https://accounts.binance.com/register?ref=OKFFGIJJ
  - HyperLiquid (receive a 4% fee discount!): https://app.hyperliquid.xyz/join/SIEBLY
  - Gate: https://www.gate.io/signup/NODESDKS?ref_type=103
  - Kucoin (receive a 10% fee discount!): https://www.kucoin.com/r/broker/SIEBLYSDK <!--  OR https://www.kucoin.com/r/rf/CXEEUWJ3 -->

<!---
old ones:
  - BTC: `1C6GWZL1XW3jrjpPTS863XtZiXL1aTK7Jk`
  - BTC(SegWit): `bc1ql64wr9z3khp2gy7dqlmqw7cp6h0lcusz0zjtls`
  - ETH(ERC20): `0xe0bbbc805e0e83341fadc210d6202f4022e50992`
  - USDT(TRC20): `TA18VUywcNEM9ahh3TTWF3sFpt9rkLnnQa
  - gate: https://www.gate.io/signup/AVNNU1WK?ref_type=103

-->
<!-- template_contributions_end -->

### Contributions & Pull Requests

Contributions are encouraged, I will review any incoming pull requests. See the issues tab for todo items.

<!-- template_star_history -->

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=sieblyio/bybit-api,sieblyio/okx-api,sieblyio/binance,sieblyio/bitget-api,sieblyio/bitmart-api,sieblyio/gateio-api,sieblyio/kucoin-api,sieblyio/coinbase-api,sieblyio/orderbooks,sieblyio/accountstate,sieblyio/awesome-crypto-examples&type=Date)](https://star-history.com/#sieblyio/bybit-api&sieblyio/okx-api&sieblyio/binance&sieblyio/bitget-api&sieblyio/bitmart-api&sieblyio/gateio-api&sieblyio/kucoin-api&sieblyio/coinbase-api&sieblyio/orderbooks&sieblyio/accountstate&sieblyio/awesome-crypto-examples&Date)

<!-- template_star_history_end -->
