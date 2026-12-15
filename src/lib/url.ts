// Construit un lien qui marche même si le site est dans un sous-dossier.
// Exemple : url('a-propos') -> "/a-propos" ou "/portfolio/a-propos"
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

// "Maison du Lac" -> "maison-du-lac"
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
