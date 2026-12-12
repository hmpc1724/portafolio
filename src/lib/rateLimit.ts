/**
 * Limitador de frecuencia simple en memoria por IP (ventana deslizante).
 * Mitiga envíos masivos y abuso de endpoints públicos sin dependencias externas.
 */
const buckets = new Map<string, number[]>();

export function getClientIp(req: Request): string {
  // Prioriza encabezados inyectados por el edge proxy (Cloudflare / Vercel / Nginx)
  const cfIp = req.headers.get('cf-connecting-ip');
  if (cfIp) return cfIp.trim();
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return 'unknown';
}

export function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const timestamps = (buckets.get(key) || []).filter((ts) => now - ts < windowMs);
  if (timestamps.length >= maxRequests) {
    buckets.set(key, timestamps);
    return false;
  }
  timestamps.push(now);
  buckets.set(key, timestamps);
  return true;
}
