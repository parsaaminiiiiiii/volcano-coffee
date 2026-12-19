const ALLOWED_ORIGINS = [
  "https://parsaaminiiiiiii.github.io",
  "https://volcano-coffee.volcanocoffee.workers.dev"
];

function getCorsHeaders(origin) {
  const headers = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };

  if (ALLOWED_ORIGINS.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }

  return headers;
}

function json(data, status, headers) {
  return Response.json(data, { status, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";
    const corsHeaders = getCorsHeaders(origin);

    // Reject browser requests from origins that are not on the allowlist.
    if (origin && !ALLOWED_ORIGINS.includes(origin)) {
      return json({
        success: false,
        message: "Origin مجاز نیست."
      }, 403, corsHeaders);
    }

    // Handle CORS preflight requests.
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders
      });
    }

    // Forward every API route to the dedicated Telegram API Worker.
    // The service binding avoids an extra public-network hop.
    if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
      if (!env.API || typeof env.API.fetch !== "function") {
        console.error("Service binding API is missing.");
        return json({
          success: false,
          message: "اتصال Worker سرویس ثبت سفارش تنظیم نشده است."
        }, 502, corsHeaders);
      }

      const targetUrl =
        "https://throbbing-waterfall-4005.volcanocoffee.workers.dev" +
        url.pathname +
        url.search;

      try {
        console.log(
          "Forwarding API request:",
          request.method,
          url.pathname,
          "content-length:",
          request.headers.get("content-length") || "unknown"
        );

        // Preserve the original request body as a stream.
        const proxyRequest = new Request(targetUrl, request);
        const proxyHeaders = new Headers(proxyRequest.headers);

        proxyHeaders.delete("host");
        proxyHeaders.delete("accept-encoding");
        proxyHeaders.delete("connection");

        const forwardedRequest = new Request(targetUrl, {
          method: proxyRequest.method,
          headers: proxyHeaders,
          body: ["GET", "HEAD"].includes(proxyRequest.method)
            ? undefined
            : proxyRequest.body,
          redirect: "manual"
        });

        const upstream = await env.API.fetch(forwardedRequest);

        const responseHeaders = new Headers(upstream.headers);

        responseHeaders.delete("connection");
        responseHeaders.delete("transfer-encoding");

        // Apply CORS headers for the browser-facing response.
        for (const [key, value] of Object.entries(corsHeaders)) {
          responseHeaders.set(key, value);
        }

        console.log(
          "API response:",
          url.pathname,
          upstream.status
        );

        // Stream the response back without buffering the full receipt.
        return new Response(upstream.body, {
          status: upstream.status,
          statusText: upstream.statusText,
          headers: responseHeaders
        });

      } catch (error) {
        console.error(
          "API Worker forwarding failed:",
          url.pathname,
          error?.stack || error?.message || error
        );

        return json({
          success: false,
          message: "ارتباط با سرویس ثبت سفارش برقرار نشد؛ لطفاً دوباره تلاش کنید."
        }, 502, corsHeaders);
      }
    }

    // Serve the site's static assets.
    if (env.ASSETS && typeof env.ASSETS.fetch === "function") {
      return env.ASSETS.fetch(request);
    }

    console.error(
      "Static assets binding ASSETS is missing. Check wrangler.jsonc."
    );

    return new Response(
      "Static site assets are not available. Check the Worker assets configuration.",
      {
        status: 503,
        headers: {
          "Content-Type": "text/plain; charset=utf-8"
        }
      }
    );
  }
};
