const CANONICAL_HOST = "old.cp4cpp.com";
const PAGES_HOST = "old-cp4cpp-com.pages.dev";

function isPagesDevHost(hostname) {
  return hostname === PAGES_HOST || hostname.endsWith(`.${PAGES_HOST}`);
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const redirectToCanonical = context.env.ENABLE_CANONICAL_REDIRECT === "true";

  if (redirectToCanonical && isPagesDevHost(url.hostname)) {
    url.hostname = CANONICAL_HOST;
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
}
