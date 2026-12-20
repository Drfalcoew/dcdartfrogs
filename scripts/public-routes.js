const guideSlugs = [
  '10-gallon-aquarium-conversion',
  '20-gallon-aquarium-conversion',
  'dart-frog-vivarium-setup',
  'best-dart-frog-plants',
  'dart-frog-humidity',
  'vivarium-lighting',
  'dart-frog-leaf-litter',
  'dart-frog-supplements',
  'vivarium-maintenance',
  'beginner-dart-frogs',
  'buying-dart-frogs',
  'fruit-fly-cultures',
];

const speciesSlugs = ['azureus', 'leucomelas', 'mint-terribilis'];

const publicRoutes = [
  '/',
  '/shop',
  '/10-gallon',
  '/20-gallon',
  '/guides',
  ...guideSlugs.map((slug) => `/guides/${slug}`),
  '/species',
  ...speciesSlugs.map((slug) => `/species/${slug}`),
  '/community',
  '/gallery',
  '/about',
  '/contact',
  '/privacy',
];

const prerenderRoutes = [...publicRoutes, '/thank-you'];

module.exports = {
  guideSlugs,
  speciesSlugs,
  publicRoutes,
  prerenderRoutes,
};
