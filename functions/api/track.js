/**
 * Non-blocking Cloudflare Edge beacon collector for project-page clicks & quotation inquiries.
 * Logs structured telemetry to Cloudflare Workers logs without storing cookies or PII.
 */
export async function onRequestPost(context) {
  try {
    const payload = await context.request.json();
    console.log(JSON.stringify({
      source: 'nasaq-web-telemetry',
      event: String(payload.event || '').slice(0, 64),
      page: String(payload.page || '').slice(0, 200),
      target: String(payload.target || '').slice(0, 240),
      lang: String(payload.lang || '').slice(0, 8),
      ts: new Date().toISOString()
    }));
  } catch {
    // Ignore malformed client beacons cleanly
  }
  return new Response(null, { status: 204 });
}
