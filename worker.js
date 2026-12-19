export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    console.log("Worker incoming request:", request.method, url.pathname, "content-length:", request.headers.get("content-length") || "unknown");

    const corsHeaders = {
      "Access-Control-Allow-Origin": request.headers.get("Origin") === "https://volcano-coffee.volcanocoffee.workers.dev" || request.headers.get("Origin") === "https://parsaaminiiiiiii.github.io" ? request.headers.get("Origin") : "https://volcano-coffee.volcanocoffee.workers.dev",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    // Forward API requests to the dedicated API Worker using buffered bodies.
    // Buffering avoids passing a live incoming stream between Workers.
    if (url.pathname === "/api/orders" || url.pathname === "/api/receipts") {
      if (request.method === "OPTIONS") {
        return new Response(null, { status: 204, headers: corsHeaders });
      }
      const target = "https://throbbing-waterfall-4005.volcanocoffee.workers.dev" + url.pathname + url.search;
      try {
        const method = request.method.toUpperCase();
        const headers = new Headers(request.headers);
        headers.delete("host");
        headers.delete("content-length");
        headers.delete("accept-encoding");
        const body = ["GET", "HEAD"].includes(method) ? undefined : await request.arrayBuffer();

        const upstream = await env.API.fetch(target, {
          method,
          headers,
          body,
          redirect: "manual"
        });
        const responseBody = await upstream.arrayBuffer();
        const responseHeaders = new Headers(upstream.headers);
        responseHeaders.delete("content-encoding");
        responseHeaders.delete("content-length");
        responseHeaders.delete("transfer-encoding");
        responseHeaders.delete("connection");
        return new Response(responseBody, {
          status: upstream.status,
          statusText: upstream.statusText,
          headers: responseHeaders
        });
      } catch (error) {
        console.error("API Worker forwarding failed:", url.pathname, error?.stack || error?.message || error);
        return Response.json(
          { success: false, message: "ارتباط با سرویس ثبت سفارش برقرار نشد؛ لطفاً دوباره تلاش کنید." },
          { status: 502, headers: corsHeaders }
        );
      }
    }

    // Receipt uploads are handled entirely at Cloudflare: no browser-to-Render upload.
    if (url.pathname === "/api/receipts") {
      if (request.method === "OPTIONS") {
        return new Response(null, { status: 204, headers: corsHeaders });
      }
      if (request.method !== "POST") {
        return Response.json({ success: false, message: "Method not allowed." }, { status: 405, headers: corsHeaders });
      }
      try {
        if (!env.RECEIPTS) throw new Error("R2 binding RECEIPTS is not configured.");
        if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) throw new Error("Telegram Worker secrets are not configured.");

        const formData = await request.formData();
        const file = formData.get("receipt");
        const orderId = String(formData.get("orderId") || "").trim();
        const customerName = String(formData.get("customerName") || "").trim().slice(0, 100);
        const total = Number(formData.get("total"));

        if (!/^VC-[A-F0-9]{8}$/.test(orderId) || !customerName || !Number.isFinite(total) || total <= 0 ||
            !file || typeof file.arrayBuffer !== "function" || file.type !== "image/jpeg" || file.size < 1 || file.size > 5 * 1024 * 1024) {
          return Response.json({ success: false, message: "اطلاعات سفارش یا تصویر رسید معتبر نیست." }, { status: 400, headers: corsHeaders });
        }

        const key = "receipts/" + orderId + ".jpg";
        const existing = await env.RECEIPTS.head(key);
        if (existing?.customMetadata?.telegramSent === "true") {
          return Response.json({ success: true, message: "رسید قبلاً ثبت و ارسال شده است.", orderId }, { headers: corsHeaders });
        }

        const bytes = await file.arrayBuffer();
        await env.RECEIPTS.put(key, bytes, {
          httpMetadata: { contentType: "image/jpeg" },
          customMetadata: { orderId, customerName, total: String(total), telegramSent: "pending" }
        });

        const telegramForm = new FormData();
        telegramForm.append("chat_id", env.TELEGRAM_CHAT_ID);
        telegramForm.append("parse_mode", "HTML");
        const safeName = customerName.replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
        telegramForm.append("caption", "🧾 <b>رسید پرداخت جدید</b>\nشماره سفارش: <code>" + orderId + "</code>\nمشتری: " + safeName + "\nمبلغ: " + total.toLocaleString("en-US") + " تومان\nوضعیت: در انتظار بررسی مدیر");
        telegramForm.append("photo", new Blob([bytes], { type: "image/jpeg" }), orderId + ".jpg");

        const telegramResponse = await fetch("https://api.telegram.org/bot" + env.TELEGRAM_BOT_TOKEN + "/sendPhoto", {
          method: "POST",
          body: telegramForm
        });
        const telegramResult = await telegramResponse.json();
        if (!telegramResponse.ok || !telegramResult.ok) {
          console.error("Telegram receipt failed:", orderId, telegramResult.description || telegramResponse.status);
          return Response.json({ success: false, message: "رسید در فضای ابری ذخیره شد اما ارسال تلگرام ناموفق بود. لطفاً دوباره تلاش کنید." }, { status: 502, headers: corsHeaders });
        }

        await env.RECEIPTS.put(key, bytes, {
          httpMetadata: { contentType: "image/jpeg" },
          customMetadata: { orderId, customerName, total: String(total), telegramSent: "true", telegramMessageId: String(telegramResult.result?.message_id || "") }
        });
        console.log("Receipt stored in R2 and sent to Telegram:", orderId);
        return Response.json({ success: true, message: "رسید ثبت و به تلگرام ارسال شد.", orderId }, { status: 201, headers: corsHeaders });
      } catch (error) {
        console.error("Cloudflare receipt upload failed:", error?.message || error);
        return Response.json({ success: false, message: error?.message || "خطا در ثبت رسید." }, { status: 500, headers: corsHeaders });
      }
    }

    if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
      const backendUrl = new URL(url.pathname + url.search, "https://volcano-coffee.onrender.com");
      const headers = new Headers(request.headers);
      headers.delete("host");
      headers.delete("content-length");
      // Do not negotiate compression with the origin: the Worker buffers the body.
      headers.delete("accept-encoding");

      try {
        // Buffer the small JSON upload body before forwarding it.
        // This avoids forwarding a live request stream through the Worker,
        // which can be reset on some client/edge connections.
        const method = request.method.toUpperCase();
        const body = ["GET", "HEAD"].includes(method) ? undefined : await request.arrayBuffer();

        const response = await fetch(backendUrl.toString(), {
          method,
          headers,
          body,
          redirect: "manual"
        });

        // Buffer the backend response too, so the browser receives a complete
        // small JSON response instead of a streamed response that may reset.
        const responseBody = await response.arrayBuffer();
        // The body is buffered; forwarding origin encoding/length headers can
        // mismatch the new response body and break the HTTP/2 stream.
        const responseHeaders = new Headers(response.headers);
        responseHeaders.delete("content-encoding");
        responseHeaders.delete("content-length");
        responseHeaders.delete("transfer-encoding");
        responseHeaders.delete("connection");
        return new Response(responseBody, {
          status: response.status,
          statusText: response.statusText,
          headers: responseHeaders
        });
      } catch (error) {
        console.error("Backend proxy request failed:", url.pathname, error?.message || error);
        return Response.json(
          { success: false, message: "ارتباط Worker با سرور برقرار نشد؛ دوباره تلاش کنید." },
          { status: 502 }
        );
      }
    }

    // Static assets are bound by wrangler.jsonc in production. Cloudflare dashboard previews
    // may invoke the Worker without that binding, so fail gracefully instead of throwing.
    if (env.ASSETS && typeof env.ASSETS.fetch === "function") {
      return env.ASSETS.fetch(request);
    }

    console.error("Static assets binding ASSETS is missing. Deploy this Worker with wrangler.jsonc assets configuration.");
    return new Response("Static site assets are not available in this Worker deployment. Please deploy using the repository's wrangler.jsonc configuration.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
};
