// Keep the vendor's global atOptions and script permissions inside the banner.
export function GET(request: Request) {
  if (
    process.env.NEXT_PUBLIC_ADSTERRA_BANNER_ENABLED !== "true" ||
    request.headers.get("sec-fetch-dest") !== "iframe" ||
    request.headers.get("sec-fetch-site") !== "same-origin"
  ) {
    return new Response(null, { status: 404 });
  }

  const key = "258d3cac24045f6dbfdb9a0f757425da";
  const src = `https://bauval.org/22/${key}`;
  // A data document has its own opaque origin. The loader can write to its
  // about:blank child without getting access to the article or its cookies.
  const banner = `<!doctype html>
<html lang="en"><head><title>Advertisement</title></head>
<body style="margin:0;overflow:hidden">
<script>
// The creative uses target="_blank". Keep its original link and click handling,
// but navigate in this tab on a real click instead of allowing popup windows.
document.addEventListener('load', (event) => {
  if (event.target.tagName !== 'IFRAME') return;
  event.target.contentDocument?.addEventListener('click', (click) => {
    if (!click.isTrusted) return;
    const link = click.target.closest('a[target="_blank"]');
    if (link?.protocol === 'https:') link.target = '_top';
  }, true);
}, true);
</script>
<script>window.atOptions = {key:'${key}',format:'iframe',height:250,width:300,params:{}};</script>
<script data-cfasync="false" src="${src}"></script>
</body></html>`;
  return new Response(`<!doctype html>
<html lang="en"><head><title>Advertisement</title></head>
<body style="margin:0;overflow:hidden">
<iframe title="Advertisement" width="300" height="250" style="border:0"
  sandbox="allow-scripts allow-same-origin allow-top-navigation-by-user-activation"
  src="data:text/html;charset=utf-8,${encodeURIComponent(banner)}"></iframe>
</body></html>`, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
