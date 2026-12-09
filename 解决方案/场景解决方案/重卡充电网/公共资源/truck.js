(() => {
  const diagram = document.querySelector('.diagram');
  const dialog = document.querySelector('.truck dialog');
  diagram.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
  });
  dialog.querySelector('.close-diagram').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function mountCarousel(track, previous, next, initialIndex = 0) {
    const cards = [...track.children];
    const stride = () => cards[1].offsetLeft - cards[0].offsetLeft;

    function move(direction) {
      const step = stride();
      const current = Math.round(track.scrollLeft / step);
      track.scrollTo({left:(current + direction) * step, behavior:reducedMotion.matches ? 'instant' : 'smooth'});
    }
    function updateButtons() {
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
    if (initialIndex) track.scrollLeft = initialIndex * stride();
    updateButtons();
  }

  const products = document.querySelector('.products');
  // 暂用同款产品补齐第二组，待正式产品清单到位后移除此行。
  products.append(...Array.from(products.children, card => card.cloneNode(true)));
  mountCarousel(products, document.querySelector('.product-prev'), document.querySelector('.product-next'));
  mountCarousel(document.querySelector('.case-track'), document.querySelector('.case-prev'), document.querySelector('.case-next'), 1);
})();
