// Public catalog text only. Never copy form contents into outgoing URLs or GA.
(() => {
  const products = {
    'pc-insulation-film-for-pcb-and-battery-packs': ['PC insulation film for PCB or battery packs', 'Thickness and dimensions', 'Cutouts and folds'],
    'custom-eva-foam-gasket': ['Custom EVA foam gaskets', 'Dimensions and thickness', 'Sealing requirements'],
    'eva-foam-sealing-gasket-enclosure': ['EVA sealing gaskets for enclosures', 'Gap size and thickness', 'Dimensions'],
    'eva-foam-gasket-for-ev-battery-enclosures': ['EVA gaskets for battery enclosures', 'Dimensions and thickness', 'Sealing requirements'],
    'protective-film-for-lcd-display': ['LCD display protective film', 'Display finish and size', 'Cutouts and pull tabs'],
    'protective-film-for-metal-surface': ['Metal surface protective film', 'Metal and surface finish', 'Size and thickness'],
    'protective-film-for-electronics-assembly': ['Electronics assembly protective film', 'Surface and process', 'Dimensions'],
    'protective-film-for-automotive-displays': ['Automotive display protective film', 'Display finish', 'Size and cutouts'],
    'kiss-cut-protective-film-pull-tab': ['Kiss-cut protective film with pull tab', 'Film size', 'Tab size and position'],
    'custom-die-cut-protective-film': ['Custom die-cut protective film', 'Surface and finish', 'Dimensions and cutouts'],
    'protective-film': ['Protective film', 'Surface material and finish', 'Film size and thickness'],
    'eva-foam': ['EVA foam pads or gaskets', 'Dimensions and thickness', 'Cushioning or sealing'],
    '3m-adhesive-tape': ['Die-cut 3M adhesive tape', 'Surfaces to bond', 'Dimensions and tape grade'],
    'pc-mylar-insulation': ['Electrical insulation sheets', 'Material grade and thickness', 'Dimensions and cutouts'],
    'barley-paper': ['Insulating paper', 'Dimensions and thickness', 'Application'],
    'high-temp-tape': ['High-temperature masking tape', 'Width and length', 'Peak temperature and exposure time'],
    'silicone-pad': ['Silicone anti-slip pads', 'Diameter or footprint and height', 'Mounting surface'],
    'die-cutting-service': ['Custom die cutting', 'Material and thickness', 'Dimensions and tolerances'],
    'custom-self-adhesive-labels': ['Custom self-adhesive labels', 'Label size and material', 'Surface and print requirements'],
    'anti-static-shielding-bags': ['ESD packaging bags', 'Usable dimensions and closure', 'Contents and ESD requirements'],
    'automotive-electronics': ['Parts for automotive electronics', 'Application', 'Material and dimensions'],
    'consumer-electronics': ['Parts for consumer electronics', 'Application', 'Material and dimensions'],
    'eva-foam-vs-silicone-pad': ['EVA foam or silicone pads', 'Application', 'Dimensions and thickness'],
    'pc-mylar-vs-barley-paper': ['Insulation sheets or insulating paper', 'Application', 'Dimensions and thickness'],
    'protective-film-vs-masking-tape': ['Protective film or masking tape', 'Surface and process', 'Dimensions'],
    other: ['Custom parts', 'Product and application', 'Dimensions and material']
  };
  const aliases = {'3m-tape':'3m-adhesive-tape','pc-mylar':'pc-mylar-insulation','hi-temp-tape':'high-temp-tape'};
  const slug = location.pathname.split('/').pop().replace(/\.html$/, '');
  const select = document.getElementById('fProduct');
  const has = key => Object.prototype.hasOwnProperty.call(products,key);
  function productKey() {
    if (select) return aliases[select.value] || (has(select.value) ? select.value : 'other');
    if (has(slug)) return slug;
    return Object.keys(products).find(key => slug.includes(key)) ||
      (/moqie|how-to-order/.test(slug) ? 'die-cutting-service' : 'other');
  }
  const urls = {
    whatsapp:'https://wa.me/8618122828313',
    messenger:'https://m.me/1518142328051176',
    email:'mailto:sales@qingxunyi.com',
    instagram:'https://www.instagram.com/fangong293/'
  };
  const nav = document.createElement('nav');
  nav.className = 'qxy-contact';
  nav.setAttribute('aria-label','Contact Qingxunyi');
  nav.innerHTML = '<div><strong></strong><p></p></div><div class="qxy-links"></div>';
  const links = nav.lastElementChild;
  for (const [key, label] of Object.entries({whatsapp:'WhatsApp', messenger:'Messenger', email:'Email', instagram:'Instagram'})) {
    const a = document.createElement('a');
    a.href = urls[key];
    a.textContent = label;
    a.className = 'qxy-' + key;
    if (key !== 'email') { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    links.append(a);
  }
  const footer = document.querySelector('footer');
  if (footer) footer.before(nav); else document.body.append(nav);
  const sticky = document.querySelector('.sticky-cta');
  const mobile = sticky || document.createElement('nav');
  if (!sticky) {
    mobile.className = 'qxy-mobile';
    mobile.setAttribute('aria-label','Quick contact');
    mobile.append(...Array.from(links.children).slice(0,3).map(a => a.cloneNode(true)));
    document.body.append(mobile);
  } else {
    const wechat = sticky.querySelector('a[href$="#wechat-qr"]');
    if (wechat) wechat.replaceWith(links.children[1].cloneNode(true));
  }
  const dock = document.createElement('details');
  dock.className = 'qxy-dock';
  dock.innerHTML = '<summary></summary>';
  dock.append(links.cloneNode(true));
  document.body.append(dock);
  document.addEventListener('click', e => { if (!dock.contains(e.target)) dock.open = false; });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && dock.open) { dock.open = false; dock.firstChild.focus(); }
  });
  const wa = Array.from(document.querySelectorAll('a[href^="https://wa.me/8618122828313"]'));
  const mail = Array.from(document.querySelectorAll('a[href="mailto:sales@qingxunyi.com"]'));
  function refresh() {
    const [name, first, second] = products[productKey()];
    const body = ['Hello Qingxunyi, please quote for ' + name + '.', first + ': ', second + ': ', 'Quantity: ', 'Destination: ', 'I can share a drawing or a photo with dimensions.'].join('\n');
    wa.forEach(a => a.href = urls.whatsapp + '?text=' + encodeURIComponent(body));
    mail.forEach(a => a.href = urls.email + '?subject=' + encodeURIComponent('RFQ - ' + name) +
      '&body=' + encodeURIComponent(body.replace(/\n/g,'\r\n')));
    const zh = document.documentElement.lang.startsWith('zh') && !location.pathname.startsWith('/products/');
    if (!zh && !select && sticky) sticky.querySelector('.cta-rfq').textContent = 'Get a quote';
    nav.querySelector('strong').textContent = zh ? '发图询价' : 'Send a drawing for a quote';
    nav.querySelector('p').textContent = zh ? '请附上尺寸、材料和数量。没有图纸也可发标注尺寸的照片。' :
      'Include dimensions, material and quantity. A photo with measurements works too.';
    dock.firstChild.textContent = zh ? '联系询价' : 'Get a quote';
    document.querySelectorAll('.qxy-email').forEach(a => a.textContent = zh ? '邮件' : 'Email');
  }
  refresh();
  if (select) {
    select.addEventListener('change',refresh);
    new MutationObserver(refresh).observe(select,{childList:true});
    window.addEventListener('pageshow',refresh);
    document.addEventListener('qxy:product',refresh);
  }
  // Keep lead conversions separate. Never include the link, message or contact details.
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || typeof window.gtag !== 'function') return;
    const channel = a.protocol === 'mailto:' ? 'email' : a.protocol === 'tel:' ? 'phone' :
      {'wa.me':'whatsapp','m.me':'messenger','www.instagram.com':'instagram'}[a.hostname];
    const event = channel ? 'contact_' + channel :
      a.origin === location.origin && a.hash === '#contact' ? 'rfq_open' : null;
    if (event) window.gtag('event', event, {
      product: productKey(), contact_channel: channel || 'form',
      contact_location: mobile.contains(a) ? 'mobile' : dock.contains(a) ? 'dock' :
        nav.contains(a) ? 'contact_panel' : a.closest('footer') ? 'footer' : 'page'
    });
  },true);
})();
