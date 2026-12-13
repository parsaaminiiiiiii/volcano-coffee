export default {
  async fetch(request, env) {
    const url = new URL(request.url);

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
