import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroCarousel from '@/components/HeroCarousel';
import HomePage from '@/components/HomePage';

const OG_IMAGE =
	'https://images.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/659289bf-beb6-409f-b228-fa154ac06d78.png';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Inicio | Servi Garajes - Motores y Automatismos en Colombia',
		description:
			'Bienvenido a Servi Garajes. Expertos en automatismos, instalación de motores para garajes y seguridad en Barranquilla, Santa Marta y Cartagena para mayores de 18 años.',
		path: '/',
		image: OG_IMAGE,
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'WebSite',
				name: 'Servi Garajes',
				url: 'https://www.servigarajes.com',
			},
			{
				'@context': 'https://schema.org',
				'@type': 'LocalBusiness',
				name: 'Servi Garajes S.A.S',
				description:
					'Expertos en motores para garajes, talanqueras y automatismos. Instalación, mantenimiento y distribución en Colombia.',
				url: 'https://www.servigarajes.com',
				telephone: '+573024676645',
				email: 'servigarajes@gmail.com',
				address: {
					'@type': 'PostalAddress',
					streetAddress: 'Carrera 36e N° 123c-07',
					addressLocality: 'Barranquilla',
					addressCountry: 'CO',
				},
				areaServed: 'Colombia',
			},
		],
	});
}

export default function Home() {
	return (
		<div className="min-h-screen bg-servi-white flex flex-col">
			<Header />
			<main className="flex-grow pt-0" role="main">
				<HeroCarousel />
				<HomePage />
			</main>
			<Footer />
		</div>
	);
}
