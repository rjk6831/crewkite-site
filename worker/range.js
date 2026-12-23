// Safari plays a video only from a server that answers byte ranges. This cuts the asked part out of a
// full response and leaves every other response as it is. The clips are a few MB, so reading one into
// memory is fine.
export async function ranged(res, headers) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(headers.get('range') || '');
  const ifRange = headers.get('if-range');
  if (res.status !== 200 || !m || (!m[1] && !m[2])) return res;
  if (ifRange && ifRange !== res.headers.get('etag')) return res;

  const body = await res.arrayBuffer();
  const size = body.byteLength;
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  const out = new Headers(res.headers);
  if (start > end) {
    out.set('Content-Range', `bytes */${size}`);
    out.set('Content-Length', '0');
    return new Response(null, { status: 416, headers: out });
  }
  out.set('Content-Range', `bytes ${start}-${end}/${size}`);
  out.set('Content-Length', String(end - start + 1));
  return new Response(body.slice(start, end + 1), { status: 206, headers: out });
}
