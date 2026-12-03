import { Outlet } from 'react-router';

/**
 * Bare layout for the legal pages — no header/footer, just the page content.
 * Mirrors the archived `LegalLayout`.
 */
export default function LegalLayout() {
	return (
		<div className="min-h-screen bg-servi-white flex flex-col">
			<main className="flex-grow" role="main">
				<Outlet />
			</main>
		</div>
	);
}
