'use strict';
function mountFooterGroups(signal) {
  const groups = document.querySelectorAll('#site-footer .foot-group');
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
        const headerBottom = document.querySelector('.tn-bar').getBoundingClientRect().bottom;
        const offset = button.getBoundingClientRect().top - headerBottom;
        if (offset < 0) window.scrollBy(0, offset);
      }
    });
  });
}

function mountConsultDialog(main) {
  const dialog = main.querySelector('#consult-dialog');
  main.querySelectorAll('[aria-controls="consult-dialog"]').forEach(button => {
    button.addEventListener('click', () => dialog.showModal());
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

}

function deviceFolder() {
  const mobile = /mobile|android|iphone|ipod|phone|ipad/i.test(navigator.userAgent);
  return window.innerWidth >= 768 && !mobile ? 'PC' : '移动端';
}

if (new URLSearchParams(location.search).get('adaptive') === '1') {
  window.addEventListener('resize', () => {
    const next = deviceFolder();
    if (next !== '移动端') location.replace('../' + next + '/index.html' + location.search + location.hash);
  });
}
const signal = new AbortController().signal;
mountFooterGroups(signal);
mountConsultDialog(document.querySelector('main'), signal);
mountNavigation(document.getElementById('site-nav'), signal, mountDrawer);
mountFooter(document.getElementById('site-footer'), signal);

function mountImageViewer(main) {
  const dialog = main.querySelector('.image-viewer');
  const stage = dialog.querySelector('.viewer-stage');
  const image = stage.querySelector('img');
  const nav = dialog.querySelector('.viewer-navigation');
  let group = [];
  let index = 0;
  let touchStart;

  function show(next) {
    index = (next + group.length) % group.length;
    const trigger = group[index];
    const thumbnail = trigger.querySelector('img');
    image.src = thumbnail.currentSrc || thumbnail.src;
    image.alt = thumbnail.alt;
    dialog.querySelector('#viewer-title').textContent = trigger.dataset.imagePreview;
    nav.hidden = group.length < 2;
    nav.querySelector('span').textContent = (index + 1) + ' / ' + group.length;
  }

  main.querySelectorAll('[data-image-preview]').forEach(button => {
    button.addEventListener('click', () => {
      const container = button.closest('[data-preview-group]');
      group = container ? [...container.querySelectorAll('[data-image-preview]')] : [button];
      dialog.showModal();
      show(group.indexOf(button));
    });
  });
  nav.querySelector('.viewer-prev').addEventListener('click', () => show(index - 1));
  nav.querySelector('.viewer-next').addEventListener('click', () => show(index + 1));
  dialog.addEventListener('keydown', event => {
    if (group.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(index + (event.key === 'ArrowRight' ? 1 : -1));
  });
  stage.addEventListener('touchstart', event => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  stage.addEventListener('touchcancel', () => { touchStart = null; });
  stage.addEventListener('touchend', event => {
    if (!touchStart || group.length < 2) return;
    const dx = event.changedTouches[0].clientX - touchStart.clientX;
    const dy = event.changedTouches[0].clientY - touchStart.clientY;
    touchStart = null;
    if (Math.abs(dx) > 44 && Math.abs(dx) > 1.25 * Math.abs(dy)) {
      if (event.cancelable) event.preventDefault();
      show(index + (dx < 0 ? 1 : -1));
    }
  }, { passive: false });
  dialog.querySelector('.viewer-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target === stage) dialog.close();
  });
  dialog.addEventListener('close', () => {
    touchStart = null;
  });
}

mountImageViewer(document.querySelector('.platform-detail'));



function mountClientScenes(selector) {
  const list = selector.querySelector('[role="tablist"]');
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  function select(index) {
    if (tabs[index].getAttribute('aria-selected') === 'true') return;
    list.style.setProperty('--scene-index', index);
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', event => {
      const targets = {ArrowLeft:i-1, ArrowRight:i+1, Home:0, End:tabs.length-1};
      if (!(event.key in targets)) return;
      event.preventDefault();
      const next = (targets[event.key]+tabs.length)%tabs.length;
      select(next);
      tabs[next].focus({preventScroll:true});
    });
  });
}
mountClientScenes(document.querySelector('[data-client-scenes]'));

function mountCaseCarousel(gallery) {
  const track = gallery.querySelector('.case-slides');
  const slides = [...track.querySelectorAll('figure')];
  const controls = gallery.querySelector('.case-playback');
  const dots = [...controls.querySelectorAll('.case-dot')];
  const toggle = controls.querySelector('.case-toggle');
  const viewer = document.querySelector('.image-viewer');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = motion.matches;
  let visible = false;
  let progress;
  let active = -1;
  let touching = false;
  let scrolling = false;
  let settleTimer;

  function fitActiveSlide() {
    track.style.setProperty('--active-slide-height', slides[active].getBoundingClientRect().height + 'px');
  }
  const sizeObserver = gallery.matches('.advantage-carousel') ? new ResizeObserver(fitActiveSlide) : null;

  function syncPlayback() {
    const label = paused ? '播放轮播' : '暂停轮播';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    toggle.classList.toggle('is-paused', paused);
    if (paused || touching || scrolling || !visible || document.hidden || viewer.open) progress.pause();
    else progress.play();
  }

  function select(index) {
    active = index;
    if (sizeObserver) {
      sizeObserver.disconnect();
      sizeObserver.observe(slides[index]);
      fitActiveSlide();
    }
    if (progress) progress.cancel();
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === index);
      slide.inert = i !== index;
    });
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === index)));
    progress = dots[index].querySelector('i').animate(
      [{ width: '0%' }, { width: '115%' }],
      { duration: 3600, fill: 'both' }
    );
    progress.onfinish = () => moveTo((index + 1) % slides.length, index === slides.length - 1);
    syncPlayback();
  }

  function position(index) {
    return slides[index].offsetLeft - slides[0].offsetLeft;
  }

  function moveTo(index, instant = false) {
    select(index);
    track.scrollTo({left:position(index), behavior:instant || motion.matches ? 'instant' : 'smooth'});
  }

  function settle() {
    clearTimeout(settleTimer);
    if (touching) return;
    scrolling = false;
    const nearest = slides.reduce((best, slide, i) =>
      Math.abs(position(i) - track.scrollLeft) < Math.abs(position(best) - track.scrollLeft) ? i : best, 0);
    if (nearest !== active) select(nearest);
    else syncPlayback();
  }

  track.addEventListener('scroll', () => {
    scrolling = true;
    syncPlayback();
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle, 160);
  }, {passive:true});
  track.addEventListener('scrollend', settle);
  track.addEventListener('touchstart', () => {
    touching = true;
    syncPlayback();
  }, {passive:true});
  function release(event) {
    touching = event.touches.length > 0;
    if (!touching && scrolling) {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 160);
    }
    syncPlayback();
  }
  track.addEventListener('touchend', release, {passive:true});
  track.addEventListener('touchcancel', release, {passive:true});

  let trackWidth = track.clientWidth;
  new ResizeObserver(() => {
    if (track.clientWidth === trackWidth) return;
    trackWidth = track.clientWidth;
    track.scrollTo({left:position(active), behavior:'instant'});
  }).observe(track);

  dots.forEach((dot, index) => dot.addEventListener('click', () => moveTo(index)));
  toggle.addEventListener('click', () => {
    paused = !paused;
    syncPlayback();
  });
  motion.addEventListener('change', () => {
    paused = motion.matches;
    syncPlayback();
  });
  controls.hidden = false;
  select(0);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(gallery);
  new MutationObserver(syncPlayback).observe(viewer, { attributes: true, attributeFilter: ['open'] });
  document.addEventListener('visibilitychange', syncPlayback);
}

document.querySelectorAll('.value-carousel').forEach(mountCaseCarousel);
