export const forumCategories = [
  {
    slug: 'general-discussion',
    name: 'General Discussion',
    description: 'Anything dart-frog related that does not fit another board.',
  },
  {
    slug: 'species-morphs',
    name: 'Species & Morphs',
    description: 'Species, locales, morphs, and identification questions.',
  },
  {
    slug: 'vivarium-builds',
    name: 'Vivarium Builds',
    description: 'Tanks, drainage, plants, lighting, and build photos.',
  },
  {
    slug: 'feeders-cultures',
    name: 'Feeders & Cultures',
    description: 'Fruit flies, springtails, isopods, and culture troubleshooting.',
  },
  {
    slug: 'health-husbandry',
    name: 'Health & Husbandry',
    description: 'Care questions. This is not veterinary advice.',
  },
  {
    slug: 'show-off',
    name: 'Show Off Your Frogs',
    description: 'Photos of frogs, froglets, and finished tanks.',
  },
  {
    slug: 'events-meetups',
    name: 'Events & Meetups',
    description: 'Shows, swaps, and local get-togethers.',
  },
] as const;

export type ForumCategorySlug = (typeof forumCategories)[number]['slug'];

export const listingCategories = [
  { id: 'frogs', label: 'Frogs' },
  { id: 'reptiles', label: 'Reptiles' },
  { id: 'amphibians', label: 'Amphibians' },
  { id: 'inverts', label: 'Inverts' },
  { id: 'supplies', label: 'Supplies' },
  { id: 'other', label: 'Other' },
] as const;

export const legacyListingCategories = ['plants', 'feeders'] as const;

export type ListingCategory = (typeof listingCategories)[number]['id'];

export const listingSexes = [
  { id: 'male', label: 'Male' },
  { id: 'female', label: 'Female' },
  { id: 'unsexed', label: 'Unsexed' },
  { id: 'group', label: 'Group' },
  { id: 'unknown', label: 'Unknown' },
] as const;

export const listingStatuses = [
  { id: 'active', label: 'Active' },
  { id: 'pending', label: 'Pending' },
  { id: 'sold', label: 'Sold' },
] as const;

export const usStates = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN',
  'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH',
  'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT',
  'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
] as const;

export const PAGE_SIZE = 20;

export const IMAGE_LIMITS = {
  avatar: { maxEdge: 400, maxBytes: 180_000, quality: 0.82 },
  forum: { maxEdge: 1600, maxBytes: 450_000, quality: 0.8 },
  listing: { maxEdge: 1600, maxBytes: 450_000, quality: 0.8 },
  maxForumImages: 10,
  maxListingPhotos: 10,
} as const;
