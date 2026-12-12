// Kawiarnia Pod Lipą: strona z folderu strona/, punkt zdrowia i przekierowanie do zamówień. Worker na Cloudflare Workers.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/zdrowie") {
      return new Response("ok", { headers: { "content-type": "text/plain; charset=utf-8" } });
    }
    if (url.pathname === "/zamow") {
      return Response.redirect(env.ADRES_ZAMOWIEN, 302);
    }
    return env.ASSETS.fetch(request);
  },
};
