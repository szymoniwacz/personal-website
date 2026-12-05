import { rss } from '../../lib/release';
export function GET(): Response { return new Response(rss('pl'), { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } }); }
