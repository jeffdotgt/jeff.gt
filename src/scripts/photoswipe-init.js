import PhotoSwipeLightbox from 'photoswipe/lightbox';

let lightbox;

export function initPhotoSwipe() {

    if (lightbox) {
        lightbox.destroy();
        lightbox = null;
    }

    lightbox = new PhotoSwipeLightbox({
        gallery: '#my-gallery',
        children: 'a',
        pswpModule: () => import('photoswipe')
    });

    lightbox.init();

}