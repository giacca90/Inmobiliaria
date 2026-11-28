export function withBase(path: string): string {
	const base = import.meta.env.BASE_URL;
	return `${base}${path.replace(/^\/+/, '')}`;
}

export function localizedPath(locale: string, slug = ''): string {
	const path = slug.replace(/^\/+|\/+$/g, '');
	const prefix = locale === 'es' ? '' : `/${locale}`;

	return withBase(path ? `${prefix}/${path}/` : `${prefix}/`);
}
