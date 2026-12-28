const htmlContentType = /^text\/html(?:\s*;|$)/i;
const houstonYear = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", year: "numeric" });

function isHtml(response) {
  return htmlContentType.test(response.headers.get("Content-Type") ?? "");
}

async function fetchAsset(request, assets) {
  const response = await assets.fetch(request);
  const needsFullResponse = response.status === 304 || response.status === 416 ||
    (response.status === 206 && isHtml(response));

  if (!needsFullResponse) return response;

  // A browser may still have a document cached from before nonce support.
  // A 304 or a partial document cannot pair a fresh policy with a fresh body.
  const headers = new Headers(request.headers);
  for (const name of ["If-None-Match", "If-Modified-Since", "If-Range", "Range"]) {
    headers.delete(name);
  }
  const full = await assets.fetch(new Request(request, { headers }));
  if (isHtml(full)) return full;
  return response;
}

export default {
  async fetch(request, env) {
    const asset = await fetchAsset(request, env.ASSETS);
    if (!isHtml(asset)) return asset;

    // Cloudflare adds its challenge after the Worker returns the document.
    const random = crypto.getRandomValues(new Uint8Array(16));
    const nonce = btoa(String.fromCharCode(...random));
    const headers = new Headers(asset.headers);
    const policy = headers.get("Content-Security-Policy") ?? "script-src 'self'";
    headers.set("Content-Security-Policy", policy.replace(
      /(^|;\s*)script-src(?=\s|;|$)/i, `$1script-src 'nonce-${nonce}'`,
    ));
    headers.set("Cache-Control", "no-store");
    headers.delete("ETag");
    headers.delete("Last-Modified");

    const response = new Response(asset.body, { status: asset.status, statusText: asset.statusText, headers });
    if (!asset.body || request.method === "HEAD") return response;

    // Keep the initial HTML current even if the static build is from a prior year.
    return new HTMLRewriter().on("[data-copyright-year]", {
      element(element) { element.setInnerContent(houstonYear.format(Date.now())); },
    }).transform(response);
  },
};
