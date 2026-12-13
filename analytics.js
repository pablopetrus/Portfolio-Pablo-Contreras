// Minimal Umami analytics integration (env-gated, zero-config when unconfigured)
const WEBSITE_ID = import.meta.env.VITE_UMAMI_WEBSITE_ID;
const SCRIPT_URL =
  import.meta.env.VITE_UMAMI_SCRIPT_URL || 'https://cloud.umami.is/script.js';

function trackEvent(name, data) {
  if (typeof window !== 'undefined' && typeof window.umami?.track === 'function') {
    window.umami.track(name, data);
  }
}

if (WEBSITE_ID) {
  const script = document.createElement('script');
  script.defer = true;
  script.src = SCRIPT_URL;
  script.dataset.websiteId = WEBSITE_ID;
  document.head.appendChild(script);

  document.addEventListener('click', (event) => {
    const target = event.target?.closest?.('a, button');
    if (!target) return;

    const href = target.getAttribute('href') || '';

    if (href.includes('recursos')) {
      trackEvent('resources_click', { href });
    } else if (href.includes('starter-kit')) {
      trackEvent('starter_click', { href });
    } else if (href.includes('vip')) {
      trackEvent('vip_click', { href });
    } else if (href.endsWith('.pdf') || href.includes('onepage-cv') || href.includes('cv-business')) {
      trackEvent('cv_download', { href });
    } else if (href.includes('linkedin.com')) {
      trackEvent('linkedin_click', { href });
    } else if (href.startsWith('mailto:')) {
      trackEvent('email_click');
    } else if (
      target.hasAttribute('data-lang') ||
      target.hasAttribute('data-language') ||
      target.classList.contains('lang-btn') ||
      target.closest?.('.editorial-lang')
    ) {
      trackEvent('language_switch', { lang: target.getAttribute('data-lang') || target.getAttribute('data-language') || target.textContent?.trim() });
    }
  });
}
