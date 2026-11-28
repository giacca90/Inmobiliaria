import type { APIRoute } from 'astro';
import { withBase } from '../utils/routes';

export const GET: APIRoute = ({ site }) => {
	const baseUrl = site ?? new URL('https://merce-estades.example');
	const sitemapUrl = new URL(withBase('sitemap-index.xml'), baseUrl);
	const body = `User-agent: *\nAllow: /\nSitemap: ${sitemapUrl.href}\n`;

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
		},
	});
};
