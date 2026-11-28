// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
	output: 'static',
	site: process.env.SITE_URL ?? 'https://merce-estades.example',
	trailingSlash: 'always',
	integrations: [sitemap()],
	i18n: {
		locales: ['es', 'ca', 'en', 'fr', 'it', 'de', 'nl', 'ru'],
		defaultLocale: 'es',
		routing: {
			prefixDefaultLocale: false,
		},
	},
});
