'use strict';
function mountScenes(section, signal) {
  const track = section.querySelector('.scene-track');
  const slideCount = track.querySelectorAll('figure').length;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const carousel = new window.Swiper(track, {
    loop: true,
    loopedSlides: slideCount,
    initialSlide: 0,
    slidesPerView: 1,
    spaceBetween: 45,
    // Swiper 4 的断点按最大屏幕宽度生效。
    breakpoints: { 767: { spaceBetween: 12 }, 1199: { spaceBetween: 24 } },
    slideToClickedSlide:true, grabCursor:true, a11y:false, speed:reduced.matches ? 0 : 350
  });
  track.querySelectorAll('.swiper-slide-duplicate').forEach(slide => slide.setAttribute('aria-hidden','true'));
  section.querySelector('[data-previous]').addEventListener('click', () => carousel.slidePrev(), {signal});
  section.querySelector('[data-next]').addEventListener('click', () => carousel.slideNext(), {signal});
  section.addEventListener('keydown', event => {
    switch (event.key) {
      case 'ArrowLeft': carousel.slidePrev(); break;
      case 'ArrowRight': carousel.slideNext(); break;
      case 'Home': carousel.slideToLoop(0); break;
      case 'End': carousel.slideToLoop(slideCount-1); break;
      default: return;
    }
    event.preventDefault();
  }, {signal});
  reduced.addEventListener('change', () => { carousel.params.speed = reduced.matches ? 0 : 350; }, {signal});
  signal.addEventListener('abort', () => carousel.destroy(), {once:true});
}

function deviceFolder() {
  const mobile = /mobile|android|iphone|ipod|phone|ipad/i.test(navigator.userAgent);
  return window.innerWidth >= 768 && !mobile ? 'PC' : '移动端';
}

if (new URLSearchParams(location.search).get('adaptive') === '1') {
  window.addEventListener('resize', () => {
    const next = deviceFolder();
    if (next !== 'PC') location.replace('../' + next + '/index.html' + location.search + location.hash);
  });
}
const signal = new AbortController().signal;
mountScenes(document.getElementById('applications'), signal);

function mountComparison(section) {
  const scroll = section.querySelector('.hw-spec-scroll');
  const pages = section.querySelector('.hw-pages');
  const columns = Array.from(scroll.querySelectorAll('thead th')).slice(1);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const offsets = [];
  const buttons = columns.map((th, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', '查看' + th.querySelector('.hw-variant-name, .hw-model').textContent);
    button.addEventListener('click', () => {
      scroll.scrollTo({left: offsets[i], behavior: reduced.matches ? 'instant' : 'smooth'});
    });
    pages.append(button);
    return button;
  });
  function select() {
    const distance = x => Math.abs(x - scroll.scrollLeft);
    const closest = offsets.reduce((best, x, i) => distance(x) < distance(offsets[best]) ? i : best, 0);
    buttons.forEach((button, i) => button.setAttribute('aria-current', String(i === closest)));
  }
  function layout() {
    const end = scroll.scrollWidth - scroll.clientWidth;
    offsets.length = 0;
    columns.forEach((th, i) => {
      const x = th.offsetLeft - columns[0].offsetLeft;
      buttons[i].hidden = x > end + 2;
      if (!buttons[i].hidden) offsets.push(Math.min(end, x));
    });
    pages.hidden = end < 2;
    scroll.tabIndex = pages.hidden ? -1 : 0;
    select();
  }
  scroll.addEventListener('scroll', select, {passive: true});
  const observer = new ResizeObserver(layout);
  observer.observe(scroll);
  observer.observe(scroll.querySelector('table'));
  layout();
}
mountComparison(document.querySelector('.hw-comparison'));
