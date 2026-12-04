
const GTM_ID = 'GTM-5CS4RTJN';

const gtmScript = `
(function () {
  window.dataLayer = window.dataLayer || [];

  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };

  if (window.__servigarajesGtmInitialized) {
    return;
  }

  window.__servigarajesGtmInitialized = true;

  // Consent Mode V2: denegado por defecto.
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500
  });

  window.gtag('set', 'ads_data_redaction', true);

  // Recuperar las preferencias guardadas.
  try {
    var prefix = 'cc_cookie=';

    var cookie = document.cookie
      .split(';')
      .map(function (entry) {
        return entry.trim();
      })
      .find(function (entry) {
        return entry.indexOf(prefix) === 0;
      });

    if (cookie) {
      var preferences = JSON.parse(
        decodeURIComponent(cookie.slice(prefix.length))
      );

      var categories = preferences.categories;

      if (Array.isArray(categories)) {
        var analytics = categories.includes('analytics');
        var marketing = categories.includes('marketing');

        window.gtag('consent', 'update', {
          analytics_storage: analytics ? 'granted' : 'denied',
          ad_storage: marketing ? 'granted' : 'denied',
          ad_user_data: marketing ? 'granted' : 'denied',
          ad_personalization: marketing ? 'granted' : 'denied'
        });
      }
    }
  } catch (error) {
    console.warn(
      'No fue posible recuperar las preferencias de cookies.',
      error
    );
  }

  // Inicializar Google Tag Manager.
  (function (w, d, s, l, i) {
    w[l] = w[l] || [];

    w[l].push({
      'gtm.start': new Date().getTime(),
      event: 'gtm.js'
    });

    var f = d.getElementsByTagName(s)[0];
    var j = d.createElement(s);
    var dl = l !== 'dataLayer' ? '&l=' + l : '';

    j.async = true;
    j.src =
      'https://www.googletagmanager.com/gtm.js?id=' + i + dl;

    f.parentNode.insertBefore(j, f);

  })(window, document, 'script', 'dataLayer', '${GTM_ID}');

})();
`;

export default function GoogleTagManager() {
    return (
        <script
            id="servigarajes-gtm"
            dangerouslySetInnerHTML={{ __html: gtmScript }}
        />
    );
}
