// src/data/testimonials.ts
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Alex',
    role: 'New dart frog keeper',
    quote:
      'The starter guide saved me from making a bunch of dumb mistakes. My first vivarium actually looks like a tiny rainforest.',
  },
  {
    id: '2',
    name: 'Maria',
    role: 'Side-hustle breeder',
    quote:
      'I followed the DCD system and sold my first clutch locally in under a month. The business section is slept on.',
  },
  {
    id: '3',
    name: 'Jordan',
    role: 'Plant and vivarium nerd',
    quote:
      'Even before adding frogs, the build process alone was worth it. The frogs were just the endgame reward.',
  },
];
