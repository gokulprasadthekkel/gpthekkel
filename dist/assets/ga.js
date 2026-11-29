// Google Analytics 4 loader — one Measurement ID for every page.
const GA_ID = 'G-HE80TVSJXH';

// shortcut: an unset ID sends no GA request; drop this guard once GA_ID is real.
if (GA_ID.indexOf('XXXX') < 0) {
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(tag);

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_ID);
}
