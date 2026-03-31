// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://carpoolcalculator.the404.page',
  trailingSlash: 'never',

  build: {
    assets: '_astro'
  }
});
