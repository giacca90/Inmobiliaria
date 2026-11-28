// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
	output: 'static',
	site: process.env.SITE_URL ?? (process.env.GITHUB_ACTIONS === 'true'
		? 'https://giacca90.github.io'
		: 'https://merce-estades.example'),
	base: process.env.BASE_PATH ?? (process.env.GITHUB_ACTIONS === 'true' ? '/Inmobiliaria' : '/'),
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
