// Configuration technique d'Astro.
// Normalement tu n'as pas besoin d'y toucher : les réglages du site
// (nom, email, couleurs...) sont dans src/config.ts et src/styles/global.css.
import { defineConfig } from 'astro/config';
import { obsidianEmbeds } from './src/lib/obsidian.mjs';

// Sur GitHub, l'adresse du site est calculée automatiquement :
// - dépôt "pseudo.github.io" -> https://pseudo.github.io/
// - autre nom de dépôt       -> https://pseudo.github.io/nom-du-depot/
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserSite = !repo || repo.endsWith('.github.io');

export default defineConfig({
  site: owner ? `https://${owner}.github.io` : undefined,
  base: isUserSite ? '/' : `/${repo}`,
  markdown: {
    remarkPlugins: [obsidianEmbeds],
  },
});
