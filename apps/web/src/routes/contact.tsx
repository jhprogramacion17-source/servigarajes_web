import type { Route } from './+types/contact';
import { seo } from '@/lib/seo';
import ContactPage from '@/components/ContactPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Contacto y Cotizaciones | Servi Garajes S.A.S',
		description:
			'¿Necesitas automatizar tu garaje? Contáctanos hoy. Asesoría especializada para mayores de 18 años en Barranquilla, Santa Marta y Cartagena.',
		path: '/contacto',
	});
}

export default function ContactRoute() {
	return <ContactPage />;
}
