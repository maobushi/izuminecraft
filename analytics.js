(() => {
  const id = 'G-D5880HFSMP';
  const preferenceKey = 'izuminecraft.analytics.v1';
  const banner = document.querySelector('#analytics-choice');
  const settings = document.querySelector('#analytics-settings');
  let active = false;
  let preference;
  try { preference = localStorage.getItem(preferenceKey); } catch { /* Storage is optional. */ }

  function gtag() { window.dataLayer.push(arguments); }
  function enable() {
    if (active) return;
    active = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = gtag;
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    const options = {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_prefix: 'izuminecraft',
      cookie_domain: 'none',
      cookie_path: '/izuminecraft/'
    };
    gtag('set', options);
    gtag('js', new Date());
    gtag('config', id, options);
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }

  function choose(value) {
    try { localStorage.setItem(preferenceKey, value); } catch { /* Use this page only. */ }
    preference = value;
    banner.hidden = true;
    if (value === 'yes') {
      enable();
    } else {
      for (const pair of document.cookie.split(';')) {
        const name = pair.trim().split('=')[0];
        if (name.startsWith('izuminecraft_')) {
          document.cookie = name + '=; Max-Age=0; Path=/izuminecraft/';
        }
      }
      if (active) {
        active = false;
        window['ga-disable-' + id] = true;
        location.reload();
      }
    }
  }

  settings.hidden = false;
  settings.addEventListener('click', () => {
    banner.hidden = false;
    banner.querySelector('button').focus();
    banner.scrollIntoView({block: 'center'});
  });
  banner.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => choose(button.dataset.choice));
  });
  document.addEventListener('click', event => {
    if (!active) return;
    const target = event.target.closest('[data-ga-event]');
    if (target) gtag('event', target.dataset.gaEvent, { send_to: id });
  });
  if (preference === 'yes') enable();
  else if (preference !== 'no') banner.hidden = false;
})();
