// Redirect the www host to the bare domain at the edge.
//
// `_redirects` domain-level rules are ignored unless www is registered as a
// custom domain on this Pages project; it currently resolves to the same
// deployment without being one, so the rule never fires and both hosts serve
// 200. A Pages Function sees the request regardless and can issue the 301.

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === 'www.senopigeon.com') {
    url.hostname = 'senopigeon.com';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
