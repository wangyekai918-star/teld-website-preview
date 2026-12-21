function mountNavigation(host, signal, mountDrawer) {
  'use strict';
  const siteRoot = host.dataset.siteRoot;
  const commonAssets = host.dataset.assets;
  const sourcePage = host.hasAttribute('data-source-home');
  if (sourcePage) {
    const updateScrollState = () => host.classList.toggle('tn-at-top', window.scrollY <= 0);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, {passive:true,signal});
  }
  const catalog = window.teldCatalog;
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');
  const names = { products: '产品', solutions: '解决方案', partners: '合作', network: '充电网络', app: '手机专区', about: '关于特来电' };
  const entry = (label, description = '', artwork = '', href = '', newTab = false) =>
    '<a class="tn-entry" ' + (href ? 'href="' + href + '"' : 'aria-disabled="true"') + (newTab ? ' target="_blank" rel="noopener"' : '') + '>' + artwork + '<span>' + label + '</span>' +
    (description ? '<small>' + description + '</small>' : '') + '</a>';
  const navIcons = {
    "bag-shopping": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-73.940 -26.095 595.880 595.880" fill="currentColor" class="nav-icon tn-partner-icon" aria-hidden="true" focusable="false">
  <path fill="currentColor" d="M160 112c0-35.3 28.7-64 64-64s64 28.7 64 64v48H160zm-48 48H48c-26.5 0-48 21.5-48 48v208c0 53 43 96 96 96h256c53 0 96-43 96-96V208c0-26.5-21.5-48-48-48h-64v-48C336 50.1 285.9 0 224 0S112 50.1 112 112zm24 48a24 24 0 1 1 0 48a24 24 0 1 1 0-48m152 24a24 24 0 1 1 48 0a24 24 0 1 1-48 0" />
</svg>`,
    "handshake-simple": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-13.921 -80.248 668.189 668.189" fill="currentColor" class="nav-icon tn-partner-icon" aria-hidden="true" focusable="false">
  <path fill="currentColor" d="m323.4 85.2l-96.8 78.4c-16.1 13-19.2 36.4-7 53.1c12.9 17.8 38 21.3 55.3 7.8l99.3-77.2c7-5.4 17-4.2 22.5 2.8s4.2 17-2.8 22.5L373 188.8L550.2 352H592c26.5 0 48-21.5 48-48V176c0-26.5-21.5-48-48-48h-80.7l-3.9-2.5L434.8 79c-15.3-9.8-33.2-15-51.4-15c-21.8 0-43 7.5-60 21.2m22.8 124.4l-51.7 40.2c-31.5 24.6-77.2 18.2-100.8-14.2c-22.2-30.5-16.6-73.1 12.7-96.8l83.2-67.3c-11.6-4.9-24.1-7.4-36.8-7.4C234 64 215.7 69.6 200 80l-72 48H48c-26.5 0-48 21.5-48 48v128c0 26.5 21.5 48 48 48h108.2l91.4 83.4c19.6 17.9 49.9 16.5 67.8-3.1c5.5-6.1 9.2-13.2 11.1-20.6l17 15.6c19.5 17.9 49.9 16.6 67.8-2.9c4.5-4.9 7.8-10.6 9.9-16.5c19.4 13 45.8 10.3 62.1-7.5c17.9-19.5 16.6-49.9-2.9-67.8z" />
</svg>`,
    "merchant-storefront": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-9.453 17.912 1021.291 1021.291" fill="currentColor" class="nav-icon tn-partner-icon" aria-hidden="true" focusable="false">
  <path fill="currentColor" d="M684.455 796.672h-367.17A29.384 29.384 0 0 1 287.9 767.51c0-16.072 13.223-29.206 29.384-29.206h367.171c16.161 0 29.384 13.134 29.384 29.184a29.384 29.384 0 0 1-29.384 29.184m122.079-220.36a207.471 207.471 0 0 1-24.621 1.491 200.103 200.103 0 0 1-121.945-41.294 30.275 30.275 0 0 0-37.131 0 200.103 200.103 0 0 1-121.967 41.294 200.103 200.103 0 0 1-121.968-41.294 30.342 30.342 0 0 0-37.175 0 200.392 200.392 0 0 1-146.254 39.803 29.206 29.206 0 0 0-32.902 28.872v248.365c0 32.656 25.979 59.147 58.079 59.147h560.484c32.056 0 58.034-26.49 58.034-59.147V605.273c0-17.408-15.271-31.165-32.634-28.94m94.72-244.535L835.94 204.755a90.357 90.357 0 0 0-80.473-48.929H246.272a90.357 90.357 0 0 0-80.473 48.907l-65.313 127.043c-36.263 82.454 17.408 179.935 107.787 187.192a140.755 140.755 0 0 0 127.777-60.55 29.473 29.473 0 0 1 48.573 0 140.733 140.733 0 0 0 116.247 61.017 140.733 140.733 0 0 0 116.246-61.017 29.429 29.429 0 0 1 48.595 0 140.755 140.755 0 0 0 127.755 60.55c90.38-7.257 144.028-104.738 107.788-187.214" />
</svg>`,
    "application-search": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="nav-icon tn-partner-icon" aria-hidden="true" focusable="false">
  <path fill-rule="evenodd" d="M5.5 2h8L19 7.5v2.8a6.5 6.5 0 0 0-8.4 9.7H5.5A2.5 2.5 0 0 1 3 17.5v-13A2.5 2.5 0 0 1 5.5 2Zm7.5 1.9V7a1 1 0 0 0 1 1h3.1ZM7 6.5a1 1 0 0 0 0 2h3a1 1 0 0 0 0-2Zm0 4a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2Z"/>
  <g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="16" cy="16" r="4"/><path d="m19 19 3 3"/></g>
</svg>`,
    "phone": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-83.100 -64.292 659.390 659.390" fill="currentColor" class="nav-icon tn-partner-icon" aria-hidden="true" focusable="false">
  <path fill="currentColor" d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64c0 247.4 200.6 448 448 448c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368c-70.4-33.3-127.4-90.3-160.7-160.7l49.3-40.3c13.7-11.2 18.4-30 11.6-46.3l-40-96z" />
</svg>`,
    "user-tie": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-55.689 -11.653 559.374 559.374" fill="currentColor" class="nav-icon tn-partner-icon" aria-hidden="true" focusable="false">
  <path fill="currentColor" d="M96 128a128 128 0 1 0 256 0a128 128 0 1 0-256 0m94.5 200.2l18.6 31l-33.3 123.9l-36-146.9c-2-8.1-9.8-13.4-17.9-11.3C51.9 342.4 0 405.8 0 481.3c0 17 13.8 30.7 30.7 30.7h386.6c17 0 30.7-13.8 30.7-30.7c0-75.5-51.9-138.9-121.9-156.4c-8.1-2-15.9 3.3-17.9 11.3l-36 146.9l-33.3-123.9l18.6-31c6.4-10.7-1.3-24.2-13.7-24.2h-39.5c-12.4 0-20.1 13.6-13.7 24.2z" />
</svg>`,
    "users": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15.872 -76.737 672.88 672.88" fill="currentColor" class="nav-icon tn-partner-icon" aria-hidden="true" focusable="false">
  <path fill="currentColor" d="M144 0a80 80 0 1 1 0 160a80 80 0 1 1 0-160m368 0a80 80 0 1 1 0 160a80 80 0 1 1 0-160M0 298.7C0 239.8 47.8 192 106.7 192h42.7c15.9 0 31 3.5 44.6 9.7c-1.3 7.2-1.9 14.7-1.9 22.3c0 38.2 16.8 72.5 43.3 96H21.3C9.6 320 0 310.4 0 298.7M405.3 320h-.7c26.6-23.5 43.3-57.8 43.3-96c0-7.6-.7-15-1.9-22.3c13.6-6.3 28.7-9.7 44.6-9.7h42.7c58.9 0 106.7 47.8 106.7 106.7c0 11.8-9.6 21.3-21.3 21.3H405.4zM224 224a96 96 0 1 1 192 0a96 96 0 1 1-192 0m-96 261.3c0-73.6 59.7-133.3 133.3-133.3h117.3c73.7 0 133.4 59.7 133.4 133.3c0 14.7-11.9 26.7-26.7 26.7H154.6c-14.7 0-26.7-11.9-26.7-26.7z" />
</svg>`,
    "个人中心": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#555b63" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="nav-icon" aria-hidden="true" focusable="false">
  <circle cx="12" cy="8" r="3.4"/><path d="M5 20v-1a7 7 0 0 1 14 0v1"/>
</svg>`,
    "企业中心": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#555b63" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="nav-icon" aria-hidden="true" focusable="false">
  <path d="M4 20h16M6 20V5.5L15 3v17m0-12h4v12M9 8h2m-2 4h2m-2 4h2"/>
</svg>`,
    "关闭菜单": `<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#12151a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="nav-icon" aria-hidden="true" focusable="false"><path d="m5 5 14 14M19 5 5 19"/></svg>`,
    "账号头像": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" class="nav-icon" aria-hidden="true" focusable="false"><circle cx="16" cy="16" r="16" fill="#e6e9ed"/><circle cx="16" cy="12.5" r="5.4" fill="#7c8793"/><path d="M4 27a12.8 12.8 0 0 1 24 0 16 16 0 0 1-24 0Z" fill="#7c8793"/></svg>`,
    "退出登录": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#555b63" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="nav-icon" aria-hidden="true" focusable="false">
  <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4m-1-8h12m-4-4 4 4-4 4"/>
</svg>`
  };
  const avatar = navIcons['账号头像'];
  const accountItems = [
    '个人中心',
    '企业中心',
    '退出登录'
  ];
  const accountItemsHtml = accountItems.map((label, i) =>
    '<button type="button" ' + (mountDrawer ? 'class="tn-entry" ' : '') + (i === 2 ? 'data-sign-out' : 'disabled') + '>' + (mountDrawer ? '' : navIcons[label]) + label + '</button>'
  ).join('');
  const categories = {
    products: ['充电设备', '平台软件'],
    solutions: ['场景解决方案', '平台解决方案']
  };
  const aboutPages = { '企业简介': 'company-profile', '生态党建': 'ecological' };
  const aboutLinks = ['企业简介','企业资讯','生态党建','人才招聘'].map(label =>
    entry(label, '', '', aboutPages[label] ? new URL('index.html?product=' + aboutPages[label], siteRoot).href : '')
  ).join('');
  function trigger([key, name]) {
    const label = '<span class="tn-tab-label">' + name + '</span>';
    const arrow = '<i aria-hidden="true"></i>';
    if (mountDrawer && key === 'about') {
      return '<button type="button" class="tn-first" data-about-toggle aria-controls="tn-about-fold" aria-expanded="false">' + label + arrow + '</button>' +
        '<div id="tn-about-fold" class="tn-about-fold tn-menu-fold" inert><div class="tn-about-links">' + aboutLinks + '</div></div>';
    }
    if (key === 'network' || key === 'app') {
      return '<a class="tn-first" aria-disabled="true">' + label + (mountDrawer ? arrow : '') + '</a>';
    }
    return '<button type="button" class="tn-first" data-menu="' + key + '" aria-expanded="false" aria-controls="tn-panel">' + label + arrow + '</button>';
  }
  const navItems = Object.entries(names).map(trigger).join('');
  host.querySelector('[data-nav-items]').insertAdjacentHTML('afterbegin', navItems);
  const panel = host.querySelector('.tn-panel');
  const drawer = host.querySelector('.tn-drawer');
  const scrim = host.querySelector('.tn-scrim');
  const toggle = host.querySelector('.tn-toggle');
  const mobileView = mountDrawer?.(host, signal);
  const familyOffsets = [0, 0];
  const selectedFamilies = new Map([['products', 0], ['solutions', 0]]);
  function restoreFamilies() {
    try {
      for (const key of selectedFamilies.keys()) {
        const saved = sessionStorage.getItem('teld.nav.family.' + key);
        if (saved !== null) selectedFamilies.set(key, saved === 'software' ? 1 : 0);
      }
    } catch {}
  }
  restoreFamilies();
  window.addEventListener('pageshow', e => {
    if (e.persisted) restoreFamilies();
  }, {signal});
  let active = '', family = 0, opener = null, timer, drawerOpen = false;

  const accountWrap = host.querySelector('.tn-account-wrap');
  const account = host.querySelector('[data-account]');
  const popover = host.querySelector('.tn-account-popover, [data-account-items]');
  popover.innerHTML = accountItemsHtml;
  const accountFold = host.querySelector('.tn-account-fold');
  const previewKey = 'teld.preview.signedIn';
  let signedIn = false;
  try { signedIn = sessionStorage.getItem(previewKey) === '1'; } catch {}

  function renderAccount() {
    popover.hidden = !mobileView;
    if (accountFold && account.getAttribute('aria-expanded') === 'true') mobileView.selectFold();
    if (accountFold) {
      account.classList.toggle('tn-first', signedIn);
      account.classList.toggle('tn-login-pill', !signedIn);
      if (signedIn) accountFold.before(account);
      else drawer.querySelector('.tn-menu-root').append(account);
    }
    account.classList.toggle('tn-profile', signedIn && !mobileView);
    if (signedIn) {
      const identity = mobileView ? '<span class="tn-tab-label">我的账号</span>' : avatar + '<span>小特</span>';
      account.innerHTML = identity + '<i aria-hidden="true"></i>';
      account.setAttribute('aria-label', mobileView ? '我的账号' : '小特，账号菜单');
      account.setAttribute('aria-controls', (accountFold || popover).id);
      account.setAttribute('aria-expanded', 'false');
    } else {
      account.textContent = '登录';
      account.setAttribute('aria-label', '登录');
      account.removeAttribute('aria-controls');
      account.removeAttribute('aria-expanded');
    }
  }

  function setSignedIn(value) {
    signedIn = value;
    try {
      if (value) sessionStorage.setItem(previewKey, '1');
      else sessionStorage.removeItem(previewKey);
    } catch {}
    renderAccount();
  }

  function showAccount(show) {
    if (!signedIn) return;
    if (accountFold) {
      if (show || account.getAttribute('aria-expanded') === 'true') mobileView.selectFold(show ? account : null);
      return;
    }
    if (show && (active || drawerOpen)) closeAll();
    popover.hidden = !show;
    account.setAttribute('aria-expanded', String(show));
  }

  renderAccount();
  if (!mobileView) {
    accountWrap.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse' && mouse.matches) showAccount(true);
    }, {signal});
    accountWrap.addEventListener('pointerleave', e => {
      if (e.pointerType === 'mouse' && !popover.contains(document.activeElement)) showAccount(false);
    }, {signal});
    accountWrap.addEventListener('focusout', e => {
      if (!accountWrap.contains(e.relatedTarget)) showAccount(false);
    }, {signal});
    document.addEventListener('pointerdown', e => {
      if (!popover.hidden && !accountWrap.contains(e.target)) showAccount(false);
    }, {signal});
  }

  const art = window.teldNavigationArt;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const motion = new WeakMap();
  function animate(el, frames, duration, finish, delay = 0) {
    motion.get(el)?.cancel();
    motion.delete(el);
    if (reduce.matches) { finish?.(); return; }
    const animation = el.animate(frames,{duration,delay,fill:finish ? 'both' : 'backwards',easing:'cubic-bezier(.4,0,.6,1)'});
    motion.set(el,animation);
    animation.onfinish = () => {
      if (motion.get(el) !== animation) return;
      motion.delete(el);
      finish?.();
      animation.cancel();
    };
  }
  function equipmentIndex() {
    return '<nav class="tn-index" aria-label="设备分类">' +
      catalog.groups.map(([name], i) =>
        '<a href="#tn-group-'+i+'" data-index="'+i+'"'+(i === 0 ? ' aria-current="location"' : '')+'>'+name+'</a>'
      ).join('') + '</nav>';
  }
  function escapeText(value) {
    return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  }
  function highlightItems(lines) {
    return lines.map(line => '<li>'+escapeText(line)+'</li>').join('');
  }
  function highlightList(lines) {
    return '<ul class="tn-highlights">'+highlightItems(lines)+'</ul>';
  }
  function textCard(name, content, href, {icon = '', newTab = false} = {}) {
    const link = href ? 'href="'+href+'"' : 'aria-disabled="true"';
    const target = href && newTab ? ' target="_blank" rel="noopener"' : '';
    return '<a class="tn-model tn-text-card" '+link+target+'>'+icon+'<strong>'+name+'</strong>'+content+'</a>';
  }
  function platformCard({name, page, highlights}) {
    return textCard(name, highlightList(highlights), siteRoot+'index.html?product='+page);
  }
  // 每项依次为图片宽度上限、高度上限、水平和垂直偏移，均相对图片区域（%）。
  // 同排按设备顶沿对齐，线缆、底座和宽扁机型单独微调，双端保持原图比例。
  const equipmentFit = {
    'hv-integrated': [89, 76, -2, -1.5], 'substation': [70, 76, 0, 1],
    'v4-240': [84, 77], 'd1-480': [84, 77, -1], 'v4-pro-600': [84, 76],
    'v4-liquid-720': [84, 73], 'd1-720-960': [84, 73, -0.5],
    'd1-2000-2500-3000': [84, 72, -0.5],
    'd1-3120-3840': [84, 70, -1, -1],
    'fast-terminal': [84, 73, -5], 'liquid-terminal': [84, 73, -5.5],
    'super-terminal': [86, 72, 2.5], 's1-liquid': [84, 71, 3, -0.5],
    'stone': [83, 73, 3],
    'g3-40': [84, 76, -0.5], 'g3-80': [84, 76, -2],
    'g3-120-160': [84, 76, -1.5], 'g3-240-360-500': [84, 76, -2.5],
    'g25-400': [84, 76, 3],
    'ac-journey': [84, 80, 4], 'ac-pilot': [84, 80, -2], 'ac-dual': [84, 80],
    'bow': [84, 72, -5, 1], 'flexible-robot': [84, 69, -1],
    'underbody-robot': [70, 72, 1, -5.5],
    'v2g-240': [84, 78, -1], 'v2g-20': [84, 87, 1, 4.5],
    'storage-261': [84, 77, 0.5], 'controller': [73, 76, 0.5],
    'safety-device': [84, 65],
    'module-50': [85, 76, 1.5, -2], 'module-60': [83, 76, 2, -2],
    'module-acdc': [65, 76, 3, 2.5]
  };
  function equipmentPhoto(image) {
    const [width, height, x = 0, y = 0] = equipmentFit[image] || [84, 78];
    return {
      src: commonAssets+'nav-photos/equipment/www-common-nav-equipment-'+image+'.webp?v=equipment1216',
      fit: 'width:var(--tn-fit-width,'+width+'%);height:'+height+'%;left:'+x+'%;top:var(--tn-fit-top,'+y+'%)'
    };
  }
  function modelCard({name, image, highlights, page}) {
    // 同时列出单枪和双枪时，规格另起一行，其余标题随卡片宽度换行。
    const title = name.includes('单枪') && name.includes('双枪') ? name : name.replace(/\r?\n/g, ' ');
    const link = page ? 'href="'+siteRoot+'index.html?product='+encodeURIComponent(page)+'"' : 'aria-disabled="true"';
    const {src, fit} = equipmentPhoto(image);
    const photo = image ? '<img src="'+src+'" style="'+fit+'" alt="" decoding="async">' : '';
    return '<a class="tn-model" '+link+'><div class="tn-picture" data-equipment="'+image+'">'+photo+'</div>'+
      '<div class="tn-caption"><strong>'+escapeText(title)+'</strong>'+highlightList(highlights)+'</div></a>';
  }

  // 独立交付时使用页内快照。完整官网按产品标识读取菜单，不改轮播顺序和布局。
  function syncRelatedProducts() {
    const cards = document.querySelectorAll('#product-track [data-product], #related-product-track [data-product]');
    if (!cards.length) return;
    const items = catalog.groups.flatMap(([, products]) => products).concat(catalog.platforms);
    const products = new Map(items.map(item => [item.page, item]));
    for (const node of cards) {
      const item = products.get(node.dataset.product);
      const link = node.closest('a');
      if (!item || !link) continue;
      link.href = siteRoot+'index.html?product='+encodeURIComponent(item.page);
      const title = link.querySelector('h3');
      if (title.textContent !== item.name.replace(/\n/g, '')) {
        title.textContent = item.name;
        title.style.whiteSpace = 'pre-line';
      }
      link.querySelector('ul').innerHTML = highlightItems(item.highlights);
      // 平台软件的菜单没有图片，保留解决方案原配图。
      if (item.image) {
        const img = link.querySelector('img');
        const {src, fit} = equipmentPhoto(item.image);
        const localPhoto = img.src;
        img.addEventListener('error', () => { img.src = localPhoto; }, {once:true});
        img.src = src;
        img.style.cssText = fit;
      }
    }
  }
  syncRelatedProducts();

  function productContent() {
    if (family === 1) {
      return '<div class="tn-cards tn-text-cards">'+catalog.platforms.map(platformCard).join('')+'</div>';
    }
    return '<div class="tn-equipment-groups">'+catalog.groups.map(([title, items], i) =>
      '<section class="tn-equipment-group" aria-labelledby="tn-group-'+i+'">'+
        '<h2 id="tn-group-'+i+'" data-group-start="'+i+'">'+title+'</h2>'+
        '<div class="tn-cards">'+items.map(modelCard).join('')+'</div>'+
      '</section>'
    ).join('')+'</div>';
  }

  const solutionPages = {
    'truck-moving': siteRoot + 'index.html?product=truck-solution',
    'city': siteRoot + 'index.html?product=urban-solution',
    'road': siteRoot + 'index.html?product=county-solution',
    'house-chimney': siteRoot + 'index.html?product=residential-solution',
    'park': siteRoot + 'index.html?product=park-solution',
    'bus': siteRoot + 'index.html?product=bus-solution',
    'autonomous-delivery': siteRoot + 'index.html?product=autonomous-solution',
    'energy-dispatch': siteRoot + 'index.html?product=source-grid-solution',
    'battery-storage': siteRoot + 'index.html?product=solar-storage-solution',
    'parking-barrier': siteRoot + 'index.html?product=dual-parking-solution',
    'ai-assistant': siteRoot + 'index.html?product=ai-managed-solution',
    'cooling-tower': siteRoot + 'index.html?product=vpp-solution'
  };
  function solutionContent() {
    const items = family === 1 ? catalog.solutions.software : catalog.solutions.equipment;
    return '<div class="tn-cards tn-text-cards">' + items.map(([name, desc, key]) =>
      textCard(name, '<small>'+desc+'</small>', solutionPages[key])
    ).join('') + '</div>';
  }
  function content() {
    if (active === 'products') return productContent();
    if (active === 'solutions') return solutionContent();
    if (active === 'partners') {
      return art.coop.map(({name, items}) => {
        const cards = items.map(([label, desc, iconName, path, newTab]) =>
          textCard(label, '<small>'+desc+'</small>', path ? new URL(path, siteRoot).href : '', {icon: navIcons[iconName], newTab}));
        return '<section class="tn-partner-group"><h3>'+name+'</h3><div class="tn-partner-cards">'+cards.join('')+'</div></section>';
      }).join('');
    }
    return '<nav class="tn-about-links" aria-label="关于特来电">' +
      aboutLinks + '</nav>';
  }
  function drawPanel() {
    const title=names[active];
    panel.dataset.kind=active;
    panel.setAttribute('aria-label',title);
    const grouped = active === 'products' || active === 'solutions';
    if (grouped) {
      const showGroups = active === 'products' && family === 0;
      const tabs = categories[active].map((name,i) =>
        '<button type="button" data-family="'+i+'" aria-pressed="'+(i===family)+'"><span class="tn-tab-label">'+name+'</span></button>'
      ).join('');
      panel.innerHTML='<div class="tn-mega"><div class="tn-rail"><div class="tn-families" aria-label="'+title+'分类">'+tabs+'</div></div>'+
        (showGroups ? equipmentIndex() : '')+
        '<div id="tn-catalog" class="tn-main" tabindex="0" aria-label="'+categories[active][family]+'目录">'+content()+'</div></div>';
    } else {
      panel.innerHTML='<div class="tn-flat">'+content()+'</div>';
    }
    if (mobileView) {
      mobileView.setHeading(title);
    } else {
      panel.insertAdjacentHTML('afterbegin','<button type="button" class="tn-dismiss" aria-label="返回主导航"><i aria-hidden="true"></i>'+title+'</button>');
    }
    if (!mobileView && (grouped || active === 'partners')) {
      panel.insertAdjacentHTML('afterbegin','<button type="button" class="tn-panel-close" aria-label="关闭'+title+'菜单">'+navIcons['关闭菜单']+'</button>');
    }
  }
  function revealSurface(el, from, open) {
    motion.get(el)?.cancel();
    el.hidden = false;
    el.inert = !open;
    const to = open ? el.getBoundingClientRect().height : 0;
    if (open && Math.abs(to - from) < 0.5) return;
    animate(el, [
      {height:from+'px',overflow:'hidden'},
      {height:to+'px',overflow:'hidden'}
    ], open ? 252 : 210, () => {
      el.hidden = el.inert;
    });
  }
  function revealItems(items) {
    Array.from(items).slice(0,18).forEach((el,i) => {
      animate(el,[{opacity:0,transform:'translateY(-4px)'},{opacity:1,transform:'translateY(0)'}],
        224,undefined,56 + Math.min(i,7)*14);
    });
  }
  const breadcrumbButtons = document.querySelectorAll('.platform-breadcrumb [data-nav-menu]');
  function syncBreadcrumbs() {
    breadcrumbButtons.forEach(button => {
      const matchesFamily = !button.hasAttribute('data-nav-family') || Number(button.dataset.navFamily) === family;
      button.setAttribute('aria-expanded', String(button.dataset.navMenu === active && matchesFamily));
    });
  }
  function sync(previousHeight = panel.getBoundingClientRect().height) {
    syncBreadcrumbs();
    const wasOpen = !panel.hidden && !panel.inert;
    host.querySelectorAll('[data-menu]').forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.menu===active)));
    if (mobileView) {
      mobileView.update(drawerOpen, active);
    } else if (panel.dataset.kind === 'about') {
      motion.get(panel)?.cancel();
      panel.inert = !active;
      panel.hidden = !active;
    } else if (active) {
      revealSurface(panel, previousHeight, true);
    } else if (wasOpen) {
      revealSurface(panel, previousHeight, false);
    }
    if (scrim) scrim.inert = !active && !drawerOpen;
    toggle?.setAttribute('aria-expanded',String(drawerOpen || !!active));
    toggle?.setAttribute('aria-label',drawerOpen || active ? '关闭导航' : '打开导航');
  }
  function closeAll(restore = false) {
    clearTimeout(timer);
    const previous = opener;
    active=''; drawerOpen=false; opener=null;
    if (accountFold) showAccount(false);
    sync();
    if (restore) (drawer && previous?.closest('.tn-drawer') ? toggle : previous)?.focus();
  }
  function alignAboutMenu() {
    if (active !== 'about' || mobileView) return;
    const trigger = host.querySelector('[data-menu="about"]').getBoundingClientRect();
    const center = trigger.left - host.getBoundingClientRect().left + trigger.width / 2;
    panel.style.setProperty('--about-center', center + 'px');
  }
  window.addEventListener('resize', alignAboutMenu, {signal});
  function openMenu(key, button, initialFamily) {
    clearTimeout(timer);
    showAccount(false);
    if (active === key) return;
    if (mobileView) { drawerOpen = true; familyOffsets.fill(0); }
    const previousHeight = panel.getBoundingClientRect().height;
    active=key; opener=button;
    alignAboutMenu();
    family = initialFamily ?? selectedFamilies.get(key) ?? 0;
    drawPanel(); sync(previousHeight);
    panel.scrollTop=0;
    if (mobileView || key === 'about') return;
    revealItems(panel.querySelectorAll('.tn-index a'));
    revealItems(panel.querySelectorAll('.tn-families button,.tn-main h2,.tn-model,.tn-entry'));

  }
  function selectFamily(button, {focus = true} = {}) {
    const next=Number(button.dataset.family);
    selectedFamilies.set(active, next);
    try {
      sessionStorage.setItem('teld.nav.family.' + active, next === 1 ? 'software' : 'equipment');
    } catch {}
    if (next === family) return;
    const previousHeight = panel.getBoundingClientRect().height;
    const gallery = panel.querySelector('.tn-main');
    if (mobileView) familyOffsets[family] = gallery.scrollTop;
    family=next;
    syncBreadcrumbs();
    panel.querySelectorAll('[data-family]').forEach(tab => {
      tab.setAttribute('aria-pressed', String(tab === button));
    });
    gallery.innerHTML = content();
    gallery.setAttribute('aria-label', categories[active][next]+'目录');
    gallery.scrollTop = 0;
    if (active === 'products') {
      if (next === 0) {
        gallery.insertAdjacentHTML('beforebegin', equipmentIndex());
      } else {
        panel.querySelector('.tn-index').remove();
      }
    }
    if (mobileView) {
      gallery.scrollTop = familyOffsets[next];
      syncEquipmentIndex(true);
    } else revealSurface(panel, previousHeight, true);
    if (focus) button.focus({preventScroll:true});
  }
  // Index positions are relative to the first section so every jump keeps the same top inset.
  function syncEquipmentIndex(align = false) {
    const index = panel.querySelector('.tn-index');
    if (!index || panel.hidden || panel.inert) return;
    const gallery = panel.querySelector('.tn-main');
    const groups = gallery.querySelectorAll('.tn-equipment-group');
    const firstTop = groups[0].getBoundingClientRect().top;
    let current = 0;
    for (let i = 1; i < groups.length; i++) {
      if (groups[i].getBoundingClientRect().top - firstTop > gallery.scrollTop + 1) break;
      current = i;
    }
    const link = index.children[current];
    if (!link.hasAttribute('aria-current')) {
      index.querySelector('[aria-current]')?.removeAttribute('aria-current');
      link.setAttribute('aria-current', 'location');
    } else if (!align) return;
    if (mobileView) {
      // 只移动分类条，避免 scrollIntoView 连带滚动抽屉或底层页面。
      const left = link.offsetLeft + (link.offsetWidth - index.clientWidth) / 2;
      index.scrollTo({left, behavior: align || reduce.matches ? 'instant' : 'smooth'});
      return;
    }
    const bounds = index.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.top < bounds.top) index.scrollTop += item.top - bounds.top;
    if (item.bottom > bounds.bottom) index.scrollTop += item.bottom - bounds.bottom;
  }
  panel.addEventListener('scroll', event => {
    if (event.target.matches('.tn-main')) syncEquipmentIndex();
  }, {capture:true, passive:true, signal});
  window.addEventListener('resize', () => syncEquipmentIndex(true), {signal});
  function jumpToEquipment(link) {
    const gallery = panel.querySelector('.tn-main');
    const groups = gallery.querySelectorAll('.tn-equipment-group');
    gallery.scrollTop = groups[Number(link.dataset.index)].getBoundingClientRect().top -
      groups[0].getBoundingClientRect().top;
    syncEquipmentIndex();
  }
  breadcrumbButtons.forEach(button => {
    button.addEventListener('click', () => {
      const requested = button.dataset.navFamily;
      openMenu(button.dataset.navMenu, button, requested === undefined ? undefined : Number(requested));
      opener = button;
      if (requested !== undefined) selectFamily(panel.querySelector('[data-family="' + requested + '"]'));
      if (button.hasAttribute('data-nav-group')) {
        const link = Array.from(panel.querySelectorAll('.tn-index [data-index]'))
          .find(item => item.textContent === button.dataset.navGroup);
        if (link) {
          jumpToEquipment(link);
          link.focus({preventScroll:true});
          return;
        }
      }
      (panel.querySelector('[data-family][aria-pressed="true"]') || panel.querySelector('a[href]'))?.focus({preventScroll:true});
    }, {signal});
  });
  function schedulePointerClose() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!panel.matches(':hover') && !panel.querySelector(':focus-visible')) closeAll();
    }, active === 'about' ? 300 : 140);
  }
  // 桌面端沿用点选逻辑。斜向右侧卡片移动时，略过短暂穿过的其他分类。
  if (!drawer) {
    let lastX, lastY, pending;
    const cancelSwitch = () => clearTimeout(pending);
    panel.addEventListener('pointermove', e => {
      lastX = e.clientX;
      lastY = e.clientY;
    }, {signal});
    panel.addEventListener('pointerleave', () => {
      lastX = lastY = undefined;
      cancelSwitch();
    }, {signal});
    panel.addEventListener('pointerover', e => {
      if (e.pointerType !== 'mouse' || !mouse.matches) return;
      const item = e.target.closest('[data-family],[data-index]');
      if (item && item.contains(e.relatedTarget)) return;
      cancelSwitch();
      if (!item || item.matches('[aria-pressed=true],[aria-current=location]')) return;
      const activate = () => {
        if (panel.inert || !panel.contains(item) || !item.matches(':hover')) return;
        if (item.hasAttribute('data-family')) selectFamily(item, {focus:false});
        else jumpToEquipment(item);
      };
      if (e.clientX > lastX && e.clientY !== lastY) pending = setTimeout(activate, 120);
      else activate();
    }, {signal});
    panel.addEventListener('pointerdown', cancelSwitch, {signal});
    panel.addEventListener('keydown', cancelSwitch, {signal});
    signal.addEventListener('abort', cancelSwitch, {once:true});
  }
  host.addEventListener('pointerover', e => {
    if (drawer || !mouse.matches || e.pointerType === 'touch' || e.target === scrim) return;
    clearTimeout(timer);
    const b=e.target.closest('[data-menu]');
    if (b) openMenu(b.dataset.menu,b);
    else if (e.target.closest('.tn-first,.tn-logo')) {
      if (active === 'about') schedulePointerClose();
      else closeAll();
    }
  });
  host.addEventListener('pointerout', e => {
    if (drawer || !mouse.matches || !active) return;
    if (!host.contains(e.relatedTarget) || e.relatedTarget === scrim) {
      schedulePointerClose();
    }
  });
  host.addEventListener('click', e => {
    const b=e.target.closest('button,a'); if(!b)return;
    if (b === account) {
      if (!signedIn) {
        if (!mobileView) closeAll();
        setSignedIn(true);
        if (mobileView) account.focus({preventScroll:true});
      } else if (accountFold) {
        mobileView.toggleFold(account);
      } else {
        showAccount(e.pointerType === 'mouse' && mouse.matches ? true : popover.hidden);
      }
    } else if (b.hasAttribute('data-sign-out')) {
      setSignedIn(false);
      account.focus({preventScroll:true});
    } else if (b === toggle) {
      showAccount(false);
      if(drawerOpen || active) closeAll();
      else { drawerOpen=true; opener=b; sync(); }
    } else if (b === scrim) closeAll(true);
    else if (b.matches('.tn-panel-close')) closeAll(true);
    else if (b.matches('.tn-dismiss') && drawer && drawerOpen) {
      const last=opener; active=''; sync(); last?.focus({preventScroll:true});
    } else if (b.matches('.tn-dismiss')) closeAll(true);
    else if (b.dataset.menu) {
      if(drawer && active===b.dataset.menu) {active='';sync();}
      else openMenu(b.dataset.menu,b);
    }
    else if (b.hasAttribute('data-family')) selectFamily(b);
    else if (b.hasAttribute('data-index')) {
      e.preventDefault();
      jumpToEquipment(b);
    }
    else if (b.matches('a[href]')) closeAll();
  });
  document.addEventListener('keydown',e => {
    if (e.key === 'Escape' && account.getAttribute('aria-expanded') === 'true') {
      e.preventDefault();
      showAccount(false);
      account.focus({preventScroll:true});
    } else if (e.key === 'Escape' && mobileView && active) {
      e.preventDefault();
      host.querySelector('.tn-dismiss').click();
    } else if (e.key === 'Escape' && (active || drawerOpen)) {e.preventDefault();closeAll(true);}
    else if (panel.contains(e.target) && e.target.hasAttribute('data-index') &&
      (['ArrowUp','ArrowDown','Home','End'].includes(e.key) || (mobileView && ['ArrowLeft','ArrowRight'].includes(e.key)))) {
      e.preventDefault();
      const count = catalog.groups.length;
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? count - 1 :
        (Number(e.target.dataset.index) + (['ArrowDown','ArrowRight'].includes(e.key) ? 1 : -1) + count) % count;
      const tab = panel.querySelector('[data-index="'+next+'"]');
      jumpToEquipment(tab);
      tab.focus({preventScroll:true});
    }
    else if (panel.contains(e.target) && e.target.hasAttribute('data-family') && ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(e.key)) {
      e.preventDefault();
      const count = categories[active].length;
      const step = ['ArrowDown','ArrowRight'].includes(e.key) ? 1 : -1;
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? count - 1 : (family + step + count) % count;
      selectFamily(panel.querySelector('[data-family="'+next+'"]'));
    }
    else if (e.key === 'ArrowDown' && host.contains(e.target) && e.target.dataset.menu) {
      e.preventDefault();openMenu(e.target.dataset.menu,e.target);
      (panel.querySelector('[data-family][aria-pressed="true"]') || panel.querySelector('.tn-text-card[href],.tn-entry'))?.focus();
    }
  },{signal});
  host.addEventListener('focusout',e=>{if(e.relatedTarget && !host.contains(e.relatedTarget))closeAll();});
  sync();
  const preview=new URLSearchParams(location.search).get('menu');
  if (!location.hash && ['products','solutions','partners','about'].includes(preview)) {
    drawerOpen = Boolean(drawer);
    const menu = host.querySelector(drawerOpen ? '.tn-drawer' : '.tn-desktop');
    if (mobileView && preview === 'about') {
      opener = toggle;
      sync();
      menu.querySelector('[data-about-toggle]').click();
    } else {
      const requestedFamily = new URLSearchParams(location.search).get('family');
      const initialFamily = requestedFamily === 'software' ? 1 : requestedFamily === 'equipment' ? 0 : undefined;
      openMenu(preview,menu.querySelector('[data-menu="'+preview+'"]'),initialFamily);
    }
  }
  signal.addEventListener('abort', () => clearTimeout(timer), {once:true});
}
