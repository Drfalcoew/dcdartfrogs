export type RoomPhoto = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export const roomPhotos: RoomPhoto[] = [
  {
    src: '/images/hero_photo.webp',
    alt: 'Five orange frogs on a mossy rock',
    caption: 'Orange frogs.',
    width: 1047,
    height: 1046,
  },
  {
    src: '/images/business_photo.jpg',
    alt: 'Blue dart frog perched on wood',
    caption: 'Blue dart frog.',
    width: 600,
    height: 450,
  },
  {
    src: '/images/gallery_4.webp',
    alt: 'Several pale mint-colored frogs in a dark planted corner',
    caption: 'Mint-colored frogs.',
    width: 640,
    height: 480,
  },
  {
    src: '/images/gallery_0.webp',
    alt: 'Wide planted vivarium with branches, bromeliads, and leaf litter',
    caption: 'Planted vivarium.',
    width: 1400,
    height: 961,
  },
  {
    src: '/images/gallery_1.webp',
    alt: 'Tall planted vivarium with moss, trailing plants, and a light bar',
    caption: 'Planted vivarium with moss and trailing plants.',
    width: 576,
    height: 800,
  },
  {
    src: '/images/gallery_2.webp',
    alt: 'Planted vivarium with bromeliads, ferns, and wood',
    caption: 'Planted vivarium with bromeliads.',
    width: 600,
    height: 450,
  },
  {
    src: '/images/gallery_3.webp',
    alt: 'Three glass vivariums side by side, the center one densely planted',
    caption: 'A row of planted tanks.',
    width: 1400,
    height: 784,
  },
  {
    src: '/images/gallery_5.webp',
    alt: 'Planted vivarium with bromeliads, moss, and a 2013 mark in the corner',
    caption: 'Planted vivarium. The file is marked 2013.',
    width: 1024,
    height: 683,
  },
];

export const twentyGallonPhotos: RoomPhoto[] = [
  {
    src: '/images/products/20g-setup-open.webp',
    alt: 'Planted 20-gallon conversion with one glass door open, black printed front, and mesh vents',
    caption: '20-gallon, set up, one door open. Same front as the 10-gallon, scaled up.',
    width: 768,
    height: 1024,
  },
  {
    src: '/images/products/20g-setup-closed.webp',
    alt: 'Planted 20-gallon conversion with both doors closed',
    caption: 'Same 20-gallon, doors closed.',
    width: 768,
    height: 1024,
  },
  {
    src: '/images/products/20g-setup-side.webp',
    alt: 'Planted 20-gallon conversion with a misting line along the top',
    caption: 'Misting line and plants are not part of the kit.',
    width: 768,
    height: 1024,
  },
];

export const kitPhotos: RoomPhoto[] = [
  {
    src: '/images/products/10g-vertical-kit-front.webp',
    alt: 'Black printed front on a vertical 10-gallon aquarium, doors closed, sitting on a glass patio table',
    caption: 'Doors closed. Shot on a patio table, not in a studio.',
    width: 935,
    height: 1200,
  },
  {
    src: '/images/products/10g-vertical-kit-open.webp',
    alt: 'The same vertical aquarium with one printed door swung open',
    caption: 'One door open.',
    width: 909,
    height: 1200,
  },
  {
    src: '/images/products/10g-vertical-kit-main.webp',
    alt: 'Vertical 10-gallon conversion with a door open and a soda can beside it for scale',
    caption: 'Soda can is in the photo for scale. The can is not included.',
    width: 909,
    height: 1200,
  },
];
