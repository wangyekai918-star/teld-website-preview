(() => {
  const diagram = document.querySelector('.diagram');
  const dialog = document.querySelector('.residential dialog');
  if (diagram && dialog) {
    diagram.addEventListener('click', () => dialog.showModal());
    dialog.querySelector('.close-diagram').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  }

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function mountCarousel(track, previous, next, initialIndex = 0) {
    const cards = [...track.children];
    function offset(card) {
      const start = card.offsetLeft - cards[0].offsetLeft;
      if (getComputedStyle(card).scrollSnapAlign !== 'center') return start;
      const inset = parseFloat(getComputedStyle(track).paddingLeft);
      return Math.min(track.scrollWidth - track.clientWidth, Math.max(0, start + inset - (track.clientWidth - card.offsetWidth) / 2));
    }
    function move(direction) {
      const points = cards.map(offset);
      const target = direction > 0 ? points.find(x => x > track.scrollLeft + 1)
        : points.reverse().find(x => x < track.scrollLeft - 1);
      if (target !== undefined) track.scrollTo({left:target, behavior:reducedMotion.matches ? 'instant' : 'smooth'});
    }
    function updateButtons() {
      const canScroll = track.scrollWidth > track.clientWidth + 1;
      if (previous.parentElement.classList.contains('product-controls')) {
        previous.parentElement.hidden = !canScroll;
        track.tabIndex = canScroll ? 0 : -1;
      }
      previous.disabled = track.scrollLeft <= 1;
      next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 1;
    }

    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    track.addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    });
    track.addEventListener('scroll', updateButtons, {passive:true});
    new ResizeObserver(updateButtons).observe(track);
    if (initialIndex) {
      // 设备样式和页面导航完成首次布局后再定位，避免以未排版的卡片宽度计算偏移。
      requestAnimationFrame(() => {
        track.scrollTo({left:offset(cards[initialIndex]), behavior:'instant'});
        updateButtons();
      });
    }
    updateButtons();
  }

  const products = document.querySelector('.products');
  const cases = document.querySelector('.case-track');
  mountCarousel(products, document.querySelector('.product-prev'), document.querySelector('.product-next'));
  // 四张案例时先展现中间两张，三张时从首张开始。
  mountCarousel(cases, document.querySelector('.case-prev'), document.querySelector('.case-next'), cases.children.length === 4 ? 1 : 0);
})();
