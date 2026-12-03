import type { Route } from './+types/projects';
import { seo } from '@/lib/seo';
import ProjectsPage from '@/components/ProjectsPage';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Proyectos Recientes | Servi Garajes',
		description:
			'Conoce nuestros proyectos realizados en Barranquilla, Santa Marta y Cartagena. Instalaciones de automatismos, puertas automáticas y sistemas de acceso.',
		path: '/proyectos',
	});
}

export default function ProjectsRoute() {
	return <ProjectsPage />;
}
