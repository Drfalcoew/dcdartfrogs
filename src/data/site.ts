export type KitId = '10' | '20';

export type Kit = {
  id: KitId;
  slug: string;
  name: string;
  price: string;
  priceLabel: string;
  /**
   * Stripe Payment Link for this price. Leave empty until the link exists.
   * Do not reuse the old $34.99 link.
   */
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
    'Prototype aquarium conversion kits for dart frog keepers. 10-gallon $29, 20-gallon $39. Printed to order in California. The glass tank is not included.',
};

export const kits: Kit[] = [
  {
    id: '10',
    slug: '10-gallon',
    name: '10-gallon prototype kit',
    price: '29',
    priceLabel: '$29',
    stripeUrl: '',
    summary:
      'Printed front for a standard 10-gallon aquarium stood on end. Doors and vents. The tank is not included.',
  },
  {
    id: '20',
    slug: '20-gallon',
    name: '20-gallon prototype kit',
    price: '39',
    priceLabel: '$39',
    stripeUrl: '',
    summary:
      'The same kind of printed front, sized for a standard 20-gallon aquarium stood on end. The tank is not included.',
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
