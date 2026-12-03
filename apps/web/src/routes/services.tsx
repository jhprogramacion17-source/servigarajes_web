import type { Route } from './+types/services';
import { seo } from '@/lib/seo';
import ServicesPage from '@/components/ServicesPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Servicios | Servi Garajes - Instalación y Mantenimiento',
		description:
			'Servicios profesionales de instalación y mantenimiento de motores para garajes, puertas automáticas, talanqueras y sistemas hidráulicos en Colombia.',
		path: '/servicios',
	});
}

export default function ServicesRoute() {
	return <ServicesPage />;
}
