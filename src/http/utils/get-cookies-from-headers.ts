export function getCookiesFromHeaders(headres: HeadersInit) {
  const outgoingHeaders = new Headers();

  const incomingHeadres = new Headers(headres);
  const cookies = incomingHeadres.get('cookie');

  outgoingHeaders.set('Content-type', 'application/json');

  if (cookies) {
    outgoingHeaders.set('cookie', cookies);
  }

  return outgoingHeaders;
}
