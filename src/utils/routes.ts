export function localizedPath(locale: string, slug = ''): string {
	const path = slug.replace(/^\/+|\/+$/g, '');
	const prefix = locale === 'es' ? '' : `/${locale}`;

	return path ? `${prefix}/${path}/` : `${prefix || ''}/`;
}
