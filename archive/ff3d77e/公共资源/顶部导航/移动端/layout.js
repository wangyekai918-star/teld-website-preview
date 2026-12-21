window.siteHeader = `<header id="site-nav" aria-label="网站导航">
  <div class="tn-bar">
    <div class="tn-bar-inner">
      <a class="tn-logo" href="@root/index.html" aria-label="特来电首页">
        <img class="tn-color-logo" src="@assets/teld-logo-transparent.webp" alt="特来电">
      </a>
      <a class="tn-lang" hidden href="https://www.teld.com/" hreflang="en" aria-label="English" lang="en"><svg xmlns="http://www.w3.org/2000/svg" color="#12151a" viewBox="0 0 24 24" class="nav-icon" aria-hidden="true" focusable="false"><path fill="currentColor" d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2m6.93 6h-2.95a15.7 15.7 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.92 8M12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96M4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A8 8 0 0 1 5.08 16m2.95-8H5.08a8 8 0 0 1 4.33-3.56A15.7 15.7 0 0 0 8.03 8M12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96M14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2m.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56M16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2z"/></svg>EN</a>
      <h2 class="tn-mobile-heading" hidden>
        <button type="button" class="tn-dismiss" aria-label="返回主导航">
          <svg xmlns="http://www.w3.org/2000/svg" color="#12151a" viewBox="0 0 24 24" fill="none" class="nav-icon" aria-hidden="true" focusable="false"><path d="m15 4-8 8 8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span></span>
        </button>
      </h2>
      <div class="tn-tools">
        <a class="tn-phone-zone" aria-disabled="true"><span>手机专区</span></a>
        <button class="tn-toggle" type="button" aria-label="打开导航" aria-expanded="false" aria-controls="tn-drawer">
          <span class="tn-burger" aria-hidden="true"><i></i><i></i><i></i></span>
        </button>
      </div>
    </div>
  </div>
  <div id="tn-drawer" class="tn-drawer" hidden inert>
    <div class="tn-menu-root">
      <nav class="tn-menu-scroll" data-nav-items aria-label="移动主导航">
        <div class="tn-account-fold tn-menu-fold" id="tn-account-options" inert>
          <div class="tn-about-links" data-account-items role="group" aria-label="账号操作"></div>
        </div>
      </nav>
      <button type="button" class="tn-login-pill" data-account>登录</button>
    </div>
    <section id="tn-panel" class="tn-panel" hidden inert></section>
  </div>
</header>`;
