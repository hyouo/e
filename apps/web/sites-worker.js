export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const url = new URL(request.url);

    if (response.status !== 404 || !/^\/(graph|search|people|nodes|edges|sources)(\/|$)/.test(url.pathname)) return response;

    url.pathname = `${url.pathname.replace(/\/$/, "")}/index.html`;
    return env.ASSETS.fetch(new Request(url, request));
  },
};
