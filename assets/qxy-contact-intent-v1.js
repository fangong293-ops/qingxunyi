// Track contact intent separately from confirmed inquiries. Never send link values.
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || typeof window.gtag !== 'function') return;
    var event;
    if (a.protocol === 'mailto:') event = 'contact_email';
    else if (a.protocol === 'tel:') event = 'contact_phone';
    else if (a.origin === location.origin && a.hash === '#contact') event = 'rfq_open';
    else if (a.hostname === 'wa.me' && !location.pathname.startsWith('/products/')) event = 'contact_whatsapp';
    if (event) window.gtag('event', event);
  }, true);
})();
