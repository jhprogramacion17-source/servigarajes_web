import type { Route } from './+types/terms';
import { seo } from '@/lib/seo';
import TermsAndConditions from '@/components/TermsAndConditions';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Términos y Condiciones - Servi Garajes',
		description:
			'Términos y condiciones de uso del sitio web de Servi Garajes, en cumplimiento con la legislación colombiana sobre protección de datos y comercio electrónico.',
		path: '/terminos-y-condiciones',
	});
}

export default function TermsRoute() {
	return <TermsAndConditions />;
}
