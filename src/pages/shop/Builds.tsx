// src/pages/Builds/Builds.tsx

import React from 'react';
import { Link } from 'react-router-dom';
import { Section } from '../../components/ui/Section';
import { Button } from '../../components/ui/Button';

type Build = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  tankSize: string;
  species: string;
  status: string;
  featured?: boolean;
  highlights: string[];
};

const builds: Build[] = [
  {
    id: '10g-vertical-conversion',
    title: '10-Gallon Vertical Conversion',
    category: 'CONVERSION BUILD',
    description:
      'A standard 10-gallon aquarium converted into a compact, front-opening vertical vivarium using our printed conversion hardware.',
    image: '/images/products/10g-vertical-kit-front.webp',
    imageAlt:
      'Ten-gallon aquarium fitted with a vertical conversion kit',
    tankSize: '10 gallon',
    species: 'Compact dart frog setup',
    status: 'Completed',
    featured: true,
    highlights: [
      'Front-opening access',
      'Upper and lower ventilation',
      'Compact footprint',
      'Printed conversion hardware',
    ],
  },
  {
    id: 'terribilis-vivarium',
    title: 'Orange Terribilis Vivarium',
    category: 'FROG ROOM',
    description:
      'A planted display built around bold orange terribilis, with heavy visual cover, climbing structure, and open feeding areas.',
    image: '/images/gallery_5.webp',
    imageAlt: 'Orange terribilis dart frogs inside a planted vivarium',
    tankSize: 'Display vivarium',
    species: 'Phyllobates terribilis',
    status: 'Active',
    featured: true,
    highlights: [
      'Dense plant cover',
      'Leaf-litter floor',
      'Multiple feeding zones',
      'Daily-use frog room build',
    ],
  },
  {
    id: 'fruit-fly-insert',
    title: 'Reusable Fruit Fly Insert',
    category: 'PROTOTYPE TESTING',
    description:
      'A removable culture structure developed as an alternative to loose excelsior and folded coffee filters.',
    image: '/images/products/reusable-excelsior.webp',
    imageAlt: 'Orange reusable fruit fly culture insert prototype',
    tankSize: '32-ounce culture cup',
    species: 'Flightless fruit flies',
    status: 'Testing',
    featured: true,
    highlights: [
      'Reusable design',
      'High climbing surface',
      'One-piece removal',
      'Multiple geometry revisions',
    ],
  },
  {
    id: 'azureus-vivarium',
    title: 'Azureus Vivarium',
    category: 'FROG ROOM',
    description:
      'A planted setup focused on usable floor space, natural cover, dependable feeding access, and stable daily maintenance.',
    image: '/images/gallery_1.webp',
    imageAlt: 'Planted dart frog vivarium',
    tankSize: 'Tropical vivarium',
    species: 'Dendrobates tinctorius Azureus',
    status: 'Active',
    highlights: [
      'Broad leaf litter',
      'Low-level hiding areas',
      'Structured hardscape',
      'Simple maintenance access',
    ],
  },
  {
    id: 'leucomelas-breeding',
    title: 'Leucomelas Breeding Setup',
    category: 'BREEDING SYSTEM',
    description:
      'A practical enclosure arranged around calling males, egg-laying locations, visual barriers, and repeatable monitoring.',
    image: '/images/gallery_2.webp',
    imageAlt: 'Dart frog breeding vivarium with tropical plants',
    tankSize: 'Breeding vivarium',
    species: 'Dendrobates leucomelas',
    status: 'Active',
    highlights: [
      'Egg-laying sites',
      'Visual separation',
      'Accessible monitoring',
      'Stable humidity cycle',
    ],
  },
  {
    id: 'future-horizontal-kit',
    title: '10-Gallon Horizontal Conversion',
    category: 'IN DEVELOPMENT',
    description:
      'A future front-opening conversion designed for keepers who want the aquarium in its standard horizontal orientation.',
    image: '/images/products/10g-horizontal-kit.webp',
    imageAlt: 'Concept image for a horizontal aquarium conversion kit',
    tankSize: '10 gallon',
    species: 'Future product platform',
    status: 'Concept',
    highlights: [
      'Horizontal orientation',
      'Front-opening access',
      'Ventilation planning',
      'Prototype stage',
    ],
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Find the Problem',
    description:
      'Every build begins with a real maintenance, access, feeding, or enclosure problem.',
  },
  {
    number: '02',
    title: 'Build the First Version',
    description:
      'We design and print a working prototype instead of waiting for a perfect theoretical solution.',
  },
  {
    number: '03',
    title: 'Use It for Real',
    description:
      'The design goes into an actual vivarium, culture cup, or frog-room workflow.',
  },
  {
    number: '04',
    title: 'Revise What Fails',
    description:
      'Weak hinges, awkward access, poor airflow, and unnecessary parts get redesigned.',
  },
];

const lessons = [
  {
    title: 'Access matters more than appearance',
    description:
      'A beautiful enclosure becomes frustrating if feeding, pruning, drainage, or animal checks are difficult.',
  },
  {
    title: 'Humidity is not the same as saturation',
    description:
      'Healthy vivariums need moisture, drainage, ventilation, and periods of surface drying.',
  },
  {
    title: 'The simplest version usually wins',
    description:
      'Every unnecessary clip, hinge, wire, and bracket creates another possible failure point.',
  },
];

export const Builds: React.FC = () => {
  const featuredBuilds = builds.filter((build) => build.featured);

  return (
    <main className="builds-page">
      <Section className="builds-hero">
        <div className="builds-hero-grid">
          <div className="builds-hero-copy">
            <p className="hero-eyebrow">BUILT, TESTED, AND USED FOR REAL</p>

            <h1>Inside the DCDartFrogs Frog Room.</h1>

            <p className="builds-hero-description">
              Vivarium builds, conversion systems, fruit fly prototypes, and
              the designs that survived real daily use.
            </p>

            <div className="builds-hero-actions">
              <a href="#featured-builds">
                <Button>Explore the Builds</Button>
              </a>

              <Link to="/conversion-kits">
                <Button variant="secondary">
                  View the 10-Gallon Kit
                </Button>
              </Link>
            </div>

            <div className="builds-hero-trust">
              <span>Real frog-room projects</span>
              <span aria-hidden="true">•</span>
              <span>Prototype failures included</span>
              <span aria-hidden="true">•</span>
              <span>No showroom fiction</span>
            </div>
          </div>

          <div className="builds-hero-media">
            <div className="builds-hero-image">
              <img
                src="/images/products/10g-vertical-kit-main.webp"
                alt="Ten-gallon vertical aquarium conversion build"
                draggable="false"
              />

              <div className="builds-hero-callout">
                <span>FEATURED BUILD</span>
                <strong>10-Gallon Vertical Conversion</strong>
                <Link to="/conversion-kits">
                  See the finished kit
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        className="builds-featured"
        id="featured-builds"
      >
        <div className="builds-section-heading">
          <p className="section-eyebrow">FEATURED PROJECTS</p>

          <h2>The Builds That Define the Brand.</h2>

          <p>
            These projects represent the core of DCDartFrogs: practical
            enclosures, keeper-designed hardware, and products developed through
            real use rather than guesswork.
          </p>
        </div>

        <div className="builds-featured-grid">
          {featuredBuilds.map((build, index) => (
            <article
              className={`build-feature-card ${
                index === 0 ? 'build-feature-card-large' : ''
              }`}
              key={build.id}
            >
              <div className="build-feature-image">
                <img
                  src={build.image}
                  alt={build.imageAlt}
                  draggable="false"
                />

                <span className="build-status-badge">
                  {build.status}
                </span>
              </div>

              <div className="build-feature-content">
                <span className="build-category">
                  {build.category}
                </span>

                <h3>{build.title}</h3>

                <p>{build.description}</p>

                <div className="build-feature-meta">
                  <div>
                    <span>System</span>
                    <strong>{build.tankSize}</strong>
                  </div>

                  <div>
                    <span>Use</span>
                    <strong>{build.species}</strong>
                  </div>
                </div>

                <ul className="build-highlight-list">
                  {build.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section className="builds-process">
        <div className="builds-process-heading">
          <p className="section-eyebrow">HOW WE DEVELOP PRODUCTS</p>

          <h2>Build Fast. Test Honestly. Fix What Breaks.</h2>

          <p>
            The first version is rarely the final version. Real improvement
            happens when a design leaves the computer and enters the frog room.
          </p>
        </div>

        <div className="builds-process-grid">
          {processSteps.map((step) => (
            <article key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="builds-library">
        <div className="builds-library-header">
          <div>
            <p className="section-eyebrow">PROJECT LIBRARY</p>
            <h2>Frog Rooms, Builds, and Prototypes</h2>
          </div>

          <p>
            Finished systems, active enclosures, development projects, and
            future product directions.
          </p>
        </div>

        <div className="builds-library-grid">
          {builds.map((build) => (
            <article className="build-library-card" key={build.id}>
              <div className="build-library-image">
                <img
                  src={build.image}
                  alt={build.imageAlt}
                  draggable="false"
                />

                <span>{build.status}</span>
              </div>

              <div className="build-library-content">
                <span className="build-category">
                  {build.category}
                </span>

                <h3>{build.title}</h3>

                <p>{build.description}</p>

                <div className="build-library-details">
                  <div>
                    <span>System</span>
                    <strong>{build.tankSize}</strong>
                  </div>

                  <div>
                    <span>Focus</span>
                    <strong>{build.species}</strong>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section className="builds-lessons">
        <div className="builds-lessons-grid">
          <div className="builds-lessons-heading">
            <p className="section-eyebrow">LESSONS FROM THE FROG ROOM</p>

            <h2>What the Finished Photo Doesn’t Show.</h2>

            <p>
              Good builds are not only attractive. They are easy to maintain,
              safe for the animals, and reliable enough to use every day.
            </p>
          </div>

          <div className="builds-lessons-list">
            {lessons.map((lesson, index) => (
              <article key={lesson.title}>
                <span>0{index + 1}</span>

                <div>
                  <h3>{lesson.title}</h3>
                  <p>{lesson.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section className="builds-product-section">
        <div className="builds-product-inner">
          <div className="builds-product-image">
            <img
              src="/images/products/10g-vertical-kit-parts.webp"
              alt="Printed components for the ten-gallon conversion kit"
              draggable="false"
            />
          </div>

          <div className="builds-product-copy">
            <p className="funnel-eyebrow">FROM PROJECT TO PRODUCT</p>

            <h2>The Build You Can Buy.</h2>

            <p>
              The 10-gallon vertical conversion began as a practical frog-room
              solution. It is now available as a made-to-order kit for keepers
              who want a clean front-opening aquarium conversion.
            </p>

            <div className="builds-product-benefits">
              <span>Designed in-house</span>
              <span>Printed in California</span>
              <span>Built for real use</span>
            </div>

            <Link to="/conversion-kits">
              <Button>View the 10-Gallon Kit</Button>
            </Link>
          </div>
        </div>
      </Section>

      <Section className="builds-final-cta">
        <div className="builds-final-cta-inner">
          <div>
            <p className="funnel-eyebrow">HAVE A BUILD IDEA?</p>

            <h2>Show Us the Problem.</h2>

            <p>
              Need a custom bracket, conversion component, feeding tool, plant
              holder, or frog-room accessory? Send us the idea and the
              measurements.
            </p>
          </div>

          <Link to="/contact">
            <Button>Request a Custom Project</Button>
          </Link>
        </div>
      </Section>
    </main>
  );
};