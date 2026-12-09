(() => {
  const track = document.getElementById('history-track');
  const previous = document.querySelector('.history-prev');
  const next = document.querySelector('.history-next');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // 暂用现有四个年份重复一轮，待补充正式历程后移除。
  track.append(...Array.from(track.children, card => card.cloneNode(true)));

  function move(direction) {
    const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
    const index = Math.round(track.scrollLeft / step);
    track.scrollTo({left:(index + direction) * step, behavior:reducedMotion.matches ? 'instant' : 'smooth'});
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
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  track.addEventListener('scroll', updateButtons, {passive:true});
  new ResizeObserver(updateButtons).observe(track);
  updateButtons();
})();
