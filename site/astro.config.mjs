// @ts-check
import { defineConfig } from 'astro/config';

// Repo `rgaguiar.github.io` serves from the root, so no `base` is needed.
export default defineConfig({
  site: 'https://rgaguiar.github.io',
  redirects: { '/materiais': '/ensino' },
});
