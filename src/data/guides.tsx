// src/data/guides.tsx

import React from 'react';
import { GuideArticleProps } from '../pages/guides/GuideArticle';

export type GuideRecord = GuideArticleProps & {
  slug: string;
};

const conversionProduct = {
  eyebrow: 'BUILDING A 10-GALLON VIVARIUM?',
  title: 'Start With a Purpose-Built Front.',
  description:
    'Our vertical conversion kit turns a standard 10-gallon aquarium into a clean, front-opening enclosure for dart frog builds.',
  image: '/images/products/10g-vertical-kit-main.webp',
  imageAlt: 'Ten-gallon vertical aquarium conversion kit',
  route: '/shop/conversion-kits',
  buttonText: 'View the 10-Gallon Kit',
};

const fruitFlyProduct = {
  eyebrow: 'FRUIT FLY TOOL IN DEVELOPMENT',
  title: 'A Reusable Alternative to Loose Climbing Material.',
  description:
    'We are testing a removable fruit fly culture insert intended to replace disposable coffee filters and excelsior.',
  image: '/images/products/fruit-fly-insert-prototype.webp',
  imageAlt: 'Reusable fruit fly culture insert prototype',
  route: '/shop/fruit-fly-tools',
  buttonText: 'See the Prototype',
};

export const guideArticles: GuideRecord[] = [
  {
    slug: '10-gallon-aquarium-conversion',
    category: 'VIVARIUM BUILD',
    title: 'How to Convert a 10-Gallon Aquarium for Dart Frogs',
    description:
      'A practical overview of turning a standard glass aquarium into a secure, front-opening vertical vivarium.',
    readingTime: '8 min read',
    updated: 'July 2026',
    heroImage: '/images/products/10g-vertical-kit-main.webp',
    heroImageAlt:
      'Standard ten-gallon aquarium fitted with a vertical conversion kit',
    relatedProduct: conversionProduct,
    sections: [
      {
        id: 'what-you-are-building',
        title: 'What You Are Building',
        content: (
          <>
            <p>
              A standard 10-gallon aquarium is inexpensive, widely available,
              and large enough for several compact vivarium designs. Turning it
              upright creates more usable height while keeping its footprint
              small.
            </p>

            <p>
              The original aquarium opening becomes the front of the vivarium.
              A conversion assembly closes that opening while adding a hinged
              access door, ventilation, and a lower barrier that retains
              substrate and drainage materials.
            </p>

            <div className="guide-callout">
              <strong>The aquarium itself is not the conversion kit.</strong>
              <p>
                The kit provides the front hardware. The glass aquarium,
                silicone, drainage layer, substrate, lighting, plants, and
                interior materials are separate.
              </p>
            </div>
          </>
        ),
      },
      {
        id: 'measure-first',
        title: 'Measure Before Ordering',
        content: (
          <>
            <p>
              “Ten gallon” describes approximate capacity, not a guaranteed
              exterior dimension. Manufacturers can use slightly different rim
              profiles, glass thicknesses, and opening dimensions.
            </p>

            <ul>
              <li>Measure the outside width of the aquarium opening.</li>
              <li>Measure the outside height of the opening.</li>
              <li>Check whether the aquarium has a plastic rim.</li>
              <li>Compare your measurements with the product listing.</li>
              <li>Ask before ordering when the tank brand is uncertain.</li>
            </ul>
          </>
        ),
      },
      {
        id: 'prepare-the-aquarium',
        title: 'Prepare the Aquarium',
        content: (
          <>
            <p>
              Clean the glass thoroughly before installing anything. Remove old
              mineral deposits, loose silicone, oils, dust, and adhesive
              residue. Aquarium-safe silicone bonds poorly to contaminated
              surfaces.
            </p>

            <ol>
              <li>Wash and rinse the empty aquarium.</li>
              <li>Allow it to dry completely.</li>
              <li>Clean bonding areas with an appropriate glass cleaner.</li>
              <li>Test-fit every conversion component before applying silicone.</li>
              <li>Mark the intended position with removable tape.</li>
            </ol>

            <p>
              Never begin permanent installation until the doors can open,
              close, and align correctly during a dry fit.
            </p>
          </>
        ),
      },
      {
        id: 'install-the-front',
        title: 'Install the Conversion Front',
        content: (
          <>
            <p>
              Follow the instructions supplied with the specific conversion
              kit. Apply a controlled bead of aquarium-safe silicone where the
              frame contacts the glass, then seat the component without forcing
              it out of alignment.
            </p>

            <p>
              Remove excessive silicone before it cures, but do not disturb the
              frame once positioned. The installation should remain supported
              and untouched for the full curing period recommended by the
              silicone manufacturer.
            </p>

            <div className="guide-warning">
              <strong>Do not add animals immediately.</strong>
              <p>
                Silicone must cure fully and lose its strong vinegar-like odor
                before the enclosure is planted or occupied.
              </p>
            </div>
          </>
        ),
      },
      {
        id: 'build-the-interior',
        title: 'Build the Interior',
        content: (
          <>
            <p>
              Once the conversion is secure, build from the bottom upward. A
              typical system contains a drainage layer, separation barrier,
              substrate, leaf litter, plants, wood, and other hardscape.
            </p>

            <ul>
              <li>
                Keep drainage water physically separated from the main
                substrate.
              </li>
              <li>
                Provide a method to remove excess drainage water if necessary.
              </li>
              <li>
                Secure heavy wood and rocks before adding loose substrate.
              </li>
              <li>
                Leave access to the front doors and ventilation openings.
              </li>
              <li>
                Avoid blocking all airflow with plants or background material.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: 'test-before-frogs',
        title: 'Test Before Adding Frogs',
        content: (
          <>
            <p>
              Run the completed vivarium empty for a period before adding
              animals. This exposes drainage problems, overheating, persistent
              condensation, door gaps, and unstable hardscape before a frog is
              placed inside.
            </p>

            <p>Confirm that:</p>

            <ul>
              <li>The doors close securely.</li>
              <li>There are no escape-sized gaps.</li>
              <li>Water drains away from the substrate.</li>
              <li>Lighting does not overheat the enclosure.</li>
              <li>Plants remain stable and begin rooting.</li>
              <li>Humidity rises and falls rather than remaining saturated.</li>
            </ul>
          </>
        ),
      },
    ],
  },

  {
    slug: 'fruit-fly-cultures',
    category: 'FEEDING',
    title: 'How to Start and Maintain Fruit Fly Cultures',
    description:
      'A straightforward system for keeping dependable fruit fly cultures available for dart frogs.',
    readingTime: '7 min read',
    updated: 'July 2026',
    heroImage: '/images/products/fruit-fly-insert-testing.webp',
    heroImageAlt:
      'Fruit fly culture containing media and climbing material',
    relatedProduct: fruitFlyProduct,
    sections: [
      {
        id: 'why-culture-flies',
        title: 'Why Keep Your Own Cultures',
        content: (
          <>
            <p>
              Dart frogs need consistently available food that is small enough
              to swallow. Flightless fruit flies are popular because they are
              easy to produce in large numbers and can be dusted with powdered
              supplements before feeding.
            </p>

            <p>
              Relying on one culture is risky. Cultures can crash, dry out,
              mold, overheat, or become contaminated. A staggered group of
              cultures creates redundancy.
            </p>
          </>
        ),
      },
      {
        id: 'basic-components',
        title: 'The Basic Components',
        content: (
          <>
            <p>A typical culture requires:</p>

            <ul>
              <li>A ventilated culture cup and lid</li>
              <li>Prepared fruit fly media</li>
              <li>Water in the amount required by the media recipe</li>
              <li>Climbing material above the media</li>
              <li>A healthy starter population of flightless flies</li>
              <li>A stable, moderate storage temperature</li>
            </ul>

            <p>
              Coffee filters and excelsior are common climbing materials. The
              goal is to provide dry surface area where adult flies can stand,
              mate, and move away from wet media.
            </p>
          </>
        ),
      },
      {
        id: 'prepare-media',
        title: 'Prepare the Media',
        content: (
          <>
            <p>
              Follow the ratio supplied with your chosen culture media. Too much
              water can produce soupy media and drowning; too little can dry out
              before the culture completes its cycle.
            </p>

            <ol>
              <li>Add the measured dry media to the clean cup.</li>
              <li>Add the measured water.</li>
              <li>Mix or allow it to absorb as directed.</li>
              <li>Let hot mixtures cool before adding flies.</li>
              <li>Add climbing material without packing it into the media.</li>
            </ol>
          </>
        ),
      },
      {
        id: 'seed-the-culture',
        title: 'Seed the Culture',
        content: (
          <>
            <p>
              Add a healthy number of adult flies from a productive culture.
              Starting with too few flies can delay production, while dumping
              excessive old media or debris into the new cup increases the
              chance of contamination.
            </p>

            <p>
              Tap flies into the new cup, replace the ventilated lid promptly,
              and label the cup with the culture date and fly type.
            </p>
          </>
        ),
      },
      {
        id: 'temperature-and-storage',
        title: 'Temperature and Storage',
        content: (
          <>
            <p>
              Fruit fly cultures generally perform best in a stable indoor
              location away from direct sun. Excess heat can crash cultures
              quickly, while cooler conditions usually slow development.
            </p>

            <ul>
              <li>Do not place cultures in direct window light.</li>
              <li>Keep them away from hot electronics and heating vents.</li>
              <li>Allow ventilation around the cups.</li>
              <li>Avoid sealing cultures inside an airtight cabinet.</li>
            </ul>
          </>
        ),
      },
      {
        id: 'stagger-cultures',
        title: 'Stagger New Cultures',
        content: (
          <>
            <p>
              Create new cultures on a regular schedule instead of waiting for
              the previous culture to fail. The exact interval depends on the
              number of frogs, temperature, fly species, and culture size.
            </p>

            <p>
              Label every cup. Once several cultures are active, guessing their
              age becomes surprisingly difficult.
            </p>

            <div className="guide-callout">
              <strong>Never keep only one active culture.</strong>
              <p>
                Maintain cultures of different ages so one failed cup does not
                interrupt feeding.
              </p>
            </div>
          </>
        ),
      },
      {
        id: 'when-to-discard',
        title: 'When to Discard a Culture',
        content: (
          <>
            <p>
              Retire cultures that have stopped producing, dried completely,
              liquefied, developed severe contamination, or become heavily
              infested with unwanted organisms.
            </p>

            <p>
              Do not repeatedly seed clean cultures from a visibly unhealthy
              culture. Use your strongest productive culture as the source for
              the next generation.
            </p>
          </>
        ),
      },
    ],
  },

  {
    slug: 'dart-frog-vivarium-setup',
    category: 'VIVARIUM BUILD',
    title: 'Dart Frog Vivarium Setup for Beginners',
    description:
      'The complete foundation for planning and assembling a stable bioactive dart frog enclosure.',
    readingTime: '11 min read',
    updated: 'July 2026',
    heroImage: '/images/hero_photo.webp',
    heroImageAlt: 'Planted dart frog vivarium with orange terribilis',
    relatedProduct: conversionProduct,
    sections: [
      {
        id: 'choose-an-enclosure',
        title: 'Choose the Enclosure',
        content: (
          <>
            <p>
              Choose an enclosure based on the adult size, behavior, group
              structure, and space requirements of the species you intend to
              keep. A tall enclosure is not automatically better, and a
              beautiful enclosure is not automatically large enough.
            </p>

            <p>
              Front-opening access is especially useful because it reduces
              disturbance from above and makes feeding, pruning, and cleaning
              easier.
            </p>
          </>
        ),
      },
      {
        id: 'drainage-layer',
        title: 'Install a Drainage Layer',
        content: (
          <>
            <p>
              A drainage layer creates space beneath the substrate for excess
              water. Without it, repeated misting can saturate the soil and
              create stagnant conditions around plant roots.
            </p>

            <p>
              Separate the drainage material from the substrate with a durable
              barrier that permits water movement while preventing soil from
              filling the void below.
            </p>
          </>
        ),
      },
      {
        id: 'substrate',
        title: 'Add a Suitable Substrate',
        content: (
          <>
            <p>
              Vivarium substrate should retain some moisture without collapsing
              into dense mud. It must support plant roots while allowing the
              system to breathe and drain.
            </p>

            <p>
              Avoid treating the substrate as the finished floor. A generous
              layer of leaf litter belongs over it and provides the surface the
              frogs actually use.
            </p>
          </>
        ),
      },
      {
        id: 'hardscape',
        title: 'Secure the Hardscape',
        content: (
          <>
            <p>
              Install wood, cork, rock, and background components before adding
              delicate plants. Heavy pieces should rest securely and should not
              depend on loose substrate to remain upright.
            </p>

            <ul>
              <li>Create sheltered areas and visual barriers.</li>
              <li>Provide usable horizontal and angled surfaces.</li>
              <li>Leave open paths for maintenance.</li>
              <li>Avoid narrow traps where frogs could become wedged.</li>
            </ul>
          </>
        ),
      },
      {
        id: 'plants',
        title: 'Plant for Cover and Structure',
        content: (
          <>
            <p>
              Plants are functional habitat. They create visual security,
              climbing routes, moisture gradients, egg-laying surfaces, and
              shaded retreats.
            </p>

            <p>
              Use a mixture of ground-covering, climbing, trailing, and
              structural plants. Do not crowd the enclosure so densely that air
              cannot move or frogs cannot be observed.
            </p>
          </>
        ),
      },
      {
        id: 'leaf-litter-and-microfauna',
        title: 'Add Leaf Litter and Microfauna',
        content: (
          <>
            <p>
              Leaf litter protects the substrate, creates hiding places, and
              supports springtails and isopods. These small organisms consume
              portions of decaying material and contribute to the enclosure’s
              biological system.
            </p>

            <p>
              A bioactive enclosure reduces routine waste accumulation, but it
              is not maintenance-free.
            </p>
          </>
        ),
      },
      {
        id: 'lighting-and-misting',
        title: 'Set Lighting and Misting',
        content: (
          <>
            <p>
              Lighting should support plant growth without raising enclosure
              temperatures excessively. Misting should wet surfaces and
              replenish moisture, followed by some degree of drying and air
              exchange.
            </p>

            <p>
              Constantly soaked glass and dripping substrate are not proof of a
              healthy humidity level.
            </p>
          </>
        ),
      },
      {
        id: 'cycle-the-vivarium',
        title: 'Let the Vivarium Stabilize',
        content: (
          <>
            <p>
              Run the enclosure before introducing frogs. Watch how water
              drains, how quickly surfaces dry, which plants wilt, and whether
              condensation remains constant.
            </p>

            <p>
              This period gives plants time to establish and allows you to fix
              structural problems without exposing animals to repeated
              disturbance.
            </p>
          </>
        ),
      },
    ],
  },

  {
    slug: 'best-dart-frog-plants',
    category: 'PLANTS',
    title: 'Best Plants for Dart Frog Vivariums',
    description:
      'How to choose tropical plants that tolerate humidity, trimming, limited root space, and vivarium conditions.',
    readingTime: '6 min read',
    updated: 'July 2026',
    heroImage: '/images/gallery_1.webp',
    heroImageAlt: 'Tropical plants growing inside a dart frog vivarium',
    sections: [
      {
        id: 'what-makes-a-good-plant',
        title: 'What Makes a Good Vivarium Plant',
        content: (
          <>
            <p>
              The best vivarium plants remain manageable, tolerate humid
              conditions, recover from pruning, and grow under artificial
              lighting. A plant that is beautiful for two weeks but quickly
              overwhelms the enclosure creates more work than value.
            </p>

            <ul>
              <li>Compact or controllable growth</li>
              <li>Tolerance for humid air</li>
              <li>Ability to grow in limited substrate</li>
              <li>Leaves sturdy enough for frog traffic</li>
              <li>No pesticide residue before installation</li>
            </ul>
          </>
        ),
      },
      {
        id: 'ground-cover',
        title: 'Ground-Covering Plants',
        content: (
          <>
            <p>
              Small creeping plants soften the floor and hardscape, but they
              should not replace leaf litter. Use them around exposed substrate
              and allow sections of the floor to remain accessible.
            </p>

            <p>
              Examples commonly used in vivariums include small peperomias,
              selected pileas, and manageable creeping ficus varieties.
            </p>
          </>
        ),
      },
      {
        id: 'climbing-and-trailing',
        title: 'Climbing and Trailing Plants',
        content: (
          <>
            <p>
              Climbing plants help connect the floor to upper hardscape.
              Trailing species can soften backgrounds and provide visual cover.
            </p>

            <p>
              Monitor vigorous growers carefully. Some vines can smother smaller
              plants, cover ventilation, and require frequent pruning.
            </p>
          </>
        ),
      },
      {
        id: 'bromeliads',
        title: 'Bromeliads',
        content: (
          <>
            <p>
              Bromeliads add elevated structure and water-holding leaf axils.
              Their usefulness varies by frog species and by the plant’s size,
              shape, and mounting position.
            </p>

            <p>
              Mount bromeliads securely and prevent their base from remaining
              buried in constantly wet substrate.
            </p>
          </>
        ),
      },
      {
        id: 'prepare-plants',
        title: 'Prepare Plants Before Installation',
        content: (
          <>
            <p>
              Plants sold for ordinary household use may contain fertilizer,
              pesticides, or unwanted organisms. Remove original soil, rinse the
              roots and foliage, inspect carefully, and quarantine when
              practical.
            </p>

            <div className="guide-warning">
              <strong>Do not assume “indoor plant” means animal-safe.</strong>
              <p>
                Source plants responsibly and clean them before introducing
                them into an occupied vivarium.
              </p>
            </div>
          </>
        ),
      },
      {
        id: 'pruning',
        title: 'Prune for Habitat, Not Perfection',
        content: (
          <>
            <p>
              Pruning keeps light and airflow available throughout the
              enclosure. Remove dead leaves, thin plants that block doors or
              vents, and redirect vines before they dominate the build.
            </p>

            <p>
              The goal is not a manicured display. The goal is a functional,
              stable habitat with cover and usable space.
            </p>
          </>
        ),
      },
    ],
  },

  {
    slug: 'dart-frog-humidity',
    category: 'ENVIRONMENT',
    title: 'Dart Frog Humidity Without a Soaked Vivarium',
    description:
      'How to maintain humid conditions while preserving airflow, drainage, and useful drying cycles.',
    readingTime: '5 min read',
    updated: 'July 2026',
    sections: [
      {
        id: 'humidity-is-not-wetness',
        title: 'Humidity Is Not the Same as Wetness',
        content: (
          <>
            <p>
              Humidity describes water vapor in the air. Wet glass, puddled
              water, and saturated substrate describe liquid water. A vivarium
              can be humid without remaining visibly soaked at all times.
            </p>

            <p>
              Healthy systems usually contain gradients: damp areas, relatively
              drier surfaces, protected leaf litter, and air movement.
            </p>
          </>
        ),
      },
      {
        id: 'ventilation',
        title: 'Ventilation Still Matters',
        content: (
          <>
            <p>
              Ventilation exchanges stale air and allows some surface drying.
              Completely sealing an enclosure may raise measured humidity while
              also encouraging stagnation, persistent condensation, and poor
              plant performance.
            </p>

            <p>
              The correct ventilation level depends on enclosure size, room
              humidity, temperature, planting density, and misting frequency.
            </p>
          </>
        ),
      },
      {
        id: 'misting',
        title: 'Mist With a Purpose',
        content: (
          <>
            <p>
              Misting should replenish moisture, wet leaves, and support the
              enclosure’s normal water cycle. More misting is not automatically
              better.
            </p>

            <ul>
              <li>Observe how long leaves remain wet.</li>
              <li>Watch whether drainage water accumulates too quickly.</li>
              <li>Check whether the substrate smells stale.</li>
              <li>Adjust duration before adding many extra misting events.</li>
            </ul>
          </>
        ),
      },
      {
        id: 'condensation',
        title: 'Read Condensation Carefully',
        content: (
          <>
            <p>
              Condensation forms when moist air contacts cooler glass. It can
              appear even when the enclosure does not need more water.
            </p>

            <p>
              Constant opaque condensation may indicate inadequate airflow,
              excessive misting, or a large temperature difference between the
              enclosure and the room.
            </p>
          </>
        ),
      },
      {
        id: 'measure-and-observe',
        title: 'Measure and Observe',
        content: (
          <>
            <p>
              A hygrometer can provide useful context, but inexpensive sensors
              are not perfect and may be inaccurate when continuously wet.
              Combine readings with direct observation.
            </p>

            <ul>
              <li>Are the frogs active and using multiple enclosure areas?</li>
              <li>Does leaf litter remain damp without dissolving?</li>
              <li>Do plant roots remain healthy?</li>
              <li>Do surfaces dry somewhat between misting cycles?</li>
            </ul>
          </>
        ),
      },
    ],
  },

  {
    slug: 'vivarium-lighting',
    category: 'EQUIPMENT',
    title: 'Lighting a Dart Frog Vivarium',
    description:
      'Choose lighting that supports plants and visibility without overheating or overcomplicating the enclosure.',
    readingTime: '5 min read',
    updated: 'July 2026',
    sections: [
      {
        id: 'what-the-light-is-for',
        title: 'What the Light Is For',
        content: (
          <>
            <p>
              Vivarium lighting primarily supports plant growth and establishes
              a predictable day-night cycle. It also allows you to inspect the
              frogs and enclosure clearly.
            </p>

            <p>
              Brighter is not always better. Light intensity must suit the
              plants, enclosure depth, and distance between the fixture and
              foliage.
            </p>
          </>
        ),
      },
      {
        id: 'heat',
        title: 'Control Heat',
        content: (
          <>
            <p>
              Any light can contribute heat. Measure enclosure temperature after
              the light has operated for several hours, especially during warm
              weather.
            </p>

            <p>
              Keep fixtures outside the enclosure unless the equipment is
              explicitly intended for that environment. Maintain airflow around
              drivers and power supplies.
            </p>
          </>
        ),
      },
      {
        id: 'photoperiod',
        title: 'Use a Consistent Photoperiod',
        content: (
          <>
            <p>
              Put the lighting on a timer so the enclosure receives a regular
              day-night cycle. Constantly changing the schedule complicates
              plant growth and makes the system harder to evaluate.
            </p>

            <p>
              A normal daytime period is more useful than leaving lights on late
              in an attempt to accelerate plant growth.
            </p>
          </>
        ),
      },
      {
        id: 'plant-response',
        title: 'Let the Plants Diagnose the Light',
        content: (
          <>
            <p>
              Stretching, weak growth may suggest insufficient usable light.
              Bleaching, scorched leaves, or plants growing away from the
              fixture may indicate excessive intensity or heat.
            </p>

            <p>
              Adjust gradually and remember that recently installed plants may
              need time to adapt.
            </p>
          </>
        ),
      },
      {
        id: 'electrical-safety',
        title: 'Respect Water and Electricity',
        content: (
          <>
            <ul>
              <li>Use drip loops on all cords.</li>
              <li>Keep connections away from misting nozzles and drainage.</li>
              <li>Use properly protected electrical outlets.</li>
              <li>Replace damaged cords and corroded connectors.</li>
              <li>Do not overload timers or power strips.</li>
            </ul>
          </>
        ),
      },
    ],
  },

  {
    slug: 'dart-frog-leaf-litter',
    category: 'HUSBANDRY',
    title: 'Why Leaf Litter Matters in Dart Frog Vivariums',
    description:
      'Leaf litter is habitat, cover, a feeding surface, and a foundation of a functional vivarium floor.',
    readingTime: '4 min read',
    updated: 'July 2026',
    sections: [
      {
        id: 'more-than-decoration',
        title: 'More Than Decoration',
        content: (
          <>
            <p>
              Leaf litter creates a layered surface that frogs can move beneath
              and across. It breaks up sight lines, provides shaded retreats,
              and makes the enclosure floor more complex.
            </p>

            <p>
              Bare soil may look clean initially, but it offers less cover and
              exposes substrate directly to erosion and repeated misting.
            </p>
          </>
        ),
      },
      {
        id: 'microfauna',
        title: 'Habitat for Microfauna',
        content: (
          <>
            <p>
              Springtails, isopods, and other small organisms use decaying
              leaves as food and shelter. This helps support the biological
              processes occurring on the enclosure floor.
            </p>

            <p>
              Microfauna do not make the enclosure maintenance-free, but leaf
              litter gives them a more stable environment.
            </p>
          </>
        ),
      },
      {
        id: 'choose-leaves',
        title: 'Choose Suitable Leaves',
        content: (
          <>
            <p>
              Use dry leaves from tree species commonly regarded as suitable for
              vivarium use. Leaves should be free from pesticides, roadside
              contamination, visible mold, and unknown chemical exposure.
            </p>

            <p>
              Different leaves decay at different rates. Tougher leaves provide
              long-lasting structure, while softer leaves break down more
              quickly.
            </p>
          </>
        ),
      },
      {
        id: 'prepare-leaves',
        title: 'Prepare the Leaf Litter',
        content: (
          <>
            <p>
              Keepers use different preparation methods depending on the source
              and condition of the leaves. At minimum, inspect them carefully
              and remove foreign debris or visibly contaminated material.
            </p>

            <p>
              Store clean, dry leaves in a dry container so you can replenish
              the enclosure as they decompose.
            </p>
          </>
        ),
      },
      {
        id: 'how-much',
        title: 'Use a Real Layer',
        content: (
          <>
            <p>
              A few decorative leaves do not create meaningful litter depth.
              Apply overlapping leaves across much of the floor while preserving
              access to drains, feeding stations, and areas you need to inspect.
            </p>

            <p>
              Add new leaves periodically rather than waiting for the entire
              layer to disappear.
            </p>
          </>
        ),
      },
    ],
  },

  {
    slug: 'dart-frog-supplements',
    category: 'FEEDING',
    title: 'Fruit Fly Dusting and Supplement Basics',
    description:
      'A practical introduction to dusting feeder insects and managing powdered supplements.',
    readingTime: '6 min read',
    updated: 'July 2026',
    sections: [
      {
        id: 'why-dust-flies',
        title: 'Why Dust Fruit Flies',
        content: (
          <>
            <p>
              Captive feeder insects do not automatically provide every nutrient
              required by dart frogs. Powdered calcium and vitamin supplements
              are used to improve the nutritional value of the feeders.
            </p>

            <p>
              The correct product and schedule can vary by species, age,
              reproductive status, diet variety, and professional guidance.
            </p>
          </>
        ),
      },
      {
        id: 'use-fresh-products',
        title: 'Use Fresh, Properly Stored Products',
        content: (
          <>
            <p>
              Supplements degrade with age, heat, moisture, and repeated
              exposure to air. Mark opening dates and follow the manufacturer’s
              storage and replacement instructions.
            </p>

            <ul>
              <li>Keep containers tightly closed.</li>
              <li>Use clean, dry tools.</li>
              <li>Do not pour used powder back into the original container.</li>
              <li>Protect products from heat and direct sunlight.</li>
            </ul>
          </>
        ),
      },
      {
        id: 'dust-lightly',
        title: 'Coat the Flies Lightly',
        content: (
          <>
            <p>
              Place the feeding portion of flies into a separate dusting cup,
              add a small amount of supplement, and gently rotate or shake until
              the flies receive a light visible coating.
            </p>

            <p>
              You do not need to bury the flies in a large pile of powder.
              Excess supplement left throughout the enclosure can absorb
              moisture and create residue.
            </p>
          </>
        ),
      },
      {
        id: 'feed-promptly',
        title: 'Feed Promptly After Dusting',
        content: (
          <>
            <p>
              Offer dusted flies soon after coating them. The powder gradually
              falls off as flies move through the enclosure.
            </p>

            <p>
              Feed an amount the frogs can reasonably consume and observe
              whether large numbers of flies remain in the vivarium.
            </p>
          </>
        ),
      },
      {
        id: 'avoid-random-mixing',
        title: 'Avoid Random Supplement Mixing',
        content: (
          <>
            <p>
              Do not combine multiple products casually simply because each
              contains useful ingredients. Overlapping formulations can produce
              unintended duplication.
            </p>

            <div className="guide-warning">
              <strong>Use a deliberate supplementation plan.</strong>
              <p>
                Follow established husbandry guidance and seek an experienced
                exotic-animal veterinarian when health or deficiency concerns
                arise.
              </p>
            </div>
          </>
        ),
      },
    ],
  },

  {
    slug: 'vivarium-maintenance',
    category: 'MAINTENANCE',
    title: 'A Simple Dart Frog Vivarium Maintenance Schedule',
    description:
      'Daily, weekly, and periodic tasks that keep a bioactive vivarium stable without constantly dismantling it.',
    readingTime: '5 min read',
    updated: 'July 2026',
    sections: [
      {
        id: 'daily',
        title: 'Daily Checks',
        content: (
          <>
            <ul>
              <li>Observe every frog you can reasonably locate.</li>
              <li>Confirm normal movement and feeding behavior.</li>
              <li>Check temperature and general enclosure conditions.</li>
              <li>Make sure doors, lids, and vents are secure.</li>
              <li>Look for standing water or equipment failure.</li>
              <li>Remove obvious uneaten food or waste when practical.</li>
            </ul>

            <p>
              Daily observation is more valuable than blindly following a
              cleaning calendar. Small changes are easiest to address when
              noticed early.
            </p>
          </>
        ),
      },
      {
        id: 'weekly',
        title: 'Weekly Tasks',
        content: (
          <>
            <ul>
              <li>Clean heavily spotted viewing glass.</li>
              <li>Inspect misting nozzles and drainage.</li>
              <li>Remove dead plant material.</li>
              <li>Check feeding stations and hiding areas.</li>
              <li>Inspect silicone seams, doors, and printed hardware.</li>
              <li>Review fruit fly culture availability.</li>
            </ul>
          </>
        ),
      },
      {
        id: 'plant-maintenance',
        title: 'Plant Maintenance',
        content: (
          <>
            <p>
              Trim plants before they block ventilation, doors, lights, or
              access to the enclosure floor. Remove decaying leaves rather than
              allowing large quantities to rot against living plant crowns.
            </p>

            <p>
              Reattach loose epiphytes and stabilize plants that frogs or
              maintenance activity have displaced.
            </p>
          </>
        ),
      },
      {
        id: 'drainage',
        title: 'Manage the Drainage Layer',
        content: (
          <>
            <p>
              Monitor water accumulated beneath the substrate. Drain it when
              necessary so the substrate does not remain submerged.
            </p>

            <p>
              Rapid accumulation may indicate excessive misting, clogged
              drainage, or water entering from another source.
            </p>
          </>
        ),
      },
      {
        id: 'leaf-litter',
        title: 'Replenish Leaf Litter',
        content: (
          <>
            <p>
              Add clean leaves as the existing layer breaks down. Do not remove
              all old leaf litter at once unless contamination or another
              serious problem requires it.
            </p>

            <p>
              A mixture of older and newer leaves preserves structure while
              supporting ongoing decomposition.
            </p>
          </>
        ),
      },
      {
        id: 'when-to-intervene',
        title: 'Know When the System Needs Intervention',
        content: (
          <>
            <p>
              Persistent foul odors, flooding, structural collapse, unexplained
              animal decline, severe pest outbreaks, or spreading contamination
              require more than routine maintenance.
            </p>

            <p>
              Correct the underlying cause instead of repeatedly cleaning the
              visible symptom.
            </p>
          </>
        ),
      },
    ],
  },
];

export const getGuideBySlug = (
  slug: string | undefined,
): GuideRecord | undefined => {
  if (!slug) {
    return undefined;
  }

  return guideArticles.find((guide) => guide.slug === slug);
};