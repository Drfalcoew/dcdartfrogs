// src/data/frogs.ts
export interface Frog {
  id: string;
  name: string;
  scientificName: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
}

export const frogs: Frog[] = [
  {
    id: 'azureus',
    name: 'Azure Dart Frog',
    scientificName: 'Dendrobates tinctorius “azureus”',
    difficulty: 'Beginner',
    description:
      'Striking blue with darker spots. Hardy, bold, and a perfect introduction to dart frogs when kept correctly.',
  },
  {
    id: 'leucomelas',
    name: 'Bumblebee Dart Frog',
    scientificName: 'Dendrobates leucomelas',
    difficulty: 'Beginner',
    description:
      'Black and yellow patterning with a loud call. Active, visible, and popular with new keepers.',
  },
    {
      id: 'mint-terribilis',
      name: 'Mint Terribilis',
      scientificName: 'Phyllobates terribilis “mint”',
      difficulty: 'Intermediate',
      description:
        'Large, calm, and strikingly mint-green in color. Known as one of the world’s most toxic frogs in the wild, yet completely safe and rewarding to keep in captivity when ethically bred. Excellent display species for experienced keepers.',
    },

];
