// Hochgeladene Dateien aus R2 ausliefern (mit Range-Unterstützung für Videos)
export async function onRequestGet({ request, env, params }) {
  const key = (Array.isArray(params.path) ? params.path.join('/') : params.path || '');
  if (!key || key.includes('..')) return new Response('Not found', { status: 404 });
  const range = request.headers.get('range');
  let obj;
  if (range) {
    const m = /bytes=(\d*)-(\d*)/.exec(range);
    if (m) {
      const head = await env.MEDIA.head(key);
      if (!head) return new Response('Not found', { status: 404 });
      const size = head.size;
      let start = m[1] === '' ? size - Number(m[2]) : Number(m[1]);
      let end = m[1] === '' ? size - 1 : (m[2] === '' ? size - 1 : Number(m[2]));
      end = Math.min(end, size - 1);
      if (start > end || start < 0) return new Response('Range Not Satisfiable', { status: 416, headers: { 'content-range': `bytes */${size}` } });
      obj = await env.MEDIA.get(key, { range: { offset: start, length: end - start + 1 } });
      const h = new Headers();
      obj.writeHttpMetadata(h);
      h.set('content-range', `bytes ${start}-${end}/${size}`);
      h.set('accept-ranges', 'bytes');
      h.set('content-length', String(end - start + 1));
      h.set('cache-control', 'public, max-age=31536000, immutable');
      return new Response(obj.body, { status: 206, headers: h });
    }
  }
  obj = await env.MEDIA.get(key);
  if (!obj) return new Response('Not found', { status: 404 });
  const h = new Headers();
  obj.writeHttpMetadata(h);
  h.set('etag', obj.httpEtag);
  h.set('accept-ranges', 'bytes');
  h.set('cache-control', 'public, max-age=31536000, immutable');
  return new Response(obj.body, { headers: h });
}
