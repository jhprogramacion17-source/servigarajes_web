
const CONSENT_COOKIE = 'cc_cookie';
const CONSENT_MAX_AGE_SECONDS = 182 * 24 * 60 * 60;
const CONSENT_EVENT = 'cc:onConsent';
const CONSENT_CHANGE_EVENT = 'cc:onChange';
const PREFERENCES_REQUESTED_EVENT = 'horizons:cookie-preferences-requested';

// Categorías de consentimiento
export const CookieConsentCategory = {
	Necessary: 'necessary',
	Analytics: 'analytics',
	Marketing: 'marketing',
	PlatformAnalytics: 'platformAnalytics',
};

// Recuperar las preferencias almacenadas
export function getConsentCategories() {
	if (typeof document === 'undefined') {
		return null;
	}

	const prefix = `${CONSENT_COOKIE}=`;
	const cookie = document.cookie
		.split('; ')
		.find((entry) => entry.startsWith(prefix));

	try {
		const categories = cookie
			? JSON.parse(
				decodeURIComponent(cookie.slice(prefix.length))
			).categories
			: null;

		return Array.isArray(categories) ? categories : null;
	} catch {
		return null;
	}
}

// Comprobar si el visitante ya tomó una decisión
export function hasConsentDecision() {
	return getConsentCategories() !== null;
}

// Comprobar el permiso de una categoría
export function isConsentGranted(category) {
	return !!getConsentCategories()?.includes(category);
}

// Eliminar una cookie de seguimiento propia
function deleteTrackingCookie(name) {
	if (typeof document === 'undefined') {
		return;
	}

	const hostname = window.location.hostname;

	const expiration =
		'max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';

	// Eliminar cookies sin dominio explícito
	document.cookie = `${name}=; ${expiration}`;

	// Eliminar cookies asociadas al dominio actual
	document.cookie =
		`${name}=; ${expiration}; domain=${hostname}`;

	// Eliminar cookies asociadas al dominio principal
	if (
		hostname === 'servigarajes.com' ||
		hostname.endsWith('.servigarajes.com')
	) {
		document.cookie =
			`${name}=; ${expiration}; domain=servigarajes.com`;
	}

	// Eliminar posibles versiones particionadas
	document.cookie =
		`${name}=; ${expiration}; SameSite=None; Secure; Partitioned`;
}

// Limpiar cookies según las preferencias del visitante
function clearOptionalCookies(categories) {
	if (typeof document === 'undefined') {
		return;
	}

	const analytics = categories.includes(
		CookieConsentCategory.Analytics
	);

	const marketing = categories.includes(
		CookieConsentCategory.Marketing
	);

	const cookieNames = document.cookie
		.split(';')
		.map((cookie) => cookie.trim().split('=')[0])
		.filter(Boolean);

	cookieNames.forEach((name) => {
		const isAnalyticsCookie =
			name === '_ga' ||
			name.startsWith('_ga_') ||
			name === '_gid' ||
			name === '_gat' ||
			name.startsWith('_gat_') ||
			name.startsWith('_gac_');

		const isMarketingCookie =
			name.startsWith('_gcl_') ||
			name === '_gcl' ||
			name === '_fbp' ||
			name === '_fbc';

		if (!analytics && isAnalyticsCookie) {
			deleteTrackingCookie(name);
		}

		if (!marketing && isMarketingCookie) {
			deleteTrackingCookie(name);
		}
	});
}

// Actualizar Google Consent Mode V2
function updateGoogleConsent(categories) {
	if (typeof window === 'undefined') {
		return;
	}

	const analytics = categories.includes(
		CookieConsentCategory.Analytics
	);

	const marketing = categories.includes(
		CookieConsentCategory.Marketing
	);

	window.dataLayer = window.dataLayer || [];

	window.gtag = window.gtag || function () {
		window.dataLayer.push(arguments);
	};

	window.gtag('consent', 'update', {
		analytics_storage: analytics ? 'granted' : 'denied',
		ad_storage: marketing ? 'granted' : 'denied',
		ad_user_data: marketing ? 'granted' : 'denied',
		ad_personalization: marketing ? 'granted' : 'denied'
	});

	// Eliminar cookies cuyo consentimiento fue rechazado
	clearOptionalCookies(categories);

	window.dataLayer.push({
		event: 'cookie_consent_updated',
		consent_analytics: analytics,
		consent_marketing: marketing
	});
}

// Guardar las preferencias del visitante
export function saveConsent({
	analytics,
	marketing,
	platformAnalytics
}) {
	const isFirstDecision = !hasConsentDecision();

	const categories = [
		CookieConsentCategory.Necessary,
		...(analytics
			? [CookieConsentCategory.Analytics]
			: []),
		...(marketing
			? [CookieConsentCategory.Marketing]
			: []),
		...(platformAnalytics
			? [CookieConsentCategory.PlatformAnalytics]
			: []),
	];

	const value = encodeURIComponent(
		JSON.stringify({
			categories,
			consentTimestamp: new Date().toISOString()
		})
	);

	// Eliminar la cookie anterior
	document.cookie =
		`${CONSENT_COOKIE}=; max-age=0; path=/`;

	// Guardar las nuevas preferencias
	document.cookie =
		`${CONSENT_COOKIE}=${value}; max-age=${CONSENT_MAX_AGE_SECONDS}; path=/; SameSite=None; Secure; Partitioned`;

	// Comunicar las preferencias a Google
	updateGoogleConsent(categories);

	// Conservar los eventos originales de Hostinger
	window.dispatchEvent(
		new CustomEvent(
			isFirstDecision
				? CONSENT_EVENT
				: CONSENT_CHANGE_EVENT,
			{
				detail: { categories }
			}
		)
	);
}

// Aceptar todas las cookies
export function acceptAllCookies() {
	saveConsent({
		analytics: true,
		marketing: true,
		platformAnalytics: true
	});
}

// Rechazar todas las cookies opcionales
export function rejectOptionalCookies() {
	saveConsent({
		analytics: false,
		marketing: false,
		platformAnalytics: false
	});
}

// Reabrir las preferencias de cookies
export function openCookiePreferences() {
	window.dispatchEvent(
		new Event(PREFERENCES_REQUESTED_EVENT)
	);
}

// Escuchar solicitudes de cambio de preferencias
export function onCookiePreferencesRequested(callback) {
	window.addEventListener(
		PREFERENCES_REQUESTED_EVENT,
		callback
	);

	return () => window.removeEventListener(
		PREFERENCES_REQUESTED_EVENT,
		callback
	);
}
