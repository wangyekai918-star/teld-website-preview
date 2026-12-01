'use strict';
function mountHome(preview, slidesPerView, signal, gallerySpacing = 42) {
  function playHero(container) {
    container.querySelectorAll('video').forEach(video => {
      if (video.closest('.swiper-slide').classList.contains('swiper-slide-active')) {
        video.muted = true;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }

  const hero = preview.querySelector('.swiper-container-videos');
  const gallery = preview.querySelector('.swiper-container-3');
  const carousels = [
    new Swiper(hero, {
      autoplay: { delay: 10000, disableOnInteraction: false },
      pagination: { el: hero.querySelector('.swiper-pagination'), clickable: true },
      on: {
        init: () => playHero(hero),
        slideChangeTransitionEnd: () => playHero(hero)
      }
    }),
    new Swiper(gallery, {
      slidesPerView,
      spaceBetween: gallerySpacing,
      navigation: {
        prevEl: gallery.querySelector('.swiper-button-prev'),
        nextEl: gallery.querySelector('.swiper-button-next')
      },
      pagination: { el: gallery.querySelector('.swiper-pagination'), clickable: true }
    })
  ];

  preview.addEventListener('click', event => {
    const play = event.target.closest('.icon-play-wrap, .icon-play-wrap-corp');
    if (play) {
      const section = play.closest('.swiper-slide');
      const video = section.querySelector('video');
      if (!video) return;
      video.controls = true;
      video.play().then(() => {
        const covers = section.querySelectorAll('.img-poster,.img-poster-corp,.icon-play-wrap,.icon-play-wrap-corp,.bg-info,.mask-poster-pc,.content-wrap');
        covers.forEach(el => { el.hidden = true; });
        video.addEventListener('ended', () => covers.forEach(el => { el.hidden = false; }), {once:true});
        if (play.matches('.icon-play-wrap')) video.requestFullscreen?.().catch(() => {});
      }).catch(() => {});
    }
  }, {signal});
  signal.addEventListener('abort', () => {
    preview.querySelectorAll('video').forEach(video => video.pause());
    carousels.forEach(carousel => carousel.destroy());
  }, {once:true});
}



function mountPage(signal) {
  const main = document.querySelector('.home-preview');
  const rotate = () => {
    const horizontal = screen.width >= screen.height;
    main.querySelectorAll('.content-wrap,.icon-play-wrap,.swiper-slide-corp,.corp-button-line')
      .forEach(el => el.classList.toggle('is-horizontal', horizontal));
  };
  rotate();
  window.addEventListener('resize', rotate, {signal});
  mountHome(main, 1.14, signal, 12);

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
mountPage(signal);
