const videosBiologie = [
  ["La grenouille", "grenouille.mp4"],
  ["Le dauphin", "dauphin.mp4"],
  ["La truite", "truite.mp4"],
  ["La larve de moustique", "larve-moustique.mp4"],
  ["L’argyronète", "argyronète.mp4"],
  ["Le requin", "requin.mp4"],
];

export const catalogue = [
  ...videosBiologie.map(([titre, fichier]) => ({
    titre,
    matiere: "biologie",
    chapitre: "La respiration des animaux aquatiques",
    fichier: "videos/" + fichier,
  })),
];
