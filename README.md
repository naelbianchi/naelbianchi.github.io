# Portfolio

Le site est en ligne ici : **https://naelbianchi.github.io**

Le principe : tu écris tes projets dans Obsidian, tu cliques sur "envoyer", et une à deux minutes plus tard le site est à jour. Obsidian sert juste à écrire, le site a son propre design.

---

## 1. Ce qu'il y a dans ce dossier

| Dossier ou fichier | À quoi il sert | Tu y touches ? |
| --- | --- | --- |
| `projets/` | Un sous-dossier par projet : la note + ses images | Oui, c'est ton contenu |
| `a-propos.md` | Le texte de la page À propos | Oui |
| `modeles/Modele projet.md` | Le modèle de note à copier pour un nouveau projet | Si tu veux |
| `src/config.ts` | Ton nom, ton métier, ton email, le menu | Oui, de temps en temps |
| `src/styles/global.css` | Couleurs, polices, tailles, nombre de colonnes | Pour changer le design |
| `src/` (le reste) | La mécanique du site | Non, pas besoin |

---

## 2. Installation (une seule fois, sur ton ordinateur)

### a. Installer Git et récupérer le dossier

1. Installe **Git** : https://git-scm.com/downloads (garde les options par défaut).
2. Installe **GitHub Desktop** : https://desktop.github.com et connecte-toi avec ton compte GitHub.
3. Dans GitHub Desktop : *File → Clone repository*, choisis `naelbianchi.github.io`, et comme emplacement (*Local path*) **le dossier de ton coffre Obsidian**.
4. Une fois cloné, renomme le dossier `naelbianchi.github.io` en **`Portfolio`** dans ton explorateur de fichiers. (Dans GitHub Desktop, s'il le demande, indique le nouvel emplacement.)

Tu dois maintenant voir un dossier `Portfolio` dans Obsidian, avec `projets`, `a-propos.md`, etc.

### b. Régler Obsidian

1. *Paramètres → Fichiers et liens → Emplacement par défaut des nouvelles pièces jointes* : choisis **"Même dossier que le fichier actuel"**. Comme ça, quand tu colles une image dans une note de projet, elle atterrit à côté de la note et le site la trouve.
2. *Paramètres → Plugins principaux → Modèles* : active-le et mets `Portfolio/modeles` comme dossier des modèles.

### c. Installer le plugin Obsidian Git

1. *Paramètres → Plugins communautaires → Parcourir*, cherche **Git** (par Vinzent), installe et active.
2. Dans les réglages du plugin, tout en bas (*Advanced*), mets **Custom base path (Git repository path)** sur `Portfolio`.
3. Redémarre Obsidian.

La première fois que tu publies, une fenêtre de connexion GitHub peut s'ouvrir dans ton navigateur : accepte, c'est normal.

---

## 3. Ajouter un projet

1. Dans `Portfolio/projets/`, crée un dossier au nom du projet, par exemple `Villa Roche`.
2. Dedans, crée une note **avec le même nom** (`Villa Roche.md`) et insère le modèle (palette de commandes → *Modèles : insérer un modèle*).
3. Remplis les champs du haut :

| Champ | Exemple | Remarque |
| --- | --- | --- |
| `titre` | Villa Roche | Obligatoire |
| `annee` | 2025 | |
| `lieu` | Bordeaux | |
| `type` | Maison individuelle | |
| `description` | Une phrase de résumé | Utilisée par Google |
| `couverture` | `[[facade.jpg]]` | L'image de la vignette sur l'accueil |
| `ordre` | 1 | Facultatif : 1 = en premier. Sinon tri par année |
| `brouillon` | true / false | `true` = le projet n'apparaît pas sur le site |

4. Écris ton texte et colle tes images normalement (`![[photo.jpg]]`). Elles doivent être dans le dossier du projet.
5. Quand c'est prêt, passe `brouillon` à `false`.

L'adresse de la page vient du nom de la note : `Villa Roche.md` donne `/projets/villa-roche`.

Les liens vers d'autres notes (`[[Une note]]`) s'affichent comme du simple texte sur le site.

---

## 4. Publier

Dans Obsidian, ouvre la palette de commandes (`Ctrl + P` ou `Cmd + P`) et lance **"Git: Commit all changes and push"**.

C'est tout. Le site se met à jour tout seul en une ou deux minutes. Tu peux suivre l'avancement dans l'onglet *Actions* du dépôt sur GitHub (un rond vert = c'est en ligne, une croix rouge = il y a un souci, souvent un champ mal rempli ou une image introuvable).

Si tu préfères, GitHub Desktop fait la même chose : bouton *Commit to main*, puis *Push origin*.

### À savoir avec pCloud

Ton coffre est synchronisé par pCloud, donc le dossier `Portfolio` aussi, et ça marche pour écrire depuis le téléphone. Par contre, **publie toujours depuis le même ordinateur**. Git n'aime pas trop être synchronisé entre plusieurs machines à la fois. Si un jour la publication bloque, dis-le moi et on regardera.

---

## 5. Modifier le site

- **Ton nom, ton email, le menu** : `src/config.ts`
- **Couleurs, polices, espacements, nombre de colonnes de la grille, format des vignettes** : `src/styles/global.css`, tout en haut, dans le bloc `:root`
- **Ajouter un champ au modèle de projet** (par exemple "surface") : l'ajouter dans `modeles/Modele projet.md`, dans `src/content.config.ts`, puis l'afficher dans `src/pages/projets/[slug].astro`

### Pour les curieux (ou pour celui qui reprendra le code)

Site [Astro](https://astro.build), hébergé sur GitHub Pages, déployé par `.github/workflows/deploy.yml`.

```
npm install
npm run dev      # aperçu sur http://localhost:4321
npm run build    # génère le site dans dist/
```

- `src/content.config.ts` : schéma des notes (collections `projets` et `pages`)
- `src/lib/obsidian.mjs` : convertit `![[image.jpg]]` et `[[lien]]` d'Obsidian en Markdown classique
- `src/pages/` : une page = un fichier (`index.astro`, `a-propos.astro`, `projets/[slug].astro`)
- `src/components/` : en-tête, pied de page, vignette projet
