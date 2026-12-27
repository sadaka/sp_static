(() => {
  const mount = document.getElementById('siteHeader');
  if (!mount) return;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const current = location.pathname.replace(/\/$/, '').split('/').pop();
  mount.innerHTML = `
    <header class="site-header">
      <div class="header-inner">
        <a class="brand-home" href="/" aria-label="SpiritualPetal home"><img class="logo" src="/assets/spiritualpetal-logo.webp" alt="SpiritualPetal"></a>
        <button class="mobile-menu" type="button" aria-label="Open navigation" aria-expanded="false">☰</button>
        <nav class="nav" aria-label="Main navigation">
          <a href="/#collection">Collection</a>
          <a href="/#gallery">Gallery</a>
          <a href="/#story">Our story</a>
          <div class="products-menu">
            <button class="products-menu-toggle" type="button" aria-expanded="false">Products <span aria-hidden="true">▾</span></button>
            <div class="products-menu-panel" id="productsMenuPanel" hidden><div class="products-menu-heading">Explore the collection</div><div class="products-menu-list" id="productsMenuList"><span class="menu-loading">Loading products…</span></div></div>
          </div>
          <a class="mobile-support" href="mailto:ask.goodthingsglobal@gmail.com?subject=SpiritualPetal%20Product%20Enquiry">Email us</a>
        </nav>
        <a class="header-button" href="mailto:ask.goodthingsglobal@gmail.com?subject=SpiritualPetal%20Enquiry">Enquiry / Support <span aria-hidden="true">↗</span></a>
      </div>
    </header>
    <div class="tricolor-bar" aria-hidden="true"><span></span><span></span><span></span></div>`;
  const menuToggle = mount.querySelector('.mobile-menu');
  const nav = mount.querySelector('.nav');
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('nav-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  const dropdown = mount.querySelector('.products-menu-toggle');
  const panel = mount.querySelector('#productsMenuPanel');
  dropdown.addEventListener('click', () => {
    const open = dropdown.getAttribute('aria-expanded') !== 'true';
    dropdown.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
  });
  document.addEventListener('click', event => {
    if (!mount.querySelector('.products-menu').contains(event.target)) {
      dropdown.setAttribute('aria-expanded', 'false'); panel.hidden = true;
    }
  });
  fetch('/products.json').then(r => { if (!r.ok) throw new Error('Catalogue unavailable'); return r.json(); }).then(data => {
    const products = data.products || [];
    const list = mount.querySelector('#productsMenuList');
    list.innerHTML = products.map(p => `<a class="products-menu-link" href="${esc(p.page || `/${p.slug}/`)}"${p.slug === current ? ' aria-current="page"' : ''}><span class="products-menu-number">${esc(p.number || '')}</span><span>${esc(p.name)}</span><span class="products-menu-arrow" aria-hidden="true">↗</span></a>`).join('');
  }).catch(() => { mount.querySelector('#productsMenuList').innerHTML = '<span class="menu-loading">Products are temporarily unavailable.</span>'; });
})();
