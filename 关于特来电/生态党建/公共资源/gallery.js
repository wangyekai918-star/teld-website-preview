(() => {
  const track = document.getElementById('story-track');
  const template = document.getElementById('story-template');
  const [prev, next] = document.querySelectorAll('.story-controls button');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const behavior = () => motion.matches ? 'instant' : 'smooth';

  function updateControls() {
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollWidth - track.clientWidth - track.scrollLeft <= 1;
  }

  function updateReading(copy) {
    const remaining = copy.scrollHeight - copy.clientHeight - Math.max(0, copy.scrollTop);
    // 保留提示行的高度，避免滚到底时卡片和切换箭头跳动。
    copy.nextElementSibling.style.visibility = remaining > 1 ? 'visible' : 'hidden';
  }

  const observer = new ResizeObserver(entries => {
    for (const { target } of entries) {
      if (target === track) updateControls();
      else updateReading(target);
    }
  });

  partyStories.forEach(({ title, photo, paragraphs }, index) => {
    const card = template.content.firstElementChild.cloneNode(true);
    const heading = card.querySelector('h3');
    const image = card.querySelector('img');
    const copy = card.querySelector('.story-copy');
    heading.id = 'story-title-' + index;
    heading.textContent = title;
    image.src = '../公共资源/图片/' + photo;
    image.alt = title.split('：')[1];
    copy.setAttribute('aria-labelledby', heading.id);
    for (const text of paragraphs) {
      const p = document.createElement('p');
      p.textContent = text;
      copy.append(p);
    }
    copy.addEventListener('scroll', () => updateReading(copy), { passive: true });
    track.append(card);
    observer.observe(copy);
  });

  function step(direction) {
    const distance = track.children[1].offsetLeft - track.children[0].offsetLeft;
    track.scrollBy({ left: direction * distance, behavior: behavior() });
  }
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  track.addEventListener('scroll', updateControls, { passive: true });
  observer.observe(track);
})();
