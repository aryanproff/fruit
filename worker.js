// worker.js
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/order' && request.method === 'POST') {
      const data = await request.json();
      const id = Date.now().toString();
      await env.ORDERS_KV.put('order:' + id, JSON.stringify({...data, id, createdAt: new Date().toISOString()}));
      return new Response(JSON.stringify({ok:true, message:'Order received', id}), {headers: {'Content-Type':'application/json'}});
    }
    if (url.pathname === '/api/health') return new Response(JSON.stringify({ok:true}), {headers: {'Content-Type':'application/json'}});
    // serve a simple fallback
    return new Response('Cloudflare Worker: fruitbox API', {status:200});
  }
}
