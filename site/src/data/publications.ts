// Fonte única das publicações: usada na home e em /materiais.
export interface Publication {
  title: string;
  desc: string;
  tags: string;
  href: string;
  meta: string;
}

export const publications: Publication[] = [
  {
    title: 'Lung Segmentation of Chest X-Rays Using Unet Convolutional Networks',
    desc: 'Capítulo 2 do livro Computerized Systems for Diagnosis and Treatment of COVID-19. Contribuição na construção do capítulo, que trata da segmentação de pulmões em radiografias de tórax com redes convolucionais U-Net.',
    tags: 'Visão computacional · U-Net · COVID-19',
    href: 'https://link.springer.com/chapter/10.1007/978-3-031-30788-1_2',
    meta: 'Springer · 2023',
  },
];
