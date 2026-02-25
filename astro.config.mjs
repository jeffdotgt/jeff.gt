// @ts-check
import { defineConfig } from 'astro/config';
import purgecss from 'astro-purgecss';
import netlify from '@astrojs/netlify';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    devToolbar: {
        enabled: false,
    },
    site: 'https://jeff.gt',
    base: '/',
    adapter: netlify(),
    integrations: [ sitemap(), purgecss({
        fontFace: true,
        variables: true,
        safelist: [
            /^swiper/,
        ],
    }) ]
});