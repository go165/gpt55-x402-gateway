const baseUrl = process.env.PUBLIC_BASE_URL || 'https://gpt55.558686.xyz';
const payTo = '0x1f0130669ca6fd02e025a984cc038f139df19a2f';
const network = 'eip155:8453';
const amount = '100';
const resourceUrl = `${baseUrl}/v1/x402-ping`;

const discovery = await getJson(`${baseUrl}/.well-known/x402`);
const pingResources = (discovery.resources || []).filter((item) => item?.metadata?.id === 'x402-ping-get' || item?.resource === resourceUrl);
assert(pingResources.length === 1, `compact x402 discovery must expose exactly one canonical GET x402-ping resource, found ${pingResources.length}`);

const pingResource = pingResources[0];
assert(pingResource.resource === resourceUrl, `x402-ping discovery resource must use canonical URL ${resourceUrl}`);
assert(pingResource.method === 'GET', 'x402-ping compact discovery resource must be GET');
assert(pingResource.metadata?.canonicalUrl === resourceUrl, 'x402-ping metadata canonicalUrl must match resource');
assert(Array.isArray(pingResource.metadata?.alternateUrls), 'x402-ping metadata must keep mirror URLs as alternateUrls');

const accept = pingResource.accepts?.[0] || {};
assert(accept.amount === amount, `x402-ping discovery amount must be ${amount}`);
assert(accept.network === network, `x402-ping discovery network must be ${network}`);
assert(String(accept.payTo || '').toLowerCase() === payTo.toLowerCase(), 'x402-ping discovery payTo mismatch');

const quote = await getPaymentRequired(`${baseUrl}/v1/x402-ping`, 'GET');
assert(quote.resource?.url === resourceUrl, 'live GET quote resource.url must match discovery resource');
const quoteAccept = quote.accepts?.[0] || {};
assert(quoteAccept.amount === amount, `live GET quote amount must be ${amount}`);
assert(quoteAccept.network === network, `live GET quote network must be ${network}`);
assert(String(quoteAccept.payTo || '').toLowerCase() === payTo.toLowerCase(), 'live GET quote payTo mismatch');
assert(quote.extensions?.bazaar?.info?.input?.method === 'GET', 'live GET quote bazaar method must be GET');

async function getJson(url) {
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  if (!response.ok) throw new Error(`GET ${url} failed: HTTP ${response.status}`);
  return response.json();
}

async function getPaymentRequired(url, method) {
  const response = await fetch(url, { method, headers: { accept: 'application/json' } });
  assert(response.status === 402, `${method} ${url} must return HTTP 402 before payment`);
  const header = response.headers.get('payment-required') || response.headers.get('x-payment-required');
  assert(header, `${method} ${url} must include payment-required header`);
  return JSON.parse(Buffer.from(header, 'base64url').toString('utf8'));
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
