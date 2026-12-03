import type { Route } from './+types/product-lamina-plana';
import { seo } from '@/lib/seo';
import ProductLaminaPlana from '@/components/ProductLaminaPlana';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Puerta Enrollable Lámina Plana | Servi Garajes',
		description:
			'Puerta enrollable de lámina plana: máxima seguridad, privacidad y hermeticidad para bodegas y locales comerciales.',
		path: '/puerta-enrollable-lamina-plana',
	});
}

export default function LaminaPlanaRoute() {
	return <ProductLaminaPlana />;
}
