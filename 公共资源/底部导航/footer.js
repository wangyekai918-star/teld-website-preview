function mountFooter(footer, signal) {
  const wechat = footer.querySelector('.foot-wechat');
  const wechatButton = wechat.querySelector('button');
  const qr = footer.querySelector('#foot-qr');
  footer.querySelector('[data-foot-year]').textContent = new Date().getFullYear();

  function showQr(open) {
    qr.hidden = !open;
    wechatButton.setAttribute('aria-expanded', String(open));
  }
  wechat.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') showQr(true);
  });
  wechat.addEventListener('pointerleave', () => showQr(false));
  wechatButton.addEventListener('click', event => showQr(event.detail ? true : qr.hidden));
  wechat.addEventListener('focusout', event => {
    if (!wechat.contains(event.relatedTarget)) showQr(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !qr.hidden) showQr(false);
  }, {signal});
}

function mountFooterGroups(footer, signal) {
  const groups = footer.querySelectorAll('.foot-group');
  groups.forEach(group => {
    const button = group.querySelector('h2 button');
    button.addEventListener('click', () => {
      const open = !group.classList.contains('is-open');
      groups.forEach(item => {
        const expanded = item === group && open;
        item.classList.toggle('is-open', expanded);
        item.querySelector('.foot-fold').inert = !expanded;
        item.querySelector('h2 button').setAttribute('aria-expanded', String(expanded));
      });
      if (open) {
        const headerBottom = document.querySelector('.tn-bar')?.getBoundingClientRect().bottom || 0;
        const offset = button.getBoundingClientRect().top - headerBottom;
        if (offset < 0) window.scrollBy(0, offset);
      }
    });
  });
}
