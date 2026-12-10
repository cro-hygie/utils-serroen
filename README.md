# La boîte à outils sciences de Madame Serroen

Vidéothèque publique pour les élèves de 1re à 3e secondaire, construite avec Astro.

## Lancer le site

Avec Node.js 24 LTS et pnpm, lance ces commandes depuis le dossier du projet.

```sh
pnpm install
pnpm dev
```

Ouvre l’adresse affichée dans le terminal. Pour publier le site, lance `pnpm build` et déploie le dossier `dist/` sur un hébergeur statique. `pnpm preview` permet de vérifier cette version localement.

## Ajouter une vidéo

1. Place le fichier dans `public/videos/`. Utilise de préférence un MP4 encodé en H.264 (et AAC s’il y a du son).
2. Ajoute une entrée au tableau de `src/catalogue.js`. Les valeurs de `matiere` sont `biologie`, `physique` et `chimie`. Utilise `1`, `2` ou `3` pour `annee`.
3. Ouvre la matière pour vérifier le titre et la lecture. Relance le build pour publier la nouvelle vidéo.

```js
{
  titre: "Observer les cellules au microscope",
  matiere: "biologie",
  annee: 1,
  chapitre: "La cellule",
  fichier: "videos/cellules-au-microscope.mp4",
},
```

Le catalogue regroupe les vidéos par année et par chapitre. Utilise exactement le même intitulé pour les vidéos d’un même chapitre. Le site étant public, ajoute des vidéos dont la diffusion publique est autorisée.
