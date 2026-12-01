(() => {
  const track = document.querySelector('.fr-editions');
  const recommended = track.querySelector('.fr-pick').closest('.fr-edition');
  const narrow = matchMedia('(max-width:899px)');

  // Wait for the mobile grid to take its final width before selecting a plan.
  const layout = new ResizeObserver(() => {
    if (!narrow.matches || track.scrollWidth <= track.clientWidth) return;
    const card = recommended.getBoundingClientRect();
    const viewport = track.getBoundingClientRect();
    track.scrollLeft += card.left + card.width / 2 - viewport.left - viewport.width / 2;
    layout.disconnect();
  });

  function watchLayout() {
    layout.disconnect();
    if (narrow.matches) {
      layout.observe(track);
      layout.observe(recommended);
    }
  }

  watchLayout();
  narrow.addEventListener('change', watchLayout);
})();
