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
  return new Response(`<!doctype html>
<html lang="en"><head><title>Advertisement</title></head>
<body style="margin:0;overflow:hidden">
<script>window.atOptions = {key:'${key}',format:'iframe',height:250,width:300,params:{}};</script>
<script data-cfasync="false" src="${src}"></script>
</body></html>`, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
