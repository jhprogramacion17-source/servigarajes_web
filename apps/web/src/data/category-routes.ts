/**
 * Maps each public product-category URL slug to its `categoryId` in
 * `productCategoryData`. The archived SPA rendered `<ProductCategoryPage categoryId>`
 * for seven distinct slugs; React Router config cannot pass props, so the category
 * route module reads the slug from the URL and looks the id up here.
 */
export const CATEGORY_ROUTES: Record<string, string> = {
	'puertas-corredizas-para-garajes': 'motores-corrediza',
	'puertas-residenciales-de-garaje': 'puertas-residenciales',
	'puertas-automaticas': 'motores-automaticas',
	'motores-para-puerta-corrediza': 'motores-corrediza',
	'motores-para-puertas-enrollables': 'motores-enrollables',
	'motores-para-puerta-batiente': 'motores-batiente',
	'puertas-enrollables': 'puertas-enrollables',
};

export function categoryIdFromPath(pathname: string): string | undefined {
	const slug = pathname.replace(/^\//, '').replace(/\/$/, '');
	return CATEGORY_ROUTES[slug];
}
