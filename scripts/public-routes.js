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

const forumCategorySlugs = [
  'general-discussion',
  'species-morphs',
  'vivarium-builds',
  'feeders-cultures',
  'health-husbandry',
  'show-off',
  'events-meetups',
];

const publicRoutes = [
  '/',
  '/shop',
  '/shop/10-gallon',
  '/shop/20-gallon',
  '/guides',
  ...guideSlugs.map((slug) => `/guides/${slug}`),
  '/species',
  ...speciesSlugs.map((slug) => `/species/${slug}`),
  '/guidelines',
  '/marketplace-rules',
  '/terms',
  '/gallery',
  '/about',
  '/contact',
  '/privacy',
];

const prerenderRoutes = [
  ...publicRoutes,
  '/forum',
  ...forumCategorySlugs.map((slug) => `/forum/c/${slug}`),
  '/marketplace',
  '/10-gallon',
  '/20-gallon',
  '/community',
  '/thank-you',
  '/login',
  '/forgot-password',
  '/reset-password',
];

module.exports = {
  guideSlugs,
  speciesSlugs,
  forumCategorySlugs,
  publicRoutes,
  prerenderRoutes,
};
