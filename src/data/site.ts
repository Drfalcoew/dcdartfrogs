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
  /** GA4 measurement ID already used on the live site. Property DCDARTFROGS 545975147. Leave empty to turn tracking off. */
  gaMeasurementId: 'G-GSKVMN9VP2',
  gaPropertyId: '545975147',
  email: 'drfalcoew@gmail.com',
  owner: 'Drew',
  location: 'California',
  /** TODO: confirm whether Beaumont, CA should appear on the public site. Live pages currently say California only. */
  cityTodo: 'TODO',
  /** TODO: no public phone number is listed in the repo or on the live site. */
  phoneTodo: 'TODO',
  description:
    'Prototype conversion kits for Petco Imagitarium aquariums. 10-gallon $29, 20-gallon $44. Other brands will not fit. Printed to order in California. The tank is not included.',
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
      'Printed front for a Petco Imagitarium 10-gallon, stood on end. Other brands will not fit. The tank is not included.',
  },
  {
    id: '20',
    slug: '20-gallon',
    name: '20-gallon prototype kit',
    price: '44',
    priceLabel: '$44',
    stripeUrl: 'https://buy.stripe.com/aFabJ05gh5XzfX80NQ5ZC04',
    summary:
      'The same printed front, scaled for a Petco Imagitarium 20-gallon. Other brands will not fit. The tank is not included.',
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
