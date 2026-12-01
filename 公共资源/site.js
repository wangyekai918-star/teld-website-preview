// 在页面中引入本脚本，再按需放置 <teld-header> 和 <teld-footer>。
(() => {
  // 在线分享的链接可能直接指向 PC 目录，首次打开时也要校准设备版本。
  const mobileScreen = matchMedia('(max-width: 767px)').matches;
  const mobileAgent = /mobile|android|iphone|ipod|phone|ipad/i.test(navigator.userAgent);
  if (document.documentElement.dataset.device === 'PC' && /^https?:$/.test(location.protocol) &&
      (mobileScreen || mobileAgent)) {
    const target = new URL('../移动端/index.html', location.href);
    target.search = location.search;
    target.searchParams.set('adaptive', '1');
    target.hash = location.hash;
    location.replace(target);
    return;
  }
  if (customElements.get('teld-header')) return;
  const entry = new URL(document.currentScript.src);
  const assets = new URL('./', entry);
  const siteRoot = new URL('../', assets);
  const device = document.documentElement.dataset.device ||
    (window.innerWidth < 768 || /mobile|android|iphone|ipad/i.test(navigator.userAgent) ? '移动端' : 'PC');
  const mobile = device === '移动端';
  const files = new Map();

  function load(path) {
    if (!files.has(path)) {
      const url = new URL(path, assets);
      url.search = entry.search;
      const css = path.endsWith('.css');
      const element = document.createElement(css ? 'link' : 'script');
      const ready = new Promise((resolve, reject) => {
        element.onload = resolve;
        element.onerror = () => {
          files.delete(path);
          element.remove();
          reject(new Error('无法加载 ' + url.pathname));
        };
      });
      files.set(path, ready);
      if (css) {
        element.rel = 'stylesheet';
        element.href = url;
        document.head.insertBefore(element, document.querySelector('link[href^="assets/css/page.css"]'));
      } else {
        element.src = url;
        document.head.append(element);
      }
    }
    return files.get(path);
  }

  function layout(markup, component) {
    const template = document.createElement('template');
    template.innerHTML = markup;
    const base = new URL(component + '/', assets);
    for (const element of template.content.querySelectorAll('[src], [href]')) {
      for (const attr of ['src', 'href']) {
        const value = element.getAttribute(attr);
        if (value?.startsWith('@root/')) element.setAttribute(attr, new URL(value.slice(6), siteRoot));
        if (value?.startsWith('@assets/')) element.setAttribute(attr, new URL(value.slice(8), base));
      }
    }
    return template.content;
  }

  class SiteComponent extends HTMLElement {
    connectedCallback() {
      this.style.display = 'contents';
      this.controller = new AbortController();
      this.render(this.controller.signal).catch(error => console.error(error));
    }
    disconnectedCallback() {
      this.controller.abort();
      this.replaceChildren();
    }
  }

  class SiteHeader extends SiteComponent {
    async render(signal) {
      const folder = '顶部导航/';
      const paths = ['catalog.js', 'navigation.js', device + '/layout.js', device + '/navigation.css'];
      if (mobile) paths.push('drawer.js');
      await Promise.all(paths.map(path => load(folder + path)));
      if (signal.aborted) return;
      this.replaceChildren(layout(window.siteHeader, '顶部导航'));
      const header = this.querySelector('header');
      header.dataset.siteRoot = siteRoot.href;
      header.dataset.assets = new URL(folder, assets).href;
      if (!mobile && document.querySelector('main.home-preview')) header.setAttribute('data-source-home', '');
      const homeLink = document.querySelector('main [data-site-home]');
      if (homeLink) homeLink.href = new URL('index.html', siteRoot);
      for (const button of document.querySelectorAll('.platform-breadcrumb [data-nav-menu]')) button.disabled = false;
      mountNavigation(header, signal, mobile ? mountDrawer : undefined);
    }
  }

  class SiteFooter extends SiteComponent {
    async render(signal) {
      const folder = '底部导航/';
      await Promise.all(['footer.js', device + '/layout.js', device + '/footer.css'].map(path => load(folder + path)));
      if (signal.aborted) return;
      this.replaceChildren(layout(window.siteFooter, '底部导航'));
      const footer = this.querySelector('footer');
      footer.inert = document.documentElement.classList.contains('mobile-menu-open');
      mountFooter(footer, signal);
      if (mobile) mountFooterGroups(footer, signal);
    }
  }

  load('字体/fonts.css').catch(error => console.error(error));
  customElements.define('teld-header', SiteHeader);
  customElements.define('teld-footer', SiteFooter);
})();
