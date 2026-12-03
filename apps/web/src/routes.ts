import { type RouteConfig, index, route, layout } from '@react-router/dev/routes';

export default [
	index('routes/home.tsx'),
	route('inicio', 'routes/home.tsx', { id: 'inicio' }),

	layout('routes/layout.main.tsx', [
		route('motores-y-portones', 'routes/products.tsx'),
		route('servicios', 'routes/services.tsx'),
		route('contacto', 'routes/contact.tsx'),
		route('proyectos', 'routes/projects.tsx'),

		route('puertas-corredizas-para-garajes', 'routes/category.tsx', { id: 'cat-corrediza-garajes' }),
		route('puertas-residenciales-de-garaje', 'routes/category.tsx', { id: 'cat-residenciales' }),
		route('puertas-automaticas', 'routes/category.tsx', { id: 'cat-automaticas' }),
		route('motores-para-puerta-corrediza', 'routes/category.tsx', { id: 'cat-corrediza' }),
		route('motores-para-puertas-enrollables', 'routes/category.tsx', { id: 'cat-enrollables' }),
		route('motores-para-puerta-batiente', 'routes/category.tsx', { id: 'cat-batiente' }),
		route('puertas-enrollables', 'routes/category.tsx', { id: 'cat-puertas-enrollables' }),

		route('puerta-enrollable-lamina-plana', 'routes/product-lamina-plana.tsx'),
	]),

	layout('routes/layout.legal.tsx', [
		route('terminos-y-condiciones', 'routes/terms.tsx'),
		route('politica-de-privacidad', 'routes/privacy.tsx'),
	]),

	route('sitemap.xml', 'routes/sitemap.xml.ts'),
	route('robots.txt', 'routes/robots.txt.ts'),
	route('api/health', 'routes/api.health.ts'),
	route('api/*', 'routes/api.$.ts'),
] satisfies RouteConfig;
