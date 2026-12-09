(() => {
  const track = document.getElementById('related-product-track');
  const previous = document.querySelector('.related-product-prev');
  const next = document.querySelector('.related-product-next');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function move(direction) {
    const cards = track.children;
    if (cards.length < 2) return;
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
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
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  });
  track.addEventListener('scroll', updateButtons, {passive:true});
  new ResizeObserver(updateButtons).observe(track);
  updateButtons();
})();
