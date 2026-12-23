// src/data/kits.ts
export interface Kit {
  id: string;
  name: string;
  price: string;
  features: string[];
}

export const kits: Kit[] = [
  {
    id: 'digital',
    name: 'Digital Starter',
    price: '$39',
    features: [
      'Frog Trading Post Breeder PDF (setup, care, breeding, selling)',
      'Business mini-guide with pricing, photography, and listing templates',
      'Access to Frog Trading Post community Discord',
    ],
  },
  {
    id: 'hands-on',
    name: 'Hands-On Starter Kit',
    price: '$129',
    features: [
      'Everything in Digital Starter',
      'Substrate recipe + leaf litter pack',
      'Live plant starter selection',
      'Tadpole care guide and setup checklist',
    ],
  },
  {
    id: 'frogpreneur',
    name: 'Frogpreneur Bundle',
    price: '$249',
    features: [
      'Everything in Hands-On Starter Kit',
      'Personal feedback on your first vivarium (photo/video review)',
      'Branding and listing templates for your local sales',
      'Priority access to future frog and plant lines',
    ],
  },
];
