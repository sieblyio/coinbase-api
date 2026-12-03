import { CustomOrderIdProperty } from '../types/shared.types.js';

/**
 * Used to switch how authentication/requests work under the hood
 */
export const REST_CLIENT_TYPE_ENUM = {
  /** Coinbase Advanced Trade API */
  advancedTrade: 'advancedTrade',
  /**
   * Coinbase Advanced Trade global derivatives on Advanced Trade:
   * https://docs.cdp.coinbase.com/coinbase-app/advanced-trade-apis/guides/derivatives/overview
   *
   * Technical migration guide regarding Coinbase's new Deribit-powered gateway running on the Starbase platform:
   * https://docs.cdp.coinbase.com/coinbase-app/advanced-trade-apis/guides/derivatives/technical
   */
  advancedTradeGlobal: 'advancedTradeGlobal',
  /** Coinbase App API */
  coinbaseApp: 'coinbaseApp',
  /** Coinbase Exchange API */
  exchange: 'exchange',
  /** Coinbase Prime API */
  prime: 'prime',
  /** Coinbase International API */
  international: 'international',
  /** Coinbase Commerce API */
  commerce: 'commerce',
} as const;

export type RestClientType =
  (typeof REST_CLIENT_TYPE_ENUM)[keyof typeof REST_CLIENT_TYPE_ENUM];

const exchangeBaseURLMap = {
  [REST_CLIENT_TYPE_ENUM.advancedTrade]: 'https://api.coinbase.com',
  // Global Derivatives JSON-RPC gateway. Methods are POST /api/v2.
  // https://docs.cdp.coinbase.com/api-reference/advanced-trade-api/rest-api/introduction
  [REST_CLIENT_TYPE_ENUM.advancedTradeGlobal]: 'https://drb.coinbase.com',
  [REST_CLIENT_TYPE_ENUM.coinbaseApp]: 'https://api.coinbase.com',
  [REST_CLIENT_TYPE_ENUM.exchange]: 'https://api.exchange.coinbase.com',
  [REST_CLIENT_TYPE_ENUM.prime]: 'https://api.prime.coinbase.com',
  [REST_CLIENT_TYPE_ENUM.international]:
    'https://api.international.coinbase.com',
  [REST_CLIENT_TYPE_ENUM.commerce]: 'https://api.commerce.coinbase.com',
} as const;

const exchangeSandboxURLMap = {
  [REST_CLIENT_TYPE_ENUM.exchange]:
    'https://api-public.sandbox.exchange.coinbase.com',
  [REST_CLIENT_TYPE_ENUM.international]: 'https://api-n5e1.coinbase.com',
  // Static Advanced Trade sandbox (mocked accounts/orders). No matching engine / WebSocket sandbox.
  // https://docs.cdp.coinbase.com/coinbase-app/advanced-trade-apis/sandbox
  [REST_CLIENT_TYPE_ENUM.advancedTrade]: 'https://api-sandbox.coinbase.com',
  [REST_CLIENT_TYPE_ENUM.advancedTradeGlobal]: 'NoSandboxAvailable',
  [REST_CLIENT_TYPE_ENUM.coinbaseApp]: 'NoSandboxAvailable',
  [REST_CLIENT_TYPE_ENUM.prime]: 'NoSandboxAvailable',
  [REST_CLIENT_TYPE_ENUM.commerce]: 'NoSandboxAvailable',
} as const;

export interface CustomFetchRequestInit {
  method: string;
  headers: Record<string, string>;
  body?: string;
  signal?: AbortSignal;
}

export interface CustomFetchResponse {
  status: number;
  statusText: string;
  headers: { forEach(callback: (value: string, key: string) => void): void };
  text(): Promise<string>;
}

export type CustomFetch = (
  url: string,
  init: CustomFetchRequestInit,
) => Promise<CustomFetchResponse>;

// --- BEGIN shared customFetchFn transport ---
/**
 * Shared custom fetch transport skeleton. Keep this block identical across Siebly SDKs so a fix can be copied everywhere.
 *
 * Requires `CustomFetchRequestInit` and `CustomFetchResponse` in scope.
 * URL building, content-type defaults and non-2xx handling stay in each SDK.
 */
export const CUSTOM_FETCH_FN_UNSUPPORTED_BODY_ERROR =
  'customFetchFn does not support binary/multipart request bodies; use the default axios transport for this endpoint';

const CUSTOM_FETCH_FN_UNSUPPORTED_TAGS = [
  '[object ArrayBuffer]',
  '[object SharedArrayBuffer]',
  '[object Blob]',
  '[object File]',
  '[object FormData]',
];

/**
 * Reject binary, multipart and stream values, including nested values.
 * Call it on the original params before signing, and again on the final body.
 */
export function assertCustomFetchFnParamsSupported(
  value: unknown,
  seen = new WeakSet<object>(),
): void {
  if (value === null || typeof value !== 'object' || seen.has(value)) {
    return;
  }
  const candidate = value as Record<string | symbol, unknown>;
  if (
    ArrayBuffer.isView(value) ||
    CUSTOM_FETCH_FN_UNSUPPORTED_TAGS.includes(
      Object.prototype.toString.call(value),
    ) ||
    typeof candidate.pipe === 'function' ||
    typeof candidate.getReader === 'function' ||
    typeof candidate[Symbol.asyncIterator] === 'function'
  ) {
    throw new Error(CUSTOM_FETCH_FN_UNSUPPORTED_BODY_ERROR);
  }
  seen.add(value);
  for (const nestedValue of Object.values(value)) {
    assertCustomFetchFnParamsSupported(nestedValue, seen);
  }
}

export interface CustomFetchFnRequest {
  /** Final request URL, including any query string. */
  url: string;
  method?: string;
  headers?: object | null;
  data?: unknown;
  timeout?: number;
}

export interface CustomFetchFnResult {
  data: any;
  status: number;
  statusText: string;
  headers: Record<string, string>;
}

/**
 * Send one request through a fetch-compatible function and return an axios-like response.
 * Errors thrown by fetchFn are not caught. Non-2xx responses are returned, not thrown.
 */
export async function sendCustomFetchFn(
  fetchFn: (
    url: string,
    init: CustomFetchRequestInit,
  ) => Promise<CustomFetchResponse>,
  request: CustomFetchFnRequest,
): Promise<CustomFetchFnResult> {
  assertCustomFetchFnParamsSupported(request.data);

  const headers: Record<string, string> = {};
  for (const [key, value] of Object.entries(request.headers || {})) {
    if (value !== undefined && value !== null && value !== false) {
      headers[key] = String(value);
    }
  }
  const headerKeys = Object.keys(headers);
  const contentTypeKey = headerKeys.find(
    (key) => key.toLowerCase() === 'content-type',
  );
  if (
    contentTypeKey &&
    headers[contentTypeKey].toLowerCase().includes('multipart/')
  ) {
    throw new Error(CUSTOM_FETCH_FN_UNSUPPORTED_BODY_ERROR);
  }
  if (!headerKeys.some((key) => key.toLowerCase() === 'accept')) {
    headers.Accept = 'application/json, text/plain, */*';
  }

  const init: CustomFetchRequestInit = {
    method: String(request.method || 'GET').toUpperCase(),
    headers,
  };
  if (request.data !== undefined && request.data !== null) {
    init.body =
      typeof request.data === 'string'
        ? request.data
        : JSON.stringify(request.data);
  }
  if (
    request.timeout &&
    typeof AbortSignal !== 'undefined' &&
    typeof AbortSignal.timeout === 'function'
  ) {
    init.signal = AbortSignal.timeout(request.timeout);
  }

  const response = await fetchFn(request.url, init);
  const responseText = await response.text();
  let responseData: any = responseText;
  try {
    responseData = JSON.parse(responseText);
  } catch {
    // Keep non-JSON bodies as text, as axios does.
  }
  const responseHeaders: Record<string, string> = {};
  response.headers.forEach((value, key) => {
    responseHeaders[key.toLowerCase()] = value;
  });
  return {
    data: responseData,
    status: response.status,
    statusText: response.statusText,
    headers: responseHeaders,
  };
}
// --- END shared customFetchFn transport ---

export interface RestClientOptions {
  /**
   * Your API key name.
   *
   * - For the Advanced Trade or App APIs, this is your API Key Name.
   */
  apiKey?: string;

  /**
   * Your API key secret.
   *
   * - For the Advanced Trade or App APIs, this is your API private key (including the -----BEGIN EC PRIVATE KEY-----\n etc).
   */
  apiSecret?: string;

  /**
   * Your API passphrase (NOT your account password). Only used for the API groups that use an API passphrase:
   * - Coinbase Exchange API
   * - Coinbase International API
   * - Coinbase Prime API
   */
  apiPassphrase?: string;

  /**
   * For the Advanced Trade or App APIs, instead of passing the key name and
   * private key, you can also parse the exported "cdp_api_key.json" into an object and pass it here.
   *
   * It will automatically get parsed into the apiKey & apiSecret configuration parameters.
   */
  cdpApiKey?: {
    name: string;
    privateKey: string;
  };

  /**
   * https://docs.cdp.coinbase.com/coinbase-app/docs/localization
   *
   * The Coinbase App API supports localization for error messages and other strings.
   * Localization is defined in each request with Accept-Language header.
   *
   * Accepted values are currently as below. Note: this may not work for all coinbase product groups.
   */
  localisation?:
    | 'de'
    | 'en'
    | 'es'
    | 'es-mx'
    | 'fr'
    | 'id'
    | 'it'
    | 'nl'
    | 'pt'
    | 'pt-br';

  /**
   * Connect to the sandbox for supported products
   *
   * - Coinbase Advanced Trade: static REST sandbox (mocked accounts/orders, no matching engine):
   *   https://docs.cdp.coinbase.com/coinbase-app/advanced-trade-apis/sandbox
   * - Coinbase Exchange: https://docs.cdp.coinbase.com/exchange/docs/sandbox
   * - Coinbase International: https://docs.cdp.coinbase.com/intx/docs/sandbox
   *
   * - Coinbase App: No sandbox available.
   * - Coinbase Prime: No sandbox available.
   * - Coinbase Commerce: No sandbox available.
   */
  useSandbox?: boolean;

  /**
   * Enable keep alive for REST API requests (via axios).
   * See: https://github.com/tiagosiebler/bybit-api/issues/368
   */
  keepAlive?: boolean;

  /**
   * When using HTTP KeepAlive, how often to send TCP KeepAlive packets over sockets being kept alive. Default = 1000.
   * Only relevant if keepAlive is set to true.
   * Default: 1000 (defaults comes from https agent)
   */
  keepAliveMsecs?: number;

  /**
   * For JWT auth (adv trade & app API), seconds until jwt expires. Defaults to 120 seconds.
   */
  jwtExpiresSeconds?: number;

  /** Default: false. If true, we'll throw errors if any params are undefined */
  strictParamValidation?: boolean;

  /**
   * Optionally override API protocol + domain
   * e.g baseUrl: 'https://api.differentUrl.com'
   **/
  baseUrl?: string;

  /** Default: true. whether to try and post-process request exceptions (and throw them). */
  parseExceptions?: boolean;

  /**
   * Optional. When `customFetchFn` is set, REST requests are sent with this fetch-compatible function instead of axios.
   * Pass `fetch` (the runtime's native fetch) or your own wrapper (e.g. env.fetch on Cloudflare Workers,
   * a fetcher that adds an AbortSignal or `cache: 'no-store'`). Default: unset (axios).
   * Axios-only settings (the axios requestOptions/second constructor arg, adapters, agents, interceptors) are not applied in this mode,
   * except `timeout`, which becomes an AbortSignal when the runtime supports AbortSignal.timeout().
   */
  customFetchFn?: (
    url: string,
    init: CustomFetchRequestInit,
  ) => Promise<CustomFetchResponse>;
}

export function serializeParams<T extends Record<string, any> | undefined = {}>(
  params: T,
  strict_validation: boolean | undefined,
  encodeValues: boolean,
  prefixWith: string,
  explodeArrayParameters: boolean,
): string {
  if (!params) {
    return '';
  }

  let queryParams = prefixWith || '';

  const valueKeys = Object.keys(params).sort();
  for (const key of valueKeys) {
    const value = params[key];
    if (strict_validation === true && typeof value === 'undefined') {
      throw new Error('Failed to sign API request due to undefined parameter');
    }

    /**
     * Coinbase expected array parameters to be sent individually in GET requests, e.g:
     * ?order_side=SELL&order_status=OPEN&product_ids=BTC-USDC&product_ids=ETH-USDC
     *
     * This handles that repetition instead of sending arrays as-is
     */
    if (explodeArrayParameters && Array.isArray(value)) {
      for (const arrValue of value) {
        if (queryParams && queryParams !== prefixWith) {
          queryParams += '&';
        }

        const encodedValue = encodeValues
          ? encodeURIComponent(`${arrValue}`)
          : `${arrValue}`;

        queryParams += `${key}=${encodedValue}`;
      }

      continue;
    }

    if (queryParams && queryParams !== prefixWith) {
      queryParams += '&';
    }

    const encodedValue = encodeValues ? encodeURIComponent(value) : value;
    queryParams += `${key}=${encodedValue}`;
  }

  // Only prefix if there's a value...
  if (queryParams === prefixWith) {
    return '';
  }

  return queryParams;
}

export const APIIDPrefix = 'cbnode';

export function logInvalidOrderId(
  orderIdProperty: CustomOrderIdProperty,
  expectedOrderIdPrefix: string,
  params: unknown,
) {
  console.error(
    `'${orderIdProperty}' must be prefixed with ${expectedOrderIdPrefix}. Use the 'client.generateNewOrderId()' REST client utility method to generate a fresh order ID on demand. Original request: ${JSON.stringify(
      params,
    )}`,
  );
}

export function getRestBaseUrl(
  restClientOptions: RestClientOptions,
  restClientType: RestClientType,
): string {
  const exchangeBaseUrls = {
    livenet: exchangeBaseURLMap[restClientType],
    testnet: exchangeSandboxURLMap[restClientType],
  };

  if (restClientOptions.baseUrl) {
    return restClientOptions.baseUrl;
  }

  if (restClientOptions.useSandbox === true) {
    return exchangeBaseUrls.testnet;
  }

  return exchangeBaseUrls.livenet;
}

/**
 * Extract and separate request parameters in query string from the rest of the endpoint, to prevent sign issues.
 *
 * @param url endpoint containing params in query string; "/v2/accounts/123123213?someParam=xyz"
 * @returns
 */
export function getParamsFromURL(url: string): {
  endpoint: string;
  params: any;
} {
  const [endpoint, paramsStr] = url.split('?');
  if (!paramsStr) {
    return {
      endpoint: url,
      params: {},
    };
  }

  const result = {
    endpoint: endpoint,
    params: {} as Record<string, string>,
  };

  (paramsStr || '').split('&').forEach((param) => {
    const [key, value] = param.split('=');
    result.params[key] = value;
  });

  return result;
}
