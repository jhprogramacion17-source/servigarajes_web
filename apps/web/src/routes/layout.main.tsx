import { Outlet } from 'react-router';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

/**
 * Shared chrome for the interior pages: fixed header with top padding, content,
 * then footer. Mirrors the archived `MainLayout`.
 */
export default function MainLayout() {
	return (
		<div className="min-h-screen bg-servi-white flex flex-col">
			<Header />
			<main className="flex-grow pt-24" role="main">
				<Outlet />
			</main>
			<Footer />
		</div>
	);
}
