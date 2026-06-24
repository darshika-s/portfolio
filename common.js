(() => {
  const PAD = n => String(n).padStart(2, '0');

  const NAV_LEFT = [
    { key: 'brand', label: 'DARSHIKA SINGH', href: 'index.html', kind: 'link' }
  ];

  const NAV_CENTER = [
    { key: 'bio', label: 'BIO', href: 'bio.html', kind: 'link' },
    {
      key: 'paintings',
      label: 'PAINTINGS',
      href: 'index.html#y2026',
      kind: 'dropdown',
      submenuClass: 'painting-list',
      items: [
        { label: '2026', href: 'index.html#y2026' },
        { label: '2025', href: 'index.html#y2025' },
        { label: '2024', href: 'index.html#y2024' },
        { label: 'Before', href: 'index.html#before' }
      ]
    },
    {
      key: 'exhibits',
      label: 'EXHIBITS',
      href: 'exhibit.html',
      kind: 'dropdown',
      submenuClass: 'exhibit-list',
      items: [
        { label: 'Lip Service to the Transcendental, 2025', href: 'exhibit.html' }
      ]
    }
  ];

  const NAV_RIGHT = [
    { key: 'sketchbook', label: 'SKETCHBOOK', href: 'sketchbook.html', kind: 'link' }
  ];

  function formatTime(date) {
    return `${PAD(date.getHours())}:${PAD(date.getMinutes())}:${PAD(date.getSeconds())}`;
  }

  function renderItem(item) {
    const submenu = item.kind === 'dropdown'
      ? `<div class="submenu ${item.submenuClass}" aria-label="${item.label} submenu">
          ${item.items.map(sub => `<a href="${sub.href}">${sub.label}</a>`).join('')}
        </div>`
      : '';
    const dropdownClass = item.kind === 'dropdown' ? ' has-dropdown' : '';
    return `<div class="menu-item ${item.key}${dropdownClass}" data-nav-item="${item.key}">
      <a href="${item.href}" class="nav-link">${item.label}</a>
      ${submenu}
    </div>`;
  }

  function buildNav() {
    const nav = document.querySelector('[data-site-nav]');
    if (!nav || nav.dataset.built === '1') return;
    nav.dataset.built = '1';

    nav.innerHTML = `
      <div class="menu-group menu-left">
        ${NAV_LEFT.map(renderItem).join('')}
      </div>
      <div class="menu-group menu-center">
        ${NAV_CENTER.map(renderItem).join('')}
      </div>
      <div class="menu-group menu-right">
        ${NAV_RIGHT.map(renderItem).join('')}
      </div>
    `;

    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

    if (isTouch) {
      const items = [...nav.querySelectorAll('.has-dropdown')];
      const closeAll = (except = null) => {
        items.forEach(item => {
          if (item !== except) item.classList.remove('dropdown-open');
          const link = item.querySelector('.nav-link');
          if (link) link.setAttribute('aria-expanded', item.classList.contains('dropdown-open') ? 'true' : 'false');
        });
      };

      nav.addEventListener('click', (e) => {
        const link = e.target.closest('.has-dropdown > .nav-link');
        if (!link) return;

        const item = link.closest('.has-dropdown');
        if (!item) return;

        const opened = item.classList.contains('dropdown-open');
        e.preventDefault();

        if (opened) {
          item.classList.remove('dropdown-open');
          link.setAttribute('aria-expanded', 'false');
        } else {
          closeAll(item);
          item.classList.add('dropdown-open');
          link.setAttribute('aria-expanded', 'true');
        }
      });

      document.addEventListener('click', (e) => {
        if (!nav.contains(e.target)) closeAll();
      });

      window.addEventListener('scroll', () => closeAll(), { passive: true });
    }
  }

  function buildMeta() {
    if (document.querySelector('.site-meta')) return;

    const meta = document.createElement('div');
    meta.className = 'site-meta';
    meta.innerHTML = `
      <div class="site-clock" id="siteClock" aria-live="polite">${formatTime(new Date())}</div>
      <button class="site-top" id="siteTop" type="button" aria-label="Scroll to top">↑</button>
    `;
    document.body.appendChild(meta);

    const clock = meta.querySelector('#siteClock');
    const top = meta.querySelector('#siteTop');

    const tick = () => {
      clock.textContent = formatTime(new Date());
    };
    tick();
    window.setInterval(tick, 1000);

    top.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function ensureCopyright() {
    if (document.querySelector('.copyright')) return;
    const copy = document.createElement('div');
    copy.className = 'copyright';
    copy.textContent = '© 2026 Darshika Singh';
    document.body.appendChild(copy);
  }

  function normalizeLayout() {
    try {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    } catch (_) {}
    if (window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      setTimeout(() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' }), 0);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      buildNav();
      buildMeta();
      ensureCopyright();
      normalizeLayout();
    }, { once: true });
  } else {
    buildNav();
    buildMeta();
    ensureCopyright();
    normalizeLayout();
  }
})();
