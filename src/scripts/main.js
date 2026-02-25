import { initSwiper } from './swiper-init.js';
import { initPhotoSwipe } from './photoswipe-init.js';
import { initButton } from './button-init.js';

export function initAll() {
  if (typeof window === 'undefined') return; // no hacer nada en servidor

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/service-worker.js');
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSwiper();
    initPhotoSwipe();
    initButton();
  });

  document.addEventListener('astro:after-swap', () => {
    initSwiper();
    initPhotoSwipe();
    initButton();
  });
}