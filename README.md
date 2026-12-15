# Portfolio

Le site est en ligne ici : **https://naelbianchi.github.io**

Il est fait avec [Quartz](https://quartz.jzhao.xyz), qui transforme des notes Obsidian en site internet. Le site reprend la structure de tes dossiers : un dossier dans Obsidian devient une rubrique sur le site, une note devient une page, et les liens `[[...]]` et images `![[...]]` marchent tels quels.

---

## 1. Ce qu'il y a dans ce dossier

| Dossier ou fichier | À quoi il sert | Tu y touches ? |
| --- | --- | --- |
| `content/` | **Tout ce qui est publié** : tes notes, tes dossiers, tes images | Oui, c'est ton contenu |
| `content/index.md` | La page d'accueil | Oui |
| `content/templates/` | Le modèle de note projet (jamais publié) | Si tu veux |
| `quartz.config.yaml` | Titre du site, couleurs, polices, blocs affichés | Pour les réglages |
| `quartz/styles/custom.scss` | Tes retouches de design en CSS | Pour aller plus loin |
| `.github/` | La mise en ligne automatique | Non |

Ce qui n'est **pas** dans `content/` n'est jamais publié. Le dossier `content/private/` et les notes avec `draft: true` ne le sont pas non plus.

---

## 2. Installation (une seule fois, sur ton ordinateur)

### a. Récupérer le dossier dans ton coffre

1. Installe **Git** : https://git-scm.com/downloads (garde les options par défaut).
2. Installe **GitHub Desktop** : https://desktop.github.com et connecte-toi avec ton compte GitHub.
3. Dans GitHub Desktop : *File → Clone repository*, choisis `naelbianchi.github.io`, et comme emplacement (*Local path*) **le dossier de ton coffre Obsidian**.
4. Une fois cloné, renomme le dossier `naelbianchi.github.io` en **`Portfolio`** dans ton explorateur de fichiers. (Si GitHub Desktop ne le retrouve plus, fais *Locate* et indique le nouveau dossier.)

Tu dois maintenant voir `Portfolio/content` dans Obsidian, avec `Projets`, `À propos`, etc.

### b. Régler Obsidian

1. *Paramètres → Fichiers et liens → Emplacement par défaut des nouvelles pièces jointes* : choisis **"Dans le dossier spécifié ci-dessous"** et mets `Portfolio/content/images`. Comme ça, les images que tu colles dans tes notes de projet sont bien publiées avec elles.
   (Si tu préfères garder ton réglage actuel, pense juste à ranger les images des projets quelque part dans `Portfolio/content`.)
2. *Paramètres → Plugins principaux → Modèles* : active-le et mets `Portfolio/content/templates` comme dossier des modèles.

### c. Installer le plugin Obsidian Git

1. *Paramètres → Plugins communautaires → Parcourir*, cherche **Git** (par Vinzent), installe et active.
2. Dans les réglages du plugin, tout en bas (*Advanced*), mets **Custom base path (Git repository path)** sur `Portfolio`.
3. Redémarre Obsidian.

La première fois que tu publies, une fenêtre de connexion GitHub peut s'ouvrir dans ton navigateur : accepte, c'est normal.

---

## 3. Ajouter un projet

1. Dans `Portfolio/content/Projets/`, crée une nouvelle note (par exemple `Villa Roche`). Tu peux aussi créer des sous-dossiers, ils apparaîtront tels quels sur le site.
2. Insère le modèle (palette de commandes → *Modèles : insérer un modèle*) et remplis-le.
3. Colle tes images normalement (`![[photo.jpg]]`).
4. Quand c'est prêt, passe `draft` à `false` (ou supprime la ligne). Tant que `draft: true`, la note reste invisible sur le site.
5. Ajoute le projet sur la page d'accueil (`content/index.md`) si tu veux qu'il y apparaisse. La page `Projets` du site, elle, liste automatiquement toutes les notes du dossier.

Les champs du haut de la note :

| Champ | Exemple | Remarque |
| --- | --- | --- |
| `title` | Villa Roche | Le titre affiché sur la page |
| `description` | Une phrase de résumé | Utilisée par Google et les aperçus de liens |
| `tags` | maison | Facultatif, crée une page par tag |
| `annee`, `lieu`, `type` | 2025, Bordeaux... | Pour toi, pas affichés automatiquement : recopie-les dans la ligne en haut du texte |
| `draft` | true / false | `true` = pas publié |

---

## 4. Publier

Dans Obsidian, ouvre la palette de commandes (`Ctrl + P` ou `Cmd + P`) et lance **"Git: Commit all changes and push"**.

C'est tout. Le site se met à jour tout seul en une ou deux minutes. Tu peux suivre l'avancement dans l'onglet *Actions* du dépôt sur GitHub (un rond vert = c'est en ligne, une croix rouge = il y a un souci).

Si tu préfères, GitHub Desktop fait la même chose : bouton *Commit to main*, puis *Push origin*.

### À savoir avec pCloud

Ton coffre est synchronisé par pCloud, donc le dossier `Portfolio` aussi, et ça marche pour écrire depuis le téléphone. Par contre, **publie toujours depuis le même ordinateur** : Git n'aime pas trop être synchronisé entre plusieurs machines à la fois.

---

## 5. Modifier le site

Tout se passe dans `quartz.config.yaml`. Il ne contient que ce qui change par rapport aux réglages de base de Quartz, chaque ligne est commentée.

- **Titre du site** : `pageTitle`
- **Couleurs** : `theme → colors` (mode clair et mode sombre)
- **Polices** : `theme → typography`, n'importe quelle police de [Google Fonts](https://fonts.google.com)
- **Afficher ou masquer un bloc** (graphe des liens, rétroliens, table des matières, recherche...) : dans `plugins`, `enabled: true` ou `false`
- **Liens en bas de page** : plugin `footer`
- **Design plus poussé** : `quartz/styles/custom.scss`

Toute la documentation (en anglais) : https://quartz.jzhao.xyz

### Pour celui qui reprendra le code

Ce dépôt ne contient que les notes et la configuration. La mise en ligne utilise [l'action Quartz](https://quartz.jzhao.xyz/github-action) (`quartz-community/action`), qui télécharge Quartz à chaque build. La version est figée dans `.github/workflows/deploy.yml` (`quartz-version`).

Aperçu en local :

```
git clone https://github.com/jackyzha0/quartz --branch v5.5.0 && cd quartz && npm ci
cp ../Portfolio/quartz/styles/custom.scss quartz/styles/
npx quartz build --serve -d ../Portfolio/content -C ../Portfolio/quartz.config.yaml
```
