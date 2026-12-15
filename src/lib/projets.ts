import { getCollection } from 'astro:content';

// Liste des projets publiés (sans les brouillons), triés :
// d'abord par "ordre" s'il est rempli, puis du plus récent au plus ancien.
export async function getProjets() {
  const projets = await getCollection('projets', (p) => !p.data.brouillon);
  return projets.sort((a, b) => {
    const ordre = (a.data.ordre ?? 999) - (b.data.ordre ?? 999);
    if (ordre !== 0) return ordre;
    return (b.data.annee ?? '').localeCompare(a.data.annee ?? '');
  });
}
