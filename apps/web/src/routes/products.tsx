import type { Route } from './+types/products';
import { seo } from '@/lib/seo';
import ProductsPage from '@/components/ProductsPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Catálogo de Productos | Servi Garajes',
		description:
			'Explore nuestro catálogo completo de motores batientes, corredizos, puertas automáticas y soluciones de automatización para garajes.',
		path: '/motores-y-portones',
	});
}

export default function ProductsRoute() {
	return <ProductsPage />;
}
