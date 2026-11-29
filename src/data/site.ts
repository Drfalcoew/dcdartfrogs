export const site = {
  name: 'DC Dart Frogs',
  url: 'https://dcdartfrogs.com',
  email: 'drfalcoew@gmail.com',
  owner: 'Drew',
  location: 'California',
  description:
    'DC Dart Frogs prints a front-opening conversion kit for a standard 10-gallon aquarium. For dart frog keepers. $34.99, printed to order in California by Drew.',
  kit: {
    name: '10-Gallon Vertical Conversion Kit',
    price: '34.99',
    priceLabel: '$34.99',
    stripeUrl: 'https://buy.stripe.com/5kQ00i101fy93amcwy5ZC02',
    image: '/images/products/10g-vertical-kit-front.webp',
  },
} as const;

export const kitIncludes = [
  'Printed lower door frame',
  'Printed upper ventilation panel',
  'Two front-opening doors',
  'Door hinges and latching components',
  'Ventilation screen sections',
  'Assembly and installation instructions',
];

export const kitCompatibility = [
  'Designed for a standard 10-gallon glass aquarium',
  'The aquarium is stood vertically',
  'Measure the opening before ordering — brands differ',
  'Aquarium, silicone, substrate, lighting, and plants are not included',
];
