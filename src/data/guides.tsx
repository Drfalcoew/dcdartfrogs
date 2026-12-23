// src/data/guides.tsx

import React from 'react';
import { GuideArticleProps } from '../pages/guides/GuideArticle';
import { kitPath } from './paths';

export type GuideRecord = GuideArticleProps & {
  slug: string;
};

const conversionProduct = {
  eyebrow: 'The kit',
  title: '10-gallon prototype kit',
  description:
    '10-gallon prototype kit, $29. Fits a Petco Imagitarium 10-gallon only. The tank is not included.',
  image: '/images/products/10g-vertical-kit-front.webp',
  imageAlt: 'Ten-gallon vertical aquarium conversion kit on a patio table',
  route: kitPath('10-gallon'),
  buttonText: '10-gallon kit — $29',
};

export const guideArticles: GuideRecord[] = [
  {
    slug: '10-gallon-aquarium-conversion',
    category: 'VIVARIUM BUILD',
    title: 'How to Convert a 10-Gallon Aquarium for Dart Frogs',
    description:
      'How the Frog Trading Post front goes on a Petco Imagitarium 10-gallon. Other brands will not fit.',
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
              The Frog Trading Post 10-gallon kit is made for a Petco Imagitarium 10-gallon stood on
              end. It will not fit Aqueon or any other brand. Standing that tank upright gives more
              height in a small footprint.
            </p>

            <p>
              The original aquarium opening becomes the front of the vivarium.
              A conversion assembly closes that opening while adding a hinged
              access door, ventilation, and a lower barrier that retains
              substrate and drainage materials.
            </p>

            <div className="guide-callout">
              <strong>The Frog Trading Post kit fits Petco Imagitarium tanks only.</strong>
              <p>
                It will not fit Aqueon or other brands. The kit is the printed front. The glass
                aquarium, silicone, drainage layer, substrate, lighting, plants, and interior
                materials are separate.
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
              The Frog Trading Post 10-gallon kit is made for the Petco Imagitarium 10-gallon. A
              different brand with the same gallon rating will not fit.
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

  {
    slug: 'beginner-dart-frogs',
    category: 'START HERE',
    title: 'A beginner path into dart frogs',
    description:
      'What to finish before the first dart frogs arrive: enclosure, flies, and a seller who will answer questions. The kit shop does not sell frogs.',
    readingTime: '8 min read',
    updated: 'December 2026',
    heroImage: '/images/gallery_3.webp',
    heroImageAlt: 'Three glass vivariums side by side, the center one densely planted',
    sections: [
      {
        id: 'finish-the-tank-first',
        title: 'Finish the tank first',
        content: (
          <>
            <p>
              Dart frogs are a poor impulse purchase. The vivarium should already hold humidity,
              drain extra water, grow a few plants, and stay closed without gaps. Buying frogs to
              “motivate” an unfinished tank usually means animals sitting in a temporary box while
              silicone cures.
            </p>
            <p>
              If you are converting a Petco Imagitarium aquarium, the printed front is only one
              part. The glass, drainage layer, substrate, leaf litter, lights, and a way to mist
              still have to exist. Other tank brands will not take these kits.
            </p>
          </>
        ),
      },
      {
        id: 'flies-before-frogs',
        title: 'Fruit flies before frogs',
        content: (
          <>
            <p>
              Most dart frogs eat small live insects, and fruit flies are the usual staple. A
              keeper who cannot keep a culture going will struggle no matter how good the plants
              look. Start cultures early enough that a failed batch is annoying, not an emergency.
            </p>
            <ul>
              <li>Keep more than one culture in case one crashes.</li>
              <li>Use a media and container you can repeat.</li>
              <li>Dust flies on a schedule you can actually follow.</li>
              <li>Do not release extra flies through the house as a feeding plan.</li>
            </ul>
          </>
        ),
      },
      {
        id: 'pick-a-species-later',
        title: 'Pick the species after the setup is real',
        content: (
          <>
            <p>
              The frogs named on this site are azure, bumblebee, and mint terribilis. They are not
              interchangeable. Azure frogs want floor space. Leucomelas climb and call. Mint
              terribilis get large. Read the species notes before you fall for a color.
            </p>
            <p>
              The kit shop does not sell frogs. When you do buy, buy captive-bred animals and ask
              what they are eating now. Member listings are on the marketplace.
            </p>
          </>
        ),
      },
      {
        id: 'first-month',
        title: 'The first month is observation',
        content: (
          <>
            <p>
              After the frogs arrive, change as little as possible. Confirm they are eating,
              hiding, and using more than one part of the tank. Resist the urge to rebuild the
              vivarium because a plant shifted.
            </p>
            <div className="guide-callout">
              <strong>This site sells kits, not a complete frog business.</strong>
              <p>
                Use the care notes here as community reading. Husbandry details still depend on
                the species, the room, and the animals in front of you.
              </p>
            </div>
          </>
        ),
      },
    ],
    faqs: [
      {
        question: 'Should I buy dart frogs before the vivarium is finished?',
        answer:
          'No. Finish the enclosure, cure silicone, and keep fruit flies going first. Temporary housing is a last resort, not a plan.',
      },
      {
        question: 'Does Frog Trading Post sell beginner dart frogs?',
        answer:
          'The kit shop sells 10-gallon and 20-gallon conversion kits, not frogs. Members may list captive-bred animals on the marketplace.',
      },
    ],
  },

  {
    slug: 'buying-dart-frogs',
    category: 'START HERE',
    title: 'Buying dart frogs from a careful seller',
    description:
      'Questions to ask before you buy dart frogs: captive-bred origin, current food, and quarantine. The kit shop does not sell frogs.',
    readingTime: '7 min read',
    updated: 'December 2026',
    sections: [
      {
        id: 'this-site-does-not-sell-frogs',
        title: 'The kit shop does not sell frogs',
        content: (
          <>
            <p>
              The Frog Trading Post kit shop sells conversion kits for Petco Imagitarium aquariums. The
              frog photos on the shop pages are not listings. Members can list captive-bred animals
              on the marketplace. Those sales are between the buyer and the seller.
            </p>
            <p>
              That is useful to say plainly. A conversion front does not come with frogs, flies,
              or a guarantee that a given species will thrive in that tank.
            </p>
          </>
        ),
      },
      {
        id: 'captive-bred',
        title: 'Ask for captive-bred animals',
        content: (
          <>
            <p>
              Captive-bred dart frogs are the responsible default. They are usually started on
              fruit flies, they are less likely to arrive with wild parasites, and buying them
              does not pull animals out of the forest.
            </p>
            <ul>
              <li>Ask whether the frogs were bred by the seller or sourced from another breeder.</li>
              <li>Ask how old they are and what they eat this week.</li>
              <li>Ask whether the group was raised together.</li>
              <li>Walk away from vague “wild” or “farm-raised” wording you cannot pin down.</li>
            </ul>
          </>
        ),
      },
      {
        id: 'shipping-and-pickup',
        title: 'Shipping, pickup, and the first hours',
        content: (
          <>
            <p>
              Live-animal shipping is weather-sensitive. A careful seller will talk about heat,
              cold, and delays instead of promising that every box is routine. Local pickup still
              needs a secure container and a tank that is already running.
            </p>
            <p>
              Quarantine new frogs away from an established collection. Watch feeding and waste
              before those animals share tools, plants, or a room with everyone else.
            </p>
          </>
        ),
      },
      {
        id: 'red-flags',
        title: 'Red flags',
        content: (
          <>
            <ul>
              <li>No answer about captive-bred status.</li>
              <li>Frogs offered with no mention of current food.</li>
              <li>Pressure to buy before your enclosure is ready.</li>
              <li>Mixed species or mixed morphs packed as one “starter group.”</li>
              <li>Prices that only make sense if corners were cut on care.</li>
            </ul>
            <div className="guide-warning">
              <strong>This is not a frog catalog.</strong>
              <p>
                If Frog Trading Post later sells frogs, this page needs the real process: what is
                offered, how animals are packed, and what is guaranteed. Until then, buy animals
                from a seller who will answer those questions.
              </p>
            </div>
          </>
        ),
      },
    ],
    faqs: [
      {
        question: 'Can I buy dart frogs from Frog Trading Post?',
        answer:
          'Not from this website. The live shop is conversion kits. Frog sales are not listed.',
      },
      {
        question: 'What should I ask a dart frog seller first?',
        answer:
          'Ask whether the frogs are captive-bred, what they are eating, how old they are, and how they will be shipped or picked up.',
      },
    ],
  },

  {
    slug: 'fruit-fly-cultures',
    category: 'FEEDING',
    title: 'Keeping fruit fly cultures for dart frogs',
    description:
      'How fruit fly cultures fit dart frog feeding: backup batches, media, and what to do when a culture crashes. The kit shop does not sell fly cultures.',
    readingTime: '7 min read',
    updated: 'December 2026',
    sections: [
      {
        id: 'why-cultures-matter',
        title: 'Why cultures matter',
        content: (
          <>
            <p>
              Dart frogs eat often, and the usual captive staple is fruit flies. Buying a cup of
              flies every few days works until a store is closed or a shipment is late. A home
              culture is how most keepers stay ahead of that.
            </p>
            <p>
              Frog Trading Post does not currently sell fruit fly cultures or fly tools. Older URLs
              for those products now point back to the guides or the home page.
            </p>
          </>
        ),
      },
      {
        id: 'melanogaster-and-hydei',
        title: 'Melanogaster and hydei',
        content: (
          <>
            <p>
              Drosophila melanogaster is the smaller fly used for froglets and smaller species.
              Drosophila hydei is larger and slower to produce. Many keepers culture both once
              frogs can take the bigger insect.
            </p>
            <p>
              Flightless or wingless lines are easier to feed in a vivarium. Match the fly size
              to the frog in front of you, not to a generic chart.
            </p>
          </>
        ),
      },
      {
        id: 'keep-backups',
        title: 'Keep backup cultures',
        content: (
          <>
            <p>
              One culture is a single point of failure. Mites, heat, dried media, or a missed
              transfer can wipe it out. Stagger start dates so a young culture is coming on while
              an older one is producing.
            </p>
            <ul>
              <li>Label the start date on every cup.</li>
              <li>Keep cultures out of direct sun and away from the hottest shelf in the room.</li>
              <li>Retire a culture when production drops instead of hoping it recovers.</li>
              <li>Do not mix a mite-infested cup into a clean one.</li>
            </ul>
          </>
        ),
      },
      {
        id: 'feeding-out',
        title: 'Feeding flies out',
        content: (
          <>
            <p>
              Collect the portion you will dust and feed, then close the culture. Dumping an
              entire cup into a vivarium leaves uneaten flies, media smell, and a mess in the
              leaf litter.
            </p>
            <p>
              Dust lightly, feed promptly, and watch whether the frogs actually hunt. A tank full
              of leftover flies is not proof the animals ate.
            </p>
          </>
        ),
      },
    ],
    faqs: [
      {
        question: 'Does Frog Trading Post sell fruit fly cultures?',
        answer:
          'No. This site currently sells conversion kits only. Plan on keeping or buying cultures from a feeder supplier.',
      },
      {
        question: 'How many fruit fly cultures should a beginner keep?',
        answer:
          'More than one. A backup culture is what keeps a crash from becoming a missed feeding.',
      },
    ],
  },

  {
    slug: '20-gallon-aquarium-conversion',
    category: 'VIVARIUM BUILD',
    title: 'How the 20-gallon conversion kit fits',
    description:
      'How the Frog Trading Post 20-gallon front goes on a Petco Imagitarium 20-gallon. Other brands will not fit. The tank is not included.',
    readingTime: '6 min read',
    updated: 'December 2026',
    heroImage: '/images/products/20g-setup-closed.webp',
    heroImageAlt: 'Planted 20-gallon conversion with both doors closed',
    relatedProduct: {
      eyebrow: 'The kit',
      title: '20-gallon prototype kit',
      description:
        '20-gallon prototype kit, $44. Fits a Petco Imagitarium 20-gallon only. The tank is not included.',
      image: '/images/products/20g-setup-open.webp',
      imageAlt: 'Planted 20-gallon conversion with one glass door open',
      route: kitPath('20-gallon'),
      buttonText: '20-gallon kit — $44',
    },
    sections: [
      {
        id: 'what-is-different',
        title: 'What is different from the 10-gallon',
        content: (
          <>
            <p>
              The 20-gallon kit is the same idea as the 10-gallon front, scaled to a Petco
              Imagitarium 20-gallon stood on end. It is $44. Other brands will not fit. The tank
              is not included.
            </p>
            <p>
              The photos on the 20-gallon page show two planted 20-gallon tanks side by side, not
              one tank with a double-wide door. Misting line, plants, and frogs in those photos
              are not part of the kit.
            </p>
          </>
        ),
      },
      {
        id: 'confirm-the-tank',
        title: 'Confirm the tank before you order',
        content: (
          <>
            <p>
              A 20-gallon label is not enough. Petco Imagitarium is the fit this front was made
              for. An Aqueon or store-brand 20-gallon can share a gallon rating and still miss
              the opening.
            </p>
            <ul>
              <li>Confirm the brand on the tank, not just the size printed on a receipt.</li>
              <li>Stand the empty aquarium on end and check the opening you will close.</li>
              <li>Ask before ordering if the rim or glass thickness looks unusual.</li>
            </ul>
          </>
        ),
      },
      {
        id: 'build-notes',
        title: 'Build notes for the larger tank',
        content: (
          <>
            <p>
              Extra volume is useful, and it also means more water, more substrate, and more
              glass to heat or cool. Run the converted tank empty. Watch drainage, door gaps,
              and temperature after the lights have been on.
            </p>
            <p>
              The 10-gallon conversion guide covers the shared install sequence: clean glass, dry
              fit, silicone, cure, then build the interior. Follow the instructions that ship
              with the kit.
            </p>
          </>
        ),
      },
    ],
    faqs: [
      {
        question: 'Will the 20-gallon kit fit any 20-gallon aquarium?',
        answer:
          'No. It is made for a Petco Imagitarium 20-gallon. Other brands will not fit.',
      },
      {
        question: 'Is the planted tank in the photos included?',
        answer:
          'No. The kit is the printed front. Glass, plants, misting, and livestock are separate.',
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