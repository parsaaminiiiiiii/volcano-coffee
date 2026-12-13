export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Private Telegram API proxy: Render calls this endpoint; the bot token stays in Cloudflare.
    if (url.pathname === "/telegram/sendMessage" || url.pathname === "/telegram/sendPhoto") {
      if (request.method !== "POST") {
        return Response.json({ ok: false, description: "Method not allowed" }, { status: 405 });
      }

      if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_PROXY_SECRET) {
        return Response.json({ ok: false, description: "Telegram proxy is not configured" }, { status: 503 });
      }

      const authorization = request.headers.get("Authorization") || "";
      if (authorization !== "Bearer " + env.TELEGRAM_PROXY_SECRET) {
        return Response.json({ ok: false, description: "Unauthorized" }, { status: 401 });
      }

      const method = url.pathname.endsWith("sendPhoto") ? "sendPhoto" : "sendMessage";
      const headers = new Headers(request.headers);
      headers.delete("Authorization");
      headers.delete("Host");
      headers.delete("Content-Length");
      headers.delete("Origin");

      try {
        const telegramRequest = new Request(
          "https://api.telegram.org/bot" + env.TELEGRAM_BOT_TOKEN + "/" + method,
          {
            method: "POST",
            headers,
            body: request.body
          }
        );
        const response = await fetch(telegramRequest);
        const resultHeaders = new Headers(response.headers);
        resultHeaders.set("Cache-Control", "no-store");
        return new Response(response.body, {
          status: response.status,
          statusText: response.statusText,
          headers: resultHeaders
        });
      } catch (error) {
        return Response.json(
          { ok: false, description: "Telegram upstream connection failed" },
          { status: 502 }
        );
      }
    }

    if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
      const backendUrl = new URL(url.pathname + url.search, "https://volcano-coffee.onrender.com");
      const headers = new Headers(request.headers);
      headers.delete("host");

      const proxyRequest = new Request(backendUrl.toString(), {
        method: request.method,
        headers,
        body: ["GET", "HEAD"].includes(request.method) ? undefined : request.body,
        redirect: "manual"
      });

      try {
        return await fetch(proxyRequest);
      } catch (error) {
        return Response.json(
          { success: false, message: "Backend connection failed" },
          { status: 502 }
        );
      }
    }

    return env.ASSETS.fetch(request);
  }
};
