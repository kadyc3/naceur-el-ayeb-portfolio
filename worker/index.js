export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const asset = await env.ASSETS.fetch(request)
    if (asset.status === 404 && request.method === 'GET' && !url.pathname.includes('.')) {
      return env.ASSETS.fetch(new Request(new URL('/index.html', url), request))
    }
    return asset
  },
}
