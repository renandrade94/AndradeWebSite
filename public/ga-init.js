window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}
gtag('js', new Date());
gtag('config', 'G-NHBCLRNZ8E');

function loadGtagScript() {
  if (!document.getElementById('gtm-script')) {
    var s = document.createElement('script');
    s.id = 'gtm-script';
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=G-NHBCLRNZ8E';
    document.head.appendChild(s);
  }
}

if ('requestIdleCallback' in window) {
  window.requestIdleCallback(loadGtagScript, { timeout: 2000 });
} else {
  window.addEventListener('load', loadGtagScript);
}
