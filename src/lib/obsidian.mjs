// Petit traducteur entre la syntaxe Obsidian et le Markdown classique.
//
//   ![[photo.jpg]]            -> image (l'image doit être dans le même dossier que la note)
//   ![[photo.jpg|Légende]]    -> image avec texte alternatif
//   [[Autre note]]            -> simple texte "Autre note"
//   [[Autre note|Texte]]      -> simple texte "Texte"

const WIKI = /(!?)\[\[([^\]|]+?)(?:\|([^\]]*))?\]\]/g;
const IMAGE_EXT = /\.(jpe?g|png|webp|gif|avif|svg)$/i;

/** Transforme "photo.jpg", "[[photo.jpg]]" ou "![[photo.jpg]]" en "./photo.jpg". */
export function cleanImagePath(value) {
  if (typeof value !== 'string') return value;
  const name = value.trim().replace(/^!?\[\[/, '').replace(/\]\]$/, '').split('|')[0].trim();
  if (/^(\.{1,2}\/|\/|https?:)/.test(name)) return name;
  return './' + name;
}

function walk(node, fn) {
  if (!node.children) return;
  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];
    if (child.type === 'text') {
      const replacement = fn(child);
      if (replacement) {
        node.children.splice(i, 1, ...replacement);
        i += replacement.length - 1;
      }
    } else {
      walk(child, fn);
    }
  }
}

export function obsidianEmbeds() {
  return (tree) => {
    walk(tree, (textNode) => {
      const text = textNode.value;
      if (!text.includes('[[')) return null;
      const out = [];
      let last = 0;
      for (const m of text.matchAll(WIKI)) {
        const [full, bang, target, alias] = m;
        if (m.index > last) out.push({ type: 'text', value: text.slice(last, m.index) });
        if (bang && IMAGE_EXT.test(target.trim())) {
          out.push({ type: 'image', url: encodeURI(cleanImagePath(target)), alt: alias?.trim() ?? '' });
        } else {
          out.push({ type: 'text', value: (alias ?? target).trim() });
        }
        last = m.index + full.length;
      }
      if (out.length === 0) return null;
      if (last < text.length) out.push({ type: 'text', value: text.slice(last) });
      return out;
    });
  };
}
