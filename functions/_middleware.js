export async function onRequest(context) {
  const res = await context.next();
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("text/html")) return res;

  const url = new URL(context.request.url);
  const paramKey = url.searchParams.has("guest") ? "guest" : (url.searchParams.has("to") ? "to" : null);
  if (!paramKey) return res;

  const rawGuest = url.searchParams.get(paramKey);
  if (!rawGuest) return res;

  const guest = rawGuest
    .replace(/_/g, " ")
    .trim()
    .slice(0, 80)
    .replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  if (!guest) return res;

  const couple = url.pathname.startsWith("/nhagai")
    ? "Minh Anh &amp; Minh Đức"
    : "Minh Đức &amp; Minh Anh";
  const ogTitle = `Kính gửi ${guest} · Thiệp Cưới ${couple}`;
  let html = await res.text();
  html = html.replace(
    /<meta property="og:title" content="[^"]*">/,
    `<meta property="og:title" content="${ogTitle}">`
  );
  html = html.replace(
    /<title>[^<]*<\/title>/,
    `<title>${ogTitle}</title>`
  );

  const ogUrl = `${url.origin}${url.pathname}?${paramKey}=${encodeURIComponent(rawGuest)}`;
  html = html.replace(
    /<meta property="og:url" content="[^"]*">/,
    () => `<meta property="og:url" content="${ogUrl}">`
  );

  return new Response(html, {
    status: res.status,
    statusText: res.statusText,
    headers: res.headers,
  });
}
