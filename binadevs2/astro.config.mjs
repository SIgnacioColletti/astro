import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',       // SSG - genera HTML puro
  trailingSlash: 'never', // binadevs.com/en no binadevs.com/en/
  build: {
    assets: '_assets',    // carpeta de assets dentro de /dist
  },
});
