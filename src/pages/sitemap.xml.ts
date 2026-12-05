import { sitemap } from '../lib/release';
export function GET(): Response { return new Response(sitemap(), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }); }
