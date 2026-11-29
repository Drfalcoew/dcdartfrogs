export type KitId = '10' | '20';

export type Kit = {
  id: KitId;
  slug: string;
  name: string;
  price: string;
  priceLabel: string;
  stripeUrl: string;
  summary: string;
};

export const site = {
  name: 'DC Dart Frogs',
  url: 'https://dcdartfrogs.com',
  email: 'drfalcoew@gmail.com',
  owner: 'Drew',
  location: 'California',
  description:
    'Prototype aquarium conversion kits for dart frog keepers. 10-gallon $29, 20-gallon $44. Printed to order in California. The glass tank is not included.',
};

export const kits: Kit[] = [
  {
    id: '10',
    slug: '10-gallon',
    name: '10-gallon prototype kit',
    price: '29',
    priceLabel: '$29',
    stripeUrl: 'https://buy.stripe.com/9B64gycIJ71D6my9km5ZC03',
    summary:
      'Printed front for a standard 10-gallon aquarium stood on end. Doors and vents. The tank is not included.',
  },
  {
    id: '20',
    slug: '20-gallon',
    name: '20-gallon prototype kit',
    price: '44',
    priceLabel: '$44',
    stripeUrl: 'https://buy.stripe.com/aFabJ05gh5XzfX80NQ5ZC04',
    summary:
      'The same printed front as the 10-gallon, scaled up for a standard 20-gallon aquarium. The tank is not included.',
  },
];

export const getKit = (id: KitId): Kit => {
  const kit = kits.find((item) => item.id === id);
  if (!kit) {
    throw new Error(`Unknown kit ${id}`);
  }
  return kit;
};

export const kitIncludes = [
  'Printed lower door frame',
  'Printed upper ventilation panel',
  'Two front-opening doors',
  'Door hinges and latching components',
  'Ventilation screen sections',
  'Assembly and installation instructions',
];
