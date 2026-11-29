/**
 * Enforce apex domain canonical URL (nasaqfitout.ae) across all www requests.
 * Cloudflare Pages _redirects ignores custom host rules, so edge middleware issues 301.
 */
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === 'www.nasaqfitout.ae') {
    url.hostname = 'nasaqfitout.ae';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
