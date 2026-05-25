// Example astro.config.mjs — Sequoia Moonlight for Starlight
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'My Docs',
      customCss: ['./src/styles/sequoia-moonlight-dark.css'],
      expressiveCode: {
        themes: [
          './src/themes/sequoia-moonlight-dark.json',
          './src/themes/sequoia-moonlight-light.json',
        ],
      },
    }),
  ],
});
