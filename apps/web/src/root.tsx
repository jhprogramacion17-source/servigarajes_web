
import {
	data,
	isRouteErrorResponse,
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
} from 'react-router';

import type { Route } from './+types/root';

import stylesheet from '@/index.css?url';
import { siteOrigin } from '@/lib/site-origin.server';
import { HorizonsPreviewScripts } from './horizons-preview-scripts';

import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import CookieBanner from '@/components/CookieBanner';
import GoogleTagManager from '@/components/GoogleTagManager';

import { Toaster } from '@/components/ui/toaster';

export const links: Route.LinksFunction = () => [
	{
		rel: 'stylesheet',
		href: stylesheet,
		precedence: 'default',
	},
	{
		rel: 'icon',
		href: 'https://images.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/110b1484-9285-4aa4-8ede-6f0ed7fc033c.png',
		type: 'image/png',
	},
	{
		rel: 'preconnect',
		href: 'https://fonts.googleapis.com',
	},
	{
		rel: 'preconnect',
		href: 'https://fonts.gstatic.com',
		crossOrigin: 'anonymous',
	},
	{
		rel: 'stylesheet',
		href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=Roboto:wght@400;500;600;700&display=swap',
	},
];

// Configuración del origen público y sitemap.
export function loader({ request }: Route.LoaderArgs) {
	const origin = siteOrigin(request);

	return data(
		{ origin },
		{
			headers: {
				Link: `<${origin}/sitemap.xml>; rel="sitemap"; type="application/xml"`,
			},
		},
	);
}

export function headers({ loaderHeaders }: Route.HeadersArgs) {
	return loaderHeaders;
}

// Documento principal.
export function Layout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="es-CO" suppressHydrationWarning>
			<head>
				<meta charSet="utf-8" />

				<meta
					name="viewport"
					content="width=device-width, initial-scale=1"
				/>

				{/* Google Tag Manager y Consent Mode V2 */}
				<GoogleTagManager />

				<Meta />
				<Links />

				<HorizonsPreviewScripts />
			</head>

			<body suppressHydrationWarning>
				<div id="root">
					{children}
				</div>

				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

// Componentes globales.
export default function App() {
	return (
		<>
			<Outlet />

			<FloatingWhatsApp />

			<Toaster />

			<CookieBanner />
		</>
	);
}

// Gestión de errores.
export function ErrorBoundary({
	error,
}: Route.ErrorBoundaryProps) {
	const isClientErrorResponse =
		isRouteErrorResponse(error) &&
		error.status < 500;

	if (
		import.meta.env.DEV &&
		!isClientErrorResponse
	) {
		return null;
	}

	let message = 'Oops!';
	let details = 'An unexpected error occurred.';

	if (isRouteErrorResponse(error)) {
		message =
			error.status === 404 ? '404' : 'Error';

		details =
			error.status === 404
				? 'Page not found.'
				: error.statusText || details;
	}

	return (
		<main>
			<h1>{message}</h1>
			<p>{details}</p>
		</main>
	);
}
