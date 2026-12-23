export type SpeciesFaq = {
  question: string;
  answer: string;
};

export type SpeciesRecord = {
  slug: string;
  name: string;
  scientificName: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  summary: string;
  sections: { id: string; title: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: SpeciesFaq[];
};

export const speciesArticles: SpeciesRecord[] = [
  {
    slug: 'azureus',
    name: 'Azure dart frog',
    scientificName: 'Dendrobates tinctorius “azureus”',
    difficulty: 'Beginner',
    title: 'Azure dart frog care notes',
    description:
      'Notes on Dendrobates tinctorius azureus: space, temperament, and what a first azure setup actually needs. The kit shop does not sell frogs.',
    image: '/images/business_photo.jpg',
    imageAlt: 'Blue dart frog perched on wood',
    summary:
      'The blue dart frog on this site is the animal keepers usually call azureus. It is a tinctorius-type frog: bold, mostly terrestrial, and easier to watch than many smaller species.',
    sections: [
      {
        id: 'who-this-frog-is',
        title: 'Who this frog is',
        paragraphs: [
          'Keepers still use the old name Dendrobates azureus. Current labels usually place the same blue animal under Dendrobates tinctorius “azureus.” Either way, you are looking at a larger dart frog with a blue body and darker spots, not a thumbnail species.',
          'The photo on this page is a blue dart frog from the files on this site. Frog Trading Post currently sells conversion kits, not frogs. Use these notes as a starting point, then confirm husbandry with the breeder who actually sells the animals.',
        ],
      },
      {
        id: 'space-and-group',
        title: 'Space and group size',
        paragraphs: [
          'Azure frogs use the floor more than the glass. A cramped cube with one plant and no leaf litter is a poor match. Give them walking room, visual breaks, and a damp floor they can hunt across.',
          'Many keepers start with a pair or a small group of captive-bred juveniles from one source. Mixing adults that did not grow up together is a common way to get chasing and stress. Watch the animals instead of assuming every azure frog wants company.',
        ],
        bullets: [
          'Prioritize floor space over extra height.',
          'Use leaf litter so frogs are not walking on bare soil.',
          'Keep one locality or morph together unless a breeder tells you otherwise.',
          'Provide hides. Bold frogs still need a place to get out of sight.',
        ],
      },
      {
        id: 'food-and-conditions',
        title: 'Food and enclosure conditions',
        paragraphs: [
          'Captive azure frogs eat small live feeders, usually fruit flies, dusted on a deliberate schedule. A culture that crashes is a husbandry problem, not a small inconvenience.',
          'They want a humid vivarium with airflow, not a sealed wet box. Temperatures that suit a planted tropical tank are the usual target. If the room runs hot, measure the enclosure after the lights have been on for a few hours.',
        ],
      },
      {
        id: 'before-you-buy',
        title: 'Before you buy an azure frog',
        paragraphs: [
          'Have the vivarium running before the frog arrives. Ask the seller whether the animals are captive-bred, what they are eating, and whether they have been started on fruit flies. Skip wild-caught animals.',
          'If you are converting a Petco Imagitarium tank, read the kit pages for fit. The printed front is only the door. Drainage, plants, and the frogs themselves are a separate job.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Frog Trading Post sell azure dart frogs?',
        answer:
          'The kit shop sells 10-gallon and 20-gallon conversion kits for Petco Imagitarium aquariums. It does not sell frogs. Members may list captive-bred animals on the marketplace. Frog Trading Post is not a party to those sales.',
      },
      {
        question: 'Are azure dart frogs a beginner species?',
        answer:
          'They are often treated as a hardier first dart frog when the enclosure is finished, the flies are reliable, and the animals are captive-bred. They are still not a pet that lives in a dry terrarium.',
      },
      {
        question: 'Is the blue frog photo on this site a frog for sale?',
        answer:
          'No. The photo is a blue dart frog from the site files. It is not a listing.',
      },
    ],
  },
  {
    slug: 'leucomelas',
    name: 'Bumblebee dart frog',
    scientificName: 'Dendrobates leucomelas',
    difficulty: 'Beginner',
    title: 'Bumblebee dart frog care notes',
    description:
      'Notes on Dendrobates leucomelas: calling, activity, and what a bumblebee dart frog setup needs. The kit shop does not sell frogs.',
    image: '/images/gallery_0.webp',
    imageAlt: 'Wide planted vivarium with branches, bromeliads, and leaf litter',
    summary:
      'Bumblebee dart frogs are the black-and-yellow Dendrobates leucomelas. They are active, often visible, and louder than many people expect from a small frog.',
    sections: [
      {
        id: 'who-this-frog-is',
        title: 'Who this frog is',
        paragraphs: [
          'Dendrobates leucomelas is the bumblebee dart frog: black with yellow bands or broken yellow markings, depending on the line. Adults stay smaller than a tinctorius, but they use more of the enclosure than their size suggests.',
          'This site does not currently keep a labeled leucomelas photo. The planted vivarium on this page is an enclosure example, not a picture of a frog for sale.',
        ],
      },
      {
        id: 'calling-and-activity',
        title: 'Calling and activity',
        paragraphs: [
          'Males call. The sound is part of why people like the species, and it is also why a bedroom tank can surprise a new keeper. If noise matters in the room, plan for it before the frogs arrive.',
          'Leucomelas often climb more than azure frogs. Give them plants, cork, and branches they can actually use, plus a floor with leaf litter. A bare display tank wastes the way these frogs move.',
        ],
      },
      {
        id: 'groups',
        title: 'Pairs, groups, and watching for trouble',
        paragraphs: [
          'Captive-bred leucomelas are often kept as a pair or a small group. Crowding, a missing hide, or two animals competing for the same feeding spot can still cause chasing.',
          'Feed where you can see who is eating. A shy frog that stops coming out is more useful information than a humidity number by itself.',
        ],
        bullets: [
          'Start with animals from one breeder and one group if you can.',
          'Leave more than one feeding and hiding area.',
          'Do not mix leucomelas with much larger dart frogs.',
          'Quarantine new arrivals before they share a room with an established collection.',
        ],
      },
      {
        id: 'setup-notes',
        title: 'Setup notes',
        paragraphs: [
          'A planted vivarium with a drainage layer, moderate ventilation, and a regular misting cycle is the usual home. Fruit flies remain the staple feeder. Dust them; do not assume feeder insects are complete food.',
          'If you are building around a converted aquarium, finish the front, cure the silicone, and run the tank empty before any frog goes in. The conversion kit does not replace that wait.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do bumblebee dart frogs call?',
        answer:
          'Yes. Males of Dendrobates leucomelas call, and the call is noticeable in a quiet room. Plan the tank location with that in mind.',
      },
      {
        question: 'Does Frog Trading Post sell bumblebee dart frogs?',
        answer:
          'No. The current products are conversion kits for Petco Imagitarium aquariums. Frogs are not for sale on this site.',
      },
      {
        question: 'Are leucomelas good first dart frogs?',
        answer:
          'They are a common first species when the keeper can keep fruit flies going and the vivarium is already stable. They still need humidity, cover, and live food.',
      },
    ],
  },
  {
    slug: 'mint-terribilis',
    name: 'Mint terribilis',
    scientificName: 'Phyllobates terribilis “mint”',
    difficulty: 'Intermediate',
    title: 'Mint terribilis care notes',
    description:
      'Notes on Phyllobates terribilis mint: size, space, and why this is a larger dart frog project. The kit shop does not sell frogs.',
    image: '/images/gallery_4.webp',
    imageAlt: 'Several pale mint-colored frogs in a dark planted corner',
    summary:
      'Mint terribilis are Phyllobates terribilis with a pale mint color. They are larger, calmer-looking frogs that still need room, food, and a finished vivarium.',
    sections: [
      {
        id: 'who-this-frog-is',
        title: 'Who this frog is',
        paragraphs: [
          'Phyllobates terribilis is one of the largest dart frogs in the hobby. The mint form is a captive color line, not a separate species. The gallery photo on this site shows several pale mint-colored frogs in a planted corner.',
          'Wild terribilis are famous for toxicity. Captive-bred frogs raised on ordinary feeder insects are a different situation from wild animals, but they are still not toys and they are still not beginner impulse buys. Treat them as a serious frog.',
        ],
      },
      {
        id: 'space',
        title: 'They need more room',
        paragraphs: [
          'A mint terribilis is a poor match for a tiny tank chosen only because it looks cute on a desk. Adults need floor space, sturdy plants, and room to move without constantly hitting glass.',
          'The 20-gallon conversion on this site gives more volume than the 10-gallon, but gallon labels are not a stocking chart. Match the enclosure to the adult frogs, the group size, and how much of the tank the hardscape will occupy.',
        ],
        bullets: [
          'Plan for adult size, not the size of the froglets in a sale photo.',
          'Use a floor they can walk, with leaf litter and hides.',
          'Keep heavy decor stable. Larger frogs move more weight around.',
          'Do not house them with much smaller dart frogs.',
        ],
      },
      {
        id: 'feeding',
        title: 'Feeding a larger frog',
        paragraphs: [
          'Fruit flies still matter, especially for younger animals, but larger frogs often take larger feeders as they grow. Any feeder should be gut-loaded or dusted according to a real plan, not leftover powder from another species.',
          'Watch body condition. A large frog that stops eating is an emergency, not a wait-and-see moment. Find an exotic-animal veterinarian if animals decline.',
        ],
      },
      {
        id: 'why-intermediate',
        title: 'Why this page says intermediate',
        paragraphs: [
          'The frogs listed on this site mark mint terribilis as intermediate. The extra size, the longer commitment, and the cost of feeding a larger animal are the practical reasons. A first dart frog project is usually easier with a smaller, well-started species and a tank that is already working.',
          'Frog Trading Post does not sell mint terribilis or any other frog. If you buy animals, buy captive-bred frogs from a seller who will answer questions about age, food, and origin.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Frog Trading Post sell mint terribilis?',
        answer:
          'No. The mint-colored frogs in the gallery are photos, not a sales listing. This site sells conversion kits.',
      },
      {
        question: 'Are captive mint terribilis as toxic as wild frogs?',
        answer:
          'Wild Phyllobates terribilis are famous for toxins taken up from their natural diet. Captive frogs on typical feeder insects are not the same as wild-caught animals. Handle any dart frog as little as possible anyway, and wash hands after working in the tank.',
      },
      {
        question: 'Can a 10-gallon conversion house mint terribilis?',
        answer:
          'A 10-gallon tank stood on end is a small enclosure. It may work as a temporary grow-out for froglets, depending on the animals, but it is a tight adult home for a large terribilis. Choose space for the adult frog.',
      },
    ],
  },
];

export const getSpeciesBySlug = (slug: string | undefined): SpeciesRecord | undefined => {
  if (!slug) {
    return undefined;
  }
  return speciesArticles.find((species) => species.slug === slug);
};
