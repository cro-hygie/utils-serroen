const videosBiologie = [
  [
    "La grenouille",
    "grenouille.mp4",
    "Chez la grenouille adulte, l’air entre par les narines et atteint les poumons. Elle absorbe aussi du dioxygène par sa peau fine et humide. Le schéma montre le dioxygène qui traverse la peau depuis le milieu humide et rejoint le sang.",
  ],
  [
    "Le dauphin",
    "dauphin.mp4",
    "Le dauphin est un mammifère qui remonte à la surface pour respirer. L’air entre par l’évent, au sommet de sa tête, et arrive aux poumons. Dans les alvéoles, le dioxygène passe de l’air au sang et le dioxyde de carbone passe du sang à l’air expiré.",
  ],
  [
    "La truite",
    "truite.mp4",
    "L’eau douce entre par la bouche de la truite, passe sur les branchies et ressort derrière les opercules qui les recouvrent. À travers la paroi très fine des lamelles branchiales, le dioxygène dissous dans l’eau rejoint le sang et le dioxyde de carbone passe dans l’eau.",
  ],
  [
    "La larve de moustique",
    "larve-moustique.mp4",
    "La larve vit dans l’eau et place le bout de son siphon à la surface. L’air entre par ce tube, puis circule dans les trachées. Le schéma montre comment ces petits conduits apportent le dioxygène de l’air aux organes.",
  ],
  [
    "L’argyronète",
    "argyronète.mp4",
    "Cette araignée vit sous l’eau. Elle remplit une cloche de soie avec de l’air prélevé à la surface et respire cet air avec ses poumons et ses trachées. Le schéma montre le trajet du dioxygène de la cloche vers le corps de l’araignée par une trachée.",
  ],
  [
    "Le requin",
    "requin.mp4",
    "L’eau de mer entre par la bouche du requin, passe sur ses branchies et ressort par les fentes branchiales. À travers la fine surface des branchies, le dioxygène dissous dans l’eau rejoint le sang et le dioxyde de carbone passe du sang à l’eau.",
  ],
];

export const catalogue = [
  ...videosBiologie.map(([titre, fichier, description]) => ({
    titre,
    matiere: "biologie",
    chapitre: "La respiration des animaux aquatiques",
    fichier: "videos/" + fichier,
    description,
  })),
];
