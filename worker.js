export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    console.log("Worker incoming request:", request.method, url.pathname, "content-length:", request.headers.get("content-length") || "unknown");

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

    return env.ASSETS.fetch(request);
  }
};
