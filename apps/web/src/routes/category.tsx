import type { Route } from './+types/category';
import { seo } from '@/lib/seo';
import { useLocation } from 'react-router';
import ProductCategoryPage from '@/components/ProductCategoryPage';
import { categoryData } from '@/data/productCategoryData';
import { categoryIdFromPath } from '@/data/category-routes';

export function meta({ matches, location }: Route.MetaArgs) {
	const categoryId = categoryIdFromPath(location.pathname);
	const data = categoryId ? categoryData[categoryId as keyof typeof categoryData] : undefined;

	return seo({ matches, location }, {
		title: data ? `${data.title} | Servi Garajes` : 'Productos | Servi Garajes',
		description: data
			? data.description
			: 'Catálogo de motores y puertas automáticas Servi Garajes.',
	});
}

export default function CategoryRoute() {
	const location = useLocation();
	const categoryId = categoryIdFromPath(location.pathname) ?? 'puertas-enrollables';

	return <ProductCategoryPage categoryId={categoryId} />;
}
