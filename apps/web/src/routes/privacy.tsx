import type { Route } from './+types/privacy';
import { seo } from '@/lib/seo';
import PrivacyPolicy from '@/components/PrivacyPolicy';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Política de Privacidad - Servi Garajes S.A.S',
		description:
			'Política de Privacidad de Servi Garajes S.A.S. Conozca cómo protegemos sus datos bajo la Ley 1581 y nuestra restricción para mayores de 18 años.',
		path: '/politica-de-privacidad',
	});
}

export default function PrivacyRoute() {
	return <PrivacyPolicy />;
}
